# Mandatory shared development standards

The authoritative source is [Upshaw HA Design and Development Standards](https://github.com/danupshaw/Upshaw-HA-design-and-development-standards).

Before any design, development, testing, maintenance or release work, retrieve the current default-branch README, AGENTS.md and all applicable standards from that repository using authenticated access if necessary. Record the exact reviewed commit and declared version in the development handoff or release record. Apply mandatory and relevant conditional requirements; document departures from recommendations. Do not maintain duplicate copies of shared standards here. Project-specific instructions supplement the master standards; only explicitly owner-approved exceptions override them. Disclose conflicts or inability to retrieve the standards; do not assume compliance or publish unverified work. Updating the master does not automatically modify this application.

## Project-specific requirements and source documents

Read these local documents alongside the central standards before starting relevant work. Retain approved project design and architecture; distinguish shipped behavior, approved scope, historical evidence and unapproved roadmap proposals. Where older notes conflict with newer approved decisions, follow the latest approved decision; resolve genuine conflicts with the owner. Do not replace project-specific requirements with generic design defaults.

- [DEVELOPMENT_PLAN.md](DEVELOPMENT_PLAN.md) is the authoritative project-specific design and implementation/acceptance plan. Preserve the purpose-built switch-management interface, Battery Buddy-derived palette engine, single selected-switch configuration context, collapsible controls, semantic surfaces/fields/actions, full-width scrolling viewport and independent startup-error recovery established in v0.4.1–0.5.0.
- [GUIDE.md](GUIDE.md) documents current interaction and hardware contracts: button/target mapping, actual light-state brightness meter, LED animation/notification ownership and previews, profiles/backups, hardware controls and Guest Mode recovery. Follow the physical acceptance checklist; do not assume firmware/protocol capabilities or hardware verification. Keep approved detective-fox artwork.
- Read [README.md](README.md), [CHANGELOG.md](CHANGELOG.md) and [RELEASE_NOTES.md](RELEASE_NOTES.md) for current behavior and regression history; documented deferred features are not authorization.
