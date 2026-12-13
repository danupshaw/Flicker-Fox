"""Portable configuration. No arbitrary service data, credentials or MQTT topics."""

import json
import re
from copy import deepcopy

from .effects import BUILTINS
from .protocol import BAR, BUTTONS, GESTURES, LEDS, PIXEL, duration, hue

EMPTY = dict(switches={}, settings={}, theme={}, profiles={}, animations={})
MODES = ["first", "blend", "spread", "repeat", "rotate", "manual", "scene"]
ACTIONS = [
    "on",
    "off",
    "toggle",
    "apply",
    "step",
    "hold",
    "scene",
    "script",
    "automation",
    "play",
    "stop",
    "press",
    "vacation",
]
TRIGGERS = ["status", "change", "event", "button", "enter", "leave"]


def check(ok, msg="Invalid configuration"):
    if not ok:
        raise ValueError(msg)


def fields(x, names):
    check(
        isinstance(x, dict) and not x.keys() - set(names.split()), "Unexpected fields"
    )


def label(s):
    check(
        isinstance(s, str)
        and 0 < len(s) <= 100
        and s not in ("__proto__", "constructor", "prototype")
        and not re.search(r"[\x00-\x1f]", s),
        "Invalid name",
    )


def bound(x, lo, hi):
    check(type(x) in (int, float) and lo <= x <= hi, f"Expected {lo}–{hi}")


def ids(items):
    check(isinstance(items, list) and len(items) <= 256)
    for item in items:
        check(
            isinstance(item, str)
            and re.fullmatch(r"(?:e|area|floor|label|device):[\w.-]+", item),
            "Invalid reference",
        )


def pixels(items):
    check(
        isinstance(items, list)
        and all(type(i) == int and i in LEDS for i in items)
        and len(items) == len(set(items)),
        "Choose distinct LEDs",
    )


def effect(x):
    fields(x, "effect level seconds speed color frames mode targets palette")
    check(
        x["effect"] in BAR + PIXEL + ["scanner", "wiggle", "colors", "echo", "sequence"]
        and x["effect"] != "clear_effect"
    )
    hue(x["color"])
    bound(x["level"], 0, 100)
    bound(x.get("speed", 1), 0.25, 4)
    bound(x["seconds"], 0, 482400)
    duration(x["seconds"])
    ids(x.get("targets", []))
    if x.get("mode") == "manual":
        check(len(x.get("targets", [])) <= 7, "Choose at most seven manual targets")
    check(x.get("mode", "spread") in MODES)
    for c in x.get("palette", []):
        hue(c)
    if x["effect"] == "sequence":
        check(0 < len(x["frames"]) <= 128, "Add a frame")
    for f in x.get("frames", []):
        fields(f, "leds color level")
        pixels(f["leds"])
        hue(f["color"])
        bound(f["level"], 0, 100)


def button(r):
    check(r.get("button") in BUTTONS and r.get("gesture") in GESTURES)


def condition(r):
    label(r["name"])
    check(type(r["enabled"]) is bool)
    for c in r.get("conditions", []):
        fields(c, "source state op")
        ids([c["source"]])
        label(c["state"])
        check(c["op"] in ("is", "is not", "above", "below"))


