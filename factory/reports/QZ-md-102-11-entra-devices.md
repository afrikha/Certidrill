# QZ-md-102-11-entra-devices — notes

`content/md-102/quizzes/11-entra-devices.yaml`: 10 questions, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 1.1.1 (q1, q4, q7), 1.1.2 (q5, q8, q10), 1.1.3 (q2, q6), 1.1.4 (q3, q9). Positions 6–10: dropdown ×2, multi, hotarea, yes/no.

## Chapter to correct (not done here)

- **Lifecycle section, Autopilot devices**: "For an Autopilot device, delete the Autopilot registration in Intune before the Entra object." Learn (`/autopilot/registration-overview`) now says: delete the device from Intune, then deregister it from Windows Autopilot, and **don't manually delete the Microsoft Entra object** (for hybrid join, delete the computer object in Active Directory). No question uses this point.
- **Device settings, local administrator role**: the delay (new primary refresh token, up to four hours, then sign out and in) applies only to a user **already signed in** to the device. A user who never signed in to it gets the rights at the first sign-in (`assign-local-admin`). q10 states that Tech1 is already signed in.

## Doubts

- **Disabled Microsoft Entra joined device**: the chapter and the Learn FAQ say that cached credentials still open a session; `manage-stale-devices` says that users can't use the device to sign in. Learn contradicts itself, so no question uses it.
- The LAPS toggle is still labeled "(preview)" on `manage-device-identities`. Not used.

## Not verified

- q9: the rule combines patterns shown on the Learn page (`-any _ -startsWith "[ZTDId]"`, trust types, `deviceCategory`), but it wasn't run in a tenant.
- q8: the results are deduced from Learn (the maximum counts joined and registered devices, not hybrid joined ones), not from a test.
