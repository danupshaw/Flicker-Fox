"""Flicker Fox · local Inovelli management."""

from pathlib import Path

import time
import voluptuous as vol
from homeassistant.components import frontend, panel_custom
from homeassistant.components import websocket_api as ws
from homeassistant.components.http import StaticPathConfig
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import service
from homeassistant.helpers.storage import Store

from .effects import BUILTINS
from .engine import Engine
from .protocol import BAR, LEDS, PIXEL
from .schema import (
    EMPTY,
    check,
    effect,
    pixels,
    revision,
    validate,
    history,
    archive,
    bound,
)

DOMAIN = "flicker_fox"
URL = "/flicker_fox_static/0.3.0/panel.js"
SERVICES = ("play_animation", "stop_animation")


def register(e):
    def describe():
        def select(options, multiple=False):
            return {"select": dict(options=options, multiple=multiple, mode="dropdown")}

        switches = [dict(value=k, label=d["name"]) for k, d in e.devices.items()]
        groups = sorted(
            {n for s in e.cfg["switches"].values() for n in s.get("groups", {})}
        )
        for svc in SERVICES:
            play = svc == SERVICES[0]
            fields = {
                "switches": dict(
                    name="Switches", required=True, selector=select(switches, True)
                ),
                "animation": dict(
                    name="Animation",
                    required=play,
                    selector=select(
                        [
                            dict(value=k, label=v.get("title", k))
                            for k, v in (BUILTINS | e.cfg["animations"]).items()
                        ]
                    ),
                ),
            }
            if groups:
                fields["group"] = dict(name="LED group", selector=select(groups))
            if play:
                fields["color"] = dict(name="Color", selector={"color_rgb": {}})
                for key, low, high, step in (
                    ("priority", 0, 100, 1),
                    ("level", 0, 100, 1),
                    ("speed", 0.25, 4, 0.25),
                    ("seconds", 0, 482400, 1),
                ):
                    fields[key] = dict(
                        name=key.title(),
                        selector={
                            "number": dict(min=low, max=high, step=step, mode="box")
                        },
                    )
            service.async_set_service_schema(
                e.hass,
                DOMAIN,
                svc,
                dict(
                    name=svc.replace("_", " ").capitalize(),
                    description="Use saved animations on selected Inovelli switches. Omit group for the bar.",
                    fields=fields,
                ),
            )

    async def handle(call):
        data = dict(call.data)
        targets = data.pop("switches")
        group = data.pop("group", None)
        name = data.pop("animation", None)
        try:
            check(targets, "Select switches")
            if "color" in data:
                data["color"] = "#%02x%02x%02x" % tuple(data["color"])
            priority = data.pop("priority", 60)
            for k in targets:
                check(e.enabled(k), "Switch unavailable")
                if group:
                    check(group in e.config(k).get("groups", {}), "Missing group")
            for k in targets:
                if call.service == "stop_animation":
                    e.stop(k, group, name)
                else:
                    a = e.animation(name) | data
                    if "speed" in data:
                        variable = a["effect"] in (
                            "colors",
                            "northern_lights",
                            "fill_down",
                            "fill_up",
                            "sequence",
                        ) or (a["effect"] == "echo" and a.get("mode") == "rotate")
                        check(
                            variable
                            or (
                                a["effect"] == "scanner"
                                and data["speed"] in (0.5, 1, 2)
                            ),
                            "This preset has fixed or discrete timing. Omit speed or save a firmware rate in Animation Studio.",
                        )
                    if "color" in data:
                        check(
                            a["effect"] not in ("echo", "sequence", "aurora", "off"),
                            "Edit this preset’s colors in Animation Studio.",
                        )
                    effect(a)
                    e.play(
                        k,
                        a,
                        e.group(k, dict(group=group, animation=name)),
                        priority,
                        name,
                    )
        except (ValueError, KeyError, TypeError) as exc:
            raise HomeAssistantError(str(exc)) from exc

    for svc in SERVICES:
        schema = {vol.Required("switches"): [str], vol.Optional("group"): str}
        if svc == "play_animation":
            schema.update(
                {
                    vol.Required("animation"): str,
                    vol.Optional("color"): vol.All(
                        [vol.All(int, vol.Range(min=0, max=255))],
                        vol.Length(min=3, max=3),
                    ),
                }
            )
            for k, low, high in [
                ("speed", 0.25, 4),
                ("seconds", 0, 482400),
                ("priority", 0, 100),
                ("level", 0, 100),
            ]:
                schema[vol.Optional(k)] = vol.All(
                    vol.Coerce(float), vol.Range(min=low, max=high)
                )
        else:
            schema[vol.Optional("animation")] = str
        service.async_register_admin_service(
            e.hass, DOMAIN, svc, handle, vol.Schema(schema)
        )
    e.update_services = describe
    describe()


