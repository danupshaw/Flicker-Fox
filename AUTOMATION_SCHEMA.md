# Flicker Fox automation interchange v1

Flicker Fox v0.6.1 shares individual button gestures, linked notifications and collections as JSON. Use **Import automation** in Button Manager or LED Bar Automations & Notifications. A backup or Home Assistant automation YAML uses a different format.

## Document

| Property | Type | Meaning |
|---|---|---|
| `format` | string, required | `flicker-fox-automation` |
| `schema` | integer, required | `1` |
| `model` | string, optional | If present, requires that switch model |
| `buttons` | array | Ordered button assignments |
| `rules` | array | LED rules and notifications |
| `animations` | object | Referenced animation definitions keyed by name |
| `groups` | object | Named arrays of distinct LED numbers 1–7 |
| `references` | object | Optional mapping from each reference to `{"name":"…","domain":"…"}` |
| `meter` | object | Optional switch-wide meter settings. Apply separately in the review |

Include at least one button or LED rule. Limit files to 750 KB. The [Python validator](custom_components/flicker_fox/schema.py) is authoritative. The [entity action catalog](custom_components/flicker_fox/controls.py) defines allowed parameter names, types and bounds. The editor checks services registered on this installation and filters targets using entity capabilities. Advanced actions use this catalog. For other supported Home Assistant actions or multi-step logic, call an existing HA script using a script target.

Buttons require `name`, `enabled`, `button`, `gesture` and a nonempty ordered `actions` array. Buttons are `up`, `down` and `config`. Gestures are `single`, `double`, `triple`, `quadruple`, `quintuple`, `held` and `release`. A gesture's optional `conditions` array uses `source`, `op` and `state`, plus optional `name`. Every condition must match. Operators are `is`, `is not`, `above` and `below`.

An action requires a `kind`. Supported kinds include `on`, `off`, `toggle`, `apply`, `step`, `hold`, `scene`, `script`, `automation`, `press`, `service`, `led`, `play`, `stop`, `local` and the dedicated `vacation` shortcut. Actions with targets use an array of stable `e:` references under `targets`. Each reference addresses one entity, including a native group. The picker uses device, area, floor and label references as filters. Imported actions with historical aggregate references are paused and preserve those references under `legacyTargets` until the user confirms entity targets in Button Manager. A `service` action adds `service` as a catalog key and `parameters` as an object. A brightness step or hold accepts a signed `step` internally, optional `onlyOn`, `feedback`, `indicator`, `aggregate` and `timeout`. Hold requires the held gesture. Native onboard dimming and `onlyOn` are mutually exclusive.

LED rules include `name`, `enabled`, `trigger`, `leds`, `priority` (0–100), and `response`. A status or change rule uses `source` and `state`, a zone entry or exit rule uses `source`, a button rule uses `button` and `gesture`, and an event rule uses `event`. The trigger values are `status`, `change`, `enter`, `leave`, `button` and `event`. A response defines `effect`, `color` as `#rrggbb`, `level` from 0–100 and `seconds`. An LED rule can refer to a saved `animation` and `overrides`. Switch-wide meter settings accept `mode`, `targets`, `indicator`, `timeout`, `aggregate` and `color`. Export a working rule to see its complete representation.

All targets require deliberate remapping. Placeholder identifiers use a recognized prefix such as `e:`. A descriptive name is a matching hint. The review adds rules disabled. Same-name dependencies with conflicting contents receive a new name. Existing assignments stay in place. An existing enabled gesture must be disabled or combined before a second assignment for that gesture can be enabled.

## Example

```json
{
  "format": "flicker-fox-automation",
  "schema": 1,
  "buttons": [{
    "name": "Brighten lights in use",
    "button": "up",
    "gesture": "double",
    "enabled": false,
    "actions": [{
      "kind": "step",
      "targets": ["e:reading"],
      "step": 10,
      "onlyOn": true
    }]
  }],
  "references": {
    "e:reading": {"name": "Reading lights", "domain": "light"}
  }
}
```

## Create with AI

Enter the request in Flicker Fox and generate the prompt. Review the version, catalog and examples before copying. Local target names and current programming are opt-in. Paste the prompt into your chosen assistant and return its JSON through the same import review. Flicker Fox makes no requests to an AI service. Review local context before sharing. Exported descriptive names and action choices may be private even when no credentials are included.

Use native Home Assistant for branching, delays, loops, templates and other orchestration beyond the Flicker Fox action sequence. For example, a native automation can call a saved Flicker Fox animation.

**Create with AI** uses the same schema. Select only relevant trigger, condition and action resources under **Involved devices**. Select compatible switches separately to include their device-level capabilities. Review the prompt before copying. Import each document into its intended switch, resolve references and review the disabled draft before enabling it.
