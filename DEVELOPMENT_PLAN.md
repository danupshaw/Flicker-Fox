# Flicker Fox — Development plan

Smart Switch Management and Notification Center for Home Assistant.

**Status (2026-12-23)** · v0.6.3.

## v0.6.3 corrective acceptance

Reviewed shared standards 1.6.0 at `ac0b15d1a8a7c7b00df5b00d4ad7415c7c13938f`. Compared all 19 files in the published v0.6.2 archive against tag `065315e`.

The v0.6.2 picker included organization references alongside individual entities. Adding an entity to an existing selection kept the previous reference selected. The power executor expanded the old reference once per domain, including configuration switches. Entity targeting now validates stable references, resolves current registry identity and preflights every target before dispatching the action. The old settings remain recoverable through a pre-upgrade backup and paused actions expose their previous references for review.

Native groups receive commands as entities. Brightness adjustments with the on-only option skip groups so an off member cannot be switched on by a group command. Hardware-only actions retain their dedicated controls. Production hardware acceptance remains open.

## v0.6.2 corrective acceptance

Reviewed shared standards 1.6.0 at `ac0b15d1a8a7c7b00df5b00d4ad7415c7c13938f`. The v0.6.1 release archive matches all 19 packaged files from its tag, `6c9b0f0`. No storage or interchange format change.

Read-only registry inspection found two supported VZM30-SN devices with no device area or entity overrides, plus an existing area. The earlier panel kept the previously selected switch as an extra option and checked only hardware controls for entity memberships. The backend now normalizes memberships for every enabled registry entity attached to a compatible switch. The filtered list shows only matches and leaves excluded drafts attached to their original switches.

Adding a target used multi-selection while editing an individual target used a single-reference picker. Both now edit the same action target list. Result rows wrap long text independently of capsule button styling. Known group membership feeds both on-only brightness execution and meter aggregation. For fixed lighting effects, known group member capabilities narrow the choices alongside the group entity's own advertised capabilities.

The populated upgrade test saved a v0.6.1 browser-generated configuration through the published backend and reopened the same Home Assistant store with v0.6.2. Configuration, two backups and a scheduled Guest Mode recovery record matched before and after. Local Home Assistant Core 2025.12.5 opened all 11 views at 375, 768 and 1440 pixels and acknowledged a panel save over WebSocket. The standalone browser fixture exercises filtering, target rows, LED Manager expansion, light capabilities, Guest Mode scheduling, portability, wheel scrolling and target taps in Chromium and WebKit. Physical iOS and Android Companion App behavior, dimming and LED feedback remain acceptance work. No production hardware operations or configuration changes.

## v0.6.1 corrective acceptance

Reviewed standards 1.5.0 at `38c9c06ba1149f1b4d224fafbb05390896951392` and applied the owner-approved 1.6.0 update at `ac0b15d1a8a7c7b00df5b00d4ad7415c7c13938f`. The published v0.6.0 ZIP matches tag `478814f`.

The earlier brightness path awaited each command in order and exited on the first error. A native movement flag could survive a choice of several targets. Simulated tests cover independent dispatch, group expansion and failure isolation. The runtime now uses one dimmable-member resolver for commands and meter readings. Opaque groups are skipped for on-only dimming. No production hardware result is inferred from these tests.

Action expansion was keyed by render order and depended on the queued toggle event. The editor now captures its current expansion before rerendering and keeps action IDs stable during type changes. The former switch filter also automatically included the selected switch and depended on hardware entity membership. The contextual filter accounts for device and entity associations and labels an edited out-of-filter switch separately.

Guest Mode uses one persisted schedule per switch. Pending shared settings appear in both editors. An individual edit detaches the switch from the pending shared selection. The optional shared marker records how the operational setting was applied. Earlier schedules and recovery records remain valid without it.

The measured AI prompt comparison used 300 synthetic entities and identical requests. Character counts are before and after, with matching input targets selected for the new prompt. The old inventory option included all 300 entities.

| Request | v0.6.0 | v0.6.1 |
|---|---:|---:|
| Single light | 20,318 | 1,793 |
| Multiple lights | 20,315 | 1,916 |
| Non-light switch | 20,317 | 4,094 |
| Sensor notification | 20,362 | 4,139 |
| Custom animation | 6,507 | 3,981 |
| Mixed domains | 20,340 | 4,255 |
| Light with no local targets | 6,489 | 1,663 |

## v0.6.0 implementation and acceptance