def local_due(value, zone):
    from datetime import datetime
    from zoneinfo import ZoneInfo

    wall = datetime.fromisoformat(value)
    check(wall.tzinfo is None, "Enter a Home Assistant local time")
    tz = ZoneInfo(zone)
    times = {wall.replace(tzinfo=tz, fold=f).timestamp() for f in (0, 1)}
    times = {
        t for t in times if datetime.fromtimestamp(t, tz).replace(tzinfo=None) == wall
    }
    check(
        len(times) == 1,
        "This local time is skipped or repeated by daylight saving. Choose another time.",
    )
    return times.pop()


async def operation(e, p):
    op = p["op"]
    if op == "get":
        return dict(
            config=e.cfg,
            revision=e.db["revision"],
            vacation=e.db["vacation"],
            backups=len(e.db["backups"]),
            history=history(e.db),
            schedule=e.db.get("schedule", {}),
            traffic=e.traffic,
            last_led=e.last_led,
            zone=e.hass.config.time_zone,
            completed=e.db.get("completed", {}),
            resources=e.resources,
            devices={k: e.describe(v) for k, v in e.devices.items()},
            builtins=BUILTINS,
            bar=BAR[:-1],
            pixel=PIXEL[:-1],
            log=list(e.log),
        )
    check(
        e.db["revision"] == p["revision"],
        "Configuration changed elsewhere. Reload before saving.",
    )
    if op in ("download_backup", "delete_backup"):
        i = p["index"]
        check(
            0 <= i < len(e.db["backups"]) and history(e.db)[i]["at"] == p["at"],
            "Backups changed. Refresh first.",
        )
        if op == "download_backup":
            return e.db["backups"][i]
        check(p.get("confirmed") is True, "Confirm deletion")
        e.db["history"] = history(e.db)
        e.db["backups"].pop(i)
        e.db["history"].pop(i)
        await e.store.async_save(e.db)
        return history(e.db)
    if op in ("save", "rollback"):
        if op == "rollback" and "at" in p:
            check(
                history(e.db)[p["index"]]["at"] == p["at"],
                "Backup changed. Refresh first.",
            )
        new = p["config"] if op == "save" else e.db["backups"][p.get("index", 0)]
        for k, s in new["switches"].items():
            if k in e.devices:
                check(e.devices[k]["model"] == s["model"], "Model mismatch")
        try:
            db = revision(
                e.db,
                new,
                "Rollback"
                if op == "rollback"
                else "Imported configuration"
                if p.get("imported")
                else "Configuration saved",
            )
        except ValueError as err:
            msg = str(err)
            for key, d in e.devices.items():
                msg = msg.replace("switches " + key, "Switch " + d["name"])
            raise ValueError(msg) from err
        if any(
            a["kind"] == "vacation"
            for s in new["switches"].values()
            for b in s["buttons"]
            if b["enabled"]
            for a in b["actions"]
        ):
            check(p.get("confirmed") is True, "Confirm the electrical shortcut")
        await e.store.async_save(db)
        for k in e.devices:
            if e.config(k) != new["switches"].get(k, {}):
                e.cancel_device(k)
        e.db = db
        e.checkpoint()
        e.wire()
        return {"revision": db["revision"]}
    if op == "validate":
        validate(p["config"])
        return True
    if op in ("hardware", "vacation", "keep"):
        check(p.get("confirmed") is True, "Review electrical changes")
        result = {}
        if op == "hardware":
            from copy import deepcopy

            snapshot = deepcopy(e.cfg)
            for key in p["keys"]:
                d = e.describe(e.devices[key])
                s = snapshot["switches"].setdefault(
                    key,
                    dict(
                        model=d["model"],
                        buttons=[],
                        rules=[],
                        groups={},
                        reserved=[],
                        **{"global": False},
                    ),
                )
                s["hardware"] = {
                    n: i["value"]
                    for n, i in d["hw"].items()
                    if i["writable"] and i["value"] not in ("unknown", "unavailable")
                }
            archive(e.db, snapshot, "Physical settings reviewed")
            await e.store.async_save(e.db)
        due = p.get("due")
        if p.get("local"):
            due = local_due(p["local"], e.hass.config.time_zone)
        if due is not None:
            check(
                type(due) in (float, int) and time.time() < due < 32503680000,
                "Choose a future restoration time",
            )
        for k in p["keys"]:
            try:
                if op == "hardware":
                    check(e.enabled(k), "Suspended")
                    result[k] = await e.hardware(k, p["changes"])
                else:
                    result[k] = await e.vacation(
                        k, p.get("enable", False), op == "keep", due
                    )
            except Exception as exc:
                result[k] = [str(exc)]
        return result
    k = p["key"]
    check(e.enabled(k), "Unavailable or suspended")
    if op == "preview":
        a = p["animation"]
        if a.get("effect") == "individual":
            from .protocol import hue

            check(len(a["pixels"]) == 7, "Seven LED positions required")
            for x in a["pixels"]:
                hue(x["color"])
                bound(x["level"], 0, 100)
                check(type(x["on"]) is bool)
            bound(a["seconds"], 1, 120)
        else:
            effect(a)
        leds = p.get("leds", LEDS)
        pixels(leds)
        check(leds, "Select at least one LED")
        e.stop(k, name="\x00test")
        e.play(
            k,
            a | {"seconds": min(120, a["seconds"] or 10)},
            leds,
            85,
            "\x00test",
        )
    elif op == "stop":
        e.stop(k, name="\x00test")
    elif op == "restore_display":
        e.stop(k, name="\x00test")
        e.meters.pop(k, None)
    elif op == "test":
        b = e.config(k)["buttons"][p["index"]]
        check(
            not any(a["kind"] == "vacation" for a in b["actions"]),
            "Use Guest Mode to test electrical changes",
        )
        check(e.allowed(b), "Conditions not met")
        e.spawn(e.execute(k, b))
    else:
        raise ValueError("Unknown request")
    return True


