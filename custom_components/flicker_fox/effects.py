"""Compile household state, feedback and temporary overlays to bounded frames."""

import colorsys
from statistics import mean

from .protocol import PIXEL

BUILTINS = {}
for name, effect, color, seconds in [
    ("KITT Scanner", "scanner", "#ff0000", 12),
    ("Welcome Wiggle", "wiggle", "#ff8200", 3),
    ("Color Echo", "echo", "#ffffff", 6),
    ("Celebration", "colors", "#ff00bc", 10),
    ("Heartbeat", "pulse", "#ff1248", 8),
    ("Aurora", "aurora", "#16ffbb", 12),
    ("Lighthouse", "slow_blink", "#ffffff", 12),
    ("Red Alert", "fast_blink", "#ff0000", 10),
    ("Blue Alert", "fast_blink", "#0044ff", 10),
    ("Warp Drive", "fast_rising", "#4200ff", 8),
    ("Power Up", "medium_rising", "#00ff99", 4),
    ("Power Down", "medium_falling", "#ff4400", 4),
    ("Goodbye", "slow_falling", "#aa33ff", 5),
    ("All Secure", "solid", "#00ff55", 5),
]:
    BUILTINS[name] = dict(
        effect=effect, color=color, seconds=seconds, level=70, speed=1
    )


def intensity(states, method):
    levels = [
        0 if s.state == "off" else s.attributes["brightness"] / 2.55
        for s in states
        if s.state in ("on", "off")
        and s.attributes.get("supported_color_modes")
        and set(s.attributes["supported_color_modes"]) - {"onoff", "unknown"}
        and (
            s.state == "off" or isinstance(s.attributes.get("brightness"), (int, float))
        )
    ]
    return (
        {"mean": mean, "min": min, "max": max, "first": lambda a: a[0]}[method](levels)
        if levels
        else None
    )


def rgb(state):
    if not state or state.state != "on":
        return None
    a = state.attributes
    if a.get("color_temp_kelvin") and a.get("color_mode") == "color_temp":
        k = a["color_temp_kelvin"]
        return "#ffab50" if k < 3300 else "#bddfff" if k > 5400 else "#ffffff"
    if a.get("rgb_color"):
        return "#%02x%02x%02x" % tuple(a["rgb_color"])
    if a.get("hs_color"):
        h, s = a["hs_color"]
        return "#%02x%02x%02x" % tuple(
            round(v * 255) for v in colorsys.hsv_to_rgb(h / 360, s / 100, 1)
        )
    return "#ffffff"


def palette(colors, mode, step=0, count=7):
    if mode == "manual":
        return (colors + [None] * count)[:count]
    colors = [c for c in colors if c]
    if not colors:
        return [None] * count
    if mode == "blend":
        colors = [
            "#%02x%02x%02x"
            % tuple(
                round(mean(v)) for v in zip(*(bytes.fromhex(c[1:]) for c in colors))
            )
        ]
    if mode == "first":
        colors = colors[:1]
    return [
        colors[
            i * len(colors) // count
            if mode == "spread"
            else (i + step) % len(colors)
            if mode == "rotate"
            else i % len(colors)
        ]
        for i in range(count)
    ]


def frame(a, t, indices, colors):
    effect = a["effect"]
    c = a["color"]
    level = a["level"]
    step = int(t * a.get("speed", 1) * 2)
    if effect == "sequence":
        frames = a["frames"]
        f = frames[step % len(frames)]
        return {
            i: ("solid", f["color"], level * f["level"] / 100)
            for i in indices
            if i in f["leds"]
        }
    if effect == "echo":
        values = palette(colors, a.get("mode", "spread"), step // 5, len(indices))
        return {i: ("solid", v, level) for i, v in zip(indices, values) if v}
    if effect == "scanner":
        n = max(1, len(indices) - 1)
        pos = lambda k: n - abs(k % (2 * n) - n)
        return {
            i: (
                "solid",
                c,
                level
                * (
                    1
                    if j == pos(step)
                    else 0.32
                    if j == pos(step - 1)
                    else 0.08
                    if j == pos(step - 2)
                    else 0
                ),
            )
            for j, i in enumerate(indices)
        }
    if effect == "wiggle":
        return {
            i: ("solid", c, level if (j + step) % 2 else level * 0.1)
            for j, i in enumerate(indices)
        }
    if effect == "colors":
        c = ["#ff1166", "#00ee77", "#0066ff", c][step % 4]
        effect = "solid"
    if effect == "meter":
        return {
            i: (
                "solid",
                c,
                level * min(1, max(0, a["percent"] * len(indices) / 100 - j)),
            )
            for j, i in enumerate(indices)
        }
    return {i: (effect, c, level) for i in indices}


def compose(layers, reserved, night=100):
    """Higher priority wins. A persistent layer may own reserved pixels."""
    out = {}
    for priority, order, persistent, values, ttl in sorted(layers, key=lambda x: x[:2]):
        for i, (e, c, l) in values.items():
            if i in reserved and not persistent and priority < 90:
                continue
            out[i] = (e, c, round(l * night / 100), ttl)
    if len(out) == 7 and len(set(out.values())) == 1:
        return {0: out[1]}
    return {
        i: (e if e in PIXEL else "pulse", c, l, t) for i, (e, c, l, t) in out.items()
    }


CLEAR = ("clear_effect", "#ffffff", 0, 1)


def pending(sent, want, now):
    """Clear only owned segments. Recompute between commands instead of queueing."""
    for i in sent.keys() - want.keys():
        yield i, CLEAR
    for i, value in want.items():
        if i not in sent or sent[i][0] != value[:3] or now >= sent[i][1]:
            yield i, value
