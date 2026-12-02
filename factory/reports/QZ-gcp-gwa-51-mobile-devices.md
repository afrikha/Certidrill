# QZ-gcp-gwa-51-mobile-devices — report

File: `content/gcp-gwa/quizzes/51-mobile-devices.yaml` (10 questions, en only). Check: 0 problem(s), 0 warning(s).

Pages fetched on 2026-12-01: Compare mobile management features; Wipe corporate data from a device; Set up basic mobile device management; Add company-owned devices to the inventory; Approve, block, unblock, or delete a managed device.

## Chapter issues (not edited)

- **Device management rules**: the comparison page ticks them for **basic and advanced** (edition-gated: Enterprise, Frontline Standard/Plus, Education Standard/Plus, Cloud Identity Premium). The chapter's visibility table is fine, but its tip implies they are advanced-only features; worth a clarifying sentence.
- **Company-owned inventory**: the page describes only the CSV import of **serial numbers** (up to 100,000 per file); IMEI and bulk enrollment are not mentioned as ways to add to the inventory (chapter: "upload serial numbers or IMEIs ... or use bulk enrollment"). Devices whose users assign ownership during setup, or zero-touch devices, are **not listed in the inventory unless the admin adds them** (missing from the chapter; tested in Q9). Company-owned Android needs Education Standard/Plus **with the Endpoint Education Upgrade** (chapter says Education Standard/Plus).
- **Wipe**: Windows 10/11 in Windows device management supports Wipe device only (no Wipe account). An Android device moved from advanced back to basic may only offer Wipe device. FRP option is described on the account-wipe flow; Google support can't unlock a reset device. Not in the chapter.
- **Approvals**: approval happens in **Devices > Mobile & endpoints > Device approvals** (More > Approve Devices); the chapter's device list section doesn't name that page. Deleting a device doesn't remove work data except on iOS.
- **Set up basic** page lists device audits under advanced, while the comparison page ticks device audits and alerts for basic (edition-gated). Inconsistent Google docs; no quiz question depends on it.

## Doubts

- Q8: assumes Business Plus costs less than Enterprise Standard (list prices); Business Plus supports advanced management and company-owned Android per the docs.
- The basic-management page does not confirm blocking under basic; the comparison page does.
