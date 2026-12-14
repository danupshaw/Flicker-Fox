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