def switch(s, library):
    fields(s, "buttons rules groups reserved global model hardware echo")
    check(
        all(isinstance(s.get(key), list) for key in ("buttons", "rules", "reserved"))
        and isinstance(s.get("groups"), dict),
        "Incomplete device",
    )
    check(type(s.get("global")) is bool)
    check(isinstance(s.get("hardware", {}), dict))
    check(s.get("model") in ("VZM30-SN", "VZM31-SN", "VZW30-SN", "VZW31-SN"))
    ids(s.get("echo", {}).get("targets", []))
    fields(s.get("echo", {}), "targets")
    pixels(s.get("reserved", []))
    for k, v in s.get("hardware", {}).items():
        label(k)
        check(type(v) in (str, int, float))
        if isinstance(v, str):
            label(v)
    groups = s.get("groups", {})
    for k, v in groups.items():
        label(k)
        pixels(v)
        check(v and k != "Bar")
    seen = set()
    for b in s.get("buttons", []):
        fields(b, "name enabled button gesture conditions actions")
        button(b)
        condition(b)
        if b["enabled"]:
            pair = b["button"], b["gesture"]
            check(pair not in seen, "Combine actions for duplicate gestures")
            seen.add(pair)
        check(b["actions"], "Add an action")
        for a in b["actions"]:
            fields(
                a,
                "kind targets fixed brightness color kelvin transition effect step interval animation group priority timeout aggregate",
            )
            k = a["kind"]
            check(k in ACTIONS)
            check(type(a.get("fixed", False)) is bool)
            check(a.get("step", 1) != 0, "Step cannot be zero")
            ids(a.get("targets", []))
            if k not in ("play", "stop", "vacation"):
                check(a.get("targets"), "Choose a target")
            if k == "vacation":
                check(
                    len(b["actions"]) == 1
                    and b["gesture"] in ("triple", "quadruple", "quintuple"),
                    "Use a dedicated triple, quadruple or quintuple tap for Vacation Mode",
                )
            if k == "hold":
                check(b["gesture"] == "held", "Dimming requires Held")
            if k == "play":
                check(a["animation"] in library, "Unknown animation")
            if a.get("group"):
                check(a["group"] in groups)
            if a.get("color"):
                hue(a["color"])
            if a.get("effect"):
                label(a["effect"])
            check(a.get("aggregate", "mean") in ("mean", "min", "max", "first"))
            for key, lo, hi in [
                ("brightness", 1, 100),
                ("kelvin", 1000, 12000),
                ("transition", 0, 600),
                ("step", -100, 100),
                ("interval", 0.3, 3),
                ("priority", 0, 100),
                ("timeout", 1, 60),
            ]:
                if key in a:
                    bound(a[key], lo, hi)
    for r in s.get("rules", []):
        fields(
            r,
            "name enabled leds group trigger source state event button gesture conditions animation response priority broadcast",
        )
        condition(r)
        pixels(r["leds"])
        bound(r["priority"], 0, 100)
        if r.get("group"):
            check(r["group"] in groups, "Unknown group")
        else:
            check(r["leds"], "Choose LEDs")
        check(r["trigger"] in TRIGGERS)
        if r["trigger"] == "button":
            button(r)
        elif r["trigger"] == "event":
            check(
                re.fullmatch("[a-z0-9_]+", r["event"])
                and r["event"] not in ("state_changed", "call_service", "*")
            )
        else:
            ids([r["source"]])
        if r["trigger"] == "status" or r.get("state"):
            label(r["state"])
        check("response" in r, "Missing response")
        check(type(r.get("broadcast", False)) is bool)
        if r.get("animation"):
            check(r["animation"] in library, "Unknown animation")
        if "response" in r:
            effect(r["response"])
        check(r.get("animation") or r.get("response"))
        if not r.get("animation"):
            e = r["response"]["effect"]
            if len(groups.get(r.get("group"), r["leds"])) < 7:
                check(e not in set(BAR) - set(PIXEL), "Select a single LED effect")
            else:
                check(e not in set(PIXEL) - set(BAR))


def validate(data):
    fields(data, "switches animations profiles theme settings")
    check(all(type(v) is dict for v in data.values()))
    check(
        data.keys() == EMPTY.keys() and len(json.dumps(data, allow_nan=False)) < 1500000
    )
    fields(data["settings"], "start end night feedback")
    for k, v in data["settings"].items():
        bound(v, 0, 23 if k in ("start", "end") else 100)
    fields(data["theme"], "primary control light dark")
    for k, v in data["theme"].items():
        check(
            v
            in (
                ["light", "dark"]
                if k == "primary"
                else ["primary", "ha"]
                if k == "control"
                else ["coastal", "sand", "forest", "indigo"]
            )
        )
    for name, a in data["animations"].items():
        label(name)
        check(name not in BUILTINS, "Choose a new name")
        effect(a)
    for section in ("profiles", "switches"):
        for name, s in data[section].items():
            label(name)
            switch(s, BUILTINS | data["animations"])
    return deepcopy(data)


def revision(current, new):
    return {
        "config": validate(new),
        "backups": ([current["config"]] + current.get("backups", []))[:5],
        "revision": current["revision"] + 1,
        "vacation": current.get("vacation", {}),
    }
