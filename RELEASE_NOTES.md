# Flicker Fox v0.3.0

- Scroll over the full panel, including desktop margins. The header shows the approved detective fox.
- Open **LED Manager → Brightness Meter Settings** to follow selected lights from any controller. Existing switches keep button-only activation by default. Inactive segments now receive explicit off commands.
- Choose **Edit animation** to customize presets. Change individual playback settings in buttons and notifications without copying the animation. Rename a custom preset without breaking assignments.
- Open **Advanced Electrical Settings** for local load controls and paired double-tap parameters. Check sensor readings without expanding each row.
- Schedule Guest Mode restoration for one switch or a selection using Home Assistant time. The backend retains pending restoration through outages.

## Upgrade

Back up Home Assistant, update the existing installation, restart once and refresh the panel. Keep the integration entry. The first upgrade saves a software snapshot for an existing configuration. Check selected devices and assignments before testing. Physical results depend on firmware, light reporting and the radio network.

[Setup, recovery and physical checks](https://github.com/danupshaw/Flicker-Fox/blob/v0.3.0/GUIDE.md)
