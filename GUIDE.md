# Flicker Fox 0.6.3 · setup and recovery

Follow the [installation steps](README.md#installation) first. The integration uses the existing Home Assistant connection to each switch. It does not replace firmware, pair devices or change wiring parameters during discovery.

## Compatibility

| Switch | Transport | Buttons and effects | Verification |
| --- | --- | --- | --- |
| [Blue VZM30-SN](https://www.zigbee2mqtt.io/devices/VZM30-SN.html) | Zigbee2MQTT or ZHA | MQTT action messages or ZHA events, bar and individual LED commands | Prior MQTT hands-on results below. ZHA simulated |
| [Blue VZM31-SN](https://www.zigbee2mqtt.io/devices/VZM31-SN.html) | Zigbee2MQTT or [ZHA](https://help.inovelli.com/en/articles/8452425-blue-series-dimmer-switch-setup-instructions-home-assistant-zha) | Same event families, dimmer-specific hardware controls when exposed | Simulated |
| [Red VZW30-SN](https://help.inovelli.com/en/articles/14286109-red-series-on-off-switch-parameters) | Z-Wave JS | Central Scene, configuration parameter 99 and individual effect parameters 64–94 at steps of five | Simulated |
| [Red VZW31-SN](https://help.inovelli.com/en/articles/8423058-red-series-dimmer-switch-setup-instructions-home-assistant-z-wave-js) | Z-Wave JS | Central Scene and masked LED commands | Simulated |

Actual event and effect delivery depends on firmware, discovery and controller support. On v0.1.0, VZM30-SN MQTT testing confirmed KITT, Heartbeat, Warp Drive, center-out Welcome Wiggle, simultaneous segment colors, signed dimming, test stop and status restoration. Field testing on v0.2.0 confirmed Hue dimming and identified low-level feedback issues. v0.5.0 has automated coverage. Physical acceptance remains open. Matter/Thread, earlier LZW models, fan controllers and unrelated lights are excluded from the switch selector. Lights remain available as action targets.

## Upgrading and navigation

Keep the existing integration entry. Upgrading a configuration that used aggregate action targets creates a pre-upgrade backup. Import accepts portable file versions 1–4. A profile copies the meter, stable target references and animation overrides. Shared animation definitions travel in the animation library. Active Guest Mode transactions and schedules stay with the physical switch on the originating server.

The entire panel scrolls. Open target selectors have their own scrollable results. **Filter the switch list** narrows the dropdown by area, floor or label. Registry changes trigger discovery automatically. Appearance changes the panel theme only.

The detective fox ships in the integration's [local branding folder](custom_components/flicker_fox/brand/icon.png). Home Assistant [supports local brands from 2026.3](https://developers.home-assistant.io/docs/creating_integration_brand/). The panel header loads the same file through a versioned static URL. The standard sidebar panel registration uses an icon identifier and retains a switch glyph. Marketplace controls its own artwork cache. If an older panel appears after an upgrade, restart once and reload the browser.

## First rule

In **Button Manager**, choose the physical button and gesture. A check marks a configured gesture. Switching tabs keeps edits until you save or discard the draft. Existing assignments appear in place, including multiple rules on one gesture. Name conditions and actions, then collapse them to review the summaries. Add an LED response or animation directly here. Search by friendly name or entity ID and narrow by type. Choose a light or a native light group. Add each intended entity separately. Use a device, area, floor or label to filter the list. For example, use an upper double tap to apply a reading preset and a lower double tap to turn off a different set of lights. A normal tap may still operate the relay. Review the load before pressing a paddle.

- **Turn on** keeps existing settings unless you select fixed values. **Apply** sends values even to lights already on. **Toggle** turns all selected targets off if any are on. Otherwise it turns them all on.
- Choose brightness, Kelvin, color, transition or an available effect. Kelvin takes precedence when supported. Unsupported fields are skipped. Use a script for action data outside the guided choices.
- **Brighten** and **Dim** use positive amounts. Older negative steps open as Dim. For continuous adjustment choose Hold and set the speed. Faster settings increase the amount per update. A release stops adjustment and can also run a separate assignment. A 12-second watchdog limits missed releases. Onboard continuous movement is opt-in for compatible direct MQTT dimmer targets.
- The meter uses reported brightness. Mean averages available dimmable lights, First follows the first valid reading, Minimum follows the darkest and Maximum the brightest. Off counts as zero. Missing readings are skipped. At half brightness the bottom three LEDs are full and the fourth is half the chosen intensity. Feedback can be disabled. Release starts the linger period (three seconds by default). Higher priorities can override it.
- Conditions compare current states or numeric values. All must match. A zone supplies a count of people, while a person entity can supply a location state. The zone triggers detect count changes. Simultaneous arrivals and departures with no net change require a person-state rule.
- Save to activate. **Test saved rule** really runs the actions. Disable rules while editing conflicting assignments. **Settings & Diagnostics** lists recent events and failures in memory.

Upper, lower and favorites support single through five taps, held and release where reported. Firmware can intercept gestures. A zero delay may suppress multi-tap. A double configuration tap may dismiss notifications. Avoid assigning setup combinations and never use long configuration holds for testing.

## Device actions, selection and previews

Select a paddle or Favorites in the illustration or dropdown. The nearby LED strip simulates the selected gesture, including conditions represented as a preview. Use **Test saved gesture** for actual execution. Overview refreshes its LED depiction from Home Assistant's known commands and available default parameters. Treat it as an estimate. An externally originated display with no feedback can remain unknown.

Use **Add target** or **Edit targets** to review the action’s full list. Choose several targets and select **OK**. The selected count and list stay visible across filters. Scroll the selected list for more items, remove individual items, or use **Clear all** to start again. **Cancel** keeps your previous targets. The picker shows the friendly name, domain and entity ID. Each selection addresses one entity, including any native group entity you choose. Home Assistant handles the members of a native group. For general on, off or toggle commands, Lights is the initial filter. Change the filter to see other supported entities. Use **Home Assistant device action** for speed, position, playback, volume, temperature, operating mode or other actions registered in the supported catalog. The editor shows compatible entities and uses their supported options and limits. Review locks and other physical actions before enabling. Complex sequences can run through an existing Home Assistant script.

**Only adjust lights that are on** starts enabled for new step and hold actions. It skips off lights and native groups so group commands cannot wake off members. Select the individual lights for this mode. To dim a whole native group, select its group entity and turn this option off. Each repeat rechecks the selected entities. An unresolved, unavailable or incompatible target blocks the action. The brightness meter stays quiet when no selected entity qualifies.

Disabled gestures and notifications stay visible. Saving an edited disabled gesture offers **Enable and save**, **Save as disabled** or **Cancel**. Guest Mode pauses enabled rules separately and remains active until restored.

Use the funnel beside the switch selector to filter by area, floor or label. Flicker Fox uses the Home Assistant device assignment and enabled entity overrides. Floors come from their assigned areas. An unassigned switch appears in the unfiltered list. If the current switch is excluded, its draft stays with it. Use the crossed-out funnel to clear the filter and return to the prior switch if you have not selected another one. Overview links directly to Button Manager, LED Manager and Hardware Manager.

## Review paused targets after upgrading

Open **Button Manager**, choose the switch, and look for gestures marked **Review targets**. Open the paused action to see its previous device, area, floor or label references. Choose **Review targets**, select the intended entities by ID, and confirm with **OK**. Save the assignment. A gesture can still run its other actions while an affected action is paused. A pre-upgrade snapshot is available in **Backup & Restore**.

Old profiles, automations and restored backups follow the same rules. Affected actions keep their previous references for review. After applying a profile or restoring a draft, use Button Manager to resolve its paused actions before testing the gesture. Automation import also adds assignments disabled for review.

## Color controls

Enter hex directly or open **Choose color** for a searchable list of standard names, spectrum selection and white warmth. The swatch on the color button shows the current choice. When a light uses native white warmth, the button shows the configured Kelvin value. Brightness and fade sliders share the exact entry fields. Clearing the value retains the current light setting. The warmth track shows an illustrative warm-to-cool gradient. Native temperature is available when the selected lights share a supported Kelvin range. The **Light effect** menu in fixed lighting actions lists effects shared by the targets and known group members. **Leave unchanged** keeps the lights’ current effect. If a previously saved effect is no longer shared, the menu marks the saved value so you can review or replace it. Inovelli LEDs approximate whites through the device's hue and white support. Hardware color changes still require the separate **Apply** action.

## Share or create automations

Use **Share selected gesture**, **Share notification** or **Share collection** to download or copy JSON. **Import automation** previews assignments, target mappings and dependencies before adding them disabled to the draft. **Create with AI** builds a prompt you can take to an assistant of your choice. Use **Involved devices** to choose resources that participate anywhere in the automation, including door sensors, conditions and action targets. Use **Inovelli switches involved** to include the chosen switches’ models, adapters and supported LED controls without selecting seven individual LEDs. Both lists start empty. Review the prompt before copying it. Each Flicker Fox JSON document imports into one selected switch. See [Automation interchange](AUTOMATION_SCHEMA.md) for fields, examples and limits.

## Copy button settings

Select the destination switch and physical button in Button Manager. Choose **Copy button settings** and search for a programmed source by switch or button name. **All gestures** replaces that entire button, including paused assignments and linked notifications. Empty slots clear their counterparts. For one gesture, choose both the source and destination tap or hold.

Review the replacement list and target identities. Remap missing references. A matching LED group can be reused. A missing or different group becomes an explicit segment selection. The optional switch-wide meter setting affects every paddle. Copied rules are independently editable and continue to reference shared animations. Home Assistant automations and electrical settings stay in place.

**Cancel copy** closes the review. **Copy to draft** checks compatibility and changes the unsaved programming. **Save** activates it.

## Brightness Meter Settings

LED Manager sections start collapsed each time you enter. Open **Brightness Meter Settings** and choose button-only, any source, Home Assistant automation or disabled. Existing gestures retain their feedback settings until you customize the switch meter. Select **Brightness changes from any source**, add lights or native light groups, then save. When existing brightness actions share one target list, you can reuse it. Review explicit selections when different gestures control different lights. No separate HA automation is needed.

### Optional Home Assistant automation

1. Select the receiving switch, choose **Home Assistant automation** under **Respond to** and save. Follow **Import brightness automation** or import the [blueprint](https://github.com/danupshaw/Flicker-Fox/blob/main/custom_components/flicker_fox/blueprints/brightness_meter.yaml) under **Settings → Automations & scenes → Blueprints**.
2. Create an automation from **Flicker Fox • Follow light brightness**. Choose the same switch and one or more lights or groups. Set aggregation, color, maximum intensity, linger and priority. Name and save the automation.
3. On the Automations tab use its menu to rename, disable, enable or duplicate it. Choose another receiver for the copy and set its mode first. Keep one enabled instance per switch. Review the automation after renaming HA entity IDs. Use traces to inspect triggers.

The blueprint watches reported changes and calls **Flicker Fox → Show brightness meter**. It never commands the lamps. Switching back to built-in monitoring makes the integration ignore blueprint requests. Both paths share a single display per switch. A held paddle retains control. Disabling the automation leaves paddle feedback available. No open panel is required.

### Reading the meter

A hold follows its own targets. Outside a hold, the selected monitored lights are aggregated together in their configured order. Missing and non-dimmable readings are skipped. The meter uses reported brightness divided by 255. Each segment covers one seventh of the range. At 5% the first segment receives 35% of the configured maximum before any night reduction. The final output is rounded to an integer. Unlit segments use the temporary off effect so clearing the meter can reveal the current lower-priority display.

The default linger is three seconds. Finishing a sample can extend it on a busy network. Check **Settings & Diagnostics** for the last dispatched segment, effect, level and command count. These describe service calls, not measured light output. Meter diagnostics include initial read time, report-to-dispatch delay, spacing, outstanding commands, superseded requests and convergence time in milliseconds. Suppressed counts unchanged comparisons across polling cycles. Compare with Individual LED Testing. Adjacent glow may remain even with off commands. No unverified calibration curve is applied.

## LED Bar Automations & Notifications

Type a notification name to see it beside the number immediately. Clearing the name restores the numbered heading. Duplicate a notification to edit an independent copy.

Reservations protect individual segments from temporary displays below priority 90, including group effects and meter feedback. Persistent rules and alerts at 90 or higher still compete by priority. Reserve LED 7 and separately assign a lock status rule there to keep it visible during ordinary dimming. When an alert ends, the current winning state returns.

## LEDs and Color Echo

Start in **LED Manager**. LED 1 is at the bottom. Create groups or reserve segments. In **LED Bar Automations & Notifications**, select the segments, source, optional conditions and response. Use a status rule for an indicator that should track a lock, door or light continuously. Use a state change, zone count change, HA event type or gesture for a temporary overlay. Event triggers match the event type only. Switches must opt into broadcasts.

Higher priority wins on each LED. At equal priority, later status rules win, then the newest temporary request. Reserved segments accept status and temporary priorities of 90 or higher. When a request ends, the current winning state is recalculated. A dismiss event cancels temporary effects. Night intensity scales the result between the chosen local hours. Equal hours disable scaling.

Choose seconds for temporary effects. Zero means until stopped. Native timed effects expire on the switch. Indefinite indicators may remain during an outage. Flicker Fox tracks ownership to reconcile them on recovery. After a restart, current status is recomputed and unexpired saved overlays resume. Short tests and the brightness meter are transient. Avoid controlling the same segments from another automation.

Choose default lights for **Color Echo** in LED Manager. To mirror a group continuously use a status rule matching its on state. For a brief preview from any controller, use a state change to on. A custom Echo response can use the first light, blend, spread across seven LEDs, repeat, rotate, or assign bulbs in order from the bottom. A scene palette uses the swatches you specify. Use its scene activation or a related state as the trigger. Warm and cool white are approximations. The LEDs reproduce hue or white, not full RGB saturation.

## Animation Studio

Select a preset and choose **Edit animation**. Firmware effects expose settings while keeping the underlying effect fixed. Full-bar blink, chase and travel families offer supported discrete speeds. Flicker Fox built-ins can be customized and reset with Restore original. User animations can be renamed, duplicated or deleted after removing references. Renaming changes the display name while preserving the action identifier. **Duplicate animation** creates a separate identifier.

Use the firmware slider for the available speed steps. Fixed firmware timing cannot be changed. **Create adjustable sequence** makes an independent approximation where offered. New sequences have a 0.25× to 4× speed control. Faster steps may be skipped on the radio. Changing speed leaves duration alone.

Default segment selections seed new assignments. A group selected in Studio copies its segment numbers for portability. Existing assignments keep their own segment selection. In Button Manager or LED Bar Automations & Notifications expand Playback overrides and check only the settings to replace. Uncheck to follow the latest saved value. Status rules follow their condition instead of a countdown. A non-repeating sequence holds the last step until expiration. The simulator loops for comparison. Test on switch uses unsaved edits for up to two minutes, or ten seconds for continuous playback.

Use **Create custom animation** to define frames, segments, colors and relative intensities. Save, then select **Flicker Fox** in the Home Assistant action picker. **Play animation** accepts multiple switches, a preset, optional shared group name, RGB, intensity, duration, priority and speed. **Stop animation** can narrow the selection by preset and group. Refresh the action editor after changing the library. Choose a group present on every target.

Duration controls total playback. Speed controls progression where adjustable. A short duration may truncate a fill. Individual LED Testing in LED Manager uses temporary overrides. Stop test playback to reveal the current winning display. Adjacent colors may blend through the diffuser. Power Down now requests red (hue zero). Existing copies retain their own colors.

The virtual KITT scanner bounces with a fading trail. Physical full-bar playback uses native chase. Welcome Wiggle uses open/close for three seconds. Native effects have firmware-defined timing. A segmented overlay may substitute pulse for a bar-only effect. Complex frames are sampled and may skip steps. Each switch receives at most one LED command every 320 ms on Zigbee or 600 ms on Z-Wave, with one command per scheduler pass across the installation. These are software limits, not measured network capacity. See the manufacturer guides for [whole-bar](https://help.inovelli.com/en/articles/11357013-blue-series-led-notifications-with-mqtt-publish-zigbee2mqtt) and [single-LED](https://help.inovelli.com/en/articles/11357275-blue-series-single-led-notifications-with-mqtt-publish-zigbee2mqtt) effects.

## Profiles, backups and recovery

**Profiles** captures a switch's rules, groups, priorities, default Echo sources and readable writable configuration. Choose a saved profile or another switch. Select matching devices, review mappings, choose **Preview configuration changes**, inspect the draft and save. **Discard profile preview** restores the pre-preview programming on affected switches, including any earlier unsaved edits. Subsequent edits to those switches are discarded. Hardware changes are presented separately for each target. Check every changed value, particularly wiring, output and startup settings. The shared animation library stays reusable. For Blue LED defaults, individual color 255 and intensity 101 inherit the bar setting. Whole-bar color 255 means white. Ordinary intensity is shown as a percentage. Hue swatches are approximate. Expand raw details to compare against the device documentation.

**Backup & Restore** exports versioned JSON for one switch or the installation. Both include shared animations and settings. The full export includes profiles. The file contains resource names and rules. Store it privately and never enter credentials into rule names or values. Broker credentials, authentication data, logs, Guest Mode recovery records and radio topics are not part of the format.

Import only trusted files. Choose compatible destinations, remap missing targets, select sections and review before saving. Selected shared sections replace their previous values. Unmapped switches are skipped. Restore dependent groups and animations with their rules. Five pre-change snapshots are retained by default. Adjust retention, download, restore or delete entries under Backup & Restore. Older snapshots may lack timestamps. Guest schedules in downloads are informational. Active recovery records stay local. Restoring a snapshot does not send hardware commands. Use the separate hardware review to apply saved differences. Keep a Home Assistant backup for system recovery.

## Hardware and Guest Mode

Hardware shows available configuration entities and diagnostics. A missing control means the adapter lacks a suitable writable entity. Readback is based on HA state and can be optimistic. Confirm physical behavior. Review [Blue parameters](https://help.inovelli.com/en/articles/11689893-blue-series-on-off-switch-parameters) before changing the output mode or switch type. Never infer the wiring from a software value.

A bulk action updates the individual records. Changing one schedule replaces only that switch’s time. The backend checks the latest records every ten seconds, even with all panels closed. No independent group timer remains. If another panel changed a selected switch, review the refreshed records and select the intended switches again.

Guest Mode requires readable and writable Smart Bulb Mode and local protection controls. It records their previous values before attempting changes, pauses rules and disables those two options. Check each target. A failed change leaves the snapshot available and rules paused. Restore after reviewing reported values, or keep the current settings if you made a manual change. A dedicated triple, quadruple or quintuple gesture can toggle this mode while HA is online. Do not assign it until conventional switching is safe.

In **Guest Mode — Multiple Switches**, select the switches and choose an end time or indefinite operation. Their individual cards show the pending shared values beside the current operational status. Pending edits become operational when you apply them. While a schedule change is pending, the previous schedule remains active. Deselecting a switch removes its pending shared values. Editing its individual schedule removes it from the pending selection.

Use **Enable Guest Mode** or **Update Guest Mode** to apply a pending change. **Disable Guest Mode** restores the recorded hardware settings and resumes Flicker Fox rules. Times use the Home Assistant timezone. If a daylight-saving transition skips or repeats your chosen time, choose a different time.

Home Assistant evaluates due records on discovery and every ten seconds while running. You may close every browser. An offline switch remains pending. A mismatch, interrupted write or partial failure requires review. No action can run while Home Assistant is offline. Home Assistant reconciles overdue schedules after startup when the required controls report. Check the result for each switch. If reported settings differ from the expected guest state, review manual changes before resuming. External automations remain active.

On the [Blue on/off model](https://help.inovelli.com/en/articles/11689893-blue-series-on-off-switch-parameters), parameters 53 and 54 enable local double-tap brightness for the upper and lower paddles. Parameters 55 and 56 set those respective levels. The relay in on/off mode cannot vary load brightness. Check the exact model and firmware before applying any profile.

**Advanced Electrical Settings** groups P53 with P55 and P54 with P56 where exposed. Available ranges come from the device. Firmware matters, especially on the [Blue dimmer](https://help.inovelli.com/en/articles/8189241-blue-series-dimmer-switch-parameters) and [Red dimmer](https://help.inovelli.com/en/articles/8201814-red-series-dimmer-switch-parameters). Verify the physical installation before making any change.

A compatible wired auxiliary switch provides another control point. P123, when exposed, can distinguish its scenes from main paddle taps. The documented Blue MQTT action lists provide up, down and config events. Flicker Fox does not invent an auxiliary button from these events. Use a native HA event automation for separately reported auxiliary scenes.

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
- **Settings changed elsewhere** — export unsaved work if needed, reload and reapply. Keep the existing integration entry during upgrades.

### Panel troubleshooting

Update in place from v0.3.0, v0.4.0 v0.4.1 or v0.5.0. Version 0.6.1 keeps storage format 4 and the upgrade backup for older configurations. No switch reconfiguration is required.

If the recovery screen appears, note the version and message and select **Reload panel**. If it persists, check **Settings → System → Logs** and the browser console for Flicker Fox. If Home Assistant cannot load the initial loader itself, the panel cannot display its own error. Check the network requests for both loader.js and panel.js. Keep credentials, device identifiers and full logs private.

Check for 0.6.1 at the bottom after restarting and reloading the app. If scrolling fails, compare a fresh browser tab with the companion app. Record client version, zoom, pointer position, open dialogs and whether the sidebar itself scrolls. In browser developer tools check for a successful /flicker_fox_static/0.6.1/panel.js request.

## Physical acceptance checklist

1. Confirm v0.6.3 and the header icon. Try scrolling near the edges, over expanded hardware settings and in a long search list on desktop and phone.
2. Select a known dimmable group in any-source mode. Compare HA readings near 1%, 5%, 10% and 50% with the display. Check a paddle hold, external adjustment and restoration. Compare upper-segment glow against Individual LED Testing.
3. Rename an assigned custom animation and override one setting on one gesture. Verify the other assignment still uses Studio defaults.
4. During a safe window on a suitable wired load, check a short scheduled Guest Mode session with all panels closed. Confirm physical settings and prior rule states afterward.
5. Assign two independently controlled lights or groups to one gesture. Leave at least one member off. With **Only adjust lights that are on** selected, try both step directions and holds. Turn one participating light off from another control during a hold. Check that the remaining lights respond, off lights stay off and the meter lingers before restoring normal LEDs.

6. Review any paused assignments. For a switch that controls a multifunction device, test the upper and lower paddles separately and check that only the chosen light changes. Try a native light group assignment separately if you use one.
