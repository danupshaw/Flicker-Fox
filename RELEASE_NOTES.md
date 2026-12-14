# Flicker Fox v0.4.0

- Scroll the entire panel, including the margins. Open help beside the relevant control. Named button actions update as you type.
- Manage Guest Mode from individual switch cards or select multiple switches for a shared schedule. Restore one, selected or all active switches.
- Compare current and proposed hardware values in Profiles. **Prepare unsaved changes** creates a draft. Save software changes and confirm physical changes separately.
- Adjust firmware speed in supported steps or use a software sequence for adjustable timing. Duration remains independent.
- Start a full brightness meter with one native command on an unreserved bar. Follow external light reports through built-in monitoring or an optional [Home Assistant blueprint](https://github.com/danupshaw/Flicker-Fox/blob/v0.4.0/custom_components/flicker_fox/blueprints/brightness_meter.yaml).

Back up Home Assistant, update the existing integration and restart Home Assistant. Reload the sidebar and confirm 0.4.0 in the footer. Existing settings carry forward. No automation is created automatically.

The panel passed wheel tests in local Home Assistant. Real trackpad behavior, radio timing, LED blending and relay operation still need field checks. [Setup and recovery](https://github.com/danupshaw/Flicker-Fox/blob/v0.4.0/GUIDE.md)
