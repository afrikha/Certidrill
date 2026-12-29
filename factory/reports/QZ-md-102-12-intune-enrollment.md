# QZ-md-102-12-intune-enrollment — notes

`content/md-102/quizzes/12-intune-enrollment.yaml`: 10 questions, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 1.2.1 (q3, q10), 1.2.2 (q4, q8, q9), 1.2.3 (q1), 1.2.4 (q2), 1.2.5 (q6), 1.2.6 (q5, q7). Positions 6–10: hotarea, dragdrop, single, multi, yes/no.

## Chapter to correct (not done here)

- **Windows errors table**: `0x80180002b` should be `0x8018002b`. The long form is a typo in one log excerpt of the Learn page. q4 uses the right code.
- **Restrictions**: the chapter doesn't say that minimum and maximum OS versions for iOS/iPadOS and Android are supported only for devices enrolled with Company Portal (`/intune/device-enrollment/restrictions`). q3 states that the iPhones use Company Portal.
- **Enrollment time grouping**: the chapter could add that it isn't supported with the staging token of fully managed devices.

## Doubts

- **NFC and token entry on corporate-owned devices with a work profile**: the chapter says "not on Android 11 or later"; Learn says only "running Android version 11.0". The mock question `md102-1b-android-token-facts` (statement s2, Android 15) depends on it and should be reviewed. No question here uses it.

## Not verified

- q10, s3: Learn says that a serial number makes an iPhone corporate-owned and excludes only the two user enrollment methods. It doesn't name web-based device enrollment explicitly.
- q9: the need to let the `package_{GUID}` account join devices is on the Windows troubleshooting page, not on the bulk enrollment page. The question doesn't depend on it.
- q8: "Windows Autopilot takes precedence over device preparation" comes from Learn; the deployment wasn't tested.
