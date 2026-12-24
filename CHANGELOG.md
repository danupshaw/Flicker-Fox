# Flicker Fox v0.6.3

Update to v0.6.3 and restart Home Assistant. Open **Button Manager** and look for **Review targets**. Choose the intended entities by their entity IDs, confirm the selection and save.

- Each action addresses the Home Assistant entities you explicitly select. Devices, areas, floors and labels are picker filters. Native group entities receive commands at their own entity IDs.
- The upgrade saves a recoverable backup and pauses actions that previously used aggregate targets. The original targets remain visible for review. Other actions on the same gesture can still run.
- **Only adjust lights that are on** skips native groups to protect off members. Select individual lights for this mode.

[Guide](https://github.com/danupshaw/Flicker-Fox/blob/v0.6.3/GUIDE.md)

# Flicker Fox v0.6.2

Update the existing integration and restart Home Assistant when convenient. Saved gestures, profiles, effects and Guest Mode schedules carry forward.

- Filter switches by their Home Assistant areas, floors and labels. Draft edits stay with their original switch when a filter excludes it.
- Add or edit multiple targets in one picker. Review the full selection, confirm with **OK**, or keep your previous selection with **Cancel**.
- Choose a light effect shared by the selected lights. The white warmth slider shows an illustrative temperature gradient.
- LED Manager opens with its controls collapsed. Guest Mode separates active schedules from pending changes and uses compact date and time fields.
- Create with AI accepts involved resources and compatible Inovelli switches separately. You choose what local context the prompt includes.

[Guide](https://github.com/danupshaw/Flicker-Fox/blob/v0.6.2/GUIDE.md)

# Flicker Fox v0.6.1

Update the existing integration and restart Home Assistant when convenient. Existing gestures keep their brightness settings.

- Brightness steps and holds process each eligible light, including known members of overlapping groups. A failed light command no longer prevents the other commands. The on-only setting skips off lights and groups without known membership.
- Keep your place while editing. Filter switches beside the switch selector and open any of the three switch managers from Overview.
- Review shared and independent Guest Mode schedules before applying them. Disabling Guest Mode restores the recorded switch settings.
- Use compact buttons, synchronized numeric sliders and a compact named-color list. Color swatches are integrated into their controls.
- Create with AI includes only the local targets you select and keeps the JSON import preview.

[Guide](https://github.com/danupshaw/Flicker-Fox/blob/v0.6.1/GUIDE.md)

# Flicker Fox v0.6.0

Update the existing integration and restart Home Assistant when convenient. Existing gestures keep their settings. New brightness steps and holds default to adjusting lights that are already on.

- Program Home Assistant switches, fans, media players, covers, locks, climate devices and other supported entities.
- Select multiple targets before closing the picker. Review and keep or cancel the selection.
- Use the physical illustration to choose a paddle and simulate its gesture. Overview separately shows inferred LED state.
- Pick colors using hex, named colors, a spectrum or white warmth.
- Share automations as JSON or generate an optional prompt for an AI assistant. Imports are added disabled for review.
- Review explicit disabled and Guest Mode states. Pill buttons and consistent spacing apply across the panel.

[Guide](https://github.com/danupshaw/Flicker-Fox/blob/v0.6.0/GUIDE.md) · [Automation schema](https://github.com/danupshaw/Flicker-Fox/blob/v0.6.0/AUTOMATION_SCHEMA.md)

# Flicker Fox v0.5.0

- Copy a whole button or a single gesture between paddles and switches. Review assignments and remap targets before saving.
- Find named rules in **LED Bar Automations & Notifications**. LED Manager now explains reservations and the priority 90 threshold.
- Preview profile changes and discard them before saving. Physical switch settings still require separate confirmation.
- Manage individual and shared Guest Mode schedules together. An older panel cannot silently replace a newer schedule.
- Fields, buttons, focused controls and nested sections are easier to distinguish across all four palettes. The scrolling layout from v0.4.1 is unchanged.

Update the existing installation, restart Home Assistant when convenient and reopen the sidebar. Existing programming, theme choices and Guest Mode schedules carry forward. [Guide](https://github.com/danupshaw/Flicker-Fox/blob/v0.5.0/GUIDE.md)

# Flicker Fox v0.4.1

This patch restores the sidebar on Home Assistant layouts where v0.4.0 opened a blank page. Scrolling, Guest Mode, saved animations and the brightness meter remain available. A separate loader now shows a versioned error and reload button if the main script or initial configuration request fails.

Update Flicker Fox in Marketplace, restart Home Assistant when convenient and reopen the panel. Check for 0.4.1 in the footer. Keep your existing integration entry and settings. No reset or new automation setup is needed.

[Installation and troubleshooting](https://github.com/danupshaw/Flicker-Fox/blob/v0.4.1/GUIDE.md#panel-troubleshooting)

# Flicker Fox v0.4.0

- Scroll the entire panel, including the margins. Open help beside the relevant control. Named button actions update as you type.
- Manage Guest Mode from individual switch cards or select multiple switches for a shared schedule. Restore one, selected or all active switches.
- Compare current and proposed hardware values in Profiles. **Prepare unsaved changes** creates a draft. Save software changes and confirm physical changes separately.
- Adjust firmware speed in supported steps or use a software sequence for adjustable timing. Duration remains independent.
- Start a full brightness meter with one native command on an unreserved bar. Follow external light reports through built-in monitoring or an optional [Home Assistant blueprint](https://github.com/danupshaw/Flicker-Fox/blob/v0.4.0/custom_components/flicker_fox/blueprints/brightness_meter.yaml).

Back up Home Assistant, update the existing integration and restart Home Assistant. Reload the sidebar and confirm 0.4.0 in the footer. Existing settings carry forward. No automation is created automatically.

The panel passed wheel tests in local Home Assistant. Real trackpad behavior, radio timing, LED blending and relay operation still need field checks. [Setup and recovery](https://github.com/danupshaw/Flicker-Fox/blob/v0.4.0/GUIDE.md)

# Flicker Fox v0.3.0

- Scroll over the full panel, including desktop margins. The header shows the approved detective fox.
- Open **LED Manager → Brightness Meter Settings** to follow selected lights from any controller. Existing switches keep button-only activation by default. Inactive segments now receive explicit off commands.
- Choose **Edit animation** to customize presets. Change individual playback settings in buttons and notifications without copying the animation. Rename a custom preset without breaking assignments.
- Open **Advanced Electrical Settings** for local load controls and paired double-tap parameters. Check sensor readings without expanding each row.
- Schedule Guest Mode restoration for one switch or a selection using Home Assistant time. The backend retains pending restoration through outages.

## Upgrade

Back up Home Assistant, update the existing installation, restart once and refresh the panel. Keep the integration entry. The first upgrade saves a software snapshot for an existing configuration. Check selected devices and assignments before testing. Physical results depend on firmware, light reporting and the radio network.

[Setup, recovery and physical checks](https://github.com/danupshaw/Flicker-Fox/blob/v0.3.0/GUIDE.md)

# Flicker Fox v0.2.0

Choose a paddle and see its configured gestures together. Search lights and groups by name or entity ID, name conditions and actions, and add LED responses directly to a gesture.

- Brighten or dim by a step or until release. The seven-segment meter follows reported light brightness and lingers for three seconds by default.
- Try seven colors together in Individual LED Testing. Power Up and Power Down now fill and empty cumulatively. Aurora and Celebration use multiple hues.
- Schedule Guest Mode restoration or restore manually. Review individual physical settings separately when copying profiles.
- Review dated configuration backups and adjust retention. Save errors now identify the affected assignment.

## Updating from v0.1.0

Back up Home Assistant, install the update, restart once and refresh the sidebar. Keep the existing integration entry. Existing assignments, enabled states, signed adjustments, saved animations, themes and profiles carry forward. Newly saved programming takes effect immediately.

Segment updates are paced and may lag the preview. Verify the wired load before using Guest Mode. See the [guide](https://github.com/danupshaw/Flicker-Fox/blob/v0.2.0/GUIDE.md) for compatibility, recovery and physical checks.

### Engineering changes

- Keep the original rule records and show matching assignments in a shared gesture editor. Preserve disabled rules and prevent empty target references in unrelated drafts.
- Separate live feedback from timed animations. Send only changed segments, use native timed effects where available and scope test cancellation to the preview.
- Correct the orange-red Power Down default to hue zero. Preserve user copies.
- Add confirmation and dependency checks, safe-area spacing, grouped hardware help, restart reconciliation and versioned software snapshots.

# Flicker Fox v0.1.0

- Assign paddle and favorites gestures to lights, scenes, scripts and automations.
- Show status, priority alerts and live light colors on the seven-segment bar.
- Play 14 built-in animations and save custom sequences for use in Home Assistant.
- Review switch settings, copy profiles and back up your configuration.

## After installing

Restart Home Assistant and add Flicker Fox under Devices & services. Check the selected model and try a short preview before enabling rules. Firmware animations can differ from the preview. Physical validation remains pending across the supported models. Review the [hardware and recovery guide](https://github.com/danupshaw/Flicker-Fox/blob/v0.1.0/GUIDE.md) before using Guest Mode.
