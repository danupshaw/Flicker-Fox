# Flicker Fox

<img src="custom_components/flicker_fox/brand/icon.png" alt="Flicker Fox detective fox icon" width="160">

**Smart Switch Management and Notification Center for Home Assistant · v0.6.0**

Use an Inovelli paddle to control a room of lights, display household status on individual LEDs, or welcome someone home with a short animation. The rules run locally in Home Assistant while the sidebar is closed.

- Assign different lights to each paddle. Keep their last settings or apply a chosen brightness, color, white temperature and effect.
- Show several conditions on the same bar. Reserve segments, prioritize alerts and dim indicators overnight.
- Choose from 14 animations, build a sequence and use saved presets in the Home Assistant automation editor.
- Copy a configuration between matching switches, review the targets and export a backup.
- Review available hardware settings and temporarily restore conventional control on compatible wired loads.

## New in 0.6.0

Update the existing integration and restart Home Assistant when convenient. Existing gestures keep their settings. New brightness steps and holds default to adjusting lights that are already on.

- Program Home Assistant switches, fans, media players, covers, locks, climate devices and other supported entities.
- Select multiple targets before closing the picker. Review and keep or cancel the selection.
- Use the physical illustration to choose a paddle and simulate its gesture. Overview separately shows inferred LED state.
- Pick colors using hex, named colors, a spectrum or white warmth.
- Share automations as JSON or generate an optional prompt for an AI assistant. Imports are added disabled for review.
- Review explicit disabled and Guest Mode states. Pill buttons and consistent spacing apply across the panel.

[Guide](https://github.com/danupshaw/Flicker-Fox/blob/v0.6.0/GUIDE.md) · [Automation schema](https://github.com/danupshaw/Flicker-Fox/blob/v0.6.0/AUTOMATION_SCHEMA.md)

## Installation

1. Back up Home Assistant. Use Core 2025.12 or later with a supported switch already paired through Zigbee2MQTT, ZHA or Z-Wave JS.
2. Open HACS or Marketplace, open **Custom repositories** and add `https://github.com/danupshaw/Flicker-Fox` as **Integration**.
3. Download **Flicker Fox 0.6.0**. Restart Home Assistant when convenient.
4. Open **Settings → Devices & services → Add integration → Flicker Fox**. Confirm setup and open the administrator sidebar. Refresh the browser once if necessary.
5. Choose a switch and check **Hardware**. Start with a short **Animation Studio** preview. Setup does not change relay settings.

For manual installation, extract the [release ZIP](https://github.com/danupshaw/Flicker-Fox/releases/tag/v0.6.0) and copy the complete `custom_components/flicker_fox` folder into the matching directory under the Home Assistant configuration folder. Continue with the restart and setup steps.

## Before using the switch

Blue VZM30-SN and VZM31-SN and Red VZW30-SN and VZW31-SN are recognized. The adapters have automated coverage. Physical operation still needs confirmation on each model and firmware combination. The [guide](GUIDE.md) explains capability limits, offline operation, physical acceptance checks and how to recover a previous configuration.

**Check your wiring and load before changing hardware.** An HA rule cannot operate a separate bulb when its power has been cut. A status LED can be delayed or unavailable and should never be the only warning for an important condition.

## Updates

Use the integration update offered by HACS or Marketplace and follow its restart prompt. Check the version at the foot of the sidebar. [Release notes](RELEASE_NOTES.md) · [Changelog](CHANGELOG.md) · [Implementation status](DEVELOPMENT_PLAN.md) · [Report an issue](https://github.com/danupshaw/Flicker-Fox/issues)

The local theme palettes and mode selection are adapted from [Battery Buddy](https://github.com/danupshaw/Battery-Buddy/tree/06a59cb). Flicker Fox works independently. [MIT license](LICENSE).

## ⚠️ Disclaimer, Warranty, and Support

This project is independently developed and maintained on a voluntary basis. It is made available to the community in the hope that others will find it useful.

### No Warranty

This software is provided **"as is" and "as available," without warranty of any kind, either express or implied.** No guarantees are made regarding its functionality, reliability, stability, security, compatibility, performance, or continued development.

Installation and use of this software are entirely at your own risk.

### User Responsibility

By choosing to install or use this software, you assume responsibility for maintaining, troubleshooting, and recovering your own Home Assistant installation.

Users are strongly encouraged to maintain current backups before installing, updating, or modifying this software.

To the fullest extent permitted by applicable law, the developer assumes no responsibility or liability for data loss, system instability, configuration changes, service interruptions, incompatibilities, or other damages resulting from the installation, use, update, or removal of this software.

### Support and Bug Reporting

Bug reports, feature requests, constructive feedback, and community contributions are welcomed and encouraged. Please submit these through the repository's GitHub Issues section.

While I genuinely want to help users resolve problems and improve the software, my availability to provide support is limited by my professional and personal commitments.

Support is provided on a voluntary, best-effort basis. No guarantee is made regarding:

- Responses to reported issues or support requests.
- Timelines for investigating or resolving problems.
- Availability of bug fixes or software updates.
- Compatibility with future Home Assistant releases.
- Continued maintenance or development.
- The ability to repair or restore affected Home Assistant installations.

Users should be prepared to independently troubleshoot and resolve problems that may arise.

I appreciate your understanding, patience, and willingness to contribute to making this project better for everyone.

— Dan Upshaw
