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
