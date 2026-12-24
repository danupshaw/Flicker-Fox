"""Registry-backed references and separately confirmed hardware transactions."""

import asyncio
import time
import hashlib
import re

from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers import floor_registry as fr
from homeassistant.helpers import label_registry as lr

from .protocol import identify, topic
from .schema import check


def ref(entry):
    identity = (entry.domain, entry.platform, entry.unique_id)
    return "e:" + hashlib.sha256(repr(identity).encode()).hexdigest()[:32]


def group_members(state):
    """Use explicit HA membership when a light integration supplies it."""
    for attr in ("group_entities", "entity_id"):
        members = state.attributes.get(attr)
        if isinstance(members, (tuple, list, set, frozenset)):
            return members
    return None


def scan(hass):
    devices = dr.async_get(hass)
    found = {}
    ambiguous = set()
    resources = {}
    areas = {a.id: a for a in ar.async_get(hass).async_list_areas()}
    for domain, items in (
        ("floor", fr.async_get(hass).async_list_floors()),
        ("area", areas.values()),
        ("label", lr.async_get(hass).async_list_labels()),
    ):
        for item in items:
            resources[
                domain
                + ":"
                + (item.id if domain == "area" else getattr(item, domain + "_id"))
            ] = dict(name=item.name, domain=domain)
    by_id = {}
    for device in devices.devices.values():
        if device.disabled_by:
            continue
        resources["device:" + device.id] = dict(
            name=device.name_by_user or device.name or device.id, domain="device"
        )
        d = identify(device)
        if not d:
            continue
        if d["key"] in found:
            ambiguous.add(d["key"])
            continue
        area = areas.get(device.area_id)
        included = ["area:" + area.id] if area else []
        if area and area.floor_id:
            included.append("floor:" + area.floor_id)
        included.extend(
            "label:" + x for x in set(device.labels) | set(area.labels if area else [])
        )
        d.update(
            hw={},
            online=False,
            area=device.area_id,
            labels=list(device.labels),
            included=included,
        )
        if d["proto"] == "mqtt":
            try:
                from homeassistant.components.mqtt.debug_info import info_for_device

                d["topic"] = topic(info_for_device(hass, device.id))
            except (ImportError, AttributeError, KeyError, TypeError, ValueError):
                d["topic"] = None
        found[d["key"]] = by_id[device.id] = d
    for key in ambiguous:
        found.pop(key)
    for entry in er.async_get(hass).entities.values():
        if entry.disabled_by:
            continue
        dev = devices.async_get(entry.device_id) if entry.device_id else None
        area = entry.area_id or (dev.area_id if dev else None)
        memberships = []
        if area in areas:
            memberships.append("area:" + area)
            if areas[area].floor_id:
                memberships.append("floor:" + areas[area].floor_id)
        memberships.extend(
            "label:" + x
            for x in set(entry.labels)
            | set(dev.labels if dev else [])
            | set(areas[area].labels if area in areas else [])
        )
        st = hass.states.get(entry.entity_id)
        key = ref(entry)
        name = st.name if st else entry.name or entry.original_name or entry.entity_id
        resources[key] = dict(
            name=name,
            domain=entry.domain,
            entity=entry.entity_id,
            included=(["device:" + dev.id] if dev else []) + memberships,
            registry=entry.id,
            category=getattr(entry, "entity_category", None),
            group=entry.domain == "light"
            and (
                entry.platform == "group"
                or bool(
                    st
                    and (
                        group_members(st) is not None
                        or st.attributes.get("is_hue_group")
                    )
                )
            ),
        )
        d = by_id.get(entry.device_id)
        if d:
            d["included"] = sorted(set(d["included"]).union(memberships))
        if not d or entry.platform != d["proto"]:
            continue
        if st and st.state not in ("unknown", "unavailable"):
            d["online"] = True
        title = entry.original_name or entry.translation_key or name
        field = re.sub("[^a-z0-9]", "", title.lower())
        if field in d["hw"]:
            field += key[2:8]
        if entry.domain in (
            "select",
            "number",
            "switch",
            "sensor",
            "binary_sensor",
            "update",
            "light",
        ):
            d["hw"][field] = dict(
                ref=key,
                title=title,
                domain=entry.domain,
                writable=entry.domain in ("select", "number", "switch")
                and entry.entity_category == "config"
                and not any(
                    x in field
                    for x in ("reset", "firmwareupdate", "factory", "calibrat")
                ),
            )
    return found, resources


