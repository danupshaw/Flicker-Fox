import unittest, asyncio, tempfile, json, time
from types import SimpleNamespace as NS
from unittest.mock import AsyncMock, patch
from copy import deepcopy
from homeassistant.core import HomeAssistant, State
from homeassistant.helpers import (
    device_registry as dr,
    entity_registry as er,
    area_registry as ar,
    floor_registry as fr,
    label_registry as lr,
)
from custom_components.flicker_fox import Engine, operation, register
from custom_components.flicker_fox.inventory import scan, ref
from custom_components.flicker_fox.schema import EMPTY, validate, validate_exchange
from custom_components.flicker_fox.protocol import (
    topic,
    identify,
    command,
    duration,
    event,
    Dedup,
    hue,
    LEDS,
)
from custom_components.flicker_fox.effects import (
    BUILTINS,
    frame,
    compose,
    intensity,
    palette,
    rgb,
)


def device(proto="mqtt", model="VZM30-SN"):
    return NS(
        model_id=model,
        model="On/off switch",
        manufacturer="Inovelli",
        identifiers={(proto, "zigbee2mqtt_0x0000000000000001")},
        id="test",
        name="Example",
        name_by_user=None,
        sw_version="1",
        area_id=None,
        labels=set(),
        disabled_by=None,
    )


def row(uid="abc", eid="light.a"):
    return NS(
        domain="light",
        platform="hue",
        unique_id=uid,
        entity_id=eid,
        device_id=None,
        area_id=None,
        labels=set(),
        disabled_by=None,
        name="Light",
        original_name="Test",
    )


def lamp(n=128, name="light.a"):
    return State(
        name,
        "on",
        {
            "brightness": n,
            "supported_color_modes": ["rgb"],
            "rgb_color": [255, 0, 0],
            "supported_features": 32,
            "effect_list": ["Glow"],
        },
    )


class Pure(unittest.TestCase):
    def test_verified(self):
        for p, m in [
            ("zha", "VZM31-SN"),
            ("mqtt", "VZM30-SN"),
            ("zwave_js", "VZW31-SN"),
            ("zwave_js", "VZW30-SN"),
        ]:
            self.assertEqual(identify(device(p, m))["proto"], p)
        for d in [
            device("mqtt", "VZM35-SN"),
            device("matter"),
            device("zha", "VZW31-SN"),
        ]:
            self.assertIsNone(identify(d))
        d = device()
        d.manufacturer = "Other"
        self.assertIsNone(identify(d))

    def test_rename_remove_reuse(self):
        d = device()
        old = identify(d)
        d.name_by_user = "Renamed"
        d.id = "new"
        self.assertEqual(old["key"], identify(d)["key"])
        self.assertEqual(ref(row()), ref(row(eid="light.new")))
        self.assertNotEqual(ref(row()), ref(row(uid="new")))

    def test_topic(self):
        for t in ["building/mesh/Lamp", "plant/renamed"]:
            self.assertEqual(
                topic(
                    {
                        "entities": [
                            {
                                "discovery_data": {
                                    "payload": {
                                        "stat_t": t,
                                        "command_topic": t + "/set",
                                    }
                                }
                            }
                        ]
                    }
                ),
                t,
            )
        self.assertIsNone(
            topic(
                {"entities": [{"subscriptions": [{"topic": "a/b"}, {"topic": "b/a"}]}]}
            )
        )

    def test_normalize(self):
        for i, b in enumerate(["down", "up", "config"], 1):
            for j, g in enumerate(
                [
                    "single",
                    "release",
                    "held",
                    "double",
                    "triple",
                    "quadruple",
                    "quintuple",
                ]
            ):
                expected = b + "_" + g
                self.assertEqual(event("mqtt", {"action": expected}), expected)
                self.assertEqual(
                    event(
                        "zha",
                        {
                            "command": "button_%s_%s"
                            % (
                                i,
                                [
                                    "press",
                                    "release",
                                    "hold",
                                    "double",
                                    "triple",
                                    "quad",
                                    "quintuple",
                                ][j],
                            )
                        },
                    ),
                    expected,
                )
                self.assertEqual(
                    event(
                        "zwave_js",
                        dict(command_class=91, property_key="00" + str(i), value_raw=j),
                    ),
                    expected,
                )

    def test_duplicates(self):
        d = Dedup()
        self.assertFalse(d.accept("a", "up_single", 0, True))
        self.assertTrue(d.accept("a", "up_single", 0))
        self.assertFalse(d.accept("a", "up_single", 0.05))
        self.assertTrue(d.accept("a", "up_single", 0.31))

    def test_conversions(self):
        self.assertEqual(
            [duration(x) for x in [1, 60, 61, 180, 3600, 3601, 7200, 482400, 0]],
            [1, 60, 62, 63, 120, 122, 122, 254, 255],
        )
        self.assertEqual(
            [hue(c) for c in ["#ff0000", "#0000ff", "#ffffff"]], [0, 170, 255]
        )
        with self.assertRaises(ValueError):
            duration(-1)

    def test_protocols(self):
        for p in ["mqtt", "zha", "zwave_js"]:
            d = dict(proto=p, id="test", topic="mesh/name", uid="example")
            for n in [0, 1, 7]:
                args = command(d, n, "solid", "#ff0000", 60, 3)[2]
                if p == "mqtt":
                    self.assertEqual(args["topic"], "mesh/name/set")
                    self.assertFalse(args["retain"])
                    if n:
                        self.assertEqual(
                            json.loads(args["payload"])["individual_led_effect"]["led"],
                            str(n),
                        )
                if p == "zha" and n:
                    self.assertEqual(args["params"]["led_number"], n - 1)
                if p == "zwave_js":
                    self.assertEqual(args["parameter"], {0: 99, 1: 64, 7: 94}[n])
                    self.assertEqual(args["value"]["0xff00"], 60)
            with self.assertRaises(ValueError):
                command(d, 1, "fast_siren", "#ffffff", 100, 1)

    def test_animations(self):
        self.assertEqual(len(BUILTINS), 14)
        for a in BUILTINS.values():
            self.assertTrue(frame(a, 0, LEDS, ["#ff0000"]))
        self.assertEqual(
            [
                max(
                    frame(BUILTINS["KITT Scanner"], i / 2, LEDS, []),
                    key=lambda k: frame(BUILTINS["KITT Scanner"], i / 2, LEDS, [])[k][
                        2
                    ],
                )
                for i in [0, 6, 7, 12]
            ],
            [1, 7, 6, 1],
        )

    def test_echo(self):
        self.assertEqual(rgb(lamp()), "#ff0000")
        self.assertEqual(palette(["#ff0000", "#0000ff"], "blend")[0], "#800080")
        self.assertEqual(palette(list(range(1, 11)), "rotate", 3)[-1], 10)
        self.assertIsNone(palette([None, "#abcdef"], "manual")[0])

    def test_level(self):
        self.assertAlmostEqual(intensity([lamp(255), lamp(0)], "mean"), 50)
        self.assertIsNone(
            intensity(
                [State("light.a", "on", {"supported_color_modes": ["onoff"]})], "mean"
            )
        )

    def test_reserved(self):
        a = (50, 1, True, {1: ("solid", "#ff0000", 60)}, 60)
        b = (80, 2, False, {1: ("pulse", "#ffffff", 100)}, 3)
        self.assertEqual(compose([a, b], [1], 50)[1][2], 30)
        self.assertEqual(compose([a, b], [])[1][0], "pulse")
        alert = (90, *b[1:])
        self.assertEqual(compose([a, b, alert], [1])[1][0], "pulse")
        self.assertEqual(compose([a, b], [1])[1][0], "solid")

    def test_reject_unknown(self):
        for data in [
            EMPTY | {"token": "no"},
            EMPTY | {"animations": {"x": {"secret": 1}}},
            EMPTY | {"theme": {"light": "invalid"}},
        ]:
            with self.assertRaises(ValueError):
                validate(data)


