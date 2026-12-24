"""Portable configuration. No arbitrary service data, credentials or MQTT topics."""

import json
import time
import re
from copy import deepcopy

from .controls import CONTROLS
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
    "led",
    "local",
    "stop",
    "press",
    "vacation",
    "service",
]
TRIGGERS = ["status", "change", "event", "button", "enter", "leave"]


BUTTON_FIELDS = "name enabled button gesture conditions actions"
CONDITION_FIELDS = "source state op name"
ACTION_FIELDS = "kind targets legacyTargets fixed brightness color kelvin transition effect step interval animation group priority timeout aggregate name leds response feedback indicator rate overrides nativeMove onlyOn service parameters"
RULE_FIELDS = "name enabled leds group trigger source state event button gesture conditions animation overrides response priority broadcast"
METER_FIELDS = "mode targets indicator timeout aggregate color"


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


AGGREGATE_REF = re.compile(r"(?:area|floor|label|device):[\w.-]+")


def migrate_action_targets(data):
    """Preserve old assignments, moving aggregate references out of dispatch data."""
    config = deepcopy(data)
    if not isinstance(config, dict):
        return config
    for section in ("switches", "profiles"):
        switches = config.get(section)
        if not isinstance(switches, dict):
            continue
        for switch_data in switches.values():
            if not isinstance(switch_data, dict) or not isinstance(
                switch_data.get("buttons"), list
            ):
                continue
            for assignment in switch_data["buttons"]:
                if not isinstance(assignment, dict) or not isinstance(
                    assignment.get("actions"), list
                ):
                    continue
                for action_data in assignment["actions"]:
                    if not isinstance(action_data, dict) or not isinstance(
                        action_data.get("targets"), list
                    ):
                        continue
                    targets = action_data["targets"]
                    legacy = [
                        ref
                        for ref in targets
                        if isinstance(ref, str) and AGGREGATE_REF.fullmatch(ref)
                    ]
                    if legacy:
                        blocked = action_data.get("legacyTargets", [])
                        check(isinstance(blocked, list), "Invalid previous targets")
                        action_data["legacyTargets"] = list(
                            dict.fromkeys([*blocked, *legacy])
                        )
                        action_data["targets"] = [
                            ref for ref in targets if ref not in legacy
                        ]
    return config


def ids(items, *, entities_only=False):
    check(isinstance(items, list) and len(items) <= 256)
    for index, item in enumerate(items, 1):
        check(
            isinstance(item, str)
            and re.fullmatch(r"(?:e|area|floor|label|device):[\w.-]+", item),
            f"Target {index} is missing or invalid. Choose a resource or remove this target.",
        )
        check(
            not entities_only or item.startswith("e:"),
            f"Target {index} must be one Home Assistant entity. Choose the entity by its ID.",
        )


def pixels(items):
    check(
        isinstance(items, list)
        and all(type(i) == int and i in LEDS for i in items)
        and len(items) == len(set(items)),
        "Choose distinct LEDs",
    )