@ws.websocket_command(
    {vol.Required("type"): "flicker_fox/manage", vol.Required("payload"): dict}
)
@ws.require_admin
@ws.async_response
async def manage(hass, connection, msg):
    try:
        e = hass.data[DOMAIN]
        async with e.lock:
            result = await operation(e, msg["payload"])
        connection.send_result(msg["id"], result)
    except Exception as exc:
        connection.send_error(msg["id"], "invalid_request", str(exc))


async def async_setup_entry(hass, entry):
    store = Store(hass, 1, DOMAIN)
    db = await store.async_load()
    if db is None:
        db = dict(config=EMPTY, revision=0, backups=[], vacation={})
    validate(db["config"])
    if db.get("format", 1) < 3:
        if db["revision"] or db["config"] != EMPTY:
            archive(db, db["config"], "Before 0.3.0 upgrade")
        db["format"] = 3
        await store.async_save(db)
    if not hass.data.get(DOMAIN + "_registered"):
        await hass.http.async_register_static_paths(
            [
                StaticPathConfig(URL, str(Path(__file__).with_name("panel.js")), False),
                StaticPathConfig(
                    URL.replace("panel.js", "icon.png"),
                    str(Path(__file__).with_name("brand") / "icon.png"),
                    True,
                ),
            ]
        )
        ws.async_register_command(hass, manage)
        hass.data[DOMAIN + "_registered"] = True
    await panel_custom.async_register_panel(
        hass,
        "flicker-fox",
        "flicker-fox-panel",
        sidebar_title="Flicker Fox",
        sidebar_icon="mdi:light-switch",
        module_url=URL,
        require_admin=True,
    )
    e = hass.data[DOMAIN] = Engine(hass, store, db)
    e.journal = Store(hass, 1, DOMAIN + ".overlays")
    e.resume(await e.journal.async_load())
    register(e)
    e.setup()
    return True


async def async_unload_entry(hass, entry):
    await hass.data.pop(DOMAIN).close()
    for svc in SERVICES:
        hass.services.async_remove(DOMAIN, svc)
    frontend.async_remove_panel(hass, "flicker-fox")
    return True
