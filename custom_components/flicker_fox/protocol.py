"""Wire formats. Public pixels are numbered from the bottom, starting at one."""

import colorsys
import hashlib
import json
import math
import re

BAR = [
    "off",
    "solid",
    "fast_blink",
    "slow_blink",
    "pulse",
    "chase",
    "open_close",
    "small_to_big",
    "aurora",
    "slow_falling",
    "medium_falling",
    "fast_falling",
    "slow_rising",
    "medium_rising",
    "fast_rising",
    "medium_blink",
    "slow_chase",
    "fast_chase",
    "fast_siren",
    "slow_siren",
    "clear_effect",
]
PIXEL = BAR[:6] + ["falling", "rising", "aurora", "clear_effect"]
LEDS = list(range(1, 8))
GESTURES = ["single", "release", "held", "double", "triple", "quadruple", "quintuple"]
BUTTONS = ["down", "up", "config"]


def identify(d):
    if "inovelli" not in (d.manufacturer or "").lower():
        return
    match = re.search(
        r"\bVZ[MW]3[01]-SN\b", f"{getattr(d, 'model_id', '')} {d.model}".upper()
    )
    if not match:
        return
    model = match.group()
    ids = sorted(
        (p, v)
        for p, v in d.identifiers
        if p in (["zwave_js"] if model.startswith("VZW") else ["mqtt", "zha"])
    )
    if len(ids) != 1:
        return
    proto, uid = ids[0]
    if proto == "mqtt":
        found = re.search(r"0x[0-9a-f]{16}", uid.lower())
        if not found and "zigbee2mqtt" not in uid.lower():
            return
        uid = found.group() if found else uid
    return dict(
        id=d.id,
        name=d.name_by_user or d.name or model,
        model=model,
        proto=proto,
        uid=uid,
        key=hashlib.sha256(f"{proto}/{uid}/{model}".encode()).hexdigest()[:24],
        firmware=d.sw_version,
    )


def topic(info):
    candidates = set()
    for ent in info["entities"]:
        payload = (ent.get("discovery_data") or {}).get("payload") or {}
        if isinstance(payload, str):
            try:
                payload = json.loads(payload)
            except ValueError:
                continue
        if not isinstance(payload, dict):
            continue
        root = payload.get("~", "")
        for field in ("state_topic", "stat_t", "json_attributes_topic", "json_attr_t"):
            t = payload.get(field, "").replace("~", root)
            if t and not t.endswith(("/availability", "/action")):
                candidates.add(t)
        for field in ("command_topic", "cmd_t"):
            t = payload.get(field, "").replace("~", root)
            if t.endswith("/set"):
                candidates.add(t[:-4])
    if not candidates:
        candidates = {
            s["topic"]
            for e in info["entities"]
            for s in e["subscriptions"]
            if not s["topic"].endswith(("/availability", "/action", "/bridge/state"))
        }
    if not candidates:
        return
    t = min(candidates, key=len)
    if (
        "/" in t
        and not set("#+\0") & set(t)
        and all(x == t or x.startswith(t + "/") for x in candidates)
    ):
        return t


def event(proto, data):
    if proto == "mqtt":
        a = data.get("action")
        if a in [b + "_" + g for b in BUTTONS for g in GESTURES]:
            return a
    if proto == "zha":
        m = re.fullmatch(r"button_([123])_(\w+)", data.get("command", "").lower())
        if m:
            g = {"press": "single", "hold": "held", "quad": "quadruple"}.get(m[2], m[2])
            if g in GESTURES:
                return BUTTONS[int(m[1]) - 1] + "_" + g
    if proto == "zwave_js" and data.get("command_class") == 91:
        k = str(data.get("property_key", "")).lstrip("0")
        v = data.get("value_raw", data.get("value"))
        if isinstance(v, str):
            v = dict(
                zip(
                    ["KeyPressed", "KeyReleased", "KeyHeldDown"]
                    + [f"KeyPressed{x}x" for x in range(2, 6)],
                    range(7),
                )
            ).get(v)
        if k in ("1", "2", "3") and v in range(7):
            return BUTTONS[int(k) - 1] + "_" + GESTURES[v]


def duration(s):
    if not 0 <= s <= 134 * 3600:
        raise ValueError("Use 0 for indefinite or up to 134 hours")
    return (
        255
        if not s
        else math.ceil(s)
        if s <= 60
        else 60 + math.ceil(s / 60)
        if s <= 3600
        else 120 + math.ceil(s / 3600)
    )


def hue(color):
    if not re.fullmatch("#[0-9a-fA-F]{6}", color):
        raise ValueError("Choose a color")
    h, s, _ = colorsys.rgb_to_hsv(*bytes.fromhex(color[1:]))
    return 255 if s < 0.12 else min(254, round(h * 255))


def command(d, index, effect, color, level, seconds):
    choices = PIXEL if index else BAR
    if index not in range(8) or effect not in choices or not 0 <= level <= 100:
        raise ValueError("Unsupported LED command")
    # An off notification masks the underlying default. Clearing exposes it.
    if round(level) == 0 and effect != "clear_effect":
        effect = "off"
    values = dict(
        effect=effect, color=hue(color), level=round(level), duration=duration(seconds)
    )
    if d["proto"] == "mqtt":
        if index:
            values["led"] = str(index)
        return (
            "mqtt",
            "publish",
            dict(
                topic=d["topic"] + "/set",
                retain=False,
                payload=json.dumps(
                    {"individual_led_effect" if index else "led_effect": values}
                ),
            ),
        )
    values["effect"] = 255 if effect == "clear_effect" else choices.index(effect)
    if d["proto"] == "zha":
        params = {"led_" + k: v for k, v in values.items()}
        if index:
            params["led_number"] = index - 1
        return (
            "zha",
            "issue_zigbee_cluster_command",
            dict(
                ieee=d["uid"],
                endpoint_id=1,
                cluster_id=64561,
                cluster_type="in",
                command=3 if index else 1,
                command_type="server",
                manufacturer=4655,
                params=params,
            ),
        )
    return (
        "zwave_js",
        "bulk_set_partial_config_parameters",
        dict(
            device_id=d["id"],
            parameter=59 + 5 * index if index else 99,
            value={
                hex(255 << (8 * i)): values[k]
                for i, k in enumerate(["duration", "level", "color", "effect"])
            },
        ),
    )


class Dedup:
    def __init__(self):
        self.last = {}

    def accept(self, key, gesture, now, retained=False):
        if retained or not gesture:
            return False
        old = self.last.get(key)
        if old and old[0] == gesture and now - old[1] < 0.18:
            return False
        self.last[key] = (gesture, now)
        return True
