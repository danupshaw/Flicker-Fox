"""Local rule execution. No frontend connection is required."""

import asyncio
import json
import time
from collections import deque

from homeassistant.core import callback
from homeassistant.util import dt as dt_util

from .effects import BUILTINS, CLEAR, compose, frame, intensity, pending, rgb
from .inventory import Hardware, scan
from .protocol import LEDS, Dedup, command, event
from .schema import check


class Engine(Hardware):
    def __init__(self, hass, store, db):
        self.hass, self.store, self.db = hass, store, db
        self.devices = {}
        self.resources = {}
        self.lock = asyncio.Lock()
        self.gate = Dedup()
        self.log = deque(maxlen=80)
        self.written = {}
        self.active = {}
        self.journal = None
        self.holds = {}
        self.sent = {}
        self.next = {}
        self.subs = {}
        self.jobs = set()
        self.listeners = []
        self.bus = {}
        self.serial = 0
        self.closed = False
        self.dirty = True
        self.refresh_at = 0
        self.update_services = lambda: None

    @property
    def cfg(self):
        return self.db["config"]

    def note(self, msg):
        self.log.appendleft(dt_util.now().strftime("%H:%M:%S") + "  " + str(msg)[:240])

    def spawn(self, coro):
        async def run():
            try:
                await coro
            except Exception as exc:
                self.note(f"Failed · {exc}")

        task = self.hass.async_create_background_task(run(), "Flicker Fox")
        self.jobs.add(task)
        task.add_done_callback(self.jobs.discard)
        return task

    def config(self, key):
        return self.cfg["switches"].get(key, {})

    def enabled(self, key):
        return key in self.devices and key not in self.db["vacation"]

    def checkpoint(self):
        if self.journal is not None:
            self.journal.async_delay_save(self.snapshot, 1)

    def snapshot(self):
        # Save the clock origin of each live overlay, never a stale copy of status rules.
        offset = time.time() - time.monotonic()
        return {
            "revision": self.db["revision"],
            "layers": [
                (key, name, indices, a, p, seq, start + offset)
                for key, layers in self.active.items()
                for (name, indices), (a, p, seq, start) in layers.items()
                if name not in ("meter", "Physical preview") and a["effect"] != "meter"
            ],
        }

    def resume(self, saved):
        if not saved or saved.get("revision") != self.db["revision"]:
            return
        for key, name, indices, a, p, seq, start in saved["layers"]:
            age = time.time() - start
            if (
                age < 0
                or (a["seconds"] and age >= a["seconds"])
                or key in self.db["vacation"]
            ):
                continue
            self.serial = max(self.serial, seq)
            self.active.setdefault(key, {})[name, tuple(indices)] = (
                a,
                p,
                seq,
                time.monotonic() - age,
            )

    def setup(self):
        @callback
        def changed(e):
            self.dirty = True

        for name in ("device", "entity", "label", "area", "floor"):
            self.listeners.append(
                self.hass.bus.async_listen(name + "_registry_updated", changed)
            )
        for name in ("zha_event", "zwave_js_value_notification"):
            self.listeners.append(self.hass.bus.async_listen(name, self.native))
        self.listeners.append(self.hass.bus.async_listen("state_changed", self.changed))
        self.spawn(self.loop())

    async def refresh(self):
        self.dirty = False
        self.refresh_at = time.monotonic() + 60
        old = self.devices
        self.devices, self.resources = scan(self.hass)
        for k, d in self.devices.items():
            previous = old.get(k, {})
            if d.get("topic") != previous.get("topic") or d["online"] != previous.get(
                "online"
            ):
                self.invalidate(k)
        for key in old.keys() - self.devices.keys():
            self.cancel_device(key)
            self.sent.pop(key, None)
        for k, (t, unsubs) in list(self.subs.items()):
            if self.devices.get(k, {}).get("topic") != t:
                for f in unsubs:
                    f()
                self.subs.pop(k)
        for k, d in self.devices.items():
            if d.get("topic") and k not in self.subs:
                try:
                    await self.subscribe(k, d["topic"])
                except Exception as exc:
                    self.note(f"MQTT · {exc}")
        self.wire()

    def wire(self):
        names = {
            r["event"]
            for s in self.cfg["switches"].values()
            for r in s.get("rules", [])
            if r["trigger"] == "event" and r["enabled"]
        }
        for n in self.bus.keys() - names:
            self.bus.pop(n)()
        for n in names - self.bus.keys():
            self.bus[n] = self.hass.bus.async_listen(n, self.custom)
        self.update_services()

    async def subscribe(self, k, t):
        from homeassistant.components import mqtt

        @callback
        def receive(m):
            if m.retain or self.devices.get(k, {}).get("topic") != t:
                return
            try:
                data = json.loads(m.payload) if m.topic == t else {"action": m.payload}
            except ValueError:
                return
            if not isinstance(data, dict):
                return
            if (
                isinstance(data.get("notificationComplete"), str)
                and data["notificationComplete"]
            ):
                self.complete(k, data["notificationComplete"])
            self.press(k, event("mqtt", data))

        @callback
        def reset(*args):
            self.dirty = True
            self.invalidate(k)

        stops = []
        try:
            for suffix in ("", "/action"):
                stops.append(await mqtt.async_subscribe(self.hass, t + suffix, receive))
            stops.append(mqtt.async_subscribe_connection_status(self.hass, reset))
        except BaseException:
            for fn in stops:
                fn()
            raise
        self.subs[k] = (t, stops)

    def invalidate(self, k):
        self.next.pop(k, None)
        for i, (value, _) in self.sent.get(k, {}).items():
            self.sent[k][i] = (value, 0)

    def complete(self, k, which):
        sent = self.sent.get(k, {})
        if which == "CONFIG_BUTTON_DOUBLE_PRESS":
            self.cancel_device(k)
            sent.clear()
        elif which == "ALL_LEDS":
            sent.pop(0, None)
        elif str(which).startswith("LED_") and which[-1].isdigit():
            sent.pop(int(which[-1]), None)
        self.note(f"Completion · {which}")

    @callback
    def native(self, e):
        for k, d in self.devices.items():
            if e.data.get("device_id") == d["id"] and e.event_type.startswith(
                d["proto"] + "_"
            ):
                cmd = e.data.get("command", "")
                if cmd.startswith("led_effect_complete_"):
                    self.complete(k, cmd.removeprefix("led_effect_complete_"))
                self.press(k, event(d["proto"], e.data))

    def press(self, k, g):
        if k not in self.devices or not self.gate.accept(k, g, time.monotonic()):
            return
        self.note(f"{self.devices[k]['name']} · {g}")
        button, gesture = g.split("_")
        if gesture == "release":
            self.stop_hold(k, button)
        for b in self.config(k).get("buttons", []):
            if (
                b["enabled"]
                and b["button"] == button
                and b["gesture"] == gesture
                and self.allowed(b)
            ):
                if b["actions"][0]["kind"] == "vacation":
                    self.spawn(self.toggle(k))
                    return
                if not self.enabled(k):
                    return
                if gesture == "held":
                    self.stop_hold(k, button)
                task = self.spawn(self.execute(k, b))
                if gesture == "held":
                    self.holds[k, button] = task
        for r in self.rules(k, "button"):
            if r["button"] == button and r["gesture"] == gesture:
                self.notify(k, r)

    async def toggle(self, k):
        async with self.lock:
            errors = await self.vacation(k, k not in self.db["vacation"])
            self.note(errors or "Vacation mode toggled")

    def stop_hold(self, k, b):
        job = self.holds.pop((k, b), None)
        if job:
            job.cancel()

    def cancel_device(self, k):
        for key, b in list(self.holds):
            if key == k:
                self.stop_hold(k, b)
        if self.active.pop(k, None):
            self.checkpoint()

    def rules(self, k, kind):
        return (
            r
            for r in self.config(k).get("rules", [])
            if self.enabled(k) and r["enabled"] and r["trigger"] == kind
        )

    @callback
    def custom(self, e):
        for k in self.devices:
            for r in self.rules(k, "event"):
                if r["event"] == e.event_type:
                    self.notify(k, r)

    @callback
    def changed(self, e):
        old, new = e.data.get("old_state"), e.data.get("new_state")
        if not new or (old and new.state == old.state):
            return
        for k, d in self.devices.items():
            if not old or old.state == "unavailable" or new.state == "unavailable":
                if any(
                    self.resources.get(i["ref"], {}).get("entity") == new.entity_id
                    for i in d["hw"].values()
                ):
                    self.dirty = True
                    self.invalidate(k)
            if (
                not old
                or new.state in ("unknown", "unavailable")
                or old.state in ("unknown", "unavailable")
            ):
                continue
            for kind in ("change", "enter", "leave"):
                for r in self.rules(k, kind):
                    s = self.value(r["source"])
                    if not s or s.entity_id != new.entity_id:
                        continue
                    if kind == "change":
                        if not r.get("state") or new.state == r["state"]:
                            self.notify(k, r)
                    elif (
                        new.domain == "zone"
                        and new.state.isdigit()
                        and old.state.isdigit()
                        and (int(new.state) > int(old.state)) == (kind == "enter")
                    ):
                        self.notify(k, r)

    def is_state(self, source, op, val):
        s = self.value(source)
        if not s or s.state in ("unknown", "unavailable"):
            return False
        if op == "is":
            return s.state == val
        if op == "is not":
            return s.state != val
        try:
            return (
                float(s.state) > float(val)
                if op == "above"
                else float(s.state) < float(val)
            )
        except ValueError:
            return False

    def allowed(self, r):
        return all(
            self.is_state(c["source"], c["op"], c["state"])
            for c in r.get("conditions", [])
        )

    def targets(self, refs, domain="light"):
        out = {}
        for r in refs:
            if r.startswith("e:"):
                keys = [r]
            else:
                keys = [
                    k
                    for k, v in self.resources.items()
                    if v["domain"] == domain and r in v.get("included", ())
                ]
            for k in keys:
                s = self.value(k)
                if (
                    s
                    and s.domain == domain
                    and s.state != "unavailable"
                    and (domain != "light" or s.state != "unknown")
                ):
                    out[s.entity_id] = s
        return list(out.values())

    def bulbs(self, refs):
        bulbs = {}

        def add(s, seen):
            if not s or s.entity_id in seen:
                return
            members = s.attributes.get("entity_id")
            if isinstance(members, (list, tuple)) and members:
                for eid in members:
                    add(self.hass.states.get(eid), seen | {s.entity_id})
            else:
                bulbs[s.entity_id] = s

        for s in self.targets(refs):
            add(s, set())
        return list(bulbs.values())

    async def lights(self, k, a):
        states = self.targets(a["targets"])
        check(states, "No available lights")
        kind = a["kind"]
        off = kind == "off" or (
            kind == "toggle" and any(s.state == "on" for s in states)
        )
        if kind in ("step", "hold"):
            pct = intensity(self.bulbs(a["targets"]), a.get("aggregate", "mean"))
            check(pct is not None, "No brightness reported")
            self.play(
                k,
                dict(
                    effect="meter",
                    color="#ffffff",
                    level=80,
                    percent=pct,
                    targets=a["targets"],
                    aggregate=a.get("aggregate", "mean"),
                    seconds=a.get("timeout", 3),
                ),
                LEDS,
                self.cfg["settings"].get("feedback", 70),
                "meter",
            )
        for s in states:
            if not self.enabled(k):
                return
            attrs = s.attributes
            modes = set(attrs.get("supported_color_modes") or []) - {"onoff", "unknown"}
            args = {"entity_id": s.entity_id}
            if kind in ("step", "hold"):
                if not modes:
                    continue
                args["brightness_step_pct"] = a.get("step", 5)
            elif not off and (a.get("fixed") or kind == "apply"):
                if modes and a.get("brightness"):
                    args["brightness_pct"] = a["brightness"]
                if a.get("kelvin") and "color_temp" in modes:
                    args["color_temp_kelvin"] = max(
                        attrs.get("min_color_temp_kelvin") or 1000,
                        min(attrs.get("max_color_temp_kelvin") or 12000, a["kelvin"]),
                    )
                elif a.get("color") and modes & {"hs", "xy", "rgb", "rgbw", "rgbww"}:
                    args["rgb_color"] = list(bytes.fromhex(a["color"][1:]))
                if a.get("effect") and a["effect"] in (attrs.get("effect_list") or []):
                    args["effect"] = a["effect"]
            if (
                a.get("transition")
                and (kind in ("off", "apply") or a.get("fixed"))
                and attrs.get("supported_features", 0) & 32
            ):
                args["transition"] = a["transition"]
            await self.hass.services.async_call(
                "light", "turn_off" if off else "turn_on", args, blocking=True
            )

    async def execute(self, k, b):
        self.note("Executing · " + b["name"])
        hold = []
        for a in b["actions"]:
            kind = a["kind"]
            if not self.enabled(k):
                return
            if kind in ("scene", "automation", "script", "press"):
                domain = "button" if kind == "press" else kind
                ids = [s.entity_id for s in self.targets(a["targets"], domain)]
                check(ids, "No available targets")
                await self.hass.services.async_call(
                    domain,
                    {"button": "press", "automation": "trigger"}.get(domain, "turn_on"),
                    {"entity_id": ids},
                    blocking=True,
                )
            elif kind == "play":
                self.play(
                    k,
                    self.animation(a["animation"]),
                    self.group(k, a),
                    a.get("priority", 60),
                    a["animation"],
                )
            elif kind == "stop":
                self.stop(k, a.get("group"))

            elif kind == "hold":
                hold.append(a)
            else:
                await self.lights(k, a)
        if hold:

            async def dim(a):
                until = time.monotonic() + 12
                while self.enabled(k) and time.monotonic() < until:
                    await self.lights(k, a)
                    await asyncio.sleep(a.get("interval", 0.6))

            async with asyncio.TaskGroup() as group:
                for a in hold:
                    group.create_task(dim(a))
        self.note("Executed · " + b["name"])

    def animation(self, name):
        return (BUILTINS | self.cfg["animations"])[name]

    def group(self, k, r):
        return (
            self.config(k)["groups"][r["group"]]
            if r.get("group")
            else r.get("leds", LEDS)
        )

    def notify(self, k, r):
        if not self.allowed(r):
            return
        a = self.animation(r["animation"]) if r.get("animation") else r["response"]
        for target in self.devices:
            if k == target or (
                r.get("broadcast") and self.config(target).get("global")
            ):
                if self.enabled(target):
                    try:
                        self.play(target, a, self.group(k, r), r["priority"], r["name"])
                    except ValueError as ex:
                        self.note(f"{r['name']} · {ex}")

    def play(self, k, a, indices, priority, name):
        check(self.enabled(k), "Unavailable or suspended")
        check(self.devices[k].get("topic", True), "No verified device topic")
        if a["effect"] == "echo" and not a.get("targets") and a.get("mode") != "scene":
            a = a | self.config(k).get("echo", {})
            check(a.get("targets"), "Choose Color Echo lights in LED Manager")
        self.serial += 1
        self.active.setdefault(k, {})[name, tuple(indices)] = (
            a,
            priority,
            self.serial,
            time.monotonic(),
        )

        if a["effect"] != "meter":
            self.checkpoint()

    def stop(self, k, group=None, name=None):
        for token in list(self.active.get(k, {})):
            if (not name or token[0] == name) and (
                not group or token[1] == tuple(self.config(k)["groups"][group])
            ):
                self.active[k].pop(token)
        self.checkpoint()

    def render(self, a, t, indices):
        refs = a.get("targets", [])
        colors = []
        if a["effect"] == "meter":
            p = intensity(self.bulbs(refs), a["aggregate"])
            if p is None:
                return {}
            a = a | dict(percent=p)
        if a["effect"] == "echo":
            if a.get("mode") == "scene":
                colors = a.get("palette", [])
            elif a.get("mode") == "manual":
                colors = [rgb(self.value(r)) for r in refs]
            else:
                colors = [rgb(s) for s in self.bulbs(refs)]
        # A single native command preserves timing without sending seven frames per step.
        if len(indices) == 7 and a["effect"] in ("scanner", "wiggle"):
            approx = (
                "open_close"
                if a["effect"] == "wiggle"
                else "slow_chase"
                if a.get("speed", 1) < 1
                else "fast_chase"
                if a.get("speed", 1) > 1
                else "chase"
            )
            a = a | dict(effect=approx)
        return frame(a, t, indices, colors)

    def desired(self, k, now, hour):
        if not self.enabled(k):
            return {}
        layers = []
        for i, r in enumerate(self.rules(k, "status")):
            if self.is_state(r["source"], "is", r["state"]) and self.allowed(r):
                a = (
                    self.animation(r["animation"])
                    if r.get("animation")
                    else r["response"]
                )
                if (
                    a["effect"] == "echo"
                    and not a.get("targets")
                    and a.get("mode") != "scene"
                ):
                    a = a | self.config(k).get("echo", {})
                layers.append(
                    (
                        r["priority"],
                        i - 10000,
                        True,
                        self.render(a, now, self.group(k, r)),
                        60,
                    )
                )
        for token, (a, p, seq, start) in list(self.active.get(k, {}).items()):
            t = now - start
            if a["seconds"] and t >= a["seconds"]:
                self.active[k].pop(token)
                continue
            ttl = min(60, max(1, int(a["seconds"] - t + 0.99))) if a["seconds"] else 60
            layers.append((p, seq, False, self.render(a, t, token[1]), ttl))
        s = self.cfg["settings"]
        start = s.get("start", 22)
        end = s.get("end", 7)
        night = (hour - start) % 24 < (end - start) % 24
        return compose(
            layers,
            self.config(k).get("reserved", []),
            s.get("night", 100) if night else 100,
        )

    async def tick(self, k, now, hour):
        d = self.devices[k]
        if not d["online"] or not d.get("topic", True) or now < self.next.get(k, 0):
            return False
        sent = self.sent.setdefault(k, {})
        want = self.desired(k, now, hour)
        changes = list(pending(sent, want, now))
        if not changes:
            return False
        # Clear previous owners first, then rotate dirty pixels to prevent starvation.
        clears = [x for x in changes if x[1] == CLEAR]
        i, v = (
            clears[0]
            if clears
            else min(changes, key=lambda pair: self.written.get((k, pair[0]), 0))
        )
        self.written[k, i] = now
        self.next[k] = now + 3
        await self.hass.services.async_call(*command(d, i, *v), blocking=True)
        if v == CLEAR:
            sent.pop(i, None)
        else:
            sent[i] = (v[:3], now + (45 if v[3] == 60 else v[3] + 0.5))
        self.next[k] = now + (0.6 if d["proto"] == "zwave_js" else 0.32)
        return True

    async def loop(self):
        while not self.closed:
            try:
                now = time.monotonic()
                if self.dirty or now >= self.refresh_at:
                    await self.refresh()
                keys = list(self.devices)
                for k in keys:
                    if await self.tick(k, now, dt_util.now().hour):
                        self.devices[k] = self.devices.pop(k)
                        break
            except Exception as exc:
                self.note(f"Radio · {exc}")
            await asyncio.sleep(0.2)

    async def close(self):
        self.closed = True
        if self.journal is not None:
            await self.journal.async_save(self.snapshot())
        for j in list(self.jobs):
            j.cancel()
        await asyncio.gather(*self.jobs, return_exceptions=True)
        for f in (
            self.listeners
            + list(self.bus.values())
            + [u for _, us in self.subs.values() for u in us]
        ):
            f()
