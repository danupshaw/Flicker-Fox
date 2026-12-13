# Flicker Fox 0.1.0 · setup and recovery

Follow the [installation steps](README.md#installation) first. The integration uses the existing Home Assistant connection to each switch. It does not replace firmware, pair devices or change wiring parameters during discovery.

## Compatibility

| Switch | Transport | Buttons and effects | Verification |
| --- | --- | --- | --- |
| [Blue VZM30-SN](https://www.zigbee2mqtt.io/devices/VZM30-SN.html) | Zigbee2MQTT or ZHA | MQTT action messages or ZHA events, bar and individual LED commands | MQTT registry and settings inspected read-only. Simulated commands |
| [Blue VZM31-SN](https://www.zigbee2mqtt.io/devices/VZM31-SN.html) | Zigbee2MQTT or [ZHA](https://help.inovelli.com/en/articles/8452425-blue-series-dimmer-switch-setup-instructions-home-assistant-zha) | Same event families, dimmer-specific hardware controls when exposed | Simulated |
| [Red VZW30-SN](https://help.inovelli.com/en/articles/14286109-red-series-on-off-switch-parameters) | Z-Wave JS | Central Scene, configuration parameter 99 and individual effect parameters 64–94 at steps of five | Simulated |
| [Red VZW31-SN](https://help.inovelli.com/en/articles/8423058-red-series-dimmer-switch-setup-instructions-home-assistant-z-wave-js) | Z-Wave JS | Central Scene and masked LED commands | Simulated |

Actual event and effect delivery depends on firmware, discovery and controller support. No model has completed physical acceptance. Matter/Thread, earlier LZW models, fan controllers and unrelated lights are excluded from the switch selector. Lights remain available as action targets.

## First rule

In **Button Manager**, choose **+ Button rule**, then the paddle and gesture. Choose a light or a native light group. Add targets for more lights, an area, floor, label or device. For example, use an upper double tap to apply a reading preset and a lower double tap to turn off a different set of lights. A normal tap may still operate the relay. Review the load before pressing a paddle.

- **Turn on** keeps existing settings unless you select fixed values. **Apply** sends values even to lights already on. **Toggle** turns all selected targets off if any are on. Otherwise it turns them all on.
- Choose brightness, Kelvin, color, transition or an available effect. Kelvin takes precedence when supported. Unsupported fields are skipped. Use a script for action data outside the guided choices.
- **Dim until release** uses a signed step, an interval and a feedback timeout. Assign a Held gesture. Releasing the same button stops repeats, with a 12-second cutoff. A separate Release rule can perform another action. The meter reads actual dimmable members and supports first, mean, minimum or maximum brightness. Off counts as zero. Missing readings are skipped.
- Conditions compare current states or numeric values. All must match. A zone supplies a count of people, while a person entity can supply a location state. The zone triggers detect count changes. Simultaneous arrivals and departures with no net change require a person-state rule.
- Save to activate. **Test saved rule** really runs the actions. Disable rules while editing conflicting assignments. **Settings & Diagnostics** lists recent events and failures in memory.

Upper, lower and favorites support single through five taps, held and release where reported. Firmware can intercept gestures. A zero delay may suppress multi-tap. A double configuration tap may dismiss notifications. Avoid assigning setup combinations and never use long configuration holds for testing.

## LEDs and Color Echo

Start in **LED Manager**. LED 1 is at the bottom. Create groups or reserve segments. In **Notification Rules**, select the segments, source, optional conditions and response. Use a status rule for an indicator that should track a lock, door or light continuously. Use a state change, zone count change, HA event type or gesture for a temporary overlay. Event triggers match the event type only. Switches must opt into broadcasts.

Higher priority wins on each LED. At equal priority, later status rules win, then the newest temporary request. Reserved segments accept status and temporary priorities of 90 or higher. When a request ends, the current winning state is recalculated. A dismiss event cancels temporary effects. Night intensity scales the result between the chosen local hours. Equal hours disable scaling.

Choose seconds for temporary effects. Zero means until stopped. The integration renews short firmware leases so status can expire if HA fails. After a restart, current status is recomputed and unexpired saved overlays resume. Short tests and the brightness meter are transient. Avoid controlling the same segments from another automation.

Choose default lights for **Color Echo** in LED Manager. To mirror a group continuously use a status rule matching its on state. For a brief preview from any controller, use a state change to on. A custom Echo response can use the first light, blend, spread across seven LEDs, repeat, rotate, or assign bulbs in order from the bottom. A scene palette uses the swatches you specify. Use its scene activation or a related state as the trigger. Warm and cool white are approximations. The LEDs reproduce hue or white, not full RGB saturation.

## Animation Studio

Choose a built-in preset and **Save a copy** to customize it. Use **+ Sequence** to define frames, segments, colors and relative intensities. Save, then select **Flicker Fox** in the Home Assistant action picker. **Play animation** accepts multiple switches, a preset, optional shared group name, RGB, intensity, duration, priority and speed. **Stop animation** can narrow the selection by preset and group. Refresh the action editor after changing the library. Choose a group present on every target.

The virtual KITT scanner bounces with a fading trail. Physical full-bar playback uses native chase. Welcome Wiggle uses open/close for three seconds. Native effects have firmware-defined timing. A segmented overlay may substitute pulse for a bar-only effect. Complex frames are sampled and may skip steps. Each switch receives at most one LED command every 320 ms on Zigbee or 600 ms on Z-Wave, with one command per scheduler pass across the installation. These are software limits, not measured network capacity. See the manufacturer guides for [whole-bar](https://help.inovelli.com/en/articles/11357013-blue-series-led-notifications-with-mqtt-publish-zigbee2mqtt) and [single-LED](https://help.inovelli.com/en/articles/11357275-blue-series-single-led-notifications-with-mqtt-publish-zigbee2mqtt) effects.

## Profiles, backups and recovery

**Profiles** captures a switch's rules, groups, priorities, default Echo sources and readable writable configuration. Choose a saved profile or another switch. Select matching devices, review mappings, stage the changes and save. Hardware changes are presented separately for each target. Check every changed value, particularly wiring, output and startup settings. The shared animation library stays reusable.

**Backup & Restore** exports versioned JSON for one switch or the installation. Both include shared animations and settings. The full export includes profiles. The file contains resource names and rules. Store it privately and never enter credentials into rule names or values. Broker credentials, authentication data, logs, Vacation Mode recovery records and radio topics are not part of the format.

Import only trusted files. Choose compatible destinations, remap missing targets, select sections and review before saving. Selected shared sections replace their previous values. Unmapped switches are skipped. Restore dependent groups and animations with their rules. The last five pre-change configurations are available for rollback. Restoring a snapshot does not send hardware commands. Use the separate hardware review to apply saved differences. Keep a Home Assistant backup for system recovery.

## Hardware and Vacation Mode

Hardware shows available configuration entities and diagnostics. A missing control means the adapter lacks a suitable writable entity. Readback is based on HA state and can be optimistic. Confirm physical behavior. Review [Blue parameters](https://help.inovelli.com/en/articles/11689893-blue-series-on-off-switch-parameters) before changing the output mode or switch type. Never infer the wiring from a software value.

Vacation Mode requires readable and writable Smart Bulb Mode and local protection controls. It records their previous values before attempting changes, pauses rules and disables those two options. Check each target. A failed change leaves the snapshot available and rules paused. Restore after reviewing reported values, or keep the current settings if you made a manual change. A dedicated triple, quadruple or quintuple gesture can toggle this mode while HA is online. Do not assign it until conventional switching is safe.

### Offline operation

Only a wired load can follow the local relay. Confirm that smart bulbs illuminate when power returns. Use the exact switch guide and verify firmware support before changing a local setting.

| Local guide | Disable Smart Bulb Mode | Enable Smart Bulb Mode |
| --- | --- | --- |
| [VZM30-SN](https://help.inovelli.com/en/articles/13209554-blue-series-on-off-switch-button-combinations-quick-tap-sequences-local-configuration-options) | Lower paddle, four config taps, blue | Upper paddle, four config taps, yellow |
| [VZM31-SN](https://help.inovelli.com/en/articles/8236263-blue-series-2-1-switch-button-combinations-quick-tap-sequences-local-configuration-options) | Lower, four, blue | Upper, four, yellow |
| [VZW30-SN](https://help.inovelli.com/en/articles/13639726-red-series-on-off-switch-button-combinations-quick-tap-sequences-local-configuration-options) | Lower, four, blue | Upper, four, yellow |
| [VZW31-SN](https://help.inovelli.com/en/articles/8262419-red-series-dimmer-switch-button-combinations-quick-tap-sequences-local-configuration-options) | Lower, four, blue | Upper, four, yellow |

Hold the indicated paddle throughout the taps until the confirmation appears, then release. If local protection is intentionally enabled, review the model guide before changing it. The separate disable sequence uses the lower paddle with ten configuration taps and a red indication. Do not reset or exclude the switch. An easier offline toggle has not been verified. On reconnect, review actual settings before resuming rules.

## Troubleshooting and acceptance

- **No switch** — check manufacturer, model identifier and integration, then refresh. Multiple matching identities are excluded. Re-pairing with a new identifier may require profile remapping.
- **Missing MQTT commands** — check HA MQTT discovery, current device state topic and Z2M availability. Flicker Fox uses discovery metadata, ignores retained gestures and listens to the device JSON and action subtopic. Conflicting topics prevent publishing. No action sensor is required.
- **Unexpected LED behavior** — check reserved segments, priority, active rules and other automations. Wait for old leases to expire. A reporting sensor is read-only.
- **Settings changed elsewhere** — export unsaved work if needed, reload and reapply. For an installation problem, remove the integration entry and restore your backup if needed.

### Physical acceptance checklist

1. Confirm the displayed version, device model, firmware and current settings. Record a baseline without applying changes.
2. With the load safe, observe a gesture in Diagnostics. Confirm one event per tap, correct paddle direction, hold and release.
3. Preview a short whole-bar animation, then a single segment. Check orientation, timing, clearing and restoration over a lower-priority status.
4. Test one spare dimmable light. Change its brightness externally, release the paddle and verify the display returns to status. Turn on the same light from another controller to check Color Echo.
5. During a planned maintenance window only, check restart, MQTT reconnect, coordinator outage and offline operation on a suitable wired load. Verify actual physical settings before restoring. Record latency, dropped events and radio traffic.
