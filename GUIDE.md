# Flicker Fox 0.2.0 · setup and recovery

Follow the [installation steps](README.md#installation) first. The integration uses the existing Home Assistant connection to each switch. It does not replace firmware, pair devices or change wiring parameters during discovery.

## Compatibility

| Switch | Transport | Buttons and effects | Verification |
| --- | --- | --- | --- |
| [Blue VZM30-SN](https://www.zigbee2mqtt.io/devices/VZM30-SN.html) | Zigbee2MQTT or ZHA | MQTT action messages or ZHA events, bar and individual LED commands | Prior MQTT hands-on results below. ZHA simulated |
| [Blue VZM31-SN](https://www.zigbee2mqtt.io/devices/VZM31-SN.html) | Zigbee2MQTT or [ZHA](https://help.inovelli.com/en/articles/8452425-blue-series-dimmer-switch-setup-instructions-home-assistant-zha) | Same event families, dimmer-specific hardware controls when exposed | Simulated |
| [Red VZW30-SN](https://help.inovelli.com/en/articles/14286109-red-series-on-off-switch-parameters) | Z-Wave JS | Central Scene, configuration parameter 99 and individual effect parameters 64–94 at steps of five | Simulated |
| [Red VZW31-SN](https://help.inovelli.com/en/articles/8423058-red-series-dimmer-switch-setup-instructions-home-assistant-z-wave-js) | Z-Wave JS | Central Scene and masked LED commands | Simulated |

Actual event and effect delivery depends on firmware, discovery and controller support. On v0.1.0, VZM30-SN MQTT testing confirmed KITT, Heartbeat, Warp Drive, center-out Welcome Wiggle, simultaneous segment colors, signed dimming, test stop and status restoration. New v0.2.0 behavior has automated coverage and awaits field verification. Matter/Thread, earlier LZW models, fan controllers and unrelated lights are excluded from the switch selector. Lights remain available as action targets.

## First rule

In **Button Manager**, choose the physical button and gesture. A check marks a configured gesture. Switching tabs keeps edits until you save or discard the draft. Existing assignments appear in place, including multiple rules on one gesture. Name conditions and actions, then collapse them to review the summaries. Add an LED response or animation directly here. Search by friendly name or entity ID and narrow by type. Choose a light or a native light group. Add targets for more lights, an area, floor, label or device. For example, use an upper double tap to apply a reading preset and a lower double tap to turn off a different set of lights. A normal tap may still operate the relay. Review the load before pressing a paddle.

- **Turn on** keeps existing settings unless you select fixed values. **Apply** sends values even to lights already on. **Toggle** turns all selected targets off if any are on. Otherwise it turns them all on.
- Choose brightness, Kelvin, color, transition or an available effect. Kelvin takes precedence when supported. Unsupported fields are skipped. Use a script for action data outside the guided choices.
- **Brighten** and **Dim** use positive amounts. Older negative steps open as Dim. For continuous adjustment choose Hold and set the speed. Faster settings increase the amount per update. A release stops adjustment and can also run a separate assignment. A 12-second watchdog limits missed releases. Onboard continuous movement is opt-in for compatible direct MQTT dimmer targets.
- The meter uses reported brightness. Mean averages available dimmable lights, First follows the first valid reading, Minimum follows the darkest and Maximum the brightest. Off counts as zero. Missing readings are skipped. At half brightness the bottom three LEDs are full and the fourth is half the chosen intensity. Feedback can be disabled. Release starts the linger period (three seconds by default). Higher priorities can override it.
- Conditions compare current states or numeric values. All must match. A zone supplies a count of people, while a person entity can supply a location state. The zone triggers detect count changes. Simultaneous arrivals and departures with no net change require a person-state rule.
- Save to activate. **Test saved rule** really runs the actions. Disable rules while editing conflicting assignments. **Settings & Diagnostics** lists recent events and failures in memory.

Upper, lower and favorites support single through five taps, held and release where reported. Firmware can intercept gestures. A zero delay may suppress multi-tap. A double configuration tap may dismiss notifications. Avoid assigning setup combinations and never use long configuration holds for testing.

## LEDs and Color Echo

Start in **LED Manager**. LED 1 is at the bottom. Create groups or reserve segments. In **Notification Rules**, select the segments, source, optional conditions and response. Use a status rule for an indicator that should track a lock, door or light continuously. Use a state change, zone count change, HA event type or gesture for a temporary overlay. Event triggers match the event type only. Switches must opt into broadcasts.

Higher priority wins on each LED. At equal priority, later status rules win, then the newest temporary request. Reserved segments accept status and temporary priorities of 90 or higher. When a request ends, the current winning state is recalculated. A dismiss event cancels temporary effects. Night intensity scales the result between the chosen local hours. Equal hours disable scaling.

Choose seconds for temporary effects. Zero means until stopped. Native timed effects expire on the switch. Indefinite indicators may remain during an outage. Flicker Fox tracks ownership to reconcile them on recovery. After a restart, current status is recomputed and unexpired saved overlays resume. Short tests and the brightness meter are transient. Avoid controlling the same segments from another automation.

Choose default lights for **Color Echo** in LED Manager. To mirror a group continuously use a status rule matching its on state. For a brief preview from any controller, use a state change to on. A custom Echo response can use the first light, blend, spread across seven LEDs, repeat, rotate, or assign bulbs in order from the bottom. A scene palette uses the swatches you specify. Use its scene activation or a related state as the trigger. Warm and cool white are approximations. The LEDs reproduce hue or white, not full RGB saturation.

## Animation Studio

Choose a built-in preset and **Duplicate animation** to customize it. Use **Create custom animation** to define frames, segments, colors and relative intensities. Save, then select **Flicker Fox** in the Home Assistant action picker. **Play animation** accepts multiple switches, a preset, optional shared group name, RGB, intensity, duration, priority and speed. **Stop animation** can narrow the selection by preset and group. Refresh the action editor after changing the library. Choose a group present on every target.

Duration controls total playback. Speed controls progression where adjustable. A short duration may truncate a fill. Individual LED Testing in LED Manager uses temporary overrides. Stop test playback to reveal the current winning display. Adjacent colors may blend through the diffuser. Power Down now requests red (hue zero). Existing copies retain their own colors.

The virtual KITT scanner bounces with a fading trail. Physical full-bar playback uses native chase. Welcome Wiggle uses open/close for three seconds. Native effects have firmware-defined timing. A segmented overlay may substitute pulse for a bar-only effect. Complex frames are sampled and may skip steps. Each switch receives at most one LED command every 320 ms on Zigbee or 600 ms on Z-Wave, with one command per scheduler pass across the installation. These are software limits, not measured network capacity. See the manufacturer guides for [whole-bar](https://help.inovelli.com/en/articles/11357013-blue-series-led-notifications-with-mqtt-publish-zigbee2mqtt) and [single-LED](https://help.inovelli.com/en/articles/11357275-blue-series-single-led-notifications-with-mqtt-publish-zigbee2mqtt) effects.

## Profiles, backups and recovery

**Profiles** captures a switch's rules, groups, priorities, default Echo sources and readable writable configuration. Choose a saved profile or another switch. Select matching devices, review mappings, stage the changes and save. Hardware changes are presented separately for each target. Check every changed value, particularly wiring, output and startup settings. The shared animation library stays reusable.

**Backup & Restore** exports versioned JSON for one switch or the installation. Both include shared animations and settings. The full export includes profiles. The file contains resource names and rules. Store it privately and never enter credentials into rule names or values. Broker credentials, authentication data, logs, Guest Mode recovery records and radio topics are not part of the format.

Import only trusted files. Choose compatible destinations, remap missing targets, select sections and review before saving. Selected shared sections replace their previous values. Unmapped switches are skipped. Restore dependent groups and animations with their rules. Five pre-change snapshots are retained by default. Adjust retention, download, restore or delete entries under Backup & Restore. Older snapshots may lack timestamps. Guest schedules in downloads are informational. Active recovery records stay local. Restoring a snapshot does not send hardware commands. Use the separate hardware review to apply saved differences. Keep a Home Assistant backup for system recovery.

## Hardware and Guest Mode

Hardware shows available configuration entities and diagnostics. A missing control means the adapter lacks a suitable writable entity. Readback is based on HA state and can be optimistic. Confirm physical behavior. Review [Blue parameters](https://help.inovelli.com/en/articles/11689893-blue-series-on-off-switch-parameters) before changing the output mode or switch type. Never infer the wiring from a software value.

Guest Mode requires readable and writable Smart Bulb Mode and local protection controls. It records their previous values before attempting changes, pauses rules and disables those two options. Check each target. A failed change leaves the snapshot available and rules paused. Restore after reviewing reported values, or keep the current settings if you made a manual change. A dedicated triple, quadruple or quintuple gesture can toggle this mode while HA is online. Do not assign it until conventional switching is safe.

Choose a restoration time or leave Guest Mode active indefinitely. Home Assistant reconciles overdue schedules after startup when the required controls report. Check the result for each switch. If reported settings differ from the expected guest state, review manual changes before resuming. External automations remain active.

On the [Blue on/off model](https://help.inovelli.com/en/articles/11689893-blue-series-on-off-switch-parameters), parameters 53 and 54 enable local double-tap brightness for the upper and lower paddles. Parameters 55 and 56 set those respective levels. The relay in on/off mode cannot vary load brightness. Check the exact model and firmware before applying any profile.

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
- **Unexpected LED behavior** — check reserved segments, priority, active rules and other automations. Check whether a continuous effect needs to be stopped. A reporting sensor is read-only.
- **Settings changed elsewhere** — export unsaved work if needed, reload and reapply. For an installation problem, remove the integration entry and restore your backup if needed.

### Physical acceptance checklist

1. Confirm v0.2.0, existing gesture assignments, enabled states and profile names. Verify a single tap fires once.
2. On a safe dimmable target, compare 25% and 50% to the meter, hold in both directions, change brightness externally and release. Confirm linger and current status restoration.
3. Test seven colors, Aurora, Celebration and both cumulative fills. Compare Power Down against a pure red segment. Stop a test over an active status and check restoration.
4. Check the picker and bottom controls on an iPhone. Only on a suitable wired load during a planned window, verify Guest Mode readback and scheduled restoration. Review any unexpected change before retrying.
