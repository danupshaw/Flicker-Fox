"""Local rule execution. No frontend connection is required."""

import asyncio
import colorsys
import json
import time
from collections import deque
from datetime import timedelta
from homeassistant.helpers.event import async_track_time_interval

from homeassistant.core import callback
from homeassistant.util import dt as dt_util

from .controls import CONTROLS, available, compatible
from .effects import BUILTINS, CLEAR, compose, frame, intensity, meter, pending, rgb
from .inventory import Hardware, group_members, scan
from .protocol import LEDS, Dedup, command, event
from .schema import check, ids, service_action


class TargetError(ValueError):
    """An entity action could not safely resolve its targets."""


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
        self.meters = {}
        self.last_led = {}
        self.metrics = {}
        self.traffic = {}
        self.fills = {}
        self.guest_job = None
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
            "owned": {
                k: [i for i, (_, expiry) in items.items() if expiry == float("inf")]
                for k, items in self.sent.items()
                if items
            },
            "layers": [
                (key, name, indices, a, p, seq, start + offset)
                for key, layers in self.active.items()
                for (name, indices), (a, p, seq, start) in layers.items()
                if name != "\x00test"
            ],
        }

    def resume(self, saved):
        if not saved or saved.get("revision") != self.db["revision"]:
            return
        # Reconcile only indefinite firmware effects we actually owned.
        for k, indices in saved.get("owned", {}).items():
            self.sent[k] = {i: (None, 0) for i in indices}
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
        self.listeners.append(
            async_track_time_interval(
                self.hass, self.check_guest, timedelta(seconds=10)
            )
        )
        self.spawn(self.loop())

    @callback
    def check_guest(self, _now=None):
        if (
            self.hass.is_running
            and not self.closed
            and self.db.get("schedule")
            and (not self.guest_job or self.guest_job.done())
        ):
            self.guest_job = self.spawn(self.reconcile())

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
            self.fills.pop(key, None)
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
                if b["actions"][0]["kind"] == "vacation" and not b["actions"][0].get(
                    "legacyTargets"
                ):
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
            self.note(errors or "Guest mode toggled")

    def stop_hold(self, k, b):
        job = self.holds.pop((k, b), None)
        if job:
            job.cancel()

    def cancel_device(self, k):
        for key, b in list(self.holds):
            if key == k:
                self.stop_hold(k, b)
        self.meters.pop(k, None)
        self.fills.pop(k, None)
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
        if (
            old
            and new
            and new.domain == "light"
            and (
                new.state != old.state
                or new.attributes.get("brightness") != old.attributes.get("brightness")
            )
        ):
            now = time.monotonic()
            for m in self.meters.values():
                if now < m["until"] or m["busy"]:
                    if new.entity_id in m["members"]:
                        m["until"] = now + m["linger"]
                        m["reported"] = now
            if new.state in ("on", "off"):
                for key in self.devices:
                    config = self.config(key).get("meter", {})
                    if config.get("mode") != "any" or not self.enabled(key):
                        continue
                    active = self.meters.get(key)
                    if active and active["busy"]:
                        continue
                    refs = config["targets"]
                    targets = self.bulbs(refs)
                    if not any(
                        s.entity_id == new.entity_id
                        for s in targets + self.observed_lights(refs)
                    ):
                        continue
                    if intensity(targets, config.get("aggregate", "mean")) is None:
                        continue
                    self.report_meter(key, config)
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

    def observed_lights(self, refs):
        """Resolve observational inputs for the brightness meter and Color Echo."""
        out = {}
        for r in refs:
            if r.startswith("e:"):
                keys = [r]
            else:
                keys = [
                    k
                    for k, v in self.resources.items()
                    if v["domain"] == "light" and r in v.get("included", ())
                ]
            for k in keys:
                s = self.value(k)
                if (
                    s
                    and s.domain == "light"
                    and s.state not in ("unavailable", "unknown")
                ):
                    out[s.entity_id] = s
        return list(out.values())

    def action_targets(self, refs, domain=None, *, power=False):
        """Verify every reference before dispatching any command for this action."""
        try:
            ids(refs, entities_only=True)
        except ValueError as err:
            raise TargetError(str(err)) from err
        if not refs:
            raise TargetError("Choose at least one entity target")
        resolved = {}
        for key in dict.fromkeys(refs):
            resource = self.resources.get(key, {})
            state = self.value(key)
            if not state or (domain and state.domain != domain):
                raise TargetError("An entity target is missing or incompatible")
            if not available(state):
                raise TargetError(f"{state.entity_id} is unavailable")
            if power:
                entry = self.entry(key)
                category = entry.entity_category if entry else resource.get("category")
                if category in ("config", "diagnostic"):
                    raise TargetError(
                        f"{state.entity_id} is a configuration or diagnostic entity"
                    )
            resolved[state.entity_id] = state
        return list(resolved.values())

    def still_selected(self, entity_id, refs):
        # A registry rename can occur while earlier service calls are in flight.
        return any(
            (state := self.value(ref)) and state.entity_id == entity_id for ref in refs
        )

    def check_service(self, name, states, parameters):
        spec = CONTROLS.get(name)
        domain, service = name.split(".")
        if (
            not spec
            or not self.hass.services.has_service(domain, service)
            or not all(compatible(state, spec, parameters) for state in states)
        ):
            raise TargetError(
                f"{name} is unavailable or incompatible with a selected entity"
            )

    def bulbs(self, refs):
        bulbs = {}

        def add(s, seen):
            if not s or s.entity_id in seen:
                return
            members = group_members(s)
            if members:
                for eid in members:
                    if isinstance(eid, str):
                        add(self.hass.states.get(eid), seen | {s.entity_id})
            else:
                bulbs[s.entity_id] = s

        for s in self.observed_lights(refs):
            add(s, set())
        return list(bulbs.values())

    def dimmable_lights(self, refs, only_on=False, *, strict=True):
        """Use the selected light entities themselves, including native groups."""
        try:
            states = self.action_targets(refs, "light", power=True)
        except TargetError:
            if strict:
                raise
            return []
        if strict:
            self.check_service("light.turn_on", states, {})
        groups = {v.get("entity") for v in self.resources.values() if v.get("group")}
        eligible = []
        for state in states:
            if only_on and (
                state.state != "on"
                or state.entity_id in groups
                or group_members(state) is not None
                or state.attributes.get("is_hue_group")
            ):
                continue
            if not (
                set(state.attributes.get("supported_color_modes") or [])
                - {"onoff", "unknown"}
                or isinstance(state.attributes.get("brightness"), (int, float))
            ):
                if strict:
                    raise TargetError(f"{state.entity_id} does not support brightness")
                return []
            eligible.append(state)
        return eligible

    async def adjust(self, k, action, meter_state=None):
        only_on = action.get("onlyOn", False)
        states = self.dimmable_lights(action["targets"], only_on)
        if not states:
            return
        if meter_state is None:
            meter_state = self.begin_meter(k, action)
        if meter_state:
            meter_state["until"] = time.monotonic() + meter_state["linger"]
        step = action.get("step", 5)
        held = action["kind"] == "hold"
        if held and "rate" in action:
            step = (1 if step > 0 else -1) * max(1, round(action["rate"] * 0.5))
        slots = asyncio.Semaphore(4)

        async def dispatch(entity_id):
            async with slots:
                current = self.hass.states.get(entity_id)
                if (
                    not self.enabled(k)
                    or not current
                    or current.state not in ("on", "off")
                    or not self.still_selected(entity_id, action["targets"])
                ):
                    return
                if only_on and current.state != "on":
                    return
                params = {"entity_id": entity_id, "brightness_step_pct": step}
                if held and current.attributes.get("supported_features", 0) & 32:
                    params["transition"] = min(0.45, action.get("interval", 0.5) * 0.85)
                try:
                    async with asyncio.timeout(4):
                        await self.hass.services.async_call(
                            "light", "turn_on", params, blocking=True
                        )
                except Exception as err:
                    self.note(
                        f"Brightness failed for {current.name}: {type(err).__name__}"
                    )

        async with asyncio.TaskGroup() as group:
            for state in states:
                group.create_task(dispatch(state.entity_id))

    async def basic_control(self, key, action):
        """Preflight every explicit target before making any power calls."""
        kind = action["kind"]
        name = {"on": "turn_on", "off": "turn_off", "toggle": "toggle"}[kind]
        batches = {}
        for state in self.action_targets(action["targets"], power=True):
            batches.setdefault(state.domain, []).append(state)
        for domain, states in batches.items():
            service = (
                self.light_power_service(kind, states) if domain == "light" else name
            )
            self.check_service(f"{domain}.{service}", states, {})
        for domain, states in batches.items():
            if domain == "light":
                await self.lights(key, action, states=states)
            elif self.enabled(key):
                if not all(
                    self.still_selected(state.entity_id, action["targets"])
                    for state in states
                ):
                    raise TargetError("A selected entity changed before dispatch")
                await self.hass.services.async_call(
                    domain,
                    name,
                    {"entity_id": [state.entity_id for state in states]},
                    blocking=True,
                )

    async def control(self, a):
        service_action(a)
        name = a["service"]
        domain, service = name.split(".")
        parameters = a.get("parameters", {})
        selected = self.action_targets(
            a["targets"], domain, power=service in ("turn_on", "turn_off", "toggle")
        )
        self.check_service(name, selected, parameters)
        await self.hass.services.async_call(
            domain,
            service,
            {"entity_id": [s.entity_id for s in selected], **parameters},
            blocking=True,
        )

    def report_meter(self, k, a, native=False):
        current = self.meters.get(k)
        if current and current["busy"]:
            return
        # Keep a single owner per switch. Repeated observations update the same sample.
        now = time.monotonic()
        if current and current["targets"] == a["targets"] and now < current["until"]:
            current["until"] = now + current["linger"]
            current["reported"] = now
            if native:
                current.update(
                    level=a["indicator"],
                    color=a["color"],
                    priority=a["priority"],
                    aggregate=a["aggregate"],
                    linger=a["timeout"],
                    until=now + a["timeout"],
                )
            return
        self.begin_meter(k, a, native=native)

    def begin_meter(self, k, a, held=False, native=False):
        start = time.monotonic()
        settings = self.config(k).get("meter", {})
        a = (
            a
            if native
            else a
            | {
                name: settings[name]
                for name in ("aggregate", "indicator", "timeout")
                if name in settings
            }
        )
        if settings.get("mode") == "off" or not a.get("feedback", True):
            self.meters.pop(k, None)
            return None
        only_on = a.get("onlyOn", False)
        adjusting = a.get("kind") in ("step", "hold")
        states = (
            self.dimmable_lights(a["targets"], only_on, strict=False)
            if adjusting
            else self.bulbs(a["targets"])
        )
        if adjusting and not states:
            return None
        agg = a.get("aggregate", "mean")
        pct = intensity(states, agg)
        linger = a.get("timeout", 3)
        m = self.meters[k] = dict(
            targets=a["targets"],
            aggregate=agg,
            only_on=only_on,
            adjusting=adjusting,
            level=a.get("indicator", 80),
            color=(a if native else settings).get("color", "#ffffff"),
            priority=a.get("priority", self.cfg["settings"].get("feedback", 70)),
            started=start,
            reported=start,
            pending={},
            base=None,
            last=pct,
            linger=linger,
            until=time.monotonic() + linger,
            drain=time.monotonic() + linger + 8,
            busy=held,
            members={s.entity_id for s in states},
        )
        self.metrics[k] = dict(
            read_ms=round((time.monotonic() - start) * 1000, 2),
            commands=0,
            suppressed=0,
            superseded=0,
            outstanding=0,
        )
        return m

    @staticmethod
    def light_power_service(kind, states):
        return (
            "turn_off"
            if kind == "off"
            or (kind == "toggle" and any(s.state == "on" for s in states))
            else "turn_on"
        )

    async def lights(self, k, a, progress=None, *, states=None):
        kind = a["kind"]
        if kind in ("step", "hold"):
            await self.adjust(k, a, progress)
            return
        if states is None:
            states = self.action_targets(a["targets"], "light", power=True)
        service = self.light_power_service(kind, states)
        self.check_service(f"light.{service}", states, {})
        off = service == "turn_off"
        for s in states:
            if not self.enabled(k):
                return
            if not self.still_selected(s.entity_id, a["targets"]):
                raise TargetError("A selected entity changed before dispatch")
            attrs = s.attributes
            modes = set(attrs.get("supported_color_modes") or []) - {"onoff", "unknown"}
            args = {"entity_id": s.entity_id}
            if not off and (a.get("fixed") or kind == "apply"):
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
            await self.hass.services.async_call("light", service, args, blocking=True)

    def native_endpoint(self, action):
        targets = action.get("targets", [])
        if len(targets) != 1 or action.get("onlyOn"):
            return None
        key = targets[0]
        try:
            state = self.action_targets(targets, "light", power=True)[0]
        except TargetError:
            return None
        if state.state != "on" or not (
            set(state.attributes.get("supported_color_modes") or [])
            - {"onoff", "unknown"}
        ):
            return None
        return next(
            (
                device
                for device in self.devices.values()
                if device["proto"] == "mqtt"
                and device["model"] in ("VZM30-SN", "VZM31-SN")
                and device.get("topic")
                and any(
                    row["domain"] == "light" and row["ref"] == key
                    for row in device["hw"].values()
                )
            ),
            None,
        )

    async def native_hold(self, a):
        # Only explicitly selected Z2M dimmer endpoints, never the event source by default.
        endpoint = self.native_endpoint(a)
        check(
            endpoint,
            "Native movement requires an on, dimmable Inovelli Zigbee2MQTT endpoint",
        )

        async def move(rate):
            current = self.devices.get(endpoint["key"], endpoint)
            if current.get("topic"):
                await self.hass.services.async_call(
                    "mqtt",
                    "publish",
                    dict(
                        topic=current["topic"] + "/set",
                        retain=False,
                        payload=json.dumps({"brightness_move": rate}),
                    ),
                    blocking=True,
                )

        speed = max(1, min(254, round(a.get("rate", 30) * 2.54)))
        try:
            await move(speed if a.get("step", 5) > 0 else -speed)
            await asyncio.sleep(12)
        finally:
            await move(0)

    async def execute(self, k, b):
        self.note("Executing · " + b["name"])
        hold = []
        for a in b["actions"]:
            kind = a["kind"]
            if not self.enabled(k):
                return
            if a.get("legacyTargets"):
                self.note("Action paused · review previous aggregate targets")
                continue
            if kind == "hold":
                hold.append(a)
                continue
            try:
                await self.execute_action(k, b, a)
            except TargetError as err:
                self.note(f"Action skipped · {err}")
        if hold:

            async def dim(a):
                until = time.monotonic() + 12
                progress = None
                try:
                    if a.get("nativeMove") and self.native_endpoint(a):
                        progress = self.begin_meter(k, a, True)
                        await self.native_hold(a)
                        return
                    progress = self.begin_meter(k, a, True)
                    async with asyncio.timeout(12):
                        while self.enabled(k) and time.monotonic() < until:
                            await self.lights(k, a, progress)
                            await asyncio.sleep(
                                0.5 if "rate" in a else a.get("interval", 0.6)
                            )
                except TimeoutError:
                    self.note("Hold safety cutoff")
                except TargetError as err:
                    self.note(f"Action skipped · {err}")
                finally:
                    if progress:
                        progress["busy"] = False
                        progress["until"] = time.monotonic() + progress["linger"]

            async with asyncio.TaskGroup() as group:
                for a in hold:
                    group.create_task(dim(a))
        self.note("Executed · " + b["name"])

    async def execute_action(self, k, assignment, action):
        kind = action["kind"]
        if kind == "service":
            await self.control(action)
        elif kind in ("scene", "automation", "script", "press"):
            domain = "button" if kind == "press" else kind
            service = {"button": "press", "automation": "trigger"}.get(
                domain, "turn_on"
            )
            states = self.action_targets(
                action["targets"], domain, power=service == "turn_on"
            )
            self.check_service(f"{domain}.{service}", states, {})
            await self.hass.services.async_call(
                domain,
                service,
                {"entity_id": [state.entity_id for state in states]},
                blocking=True,
            )
        elif kind in ("led", "play"):
            playing = kind == "play"
            name = action["animation"] if playing else "button · " + assignment["name"]
            response = (
                (self.animation(name) | action.get("overrides", {}))
                if playing
                else action["response"]
            )
            self.play(
                k, response, self.group(k, action), action.get("priority", 60), name
            )
        elif kind == "stop":
            self.stop(k, action.get("group"))
        elif kind in ("on", "off", "toggle") and not action.get("fixed"):
            await self.basic_control(k, action)
        elif kind in ("on", "off", "toggle", "apply", "step"):
            await self.lights(k, action)

    def animation(self, name):
        return (BUILTINS | self.cfg["animations"])[name]

    def group(self, k, r):
        return (
            self.config(k)["groups"][r["group"]]
            if r.get("group")
            else r.get(
                "leds",
                self.animation(r["animation"]).get("segments", LEDS)
                if r.get("animation")
                else LEDS,
            )
        )

    def notify(self, k, r):
        if not self.allowed(r):
            return
        a = (
            (self.animation(r["animation"]) | r.get("overrides", {}))
            if r.get("animation")
            else r["response"]
        )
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

        if name != "\x00test":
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
        if len(indices) == 7 and a.get("variant"):
            family = a["effect"].split("_")[-1]
            prefix = a["variant"]
            a = a | dict(
                effect="chase"
                if family == "chase" and prefix == "medium"
                else prefix + "_" + family
            )
        return frame(a, t, indices, colors)

    def display_snapshot(self, k):
        """Preview available readback and successful dispatches without radio polling."""
        if k not in self.devices or not self.devices[k]["online"]:
            return []
        now = time.monotonic()
        device = self.devices[k]
        effects = [
            {
                "index": i,
                "effect": value[0],
                "color": value[1],
                "level": value[2],
                "remaining": max(0, round(end - now, 2))
                if end != float("inf")
                else None,
                "source": "commanded",
            }
            for i, (value, end) in self.sent.get(k, {}).items()
            if value and end > now
        ]
        # On Blue Zigbee2MQTT, these are reported firmware defaults, not pixel readback.
        if device["proto"] != "mqtt" or not device["model"].startswith("VZM"):
            return effects
        outputs = [
            self.value(row["ref"])
            for row in device["hw"].values()
            if row["domain"] == "light"
        ]
        states = {s.state for s in outputs if s and s.state in ("on", "off")}
        if len(states) != 1:
            return effects
        state = states.pop()

        def numeric(name):
            row = device["hw"].get(name + "when" + state)
            if row and (value := self.value(row["ref"])):
                try:
                    return int(value.state)
                except ValueError:
                    pass
            return None

        base_color, base_level = numeric("ledcolor"), numeric("ledintensity")
        for index in LEDS:
            if any(x["index"] in (0, index) for x in effects):
                continue
            color, level = (
                numeric(f"defaultled{index}color"),
                numeric(f"defaultled{index}intensity"),
            )
            color = base_color if color in (None, 255) else color
            level = base_level if level in (None, 101) else level
            if (
                color is None
                or level is None
                or not 0 <= color <= 255
                or not 0 <= level <= 100
            ):
                continue
            rgb = colorsys.hsv_to_rgb(color / 255, 1, 1) if color != 255 else (1, 1, 1)
            effects.append(
                dict(
                    index=index,
                    effect="solid",
                    color="#%02x%02x%02x" % tuple(round(c * 255) for c in rgb),
                    level=level,
                    remaining=None,
                    source="reported_defaults",
                )
            )
        return effects

    def desired(self, k, now, hour):
        if not self.enabled(k):
            return {}
        layers = []
        fill = None
        segmented = False
        m = self.meters.get(k)
        if m:
            if not m["busy"] and now >= m["until"]:
                self.meters.pop(k, None)
            else:
                states = (
                    self.dimmable_lights(
                        m["targets"], m.get("only_on", False), strict=False
                    )
                    if m.get("adjusting")
                    else self.bulbs(m["targets"])
                )
                m["members"] = {s.entity_id for s in states}
                pct = intensity(states, m["aggregate"])
                if pct != m["last"]:
                    m["last"] = pct
                    m["until"] = now + m["linger"]
                if pct is not None:
                    segmented = True
                    layers.append(
                        (
                            m["priority"],
                            self.serial + 1,
                            False,
                            meter(pct, m["level"], m["color"]),
                            20,
                        )
                    )
        for i, r in enumerate(self.rules(k, "status")):
            if self.is_state(r["source"], "is", r["state"]) and self.allowed(r):
                a = (
                    (self.animation(r["animation"]) | r.get("overrides", {}))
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
                        0,
                    )
                )
        for token, (a, p, seq, start) in list(self.active.get(k, {}).items()):
            t = now - start
            if a["seconds"] and t >= a["seconds"]:
                self.active[k].pop(token)
                continue
            ttl = max(1, int(a["seconds"] - t + 0.999)) if a["seconds"] else 0
            if a["effect"] in (
                "fill_up",
                "fill_down",
                "individual",
                "colors",
                "northern_lights",
            ):
                segmented = True
            if a["effect"] in ("fill_up", "fill_down") and len(token[1]) == 7:
                fill = (seq, a, t, ttl, p)
            layers.append((p, seq, False, self.render(a, t, token[1]), ttl))
        s = self.cfg["settings"]
        start = s.get("start", 22)
        end = s.get("end", 7)
        night = (hour - start) % 24 < (end - start) % 24
        # A bar fill starts with one uniform base. Hold each boundary until
        # its radio write completes. Higher priority owners can preempt any step.
        if (
            fill
            and not self.config(k).get("reserved")
            and (fill[4], fill[0]) == max((v[0], v[1]) for v in layers)
        ):
            seq, a, t, ttl, _ = fill
            state = self.fills.get(k)
            if not state or state[0] != seq:
                self.fills[k] = state = (seq, 0, now)
            _, count, at = state
            sent = self.sent.get(k, {})
            direction = a["effect"] == "fill_up"
            prev = count if direction else 8 - count
            if (
                count < 7
                and (prev in sent if count else 0 in sent)
                and now - at >= 0.65 / a.get("speed", 1)
            ):
                count += 1
                self.fills[k] = (seq, count, now)
            level = round(a["level"] * (s.get("night", 100) if night else 100) / 100)
            base = ("solid", a["color"], 0 if direction else level, ttl)
            return {
                0: base,
                **{
                    j + 1 if direction else 7 - j: (
                        "solid",
                        a["color"],
                        level if direction else 0,
                        ttl,
                    )
                    for j in range(count)
                },
            }
        self.fills.pop(k, None)
        if segmented and layers:
            priority, _, persistent, values, _ = max(layers, key=lambda x: x[:2])
            if (
                len(values) == 7
                and len(set(values.values())) == 1
                and values[1][0] != "solid"
                and (persistent or priority >= 90 or not self.config(k).get("reserved"))
            ):
                segmented = False
        result = compose(
            layers,
            self.config(k).get("reserved", []),
            s.get("night", 100) if night else 100,
            segmented,
        )

        if m and k in self.meters:
            # Never cover a competing owner or a reserved segment with our base.
            m["exclusive"] = (
                len(result) == 7
                and not self.config(k).get("reserved")
                and layers
                and max(layers, key=lambda x: x[:2])[1] == self.serial + 1
                and m["last"] is not None
            )
        if m and segmented and result:
            # The first packet shows the measured boundary. Avoid a white bottom-up chase.
            edge = max((i for i, v in result.items() if v[2] > 0), default=1)
            order = [edge, 1, 7, 3, 5, 2, 6, 4]
            return {i: result[i] for i in order if i in result}
        return result

    async def tick(self, k, now, hour):
        d = self.devices[k]
        if not d["online"] or not d.get("topic", True) or now < self.next.get(k, 0):
            return False
        sent = self.sent.setdefault(k, {})
        want = self.desired(k, now, hour)
        m = self.meters.get(k)
        if m and m.get("exclusive"):
            # Keep the background stable during small changes. A large jump can
            # justify replacing it even after clearing obsolete exceptions.
            high = max(v[2] for v in want.values())
            preferred = (
                high if high and sum(v[2] == high for v in want.values()) > 3 else 0
            )

            def plan(level):
                base = ("solid", m["color"], level, 20)
                return {0: base, **{i: v for i, v in want.items() if v != base}}

            if m["base"] is None:
                m["base"] = preferred
            elif m["base"] != preferred:
                old = list(pending(sent, plan(m["base"]), now))
                new = list(pending(sent, plan(preferred), now))
                if len(new) + 1 < len(old):
                    m["base"] = preferred
            want = plan(m["base"])
        elif m:
            m["base"] = None
        for index, (_, expiry) in list(sent.items()):
            if 0 < expiry <= now:
                sent.pop(index)
        # A newly owned timed effect must not inherit an indefinite expiry.
        for i, target in want.items():
            if i in sent and (sent[i][1] == float("inf")) != (target[3] == 0):
                sent[i] = (sent[i][0], 0)
        changes = list(pending(sent, want, now))
        if m:
            stats = self.metrics[k]
            outstanding = dict(changes)
            stats["superseded"] += sum(
                outstanding.get(i) != v for i, v in m["pending"].items()
            )
            m["pending"] = outstanding
            stats["outstanding"] = len(outstanding)
            stats["suppressed"] += len(want) - sum(i in want for i in outstanding)
        if not changes:
            return False
        # Clear previous owners first, then rotate dirty pixels to prevent starvation.
        clears = [x for x in changes if x[1] == CLEAR]
        i, v = (
            clears[0]
            if clears
            else min(changes, key=lambda pair: self.written.get((k, pair[0]), 0))
        )
        m = self.meters.get(k)
        if m and not clears:
            # Drain stale upper segments first when falling. Always reconcile
            # from current state before dispatch, never replay a queued frame.
            stale = [
                (j, vv)
                for j, vv in changes
                if j and vv[2] == 0 and j in sent and sent[j][0] and sent[j][0][2] > 0
            ]
            if stale:
                i, v = max(stale)
        if m and m.get("exclusive") and 0 in m["pending"]:
            i, v = 0, want[0]
        self.written[k, i] = now
        self.next[k] = now + 3
        await self.hass.services.async_call(*command(d, i, *v), blocking=True)
        was_static = sent.get(i, (None, 0))[1] == float("inf")
        if v == CLEAR:
            sent.pop(i, None)
        else:
            from .protocol import duration

            encoded = duration(v[3])
            lifetime = (
                float("inf")
                if encoded == 255
                else (encoded - 120) * 3600
                if encoded > 120
                else (encoded - 60) * 60
                if encoded > 60
                else encoded
            )
            sent[i] = (v[:3], now + lifetime)
        if was_static != (sent.get(i, (None, 0))[1] == float("inf")):
            self.checkpoint()
        if m and self.meters.get(k) is m:
            stats["commands"] += 1
            stats["outstanding"] -= 1
            m["pending"].pop(i, None)
            if "dispatch" in m:
                stats["gap_ms"] = round(1000 * (now - m["dispatch"]))
            m["dispatch"] = now
            stats["report_to_dispatch_ms"] = max(0, round(1000 * (now - m["reported"])))
            if not stats["outstanding"]:
                stats.setdefault(
                    "initial_ms", max(0, round(1000 * (now - m["started"])))
                )
                stats["convergence_ms"] = stats["report_to_dispatch_ms"]
        if m and v != CLEAR and v[3] == 20:
            # A short requested linger must not expire before the first full
            # sample reaches the bar. Never prolong an unrelated notification.
            m["until"] = max(m["until"], min(now + m["linger"], m["drain"]))
        self.last_led[k] = dict(
            segment=i,
            effect="off" if v[2] == 0 and v != CLEAR else v[0],
            level=v[2],
            seconds=v[3],
            brightness=self.meters.get(k, {}).get("last"),
        )
        self.traffic[k] = self.traffic.get(k, 0) + 1
        self.next[k] = now + (0.6 if d["proto"] == "zwave_js" else 0.32)
        return True

    async def loop(self):
        while not self.closed:
            try:
                now = time.monotonic()
                if self.dirty or now >= self.refresh_at:
                    await self.refresh()
                    self.check_guest()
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