class Core(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        h = self.h = HomeAssistant(tmp.name)
        self.e = e = Engine(
            h,
            AsyncMock(),
            dict(config=deepcopy(EMPTY), revision=0, backups=[], vacation={}),
        )
        self.d = d = identify(device()) | dict(topic="home/demo", online=True, hw={})
        e.devices = {"d": d}
        self.s = e.cfg["switches"]["d"] = dict(
            model=d["model"],
            rules=[],
            buttons=[],
            groups={},
            reserved=[],
            **{"global": False},
        )
        e.resources = {
            "e:a": dict(
                entity="light.a",
                domain="light",
                included=["area:a", "label:x", "floor:f"],
            )
        }
        h.states.async_set("light.a", "on", dict(lamp().attributes))
        self.calls = []

        async def capture(call):
            self.calls.append(dict(call.data))

        for domain, action in [
            ("light", "turn_on"),
            ("light", "turn_off"),
            ("mqtt", "publish"),
        ]:
            h.services.async_register(domain, action, capture)

    async def asyncTearDown(self):
        await self.e.close()

    async def test_universal_controls_and_refusals(self):
        from custom_components.flicker_fox.schema import service_action

        examples = [
            ("light.turn_on", {}, 0),
            ("switch.toggle", {}, 0),
            ("fan.set_percentage", {"percentage": 42}, 1),
            ("media_player.volume_set", {"volume_level": 0.4}, 4),
            ("cover.set_cover_position", {"position": 30}, 4),
            ("climate.set_temperature", {"temperature": 21}, 1),
            ("script.turn_on", {}, 0),
            ("scene.turn_on", {}, 0),
            ("button.press", {}, 0),
            ("select.select_option", {"option": "eco"}, 0),
            ("lock.lock", {}, 0),
        ]
        actions = []
        for i, (service, params, feature) in enumerate(examples):
            domain, name = service.split(".")
            eid, ref = domain + ".demo", f"e:device{i}"
            self.h.states.async_set(
                eid,
                "unknown" if domain in ("scene", "button") else "on",
                dict(supported_features=feature, options=["eco"]),
            )

            async def capture(call):
                self.calls.append((call.domain, dict(call.data)))

            self.h.services.async_register(domain, name, capture)
            self.e.resources[ref] = dict(entity=eid, domain=domain)
            action = dict(
                kind="service", service=service, parameters=params, targets=[ref]
            )
            service_action(action)
            actions.append(action)
        await self.e.execute("d", dict(name="Mixed action", actions=actions))
        self.assertEqual(len(self.calls), len(examples))
        fan = actions[2]
        self.h.states.async_set("fan.demo", "on", dict(supported_features=0))
        with self.assertRaisesRegex(ValueError, "incompatible"):
            await self.e.control(fan)
        self.h.states.async_set("fan.demo", "unavailable")
        with self.assertRaisesRegex(ValueError, "unavailable"):
            await self.e.control(fan)
        self.h.states.async_set("sensor.measurement", "on")
        self.e.resources["e:read"] = dict(entity="sensor.measurement", domain="sensor")
        with self.assertRaises(ValueError):
            await self.e.control(fan | {"targets": ["e:read"]})
        for bad in [
            fan | {"parameters": {"percentage": 101}},
            fan | {"service": "shell_command.run"},
            fan | {"parameters": {"entity_id": "fan.other"}},
        ]:
            with self.assertRaises(ValueError):
                service_action(bad)
        self.assertEqual(len(self.calls), len(examples))

    async def test_dimming_addresses_groups_and_entities_without_expansion(self):
        levels = {"a": "on", "b": "off", "c": "on", "d": "off"}
        for name, state in levels.items():
            entity = f"light.{name}"
            self.h.states.async_set(
                entity,
                state,
                dict(brightness=127, supported_color_modes=["brightness"]),
            )
            self.e.resources[f"e:{name}"] = dict(entity=entity, domain="light")
        for name, members in [
            ("mixed", ["light.a", "light.b"]),
            ("overlap", ["light.a", "light.c"]),
            ("off", ["light.b", "light.d"]),
            ("opaque", []),
        ]:
            entity = f"light.{name}"
            self.h.states.async_set(
                entity,
                "off" if name == "off" else "on",
                dict(
                    **(
                        {"group_entities": members}
                        if name == "overlap"
                        else {"entity_id": members}
                    ),
                    is_hue_group=True,
                    supported_color_modes=["brightness"],
                ),
            )
            self.e.resources[f"e:{name}"] = dict(
                entity=entity, domain="light", group=True
            )
        for kind in ("step", "hold"):
            for step in (-5, 5):
                self.calls.clear()
                a = dict(
                    kind=kind,
                    onlyOn=True,
                    step=step,
                    targets=[
                        "e:mixed",
                        "e:overlap",
                        "e:a",
                        "e:c",
                        "e:off",
                        "e:opaque",
                        "e:a",
                    ],
                )
                m = self.e.begin_meter("d", a, kind == "hold")
                self.assertEqual(m["members"], {"light.a", "light.c"})
                await self.e.lights("d", a, m)
                self.assertEqual(
                    [c["entity_id"] for c in self.calls], ["light.a", "light.c"]
                )
        self.h.states.async_set(
            "light.a", "off", dict(supported_color_modes=["brightness"])
        )
        self.calls.clear()
        await self.e.lights("d", a, m)
        self.assertEqual([c["entity_id"] for c in self.calls], ["light.c"])
        self.h.states.async_set(
            "light.c", "off", dict(supported_color_modes=["brightness"])
        )
        self.calls.clear()
        await self.e.lights("d", a, m)
        self.assertFalse(self.calls)
        self.assertIsNone(self.e.begin_meter("d", a))
        await self.e.lights("d", a | dict(onlyOn=False, targets=["e:mixed", "e:mixed"]))
        self.assertEqual([call["entity_id"] for call in self.calls], ["light.mixed"])

    async def test_brightness_failure_isolated_and_order_independent(self):
        for key, initial in {
            "a": "on",
            "b": "off",
            "c": "on",
            "missing": "unavailable",
        }.items():
            self.e.resources["e:" + key] = dict(entity="light." + key, domain="light")
            self.h.states.async_set(
                "light." + key,
                initial,
                dict(brightness=100, supported_color_modes=["brightness"]),
            )

        async def change(call):
            entity = call.data["entity_id"]
            self.calls.append(entity)
            if entity == "light.a":
                raise ValueError("simulated bridge failure")
            current = self.h.states.get(entity)
            self.h.states.async_set(
                entity,
                "on",
                dict(current.attributes)
                | {
                    "brightness": max(
                        1,
                        current.attributes["brightness"]
                        + round(2.55 * call.data["brightness_step_pct"]),
                    )
                },
            )

        self.h.services.async_register("light", "turn_on", change)
        refs = ["e:a", "e:b", "e:c"]
        for target in ("e:missing", "e:removed"):
            self.calls.clear()
            with self.assertRaises(ValueError):
                await self.e.lights("d", dict(kind="step", targets=["e:a", target]))
            self.assertFalse(self.calls)
        for kind in ("step", "hold"):
            for step in (-5, 5):
                for only_on in (False, True):
                    for targets in (refs, list(reversed(refs))):
                        self.h.states.async_set(
                            "light.b",
                            "off",
                            dict(brightness=100, supported_color_modes=["brightness"]),
                        )
                        self.calls.clear()
                        before = self.h.states.get("light.c").attributes["brightness"]
                        await self.e.lights(
                            "d",
                            dict(kind=kind, step=step, targets=targets, onlyOn=only_on),
                        )
                        self.assertEqual(
                            set(self.calls),
                            {"light.a", "light.c"}
                            if only_on
                            else {"light.a", "light.b", "light.c"},
                        )
                        self.assertEqual(
                            self.h.states.get("light.b").state,
                            "off" if only_on else "on",
                        )
                        self.assertEqual(
                            self.h.states.get("light.c").attributes["brightness"],
                            before + round(2.55 * step),
                        )

    async def test_exchange_and_display_are_read_only(self):
        from custom_components.flicker_fox.schema import validate_exchange

        document = dict(
            format="flicker-fox-automation",
            schema=1,
            model="VZM30-SN",
            buttons=[
                dict(
                    name="Demo",
                    button="up",
                    gesture="single",
                    enabled=False,
                    actions=[
                        dict(kind="step", step=10, onlyOn=True, targets=["e:example"])
                    ],
                )
            ],
            references={"e:example": {"name": "Lamp", "domain": "light"}},
        )
        self.assertEqual(validate_exchange(document, self.d["model"], {}), document)
        with self.assertRaises(ValueError):
            validate_exchange(document | dict(schema=5), self.d["model"], {})
        with self.assertRaises(ValueError):
            validate_exchange(document, "VZW31-SN", {})
        for field in ("token", "yaml", "shell"):
            with self.assertRaises(ValueError):
                validate_exchange(document | {field: "invalid"}, self.d["model"], {})
        self.e.sent["d"] = {
            0: (None, 0),
            1: (("solid", "#ff0000", 40), time.monotonic() + 30),
        }
        display = await operation(self.e, dict(op="display", key="d"))
        self.assertEqual(display[0]["level"], 40)
        self.assertFalse(self.calls)

    async def test_native(self):
        register(self.e)
        await self.h.services.async_call(
            "flicker_fox",
            "play_animation",
            dict(switches=["d"], animation="Red Alert"),
            blocking=True,
        )
        self.assertTrue(self.e.active["d"])
        await self.h.services.async_call(
            "flicker_fox", "stop_animation", dict(switches=["d"]), blocking=True
        )
        self.assertFalse(self.e.active["d"])

    async def test_fresh(self):
        for reg in (ar, fr, lr, dr, er):
            await reg.async_load(self.h)
        self.assertEqual(scan(self.h)[0], {})
        floor = fr.async_get(self.h).async_create("Floor")
        area = ar.async_get(self.h).async_create("Room", floor_id=floor.floor_id)
        lab = lr.async_get(self.h).async_create("Tag")
        self.assertEqual(
            set(scan(self.h)[1]),
            {"label:" + lab.label_id, "area:" + area.id, "floor:" + floor.floor_id},
        )

    async def test_new_and_removed(self):
        for reg in (ar, fr, lr, dr, er):
            await reg.async_load(self.h)
        devices = {}
        with patch.object(dr, "async_get", return_value=NS(devices=devices)):
            self.assertFalse(scan(self.h)[0])
            devices["a"] = device("zha")
            self.assertEqual(len(scan(self.h)[0]), 1)
            devices.clear()
            self.assertFalse(scan(self.h)[0])
            devices["b"] = device("zha")
            self.assertEqual(len(scan(self.h)[0]), 1)

    async def test_discovery_membership_includes_non_hardware_entity_overrides(self):
        for reg in (ar, fr, lr, dr, er):
            await reg.async_load(self.h)
        floor = fr.async_get(self.h).async_create("Upstairs")
        areas = ar.async_get(self.h)
        main = areas.async_create("Corridor")
        override = areas.async_create("Guest room", floor_id=floor.floor_id)
        tag = lr.async_get(self.h).async_create("Secondary")
        switch = device("zha")
        switch.area_id = main.id
        entity = row(eid="event.example")
        entity.domain = "event"
        entity.id = "example-event"
        entity.device_id = switch.id
        entity.platform = "zha"
        entity.area_id = override.id
        entity.labels = {tag.label_id}
        registry = NS(devices={switch.id: switch}, async_get=lambda _: switch)
        with (
            patch.object(dr, "async_get", return_value=registry),
            patch.object(er, "async_get", return_value=NS(entities={"a": entity})),
        ):
            found, resources = scan(self.h)
            detected = next(iter(found.values()))
            self.assertEqual(detected["hw"], {})
            self.assertEqual(
                set(detected["included"]),
                {
                    "area:" + main.id,
                    "area:" + override.id,
                    "floor:" + floor.floor_id,
                    "label:" + tag.label_id,
                },
            )
            self.assertNotIn("area:" + main.id, resources[ref(entity)]["included"])
            switch.area_id = None
            entity.area_id = None
            entity.labels = set()
            self.assertEqual(next(iter(scan(self.h)[0].values()))["included"], [])

    async def test_fixed_state_rejects_aggregate_and_addresses_native_group(self):
        attributes = dict(lamp().attributes) | {"entity_id": ["light.a"]}
        self.h.states.async_set("light.reading_group", "on", attributes)
        self.e.resources["e:group"] = dict(
            entity="light.reading_group", domain="light", group=True
        )
        action = dict(
            kind="apply",
            targets=["e:group"],
            brightness=60,
            color="#ff0000",
            transition=2,
            effect="Glow",
        )
        for ref in ("area:a", "label:x", "floor:f", "device:sample"):
            with self.assertRaisesRegex(
                ValueError, "must be one Home Assistant entity"
            ):
                await self.e.lights("d", action | {"targets": ["e:a", ref]})
        self.assertFalse(self.calls)
        await self.e.lights("d", action)
        self.assertEqual(
            self.calls,
            [
                dict(
                    entity_id="light.reading_group",
                    brightness_pct=60,
                    rgb_color=[255, 0, 0],
                    transition=2,
                    effect="Glow",
                )
            ],
        )

    async def test_stable_target_survives_rename_and_refuses_reused_entity_id(self):
        await er.async_load(self.h)
        registry = er.async_get(self.h)
        original = registry.async_get_or_create(
            "light", "demo", "stable-original", suggested_object_id="reading"
        )
        key = ref(original)
        self.e.resources[key] = dict(
            registry=original.id, entity=original.entity_id, domain="light"
        )
        registry.async_update_entity(original.entity_id, new_entity_id="light.renamed")
        registry.async_get_or_create(
            "light", "demo", "replacement", suggested_object_id="reading"
        )
        self.h.states.async_set(
            "light.reading", "on", {"friendly_name": "Reading light"}
        )
        self.h.states.async_set(
            "light.renamed", "off", {"friendly_name": "Reading light"}
        )
        await self.e.basic_control("d", dict(kind="on", targets=[key]))
        self.assertEqual(self.calls, [{"entity_id": "light.renamed"}])
        registry.async_remove("light.renamed")
        with self.assertRaises(ValueError):
            await self.e.basic_control("d", dict(kind="on", targets=[key]))
        self.assertEqual(len(self.calls), 1)

    async def test_multifunction_device_power_and_rapid_presses(self):
        label = "label:workshop_lamp"
        self.e.resources[label] = dict(domain="label", name="Workshop lamp")
        for key, entity_id, category in [
            ("a", "light.a", None),
            ("fan", "fan.workshop", None),
            ("update", "switch.auto_update", "config"),
            ("indicator", "switch.indicator", "config"),
            ("sleep", "switch.sleep_mode", "config"),
            ("diagnostic", "switch.diagnostic", "diagnostic"),
        ]:
            domain = entity_id.split(".")[0]
            self.e.resources["e:" + key] = dict(
                entity=entity_id,
                domain=domain,
                category=category,
                name="Workshop lamp",
                included=[label, "device:combined", "area:workshop"],
            )
            self.h.states.async_set(entity_id, "on", {"supported_features": 48})
        calls = []

        async def capture(call):
            calls.append((call.domain, call.service, call.data["entity_id"]))

        for domain in ("light", "fan", "switch"):
            for service in ("turn_on", "turn_off", "toggle"):
                self.h.services.async_register(domain, service, capture)
        for kind in ("on", "off", "toggle"):
            for invalid in (
                label,
                "device:combined",
                "area:workshop",
                "e:removed",
                "e:update",
                "e:indicator",
                "e:sleep",
                "e:diagnostic",
            ):
                with self.assertRaises(ValueError):
                    await self.e.basic_control(
                        "d", dict(kind=kind, targets=["e:a", invalid])
                    )
        self.assertFalse(calls)
        for target in (label, "e:indicator"):
            with self.assertRaises(ValueError):
                await self.e.control(
                    dict(
                        kind="service",
                        service="switch.turn_on",
                        parameters={},
                        targets=[target],
                    )
                )
        self.assertFalse(calls)

        def assignment(button, kind, targets):
            return dict(
                name=kind,
                button=button,
                gesture="single",
                enabled=True,
                actions=[dict(kind=kind, targets=targets)],
            )

        self.s["buttons"] = [
            assignment("up", "on", ["e:a", "e:a"]),
            assignment("down", "off", ["e:a"]),
            assignment("config", "on", ["e:a", "e:fan", "e:fan"]),
        ]
        new = deepcopy(self.e.cfg)
        await operation(self.e, dict(op="save", revision=0, config=new))
        for gesture in ("up_single", "down_single", "config_single"):
            for _ in range(4):
                self.e.press("d", gesture)
            await asyncio.gather(*list(self.e.jobs))
        self.assertEqual(
            calls,
            [
                ("light", "turn_on", "light.a"),
                ("light", "turn_off", "light.a"),
                ("light", "turn_on", "light.a"),
                ("fan", "turn_on", ["fan.workshop"]),
            ],
        )

    async def test_aggregate_upgrade_profile_restore_and_exchange(self):
        from homeassistant.helpers.storage import Store
        from custom_components.flicker_fox import async_setup_entry, async_unload_entry

        for reg in (ar, fr, lr, dr, er):
            await reg.async_load(self.h)
        self.h.http = AsyncMock()
        self.s["buttons"] = [
            dict(
                name="Combined control",
                button="up",
                gesture="single",
                enabled=True,
                actions=[
                    dict(kind="on", targets=["label:workshop_lamp", "e:a"]),
                    dict(kind="off", targets=["e:a"]),
                ],
            )
        ]
        previous = deepcopy(self.e.cfg)
        previous["profiles"]["Workshop"] = deepcopy(self.s)
        storage = Store(self.h, 1, "flicker_fox")
        await storage.async_save(
            dict(config=previous, format=4, revision=8, backups=[], vacation={})
        )
        for restart in range(2):
            await async_setup_entry(self.h, None)
            runtime = self.h.data["flicker_fox"]
            self.assertEqual(runtime.db["revision"], 9)
            self.assertEqual(runtime.db["backups"], [previous])
            blocked = runtime.cfg["switches"]["d"]["buttons"][0]["actions"][0]
            self.assertEqual(blocked["targets"], ["e:a"])
            self.assertEqual(blocked["legacyTargets"], ["label:workshop_lamp"])
            self.assertEqual(
                runtime.cfg["profiles"]["Workshop"], runtime.cfg["switches"]["d"]
            )
            runtime.devices = {"d": self.d}
            runtime.resources = self.e.resources
            self.calls.clear()
            await runtime.execute("d", runtime.cfg["switches"]["d"]["buttons"][0])
            self.assertEqual(self.calls, [{"entity_id": "light.a"}])
            if not restart:
                await async_unload_entry(self.h, None)

        with self.assertRaisesRegex(ValueError, "must be one Home Assistant entity"):
            validate(previous)
        restored = await operation(
            runtime, dict(op="prepare_restore", revision=9, config=previous)
        )
        self.assertEqual(restored, runtime.cfg)
        bundle = dict(
            format="flicker-fox-automation",
            schema=1,
            model=self.d["model"],
            buttons=previous["switches"]["d"]["buttons"],
        )
        imported = validate_exchange(bundle, self.d["model"], {})
        self.assertEqual(imported["buttons"][0]["actions"][0], blocked)
        self.assertEqual(validate_exchange(imported, self.d["model"], {}), imported)
        await operation(runtime, dict(op="rollback", revision=9, index=0))
        self.assertEqual(runtime.cfg, restored)
        replacement = deepcopy(restored)
        replacement["switches"]["d"]["buttons"][0]["actions"][0] = dict(
            kind="on", targets=["e:a"]
        )
        await operation(runtime, dict(op="save", revision=10, config=replacement))
        await async_unload_entry(self.h, None)
        await async_setup_entry(self.h, None)
        restarted = self.h.data["flicker_fox"]
        self.assertEqual(restarted.cfg, replacement)
        self.assertEqual(restarted.db["revision"], 11)
        await async_unload_entry(self.h, None)

    async def test_hold_release(self):
        self.s["buttons"].append(
            dict(
                name="Dim",
                enabled=True,
                button="up",
                gesture="held",
                actions=[dict(kind="hold", targets=["e:a"], step=4)],
            )
        )
        self.e.press("d", "up_held")
        await asyncio.sleep(0.05)
        self.e.press("d", "up_release")
        await asyncio.sleep(0.66)
        self.assertEqual(len(self.calls), 1)
        before = self.e.desired("d", time.monotonic(), 11)
        self.h.states.async_set("light.a", "on", dict(lamp(255).attributes))
        self.assertNotEqual(before, self.e.desired("d", time.monotonic(), 11))

    async def test_zone(self):
        self.e.resources["e:z"] = dict(entity="zone.place", domain="zone")
        self.s["rules"].append(
            dict(
                name="Arrive",
                enabled=True,
                source="e:z",
                trigger="enter",
                animation="Welcome Wiggle",
                priority=50,
                leds=LEDS,
            )
        )
        self.h.states.async_set("zone.place", "1")
        self.e.changed(
            NS(
                data=dict(
                    old_state=State("zone.place", "0"),
                    new_state=self.h.states.get("zone.place"),
                )
            )
        )
        self.assertTrue(self.e.active)

    async def test_restore_and_reconnect(self):
        self.s["rules"].append(
            dict(
                enabled=True,
                trigger="status",
                source="e:a",
                state="on",
                leds=LEDS,
                animation="All Secure",
                priority=5,
            )
        )
        e = self.e
        now = time.monotonic()
        e.play("d", BUILTINS["Red Alert"], LEDS, 70, "alert")
        await e.tick("d", now + 1, 11)
        self.assertIn("fast_blink", self.calls[-1]["payload"])
        await e.tick("d", now + 11, 11)
        self.assertIn("solid", self.calls[-1]["payload"])
        self.assertFalse(await e.tick("d", now + 12, 11))
        e.invalidate("d")
        self.assertTrue(await e.tick("d", now + 13, 11))
        fresh = Engine(self.h, AsyncMock(), e.db)
        fresh.resources = e.resources
        fresh.devices = e.devices
        self.assertEqual(fresh.desired("d", now + 14, 11)[0][0], "solid")

    async def test_save_rollback(self):
        new = deepcopy(self.e.cfg)
        new["theme"]["dark"] = "indigo"
        await operation(
            self.e, dict(op="save", config=json.loads(json.dumps(new)), revision=0)
        )
        self.assertEqual(self.e.cfg, new)
        with self.assertRaises(ValueError):
            await operation(self.e, dict(op="save", config=EMPTY, revision=0))
        await operation(self.e, dict(op="rollback", revision=1))
        self.assertEqual(self.e.cfg["theme"], {})

    async def test_vacation(self):
        for k in ["localprotection", "smartbulbmode"]:
            self.d["hw"][k] = dict(
                writable=True, ref="e:" + k, title=k, domain="select"
            )
            self.e.resources["e:" + k] = dict(entity="select." + k)
            self.h.states.async_set(
                "select." + k, "Enabled", dict(options=["Enabled", "Disabled"])
            )

        async def change(c):
            self.h.states.async_set(
                c.data["entity_id"],
                c.data["option"],
                dict(options=["Enabled", "Disabled"]),
            )

        self.h.services.async_register("select", "select_option", change)
        self.assertFalse(await self.e.vacation("d", True))
        self.assertFalse(self.e.enabled("d"))
        self.h.states.async_set("select.localprotection", "External")
        with self.assertRaises(ValueError):
            await self.e.vacation("d", False)
        self.assertFalse(await self.e.vacation("d", False, True))

    async def test_setup_unload_reload(self):
        from custom_components.flicker_fox import async_setup_entry, async_unload_entry
        from homeassistant.components.frontend import DATA_PANELS

        for reg in (ar, fr, lr, dr, er):
            await reg.async_load(self.h)
        self.h.http = AsyncMock()
        for i in range(2):
            self.assertTrue(await async_setup_entry(self.h, None))
            runtime = self.h.data["flicker_fox"]
            paths = self.h.http.async_register_static_paths.call_args.args[0]
            self.assertTrue(any(p.url_path.endswith("0.6.3/icon.png") for p in paths))
            self.assertTrue(any(p.url_path.endswith("0.6.3/loader.js") for p in paths))
            self.assertTrue(self.h.data[DATA_PANELS]["flicker-fox"].require_admin)
            self.assertIn("flicker_fox/manage", self.h.data["websocket_api"])
            if not i:
                await operation(
                    runtime,
                    dict(
                        op="save",
                        config=EMPTY | {"theme": {"light": "forest"}},
                        revision=0,
                    ),
                )
            self.assertEqual(runtime.cfg["theme"]["light"], "forest")
            self.assertTrue(await async_unload_entry(self.h, None))
            self.assertFalse(
                self.h.services.has_service("flicker_fox", "play_animation")
            )
        self.h.http.async_register_static_paths.assert_awaited_once()

    async def test_mqtt_lifecycle(self):
        from homeassistant.components import mqtt

        handlers = {}

        async def subscribe(h, t, f):
            handlers[t] = f
            return lambda: handlers.pop(t)

        with (
            patch.object(mqtt, "async_subscribe", subscribe),
            patch.object(
                mqtt, "async_subscribe_connection_status", return_value=lambda: None
            ),
        ):
            await self.e.subscribe("d", "home/demo")
            deliver = handlers["home/demo"]
            m = NS(topic="home/demo", retain=True, payload='{"action":"down_double"}')
            deliver(m)
            self.assertFalse(self.e.log)
            m.retain = False
            deliver(m)
            deliver(m)
            self.assertEqual(len(self.e.log), 1)
            self.e.play("d", BUILTINS["Aurora"], LEDS, 50, "Aurora")
            m.payload = '{"notificationComplete":"CONFIG_BUTTON_DOUBLE_PRESS"}'
            deliver(m)
            self.assertFalse(self.e.active)
            with patch(
                "custom_components.flicker_fox.engine.scan",
                return_value=({"d": self.d | {"topic": "new/name"}}, {}),
            ):
                await self.e.refresh()
                self.assertEqual(set(handlers), {"new/name", "new/name/action"})
                await self.e.refresh()
                self.assertEqual(len(handlers), 2)

    async def test_all_presets_validate(self):
        from custom_components.flicker_fox.schema import effect

        for a in BUILTINS.values():
            effect(a)

    async def test_overlay_restart(self):
        self.e.play("d", BUILTINS["Heartbeat"], LEDS, 45, "heartbeat")
        snap = json.loads(json.dumps(self.e.snapshot()))
        self.e.active.clear()
        self.e.resume(snap)
        self.assertTrue(self.e.active["d"])
        self.e.active.clear()
        snap["layers"][0][-1] -= 100
        self.e.resume(snap)
        self.assertFalse(self.e.active)

    async def test_sequence_and_default_echo(self):
        self.s["echo"] = {"targets": ["e:a"]}
        self.e.play("d", BUILTINS["Color Echo"], LEDS, 45, "echo")
        self.assertEqual(self.e.desired("d", time.monotonic(), 12)[0][1], "#ff0000")
        sequence = dict(
            effect="sequence",
            level=80,
            color="#ffffff",
            seconds=5,
            frames=[{"color": "#00ff00", "leds": [1], "level": 50}],
        )
        self.assertEqual(frame(sequence, 0, LEDS, []), {1: ("solid", "#00ff00", 40)})
        self.e.complete("d", "LED_1")
        self.e.complete("d", "ALL_LEDS")
        self.e.stop("d")
        self.assertEqual(self.e.desired("d", time.monotonic(), 11), {})

    async def test_partial_readback(self):
        result = await operation(
            self.e,
            dict(
                op="hardware",
                revision=0,
                confirmed=True,
                keys=["d"],
                changes={"unknown": 0},
            ),
        )
        self.assertTrue(result["d"])
        self.assertEqual(len(self.e.db["backups"]), 1)

    async def test_profile_import(self):
        profile = deepcopy(self.s)
        profile["buttons"] = [
            dict(
                name="On",
                button="down",
                gesture="single",
                enabled=True,
                actions=[dict(kind="on", targets=["e:a"])],
            )
        ]
        new = deepcopy(self.e.cfg)
        new["profiles"]["Example"] = profile
        new["switches"]["d"] = deepcopy(profile)
        await operation(self.e, dict(op="save", revision=0, config=new))
        self.assertEqual(self.e.cfg["profiles"]["Example"], self.e.cfg["switches"]["d"])
        new["switches"]["d"]["model"] = "VZW31-SN"
        with self.assertRaises(ValueError):
            await operation(self.e, dict(op="save", revision=1, config=new))

    async def test_rate_and_clear(self):
        now = time.monotonic()
        self.e.play("d", BUILTINS["Red Alert"], LEDS, 80, "Red Alert")
        self.assertTrue(await self.e.tick("d", now, 12))
        self.e.stop("d")
        self.assertFalse(await self.e.tick("d", now + 0.1, 12))
        self.assertTrue(await self.e.tick("d", now + 1, 12))
        self.assertIn("clear_effect", self.calls[-1]["payload"])

    async def test_v4_existing_store(self):
        await self.test_v1_migration_real_store(4)

    async def test_v3_migration_real_store(self):
        await self.test_v1_migration_real_store(3)

    async def test_v2_migration_real_store(self):
        await self.test_v1_migration_real_store(2)

    async def test_v1_migration_real_store(self, version=1):
        from homeassistant.helpers.storage import Store
        from custom_components.flicker_fox import async_setup_entry, async_unload_entry

        for reg in (ar, fr, lr, dr, er):
            await reg.async_load(self.h)
        self.h.http = AsyncMock()
        self.s["buttons"] = [
            dict(
                name="Old",
                gesture="held",
                button="down",
                enabled=True,
                actions=[dict(kind="hold", step=-5, interval=0.7, targets=["e:a"])],
            ),
            dict(
                name="Paused",
                gesture="single",
                button="up",
                enabled=False,
                actions=[dict(kind="off", targets=["e:a"])],
            ),
        ]
        self.s["groups"] = {"desk": [2, 3]}
        self.e.cfg["profiles"]["Copy"] = deepcopy(self.s)
        self.e.cfg["theme"]["primary"] = "dark"
        self.e.cfg["animations"]["My Power Down"] = BUILTINS["Power Down"] | dict(
            color="#aa0000", effect="medium_falling"
        )
        old = deepcopy(self.e.db) | dict(
            format=version,
            revision=8,
            backups=[EMPTY],
            vacation={"d": {"smartbulbmode": ["Enabled", "Disabled"]}},
        )
        await Store(self.h, 1, "flicker_fox").async_save(old)
        for _ in range(2):
            await async_setup_entry(self.h, None)
            runtime = self.h.data["flicker_fox"]
            self.assertEqual(runtime.cfg, old["config"])
            self.assertEqual(runtime.db["vacation"], old["vacation"])
            if version == 4:
                self.assertEqual(runtime.db["backups"], old["backups"])
            else:
                self.assertEqual(len(runtime.db["backups"]), 2)
                self.assertEqual(runtime.db["backups"][0], old["config"])
            await async_unload_entry(self.h, None)

    async def test_guest_due_after_restart(self):
        for k in ["smartbulbmode", "localprotection"]:
            self.d["hw"][k] = dict(
                ref="e:" + k, title=k, domain="select", writable=True
            )
            self.e.resources["e:" + k] = dict(entity="select." + k)
            self.h.states.async_set(
                "select." + k, "Disabled", dict(options=["Enabled", "Disabled"])
            )

        def restart():
            e = Engine(self.h, AsyncMock(), deepcopy(self.e.db))
            e.devices = self.e.devices
            e.resources = self.e.resources
            return e

        await operation(
            self.e,
            dict(
                op="vacation",
                enable=True,
                confirmed=True,
                keys=["d"],
                revision=0,
                due=time.time() + 10,
            ),
        )
        self.e.db["schedule"]["d"]["due"] = time.time() - 10
        e = restart()
        self.h.states.async_set("select.localprotection", "Enabled")
        await e.reconcile()
        self.assertEqual(e.db["schedule"]["d"]["state"], "review")
        self.assertFalse(e.enabled("d"))
        self.assertEqual(self.h.states.get("select.localprotection").state, "Enabled")
        self.h.states.async_set(
            "select.localprotection", "Disabled", dict(options=["Enabled", "Disabled"])
        )
        e = restart()
        await e.reconcile()
        self.assertTrue(e.enabled("d"))
        await e.vacation("d", True)
        await e.reconcile()
        self.assertFalse(e.enabled("d"))
        self.assertIsNone(e.db["schedule"]["d"]["due"])

    async def test_empty_draft_error_and_power_down(self):
        cfg = deepcopy(self.e.cfg)
        cfg["animations"]["Copy"] = BUILTINS["Power Down"] | dict(color="#00ff00")
        b = dict(
            name="Reading",
            button="up",
            gesture="single",
            enabled=True,
            actions=[dict(kind="on", targets=[""])],
        )
        cfg["switches"]["d"]["buttons"].append(b)
        with self.assertRaisesRegex(ValueError, "Reading.*Action 1.*Target 1"):
            await operation(self.e, dict(op="save", revision=0, config=cfg))
        self.assertEqual(self.e.db["revision"], 0)
        b["actions"][0]["targets"] = ["e:a"]
        await operation(self.e, dict(op="save", revision=0, config=cfg))
        self.assertEqual(self.e.animation("Copy")["color"], "#00ff00")
        self.assertEqual(self.e.animation("Power Down")["color"], "#ff0000")

    async def test_gestures_once_and_independent(self):
        self.s["buttons"] = [
            dict(
                name="Two",
                button="up",
                gesture="double",
                enabled=True,
                conditions=[dict(name="On", source="e:a", op="is", state="on")],
                actions=[
                    dict(name="More", kind="step", step=5, targets=["e:a"]),
                    dict(
                        kind="led",
                        leds=[3],
                        priority=95,
                        response=BUILTINS["Heartbeat"],
                    ),
                ],
            ),
            dict(
                name="Pause",
                button="up",
                gesture="single",
                enabled=False,
                actions=[dict(kind="off", targets=["e:a"])],
            ),
        ]
        await operation(self.e, dict(op="save", revision=0, config=self.e.cfg))
        for g in ["up_single", "up_double", "up_double"]:
            self.e.press("d", g)
        await asyncio.sleep(0.05)
        self.assertEqual(len(self.calls), 1)
        self.assertEqual(self.calls[0]["brightness_step_pct"], 5)
        self.assertEqual(self.e.desired("d", time.monotonic(), 12)[3][0], "pulse")

    async def test_backups_download_delete_retention(self):
        for i in range(8):
            cfg = deepcopy(self.e.cfg)
            cfg["settings"].update(retention=3, night=i)
            await operation(self.e, dict(op="save", revision=i, config=cfg))
        self.assertEqual(len(self.e.db["backups"]), 3)
        item = self.e.db["history"][0]
        p = dict(op="download_backup", index=0, at=item["at"], revision=8)
        self.assertEqual((await operation(self.e, p))["settings"]["night"], 6)
        p["op"] = "delete_backup"
        with self.assertRaises(ValueError):
            await operation(self.e, p)
        self.assertEqual(len(await operation(self.e, p | dict(confirmed=True))), 2)

    async def test_live_reports_priority_and_linger(self):
        a = dict(kind="hold", targets=["e:a"], indicator=90, timeout=3)
        m = self.e.begin_meter("d", a, True)
        now = time.monotonic()
        self.assertTrue(self.e.desired("d", now + 15, 12))
        m["busy"] = False
        m["until"] = now + 2
        before = self.h.states.get("light.a")
        self.h.states.async_set("light.a", "on", dict(lamp(255).attributes))
        self.e.changed(
            NS(data=dict(old_state=before, new_state=self.h.states.get("light.a")))
        )
        self.assertGreaterEqual(m["until"], now + 3)
        self.assertEqual(self.e.desired("d", now + 1, 12)[7][2], 90)
        self.e.play("d", BUILTINS["Heartbeat"], [7], 99, "Alert")
        self.assertEqual(self.e.desired("d", now + 2, 12)[7][0], "pulse")
        self.assertEqual(set(self.e.desired("d", now + 5, 12)), {7})
        self.assertNotIn("d", self.e.meters)

    async def test_speed_changes_step_and_report_is_authoritative(self):
        for speed, step in [(4, -2), (60, -30)]:
            await self.e.lights(
                "d", dict(kind="hold", targets=["e:a"], step=-5, rate=speed)
            )
            self.assertEqual(self.calls[-1]["brightness_step_pct"], step)
            self.assertLess(self.calls[-1]["transition"], 0.5)
            self.assertAlmostEqual(self.e.meters["d"]["last"], 128 / 2.55)
        self.e.begin_meter("d", dict(targets=["e:a"], feedback=False))
        self.assertFalse(self.e.meters)

    async def test_individual_preview_does_not_cancel_alert(self):
        self.e.play("d", BUILTINS["Heartbeat"], [3], 99, "Alert")
        cfg = deepcopy(self.e.cfg)
        p = dict(
            op="preview",
            key="d",
            revision=0,
            animation=dict(
                effect="individual",
                seconds=4,
                pixels=[
                    dict(on=True, color="#%02x0000" % n, level=50) for n in range(1, 8)
                ],
            ),
        )
        for stop in [True, False]:
            await operation(self.e, p)
            self.assertEqual(len(self.e.desired("d", time.monotonic(), 12)), 7)
            if stop:
                await operation(self.e, p | dict(op="stop"))
            self.assertEqual(set(self.e.desired("d", time.monotonic() + 5, 12)), {3})
        self.assertEqual(self.e.cfg, cfg)

    async def test_native_duration_and_traffic(self):
        for proto in ["mqtt", "zha", "zwave_js"]:
            self.d["proto"] = proto
            self.e.sent.clear()
            self.e.next.clear()
            calls = []

            async def capture(*args, **kwargs):
                calls.append(args)

            self.e.play(
                "d", BUILTINS["Heartbeat"] | {"seconds": 180}, LEDS, 50, "Heartbeat"
            )
            now = time.monotonic()
            with patch.object(type(self.h.services), "async_call", capture):
                for j in range(1820):
                    await self.e.tick("d", now + j / 10, 12)
            self.assertEqual(len(calls), 1)

    async def test_owned_cleanup_and_native_preemption(self):
        self.e.sent["d"] = {2: (("solid", "#ffffff", 50), float("inf")), 4: (None, 99)}
        self.e.resume(json.loads(json.dumps(self.e.snapshot())))
        self.assertEqual(self.e.sent["d"], {2: (None, 0)})
        await self.e.tick("d", time.monotonic(), 12)
        self.assertFalse(self.e.sent["d"])
        self.e.begin_meter("d", dict(targets=["e:a"]), True)
        self.e.play("d", BUILTINS["Heartbeat"], LEDS, 100, "critical")
        self.assertEqual(list(self.e.desired("d", time.monotonic(), 12)), [0])

    async def test_meter_delta_only(self):
        self.e.begin_meter("d", dict(targets=["e:a"]), True)
        now = time.monotonic()
        for i in range(41):
            await self.e.tick("d", now + i * 0.1, 12)
        self.assertEqual(len(self.calls), 5)
        self.h.states.async_set("light.a", "on", dict(lamp(134).attributes))
        for i in range(41, 80):
            await self.e.tick("d", now + i * 0.1, 12)
        self.assertEqual(len(self.calls), 6)
        self.assertEqual(
            json.loads(self.calls[-1]["payload"])["individual_led_effect"]["led"], "4"
        )

    async def test_native_dimmer_start_stop(self):
        self.d["hw"]["output"] = dict(ref="e:a", domain="light")
        self.d["key"] = "d"
        action = dict(kind="hold", targets=["e:a"], step=-5, rate=30, nativeMove=True)
        task = asyncio.create_task(
            self.e.execute("d", dict(name="Hold", actions=[action]))
        )
        await asyncio.sleep(0.05)
        task.cancel()
        await asyncio.gather(task, return_exceptions=True)
        self.assertEqual(
            [json.loads(x["payload"])["brightness_move"] for x in self.calls], [-76, 0]
        )

    async def test_power_wire_order(self):
        for title in ("Power Up", "Power Down"):
            self.calls.clear()
            self.e.sent.clear()
            self.e.next.clear()
            self.e.stop("d")
            self.e.play("d", BUILTINS[title], LEDS, 50, title)
            now = time.monotonic()
            for i in range(60):
                await self.e.tick("d", now + i * 0.1, 12)
            packets = [json.loads(x["payload"]) for x in self.calls]
            up = title == "Power Up"
            self.assertEqual(packets[0]["led_effect"]["level"], 0 if up else 70)
            self.assertEqual(
                [int(x["individual_led_effect"]["led"]) for x in packets[1:]],
                LEDS if up else LEDS[::-1],
            )
            self.assertTrue(
                all(
                    x["individual_led_effect"]["level"] == (70 if up else 0)
                    for x in packets[1:]
                )
            )

    async def test_native_meter_blueprint(self):
        from homeassistant.util.yaml import load_yaml
        from homeassistant.components.blueprint.models import Blueprint, BlueprintInputs
        from homeassistant.components.blueprint.schemas import BLUEPRINT_SCHEMA
        from homeassistant.components.automation.config import PLATFORM_SCHEMA

        bp = Blueprint(
            load_yaml("custom_components/flicker_fox/blueprints/brightness_meter.yaml"),
            expected_domain="automation",
            schema=BLUEPRINT_SCHEMA,
        )
        inputs = BlueprintInputs(
            bp,
            {
                "use_blueprint": {
                    "path": "local/brightness_meter.yaml",
                    "input": {"receiver": self.d["id"], "lamps": ["light.a"]},
                }
            },
        )
        inputs.validate()
        cfg = inputs.async_substitute()
        PLATFORM_SCHEMA(cfg)
        register(self.e)

        async def fire():
            await self.h.services.async_call(
                "flicker_fox",
                "show_brightness_meter",
                cfg["actions"][0]["data"],
                blocking=True,
            )

        self.s["meter"] = dict(mode="any")
        await fire()
        self.assertFalse(self.e.meters)
        self.s["meter"]["mode"] = "automation"
        await fire()
        m = self.e.meters["d"]
        await fire()
        self.assertIs(self.e.meters["d"], m)
        self.assertEqual(m["targets"], ["e:a"])
        self.assertEqual(m["color"], "#ffffff")

    async def test_meter_initial_packet_budget(self):
        for pct, count in [(0, 1), (5, 2), (25, 3), (50, 5), (75, 3), (100, 1)]:
            self.calls.clear()
            self.e.sent.clear()
            self.e.next.clear()
            self.h.states.async_set(
                "light.a", "on", dict(lamp(round(pct * 2.55)).attributes)
            )
            self.e.begin_meter("d", dict(targets=["e:a"], indicator=100), True)
            now = time.monotonic()
            for i in range(20):
                await self.e.tick("d", now + i * 0.2, 12)
            self.assertEqual(len(self.calls), count, pct)
            self.assertEqual(
                json.loads(self.calls[0]["payload"])["led_effect"]["level"],
                100 if pct > 50 else 0,
            )

            for start, stop, value, budget in [
                (20, 36, pct + 1 if pct < 100 else 99, 1),
                (36, 56, 100 - pct, {0: 2, 5: 3, 25: 5, 50: 1, 75: 5, 100: 2}[pct]),
            ]:
                self.h.states.async_set(
                    "light.a", "on", dict(lamp(round(value * 2.55)).attributes)
                )
                previous = len(self.calls)
                for i in range(start, stop):
                    await self.e.tick("d", now + i * 0.2, 12)
                self.assertEqual(len(self.calls) - previous, budget, pct)
                self.assertEqual(self.e.metrics["d"]["outstanding"], 0)

    async def test_external_meter_signal_and_off(self):
        self.s["meter"] = dict(
            mode="any", targets=["e:a"], indicator=100, color="#ff0000"
        )
        before = self.h.states.get("light.a")
        self.h.states.async_set("light.a", "on", dict(lamp(3).attributes))
        ev = NS(data=dict(old_state=before, new_state=self.h.states.get("light.a")))
        self.e.changed(ev)
        now = time.monotonic()
        for i in range(28):
            await self.e.tick("d", now + i / 10, 12)
        self.assertEqual(len(self.calls), 2)
        self.assertEqual(
            json.loads(self.calls[0]["payload"])["led_effect"]["effect"], "off"
        )
        first = json.loads(self.calls[1]["payload"])["individual_led_effect"]
        self.assertEqual((first["led"], first["level"], first["color"]), ("1", 8, 0))
        self.assertEqual(self.e.desired("d", now + 8, 12), {})
        for mode in ("button", "off"):
            self.s["meter"]["mode"] = mode
            self.e.changed(ev)
            self.assertNotIn("d", self.e.meters)
        self.assertIsNone(self.e.begin_meter("d", {"targets": ["e:a"]}))

    async def test_meter_scope_and_hold_owner(self):
        self.s["meter"] = dict(mode="any", targets=["e:a"])
        self.e.resources["e:b"] = dict(entity="light.b", domain="light")
        self.h.states.async_set("light.b", "on", dict(lamp(90).attributes))
        self.e.changed(
            NS(
                data=dict(
                    old_state=State("light.b", "off"),
                    new_state=self.h.states.get("light.b"),
                )
            )
        )
        self.assertFalse(self.e.meters)
        self.e.begin_meter("d", dict(targets=["e:b"]), True)
        self.e.changed(
            NS(
                data=dict(
                    old_state=State("light.a", "off"),
                    new_state=self.h.states.get("light.a"),
                )
            )
        )
        self.assertEqual(self.e.meters["d"]["targets"], ["e:b"])

    async def test_overrides_survive_copy_and_rename(self):
        a = self.e.cfg["animations"]["dusk"] = BUILTINS["Power Up"] | dict(
            title="Dusk", segments=[1, 3]
        )
        self.s["meter"] = dict(mode="any", targets=["e:a"])
        assignment = dict(
            animation="dusk",
            overrides={"level": 25, "speed": 2},
            leds=LEDS,
            kind="play",
        )
        self.s["buttons"] = [
            dict(
                name="Reading",
                enabled=True,
                button="up",
                gesture="single",
                actions=[assignment],
            )
        ]
        self.e.cfg["profiles"]["Example"] = deepcopy(self.s)
        a.update(title="Evening", seconds=33, level=60)
        validate(json.loads(json.dumps(self.e.cfg)))
        await self.e.execute("d", self.s["buttons"][0])
        played = next(iter(self.e.active["d"].values()))[0]
        self.assertEqual(
            (played["title"], played["seconds"], played["level"], played["speed"]),
            ("Evening", 33, 25, 2),
        )
        self.assertEqual(a["level"], 60)
        self.assertNotIn("schedule", self.e.cfg["profiles"]["Example"])
        self.assertEqual(self.e.group("d", dict(animation="dusk")), [1, 3])

    async def test_guest_three_switches_stale_bulk_and_restart(self):
        keys = ["d", "b", "c"]
        for k in keys:
            self.e.devices[k] = deepcopy(self.d)
            for control in ("smartbulbmode", "localprotection"):
                ref = "e:" + k + control
                self.e.devices[k]["hw"][control] = dict(
                    ref=ref, title=control, domain="select", writable=True
                )
                entity = "select." + k + control
                self.e.resources[ref] = dict(entity=entity)
                self.h.states.async_set(
                    entity, "Disabled", dict(options=["Enabled", "Disabled"])
                )
        first = time.time() + 3600
        base = dict(
            op="vacation", enable=True, keys=keys, confirmed=True, revision=0, due=first
        )
        await operation(self.e, base)
        stale = base | dict(guest_versions=dict(self.e.db["guest_versions"]))

        async def change(due):
            async with self.e.lock:
                await operation(self.e, stale | dict(keys=["b"], due=due))

        outcomes = await asyncio.gather(
            change(first + 7200), change(None), return_exceptions=True
        )
        self.assertIsNone(outcomes[0])
        self.assertIsInstance(outcomes[1], ValueError)
        with self.assertRaisesRegex(ValueError, "changed elsewhere"):
            await operation(self.e, stale)
        restart = Engine(self.h, AsyncMock(), deepcopy(self.e.db))
        restart.devices = self.e.devices
        restart.resources = self.e.resources
        with patch(
            "custom_components.flicker_fox.inventory.time.time", return_value=first + 10
        ):
            await restart.reconcile()
        self.assertEqual(set(restart.db["vacation"]), {"b"})
        self.assertEqual(restart.db["schedule"]["b"]["due"], first + 7200)
        await operation(
            restart,
            base | dict(guest_versions=dict(restart.db["guest_versions"]), due=None),
        )
        self.assertTrue(all(x["due"] is None for x in restart.db["schedule"].values()))
        await restart.close()

    async def test_schedules_selected_only_and_reconnect(self):
        for k in ["smartbulbmode", "localprotection"]:
            self.d["hw"][k] = dict(
                ref="e:" + k, title=k, domain="select", writable=True
            )
            self.e.resources["e:" + k] = dict(entity="select." + k)
            self.h.states.async_set(
                "select." + k, "Disabled", dict(options=["Enabled", "Disabled"])
            )
        self.e.devices["other"] = deepcopy(self.d)
        when = time.time() + 7200
        op = dict(
            op="vacation",
            keys=["d", "other"],
            confirmed=True,
            revision=0,
            enable=True,
            due=when,
        )
        self.assertEqual(await operation(self.e, op), {"d": [], "other": []})
        snapshots = deepcopy(self.e.db["vacation"])
        await operation(
            self.e,
            op
            | dict(
                keys=["d"],
                due=when + 3600,
                guest_versions=dict(self.e.db["guest_versions"]),
            ),
        )
        self.assertEqual(self.e.db["schedule"]["other"]["due"], when)
        self.assertEqual(self.e.db["schedule"]["d"]["due"], when + 3600)
        await operation(
            self.e,
            op
            | dict(
                keys=["d"], due=None, guest_versions=dict(self.e.db["guest_versions"])
            ),
        )
        self.assertEqual(self.e.db["vacation"], snapshots)
        self.e.devices["other"]["online"] = False
        self.e.db["schedule"]["other"]["due"] = time.time() - 10
        await self.e.reconcile()
        self.assertIn("other", self.e.db["vacation"])
        self.e.devices["other"]["online"] = True
        await self.e.reconcile()
        self.assertEqual(set(self.e.db["vacation"]), {"d"})
        await self.e.vacation("d", False)
        self.assertFalse(self.e.db["schedule"])

    def test_firmware_variants(self):
        for name, want in [("Warp Drive", "slow_rising"), ("Lighthouse", "slow_blink")]:
            a = BUILTINS[name] | dict(variant="slow")
            self.assertEqual(self.e.render(a, 0, LEDS)[1][0], want)
            self.e.cfg["animations"][name] = a
        validate(self.e.cfg)
        self.e.cfg["animations"]["Heartbeat"] = BUILTINS["Heartbeat"] | dict(
            effect="solid"
        )
        with self.assertRaisesRegex(ValueError, "fixed"):
            validate(self.e.cfg)

    def test_wall_time(self):
        from custom_components.flicker_fox import local_due

        for t in ["2026-03-08T02:30", "2026-11-01T01:30"]:
            with self.assertRaises(ValueError):
                local_due(t, "America/New_York")
        self.assertEqual(
            local_due("2026-07-02T12:00", "America/New_York"),
            local_due("2026-07-02T16:00", "UTC"),
        )

    def test_low_fractions_and_hold_last_frame(self):
        from custom_components.flicker_fox.effects import meter

        for p, v in [(1, 7), (5, 35), (10, 70)]:
            self.assertAlmostEqual(meter(p, 100)[1][2], v)
            self.assertFalse(any(meter(p, 100)[i][2] for i in range(2, 8)))
        a = dict(
            effect="sequence",
            repeat=False,
            frames=[dict(color="#ff0000", leds=[n], level=90, time=1) for n in (1, 2)],
        )
        self.assertEqual(set(frame(a, 4.1, LEDS, [])), {2})


class Displays(unittest.TestCase):
    def test_meter_boundaries(self):
        from custom_components.flicker_fox.effects import meter

        for p, vs in [
            (0, []),
            (100 / 7, [100]),
            (25, [100, 75]),
            (50, [100, 100, 100, 50]),
            (75, [100] * 5 + [25]),
            (100, [100] * 7),
        ]:
            self.assertEqual(
                [round(v[2]) for v in meter(p, 100).values()], vs + [0] * (7 - len(vs))
            )

    def test_cumulative_and_palette(self):
        for n in range(8):
            for title, count in [("Power Up", n), ("Power Down", 7 - n)]:
                f = frame(BUILTINS[title], 0.65 * n + 0.01, LEDS, [])
                self.assertEqual(
                    [f[i][2] for i in LEDS], [70] * count + [0] * (7 - count)
                )
        for name in ("Aurora", "Celebration"):
            self.assertEqual(
                len({hue(v[1]) for v in frame(BUILTINS[name], 0, LEDS, []).values()}), 7
            )
        self.assertEqual(hue(BUILTINS["Power Down"]["color"]), 0)
        self.assertNotEqual(hue("#ff4400"), 0)

    def test_custom_step_time(self):
        a = dict(
            effect="sequence",
            level=100,
            color="#aaaaff",
            speed=2,
            frames=[
                dict(leds=[1], color="#ff0000", time=2, level=50),
                dict(leds=[2], color="#00ff00", time=1, level=80, effect="pulse"),
            ],
        )
        self.assertEqual(frame(a, 0.98, LEDS, [])[1][2], 50)
        self.assertEqual(frame(a, 1.05, LEDS, [])[2][0], "pulse")