def effect(x):
    fields(
        x,
        "effect level seconds speed color frames mode targets palette title repeat shades segments variant",
    )
    if "variant" in x:
        family = x["effect"].split("_")[-1]
        variant = x["variant"]
        check(
            family in ("chase", "rising", "falling", "blink", "siren")
            and variant in ("slow", "medium", "fast")
            and not (family == "siren" and variant == "medium"),
            "Choose a supported firmware speed",
        )
    if "title" in x:
        label(x["title"])
    if "segments" in x:
        pixels(x["segments"])
        check(x["segments"], "Select at least one default segment")
    if "repeat" in x:
        check(type(x["repeat"]) is bool)
    if "shades" in x:
        check(len(x["shades"]) == 6)
        for color in x["shades"]:
            hue(color)
    check(
        x["effect"]
        in BAR
        + PIXEL
        + [
            "scanner",
            "wiggle",
            "colors",
            "echo",
            "sequence",
            "northern_lights",
            "fill_up",
            "fill_down",
        ]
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
        fields(f, "leds color level time effect")
        bound(f.get("time", 0.5), 0.25, 300)
        check(f.get("effect", "solid") in PIXEL[:-1], "Choose a supported frame effect")
        pixels(f["leds"])
        hue(f["color"])
        bound(f["level"], 0, 100)


def button(r):
    check(r.get("button") in BUTTONS and r.get("gesture") in GESTURES)


def condition(r):
    label(r["name"])
    check(type(r["enabled"]) is bool)
    for ci, c in enumerate(r.get("conditions", []), 1):
        fields(c, CONDITION_FIELDS)
        if c.get("name"):
            label(c["name"])
        try:
            ids([c.get("source")])
        except ValueError as exc:
            raise ValueError(f"Condition {ci} · select an entity or zone") from exc
        label(c["state"])
        check(c["op"] in ("is", "is not", "above", "below"))


def service_action(a):
    name = a.get("service")
    check(
        isinstance(name, str) and name in CONTROLS,
        "Choose a supported Home Assistant action",
    )
    spec = CONTROLS[name]["parameters"]
    parameters = a.get("parameters", {})
    check(
        isinstance(parameters, dict) and parameters.keys() == spec.keys(),
        "Provide the action’s supported parameters",
    )
    for key, (kind, *limits) in spec.items():
        value = parameters[key]
        if kind == "option":
            label(value)
        elif kind == "boolean":
            check(type(value) is bool, f"{key} must be true or false")
        else:
            bound(value, *limits)
            if kind == "integer":
                check(type(value) is int, f"{key} must be an integer")


def switch(s, library):
    fields(s, "buttons rules groups reserved global model hardware echo meter")
    m = s.get("meter", {})
    fields(m, METER_FIELDS)
    check(m.get("mode", "button") in ("any", "button", "off", "automation"))
    ids(m.get("targets", []))
    check(
        m.get("mode") != "any" or m.get("targets"),
        "Select lights for the brightness meter",
    )
    bound(m.get("indicator", 80), 0, 100)
    bound(m.get("timeout", 3), 1, 60)
    check(m.get("aggregate", "mean") in ("first", "mean", "min", "max"))
    hue(m.get("color", "#ffffff"))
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
        fields(b, BUTTON_FIELDS)
        button(b)
        condition(b)
        if b["enabled"]:
            pair = b["button"], b["gesture"]
            check(pair not in seen, "Combine actions for duplicate gestures")
            seen.add(pair)
        check(b["actions"], "Add an action")
        for ai, a in enumerate(b["actions"], 1):
            fields(
                a,
                ACTION_FIELDS,
            )
            if a.get("name"):
                label(a["name"])
            k = a["kind"]
            if "leds" in a:
                pixels(a["leds"])
                check(a["leds"] or a.get("group"), "Select at least one LED")
            if k == "led":
                effect(a["response"])
            if k == "play" and a.get("animation") in library:
                fields(a.get("overrides", {}), "color seconds level speed variant")
                effect(library[a["animation"]] | a.get("overrides", {}))
            check(type(a.get("nativeMove", False)) is bool)
            if "rate" in a:
                bound(a["rate"], 1, 100)
            bound(a.get("indicator", 80), 0, 100)
            check(type(a.get("feedback", True)) is bool)
            check(k in ACTIONS)
            if k == "service":
                service_action(a)
            if "onlyOn" in a:
                check(k in ("step", "hold") and type(a["onlyOn"]) is bool)
                check(
                    not (a["onlyOn"] and a.get("nativeMove")),
                    "Onboard dimming cannot filter off lights",
                )
            check(type(a.get("fixed", False)) is bool)
            check(a.get("step", 1) != 0, "Step cannot be zero")
            try:
                ids(a.get("targets", []), entities_only=True)
                legacy = a.get("legacyTargets", [])
                ids(legacy)
                check(
                    all(AGGREGATE_REF.fullmatch(ref) for ref in legacy),
                    "Invalid previous aggregate target",
                )
            except ValueError as exc:
                raise ValueError(f"Action {ai} · {a.get('name', k)} · {exc}") from exc
            if k not in ("play", "stop", "vacation", "led", "local"):
                check(
                    a.get("targets") or a.get("legacyTargets"),
                    f"Action {ai} · {a.get('name', k)} · choose a target",
                )
            if k == "vacation":
                check(
                    len(b["actions"]) == 1
                    and b["gesture"] in ("triple", "quadruple", "quintuple"),
                    "Use a dedicated triple, quadruple or quintuple tap for Guest Mode",
                )
            if k == "hold":
                check(b["gesture"] == "held", "Dimming requires Held")
            if k == "play":
                check(a.get("animation") in library, "Choose an existing animation")
            if a.get("group"):
                check(a["group"] in groups, "Choose an existing LED group")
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
            RULE_FIELDS,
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
            try:
                ids([r.get("source")])
            except ValueError as exc:
                raise ValueError("Select a notification source") from exc
        if r["trigger"] == "status" or r.get("state"):
            label(r["state"])
        check("response" in r, "Missing response")
        check(type(r.get("broadcast", False)) is bool)
        if r.get("animation"):
            check(r["animation"] in library, "Unknown animation")
            fields(r.get("overrides", {}), "color level seconds speed variant")
            effect(library[r["animation"]] | r.get("overrides", {}))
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
    fields(data["settings"], "start end night feedback retention")
    retention(data)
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
    labels = set()
    for name, a in (BUILTINS | data["animations"]).items():
        title = a.get("title", name)
        label(title)
        check(title not in labels, "Duplicate animation name · " + title)
        labels.add(title)
    for name, a in data["animations"].items():
        label(name)
        if name in BUILTINS and BUILTINS[name]["effect"] not in (
            "colors",
            "sequence",
            "echo",
            "northern_lights",
            "fill_up",
            "fill_down",
        ):
            check(
                a.get("effect") == BUILTINS[name]["effect"],
                "Firmware effect type is fixed",
            )
        try:
            effect(a)
        except (ValueError, TypeError, KeyError) as err:
            raise ValueError(f"Animation {name} · {err}") from err
    for section in ("profiles", "switches"):
        for name, s in data[section].items():
            label(name)
            try:
                library = BUILTINS | data["animations"]
                for item in ("buttons", "rules"):
                    for i, r in enumerate(s.get(item, []), 1):
                        try:
                            switch(s | {"buttons": [], "rules": [], item: [r]}, library)
                        except (ValueError, TypeError, KeyError) as ex:
                            raise ValueError(
                                f"{item} {i} · {r.get('name', 'unnamed')} · {ex}"
                            ) from ex
                switch(s, library)
            except (ValueError, KeyError, TypeError) as err:
                raise ValueError(f"{section} {name} · {err}") from err
    return deepcopy(data)


def retention(cfg):
    n = cfg["settings"].get("retention", 5)
    check(type(n) is int and 1 <= n <= 20, "Retain between 1 and 20 backups")
    return n


def archive(db, snapshot, reason):
    count = retention(db["config"])
    db["history"] = ([{"at": time.time(), "reason": reason}] + history(db))[:count]
    db["backups"] = ([deepcopy(snapshot)] + db.get("backups", []))[:count]


def history(db):
    return [
        *db.get("history", []),
        *[
            {"at": None, "reason": "Before upgrade"}
            for _ in range(len(db.get("backups", [])) - len(db.get("history", [])))
        ],
    ]


def revision(current, new, reason="Configuration saved"):
    db = current | {"config": validate(new), "revision": current["revision"] + 1}
    archive(db, current["config"], reason)
    return db


def exchange_contract():
    """Contract delivered to the prompt generator from the backend validator."""
    return dict(
        schema=1,
        format="flicker-fox-automation",
        actions=ACTIONS,
        permitted_fields=dict(
            assignment=BUTTON_FIELDS.split(),
            condition=CONDITION_FIELDS.split(),
            action=[
                field for field in ACTION_FIELDS.split() if field != "legacyTargets"
            ],
            rule=RULE_FIELDS.split(),
            meter=METER_FIELDS.split(),
        ),
        controls=CONTROLS,
        buttons=BUTTONS,
        gestures=GESTURES,
        triggers=TRIGGERS,
        condition_operators=["is", "is not", "above", "below"],
        led_effects=BAR[:-1],
        individual_effects=PIXEL[:-1],
        action_target_prefixes=["e:"],
        reference_prefixes=["e:", "device:", "area:", "floor:", "label:"],
        envelope_fields=[
            "format",
            "schema",
            "model",
            "buttons",
            "rules",
            "groups",
            "animations",
            "references",
            "meter",
        ],
    )


def validate_exchange(data, model, library):
    fields(data, "format schema model buttons rules groups animations references meter")
    check(
        data.get("format") == "flicker-fox-automation"
        and type(data.get("schema")) is int
        and data["schema"] == 1,
        "Expected Flicker Fox automation schema version 1",
    )
    check(
        data.get("model") in (None, model),
        "Automation requires a different switch model",
    )
    check(
        len(json.dumps(data, allow_nan=False)) < 750000, "Automation file is too large"
    )
    check(
        isinstance(data.get("references", {}), dict), "Invalid reference descriptions"
    )
    for key, reference in data.get("references", {}).items():
        ids([key])
        fields(reference, "name domain")
        label(reference["name"])
        label(reference["domain"])
    source = dict(model=model, reserved=[], global_=False)
    source["global"] = source.pop("global_")
    source.update(
        buttons=data.get("buttons", []),
        rules=data.get("rules", []),
        groups=data.get("groups", {}),
    )
    if "meter" in data:
        source["meter"] = data["meter"]
    source = validate(
        migrate_action_targets(
            EMPTY
            | {
                "switches": {"import": source},
                "animations": library | data.get("animations", {}),
            }
        )
    )["switches"]["import"]
    check(
        bool(source["buttons"] or source["rules"]),
        "Include at least one assignment or notification",
    )
    return deepcopy(data) | (
        {"buttons": source["buttons"]} if "buttons" in data else {}
    )
