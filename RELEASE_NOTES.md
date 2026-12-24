# Flicker Fox v0.6.3

Update to v0.6.3 and restart Home Assistant. Open **Button Manager** and look for **Review targets**. Choose the intended entities by their entity IDs, confirm the selection and save.

- Each action addresses the Home Assistant entities you explicitly select. Devices, areas, floors and labels are picker filters. Native group entities receive commands at their own entity IDs.
- The upgrade saves a recoverable backup and pauses actions that previously used aggregate targets. The original targets remain visible for review. Other actions on the same gesture can still run.
- **Only adjust lights that are on** skips native groups to protect off members. Select individual lights for this mode.

[Guide](https://github.com/danupshaw/Flicker-Fox/blob/v0.6.3/GUIDE.md)