class Hardware:
    def entry(self, key):
        registry_id = self.resources.get(key, {}).get("registry")
        if registry_id:
            entry = er.async_get(self.hass).async_get(registry_id)
            if entry and not entry.disabled_by and ref(entry) == key:
                return entry
        return None

    def value(self, key):
        resource = self.resources.get(key, {})
        if resource.get("registry"):
            entry = self.entry(key)
            eid = entry.entity_id if entry else None
        else:
            eid = resource.get("entity")
        return self.hass.states.get(eid) if eid else None

    def describe(self, d):
        result = {k: v for k, v in d.items() if k not in ("uid", "topic", "hw")}
        result["ready"] = bool(d.get("topic", True)) and self.hass.services.has_service(
            d["proto"],
            dict(
                mqtt="publish",
                zha="issue_zigbee_cluster_command",
                zwave_js="bulk_set_partial_config_parameters",
            )[d["proto"]],
        )
        result["hw"] = {}
        for k, item in d["hw"].items():
            s = self.value(item["ref"])
            result["hw"][k] = item | dict(
                value=s.state if s else "unavailable",
                **{
                    a: s.attributes[a]
                    for a in (
                        "options",
                        "min",
                        "max",
                        "step",
                        "unit_of_measurement",
                        "installed_version",
                        "latest_version",
                    )
                    if s and a in s.attributes
                },
            )
        return result

    async def write(self, key, k, v):
        d = self.devices[key]
        item = d["hw"][k]
        s = self.value(item["ref"])
        check(
            item["writable"] and s and s.state not in ("unknown", "unavailable"),
            "No writable readback",
        )
        domain = item["domain"]
        args = dict(entity_id=s.entity_id)
        if domain == "select":
            check(v in s.attributes["options"], "Unsupported selection")
            svc = "select_option"
            args["option"] = v
        elif domain == "number":
            v = float(v)
            check(
                s.attributes["min"] <= v <= s.attributes["max"],
                "Outside hardware range",
            )
            svc = "set_value"
            args["value"] = v
        else:
            check(domain == "switch" and v in ("on", "off"))
            svc = "turn_" + v

        def matches():
            state = self.value(item["ref"])
            if not state or state.state in ("unknown", "unavailable"):
                return False
            return float(state.state) == v if domain == "number" else state.state == v

        if matches():
            return
        await self.hass.services.async_call(domain, svc, args, blocking=True)
        for _ in range(20):
            await asyncio.sleep(0.5)
            if matches():
                return
        raise ValueError(f"{item['title']} readback timed out")

    async def hardware(self, key, changes):
        errors = []
        for k, v in changes.items():
            try:
                await self.write(key, k, v)
            except Exception as exc:
                errors.append(f"{k} · {exc}")
        return errors

    async def save_guest(self, key):
        # Independent of the editable software revision. All writers hold the engine lock.
        versions = self.db.setdefault("guest_versions", {})
        versions[key] = versions.get(key, 0) + 1
        await self.store.async_save(self.db)

    async def vacation(self, key, enable, accept=False, due=None, shared=False):
        active = self.db["vacation"]
        d = self.describe(self.devices[key])
        if enable:
            if key in active:
                schedules = self.db.setdefault("schedule", {})
                check(
                    schedules.get(key, {}).get("state", "active") == "active",
                    "Review incomplete physical changes before scheduling",
                )
                schedules[key] = {"due": due, "state": "active", "shared": shared}
                await self.save_guest(key)
                return []
            self.db.setdefault("completed", {}).pop(key, None)
            snapshot = {}
            for kind in ("localprotection", "smartbulbmode"):
                matches = [
                    (k, it)
                    for k, it in d["hw"].items()
                    if k.endswith(kind) and it["writable"]
                ]
                check(len(matches) == 1, f"Missing or ambiguous {kind}")
                k, it = matches[0]
                off = next(
                    (x for x in it.get("options", []) if x.lower() == "disabled"),
                    "off" if it["domain"] == "switch" else None,
                )
                check(
                    off and it["value"] not in ("unknown", "unavailable"),
                    "No reliable readback",
                )
                snapshot[k] = [it["value"], off]
            active[key] = snapshot
            self.db.setdefault("schedule", {})[key] = {
                "due": due,
                "state": "applying",
                "shared": shared,
            }
            await self.save_guest(key)
            self.cancel_device(key)
            errors = await self.hardware(key, {k: v[1] for k, v in snapshot.items()})
            self.db["schedule"][key]["state"] = "review" if errors else "active"
            await self.save_guest(key)
            return errors
        check(key in active, "No saved state")
        restore = {}
        for k, (before, expected) in active[key].items():
            now = d["hw"].get(k, {}).get("value")
            if not accept and now not in (expected, before):
                raise ValueError(
                    "Changed externally. Review hardware or keep current settings."
                )
            if now != before:
                restore[k] = before
        errors = [] if accept else await self.hardware(key, restore)
        if errors:
            self.db.setdefault("schedule", {}).setdefault(key, {})["state"] = "review"
            await self.save_guest(key)
        else:
            active.pop(key)
            self.db.setdefault("completed", {})[key] = dict(
                at=time.time(), state="kept" if accept else "restored"
            )
            self.db.setdefault("schedule", {}).pop(key, None)
            await self.save_guest(key)
        return errors

    async def reconcile(self):
        """Resume only an explicitly scheduled restoration with matching fresh state."""
        async with self.lock:
            for k, item in list(self.db.get("schedule", {}).items()):
                if item.get("state") in ("applying", "restoring"):
                    item["state"] = "review"
                    await self.save_guest(k)
                if (
                    item.get("state") != "active"
                    or not item.get("due")
                    or time.time() < item["due"]
                ):
                    continue
                if k not in self.devices or not self.devices[k]["online"]:
                    continue
                actual = self.describe(self.devices[k])["hw"]
                saved = self.db["vacation"].get(k, {})
                if any(
                    actual.get(n, {}).get("value") in (None, "unknown", "unavailable")
                    for n in saved
                ):
                    continue
                if any(
                    self.value(actual[n]["ref"]).attributes.get("restored")
                    for n in saved
                ):
                    continue
                if any(actual[n]["value"] != v[1] for n, v in saved.items()):
                    item["state"] = "review"
                    self.note(
                        "Guest Mode · changed externally. Review before restoring."
                    )
                    await self.save_guest(k)
                    continue
                if not saved or self.db["schedule"].get(k) is not item:
                    continue
                item["state"] = "restoring"
                await self.save_guest(k)
                try:
                    errors = await self.vacation(k, False)
                except Exception as exc:
                    errors = [str(exc)]
                if errors:
                    item["state"] = "review"
                    await self.save_guest(k)
                self.note(
                    "Guest restoration · "
                    + ("; ".join(errors) if errors else "verified")
                )