Reviewed the shared standards at 1.2.0 (d2a3f15731791c725a9f1c1d078af0e43a4b930a) and applied the approved 1.3.0 update (096aece1b739c39e9ff72a687881890bffcd1177). The v0.5.0 published ZIP matches its tag. The two intervening commits add project governance.

Storage remains format 4. `onlyOn` is opt-in for legacy assignments and enabled for new step/hold drafts. The automation interchange is versioned independently. Its validator uses the same rule schemas. Imported definitions add disabled rules and resolve conflicts without replacing existing definitions. Standard save backs up the current configuration.

Home Assistant actions use an explicit typed catalog filtered against registered services and state capabilities. No arbitrary code or service data is accepted. Physical previews use commanded effects and documented defaults when available. Full live pixel telemetry, exact firmware frames, native support for every action and physical Companion App acceptance remain limited.

## v0.5.0 acceptance

- Use semantic surface, field, action, focus and selection colors for all future controls. Review every page across light and dark palettes. Keep the v0.4.1 scrolling viewport and independent error loader.
- Button copies use existing assignment and notification structures, stable references and backend validation. No new portable schema. Linked animations stay shared. Profile previews support undo before saving.
- The previous backend already stored one restoration time per switch. The missing protection was stale writes across sessions. Per-switch revisions now guard selected records under the same lock as the backend restoration scan. No separate group callbacks or historical schedule merge are needed. Existing records begin at revision zero and persist the counter on change. Guest recovery remains local to the physical installation.
- Regression checks cover three simulated switches, concurrent schedule edits, restart recovery, target remapping, gesture copies, heading edits, preview cancellation, responsive layouts, wheel and simulated touch. Physical switch and Companion App checks remain open.

## v0.4.1 blank panel investigation

Downloaded both published ZIPs and compared the component files with their tags. In local Core 2026.12.2 with frontend 20261125.5, v0.3.0 occupied 453 pixels at a 740-pixel desktop height. Version 0.4.0 loaded its script, configuration and icon and built the Overview inside a zero-height panel. Its absolute viewport contributed no intrinsic height. The percentage-height host depended on a definite parent height that the HA custom panel did not provide. Earlier tests used a 100vh fixture and an older HA frontend.

The scroll area now stays in normal flow inside a host sized to the dynamic viewport with safe-area allowances. The same setup measured 740 pixels. The versioned loader handles missing or invalid main scripts, startup timeouts, connection and rendering failures with fixed diagnostic messages. It cannot run if Home Assistant fails to fetch the loader itself.

The browser regression fixture reproduces automatic parent sizing and checks visible height, old element registrations, recovery, reload, navigation, wheel and emulated touch input. Local embedded Chromium tests exercised clean startup and configurations saved through the v0.3.0 and v0.4.0 release code. Both populated cases retained settings through save and reload, displayed all 11 views at 375, 768 and 1440 pixels and passed wheel and touch checks. Switch inventory was simulated. Companion apps, physical touchscreens and hardware remain unverified. No feature rollback or format change.

## v0.4.0 evidence and remaining checks

The v0.2.0 narrow scroll container missed margin input. Both v0.1.0 and v0.3.0 relied on host scrolling. The v0.3.0 release included the correction and scrolled in a local HA shell. Its standalone test missed embedding and stale registrations. A loaded tab can retain an older class because custom elements cannot be redefined. The specific field failure remains unconfirmed. The new element and asset URL are both versioned. One full-width inner viewport owns normal scrolling, without a wheel handler. Dialog lists retain their own overflow.

In local HA Core 2025.12.5 with simulated switch data, Chromium loaded the 0.4.0 module and artwork over HTTP. Wheel input at two horizontal positions on all 11 expanded views moved the heading 99–130 pixels. Standalone tests include small wheel deltas, touch emulation, selectors, help dismissal and layouts at 375, 768 and 1366 pixels. Review on a physical trackpad and iPhone remains open.

Guest Mode previously shared selection with Profiles and exposed one date editor. Separate individual and shared forms now use the existing backend recovery records. Tests cover independent schedules, replacement, cancellation, restart, overdue reconciliation and offline recovery. Profile drafts, inherited LED values, named action headings, discrete firmware speeds and adjustable software timing retain the existing configuration structure. Format 4 snapshots nonempty older configurations. Existing transaction state remains server-local.

The optional automation blueprint passes Home Assistant input substitution and automation schema validation. Tests exercise its service, repeated calls and the exclusive monitoring mode. Verify creation, duplication and toggling in the live automation editor. No physical settings or external automations are changed by migration.

### Meter dispatch budget

The old implementation sent all seven pixels even for a uniform state. A uniform native command plus exceptions now represents an exclusive meter. The next dispatch recomputes differences from reported levels. A competing alert or reservation disables the shortcut. No interpolated light state is used.

