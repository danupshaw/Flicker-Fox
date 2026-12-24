"""Typed entity actions shared by the editor, validator, and executor."""


# This catalog deliberately excludes actions with executable templates, arbitrary
# target payloads, credentials, alarm codes, or unbounded service data.
def action(domain, feature=0, **parameters):
    return {"domain": domain, "feature": feature, "parameters": parameters}


CONTROLS = {}
for domain in ("light", "switch", "input_boolean", "automation", "humidifier", "siren"):
    for name in ("turn_on", "turn_off", "toggle"):
        CONTROLS[f"{domain}.{name}"] = action(domain)

for name, feature in {"turn_on": 32, "turn_off": 16, "toggle": 0}.items():
    CONTROLS[f"fan.{name}"] = action("fan", feature)
CONTROLS.update(
    {
        "fan.set_percentage": action("fan", 1, percentage=["integer", 0, 100]),
        "fan.oscillate": action("fan", 2, oscillating=["boolean"]),
        "fan.set_preset_mode": action("fan", 8, preset_mode=["option", "preset_modes"]),
        "media_player.media_play": action("media_player", 16384),
        "media_player.media_pause": action("media_player", 1),
        "media_player.media_stop": action("media_player", 4096),
        "media_player.volume_set": action(
            "media_player", 4, volume_level=["number", 0, 1]
        ),
        "media_player.volume_mute": action(
            "media_player", 8, is_volume_muted=["boolean"]
        ),
        "media_player.select_source": action(
            "media_player", 2048, source=["option", "source_list"]
        ),
        "cover.open_cover": action("cover", 1),
        "cover.close_cover": action("cover", 2),
        "cover.stop_cover": action("cover", 8),
        "cover.set_cover_position": action("cover", 4, position=["integer", 0, 100]),
        "lock.lock": action("lock"),
        "lock.unlock": action("lock"),
        "climate.set_temperature": action(
            "climate", 1, temperature=["number", -100, 250]
        ),
        "climate.set_hvac_mode": action(
            "climate", 0, hvac_mode=["option", "hvac_modes"]
        ),
        "scene.turn_on": action("scene"),
        "script.turn_on": action("script"),
        "automation.trigger": action("automation"),
        "button.press": action("button"),
        "input_button.press": action("input_button"),
        "select.select_option": action("select", 0, option=["option", "options"]),
        "input_select.select_option": action(
            "input_select", 0, option=["option", "options"]
        ),
        "number.set_value": action("number", 0, value=["number", -1e9, 1e9]),
        "input_number.set_value": action(
            "input_number", 0, value=["number", -1e9, 1e9]
        ),
        "vacuum.start": action("vacuum", 8192),
        "vacuum.return_to_base": action("vacuum", 16),
    }
)


def available(state):
    # These entities can report no state until their first activation.
    return state.state != "unavailable" and (
        state.state != "unknown" or state.domain in ("scene", "button", "input_button")
    )


def supports(state, spec):
    return bool(
        state
        and state.domain == spec["domain"]
        and available(state)
        and (
            not spec["feature"]
            or state.attributes.get("supported_features", 0) & spec["feature"]
        )
    )


def compatible(state, spec, parameters):
    if not supports(state, spec):
        return False
    for key, value in parameters.items():
        kind, *limits = spec["parameters"][key]
        if kind == "option" and value not in state.attributes.get(limits[0], []):
            return False
        if key in ("value", "temperature"):
            lo = state.attributes.get(
                "min", state.attributes.get("min_temp", limits[0])
            )
            hi = state.attributes.get(
                "max", state.attributes.get("max_temp", limits[1])
            )
            if not lo <= value <= hi:
                return False
    return True