| Starting level | Initial writes, old → new | New first-to-last span | Large change writes, old → new |
|---|---|---|---|
| 0% | 7 → 1 | 0 s | 7 → 2 |
| 5% | 7 → 2 | 0.4 s | 7 → 3 |
| 25% | 7 → 3 | 0.8 s | 5 → 5 |
| 50% | 7 → 5 | 1.6 s | 1 → 1 |
| 75% | 7 → 3 | 0.8 s | 5 → 5 |
| 100% | 7 → 1 | 0 s | 7 → 2 |

Simulated MQTT dispatch with a 200 ms polling clock and 320 ms minimum spacing. The old initial span was 2.4 seconds throughout. One percentage point up (down at 100%) used one write in both versions. The next destination was 100 minus the starting percentage. The regression test enforces these command budgets. A zero span means one dispatch. This excludes first poll delay, network latency, LED response and optical effects. The Z-Wave interval remains 600 ms. Verify physical mixed bar and segment behavior, report lag and restoration on each firmware. No new physical testing on any adapter.

## v0.3.0 audit and acceptance

- v0.2.0 moved scrolling into the width-limited main element. The same wheel delta moved the center 222 pixels and the desktop margin zero. The restored full-width scroll owner moved 222 pixels at the margin. Browser tests cover wheel, fine deltas, touch emulation, modal results and expanded views. Verify actual trackpads and iOS WebView.
- Artwork landed after the previous tag. The primary icon is served locally, compared byte-for-byte with the approved original in tests and included under brand. The five originals remain in artwork/icons. Native sidebar registration still uses a glyph.
- v0.2.0 limited editing to copies. Button overrides captured several defaults at once. Notification overrides were absent. Studio now saves settings under stable keys and separates firmware parameters, editable definitions and user presets. Recheck native action labels in a live HA editor.
- The fractional meter calculation was present. An external report only renewed an active display. Inactive segments used zero-level solid, and short timers could expire before all writes completed. Verify explicit off, monitored-group activation, reported levels, native expiry and diffusion on hardware. No physical cause is presumed.
- Individual LED testing, assignment deletion checks, cumulative fills, multicolor effects, reference validation, guarded imports, profile copying, command throttling and firmware timers are retained. New tests cover the browser picker, firmware speed variants, fixed definitions, identity and low-level packets. Native timing and segmented approximations remain distinct.
- Guest Mode already stored per-device recovery data. Active schedules can now be replaced without taking a new hardware snapshot. HA time, DST validation, interval checks and readback protect overdue restoration. Interrupted transactions require review. Physical profiles and bulk relay behavior remain unverified.
- Versioned imports and pre-upgrade snapshots preserve old configuration. Earlier device replacement and Matter deferrals remain unchanged. See the [field checklist](GUIDE.md#physical-acceptance-checklist).

## v0.2.0 implementation and acceptance

- Button Manager groups existing records by physical control and gesture. The editor retains parallel assignments, drafts, names, stable target references and disabled states. Signed values retain direction. New holds vary adjustment size with speed.
- Notification and animation editors support segment previews and testing. The live meter has a separate lifetime and follows actual light reports. Test cancellation preserves other owners.
- Guest Mode preserves legacy recovery data and supports scheduled and indefinite operation. Reconcile overdue restoration against readback. Keep hardware application separate from software imports.
- Profiles distinguish saving, applying and copying. Restore accepts prior exports. Validation identifies incomplete references. History records reasons and times when available.
- Permanent engineering standard — prefer equivalent onboard operation. Leave relay settings and existing bindings alone. Use native timing and avoid unchanged writes. Coalesce frame updates, respect per-transport limits and verify packet counts in regression tests.
- Automated verification includes HA Core, adapter simulations, migration, scheduler and traffic checks, and browser review of eleven views at three widths. The [acceptance checklist](GUIDE.md#physical-acceptance-checklist) tracks physical work. Real iPhone safe areas, new effects, relay readback and live radio timing remain unverified. Earlier MQTT hardware findings do not establish ZHA or Z-Wave JS operation.

## Initial scope and architecture
- HACS custom integration, MIT license, local operation, dedicated responsive sidebar panel, UI configuration without mandatory YAML.
- Discover only verified compatible Inovelli switches, across Zigbee2MQTT, ZHA and Z-Wave JS. Matter/Thread deferred. Initial hardware includes Blue VZM30-SN and VZM31-SN; add verified Red models through protocol adapters. Never assume all models expose identical capabilities.
- Dynamically discover newly added switches without restart; inspect model, manufacturer, capabilities, availability and existing settings. No automatic changes until authorized.
- Stable registry/device identity and persistent settings; do not hardcode installation-specific IDs or names. Handle renames, removals, reused IDs, new devices and ambiguous associations.
- Use native HA areas, zones and labels (tags). Respect their actual semantics: areas and labels organize devices/entities and targets; geographic zones supply presence/location triggers or conditions, not fabricated device membership. Discover native registries dynamically; allow filtering, grouping and target selection where applicable.
- Central backend rule/event engine preferred over hundreds of generated automations; expose native HA actions and support existing scripts/automations. Document behavior and export rules regardless of implementation.

## User interface
- Reuse/adapt Battery Buddy theme engine; inspect existing code first.
- Professional purpose-built interface inspired by WiiM Home and ChatGPT iOS; not a generic device entity page. Consistent spacing, hierarchy, typography, accessible controls and responsive mobile/tablet/desktop design.
- Top device dropdown by friendly device name, not individual entities. One extensive device configuration view at a time. Collapsible sections with meaningful summaries and saved expansion preferences, contextual controls, progressive disclosure, unsaved-change indication, floating Save and Back to Top controls.
- Views: Overview, Button Manager, LED Manager, Animation Studio, Notification Rules, Profiles, Hardware, Guest Mode, Backup & Restore, Settings/Diagnostics and Guide.

## Button and automation builder
- Select physical button (upper/lower/configuration), supported gesture (single through quintuple taps, hold, release as exposed by model), optional conditions, then one or more actions. Inspect actual hardware events before implementing; distinguish reserved firmware gestures.
- Target individual HA lights, existing light groups, multiple targets, areas/labels where appropriate; scripts, scenes, automations and saved animations.
- Explicit on/off/toggle, on or toggle-on with fixed brightness/color/color temperature/transition/effect regardless of prior settings, apply fixed state even when already on, relative brightness, hold/release dimming, scene activation. Offer retain-existing-settings option. Capability-aware fields and predictable group toggle semantics.
- Independent paddles may control different light sets; configurable dimming direction and release behavior. Save activates rules; prevent duplicate subscriptions and conflicting actions.

## LED manager and rule builder
- Select individual LEDs, custom segment groups or whole bar; select HA entity/event/zone/button triggers and optional conditions; choose response (color, brightness, effect, duration, priority). Persistent state indicators for locks, doors, lights and arbitrary supported entities.
- Color Echo: temporary match when lights turn on, optional continuous mirror, designated bulb, blended group, scene palette, automatic per-bulb LED mapping and manual mapping; handle fewer/more bulbs than LEDs with selectable distribution/rotation. Approximate colors within hardware gamut.
- Brightness feedback: initialize from actual target brightness, track reported increases/decreases and external changes, show temporary level during dimming, stop on release, configurable timeout, recalculate current normal status afterward. Rate-limit/coalesce traffic and recover from missing release or unavailable devices.
- Central notification priority engine with configurable priorities, reserved segments, temporary overrides, expiration and restoration of current state. Nighttime brightness; critical alerts can override ordinary status; no stale security indications after reconnect.

## Animation Studio
- Built-in and custom sequences, interactive preview, test on physical device, save reusable presets; configurable color, speed, brightness and duration subject to hardware capabilities.
- Initial library: KITT Scanner (bouncing red scanner with fading trail), Welcome Wiggle (three-second excited door-opening animation), Color Echo, Celebration, Heartbeat, Aurora, Lighthouse, Red Alert, Blue Alert, Warp Drive, Power Up, Power Down, Goodbye, All Secure.
- Prefer native effects; sequence custom effects only within tested traffic limits. Clearly distinguish previews from physical behavior.
- All saved animations selectable in Flicker Fox builders and native HA visual automation/script actions (play/stop, target switches or LED groups, preset and optional overrides, priority/restoration). Other devices and integrations can trigger animations on compatible Inovelli targets without hardcoded dependencies.

## Profiles, portability and backup
- Save entire device configuration as preset; apply preset to new/existing device or copy directly from an existing device. Preview and remap target entities; validate compatibility before applying. Group/bulk operations, opt-in global notifications.
- Download/export/import individual and complete configurations, presets, button automations, LED rules, custom animations, priorities, global settings and themes. Versioned portable format, validation, selective restore, remapping, no secrets, backups before major changes/imports/migrations and rollback.

## Hardware management and Guest Mode
- Capability-aware smart bulb mode, local/remote protection, response delay, orientation, power restoration, LED defaults/scaling, energy reporting, firmware information and update availability, temperature/humidity/consumption where supported. Confirm changes affecting mains power.
- Per-switch and bulk Guest Mode: enable traditional physical relay operation for wired loads, suspend conflicting Flicker Fox rules, preserve prior configuration and provide one-click restoration. Clearly show mode and failures; respect manual changes during outages and reconcile on recovery rather than overwriting them.
- Custom online mode-toggle gesture; model-specific offline instructions. Test physical switching with HA, MQTT and coordinator offline. Only wired loads can be controlled by relay; Hue power-restoration settings must support illumination. No promise of configurable offline gesture: Inovelli acknowledged forwarding user's request to firmware team, no implementation confirmed. Do not modify firmware.

## Reliability and acceptance
- Restart/reconnect recovery, availability monitoring, stale notification expiry, diagnostics and testing tools, user guide. Protect against conflicting rules and changes outside integration; preserve preferences.
- Verify fresh installs, renames/reused IDs, added/removed devices, capability differences, backup/restore, profiles, UI responsiveness and usability, native HA actions, areas/labels/zone semantics, offline switching and recovery.
- Inspect first installed Blue switch via Z2M. Test button events, LED effects/priority restoration, animation smoothness, brightness latency, traffic limits, restart/power interruption and offline fallback. Other protocol adapters require documentation and automated/mock tests; explicitly report unverified real hardware/model combinations. Do not claim physical validation without evidence.
- Release only with synchronized manifest/version, README, release notes, tag/GitHub release, HACS update metadata and verification of actual installed version. Preserve settings/history. Include standard project disclaimer/warranty/support text approved by owner. Work is primary implementation environment; Codex only for concrete narrow blockers.

## Hardware migration (before development)
- First replace one KAUF switch, not Hue bulbs; retain Hue Bridge and existing bulb entities/groups/scenes. Audit switch-specific dependencies, backup HA, review Device Replacer mappings before applying; preserve compatible entity IDs, migrate button/LED rules, verify dashboards and behavior. Do not delete old device prematurely. Test reliability before purchasing remaining switches (suggested two weeks).
- Device Replacer source/behavior not yet audited; no bulk changes authorized by this plan.

## Deferred
- Migration Assistant for switch replacement and portable remapping enhancements beyond initial backup/import support.
- Matter/Thread and additional hardware families/models as separately approved.

## Implementation and verification · v0.1.0

The initial implementation is in custom_components/flicker_fox. The [guide](GUIDE.md) records supported paths, recovery semantics, limits and the physical checklist. Publication is gated by the release workflow. The [release page](https://github.com/danupshaw/Flicker-Fox/releases/tag/v0.1.0) and workflow log are authoritative for the published tag and download.

| Area | Implemented | Outstanding verification and limits |
| --- | --- | --- |
| Discovery | Manufacturer/model filtering, registry references, refresh, MQTT topic resolution and subscriptions, ZHA and Z-Wave JS events | Verify discovery payloads, gesture direction and completion behavior on each firmware. Reused controller node identities require manual review. |
| Rules | Central conditions and actions, group toggle, relative and held software dimming, live meter, zone counts, native animation actions | Physical timing and lost-release checks. Arbitrary service payloads run through HA scripts. |
| LEDs | Segments, priority, reservations, night scaling, broadcasts, expiry, restart journal, Color Echo, 14 presets and frame editor | KITT and Wiggle use native approximations. Physical smoothness, traffic and color accuracy remain unmeasured. Scene palette is user-defined. |
| Configuration | Profiles, bulk same-model staging, reference mapping, JSON validation, selective import, backups, rollback | Hardware snapshots cover exposed writable controls. Electrical application is separately confirmed. Cross-installation field and entity mapping still needs hands-on testing. No earlier released schema exists to migrate. |
| Hardware | Readback, suspension, Guest Mode and online shortcut, offline documentation | First Blue MQTT device inspected read-only. No live writes, load tests, outage tests or firmware changes. ZHA and Z-Wave JS use simulated hardware only. |
| Interface | Eleven sidebar views, adapted Battery Buddy palettes, preview, admin access and draft protection | Chromium fixture review at 375, 768 and 1366 px. Verify iOS WebView, live HA action picker, and installed Marketplace version on a real installation. |

Local automated checks cover 29 Python tests, including HA Core setup/unload/reload, state and service calls, plus 33 responsive view checks. Run the commands in [.github/workflows/verify.yml](.github/workflows/verify.yml) for the release environment. Unverified physical behaviors remain acceptance work for v0.1.0. The separate hardware migration is outside this installation package.
