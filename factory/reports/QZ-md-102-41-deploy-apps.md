# QZ-md-102-41-deploy-apps — notes

`content/md-102/quizzes/41-deploy-apps.yaml`: 10 questions, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 4.1.1 (q8), 4.1.2 (q5, q10), 4.1.3 (q4), 4.1.4 (q3), 4.1.5 (q9), 4.1.6 (q7), 4.1.7 (q6), 4.1.8 (q1), 4.1.9 (q2). Positions 6–10: yes/no ×2, multi, hotarea, dropdown.

## Chapter vs current Learn (fix in the chapter, not done here)

- **Path of Cloud Policy in Intune**. The chapter says **Apps** > **Policies for Microsoft 365** (EN and FR). The Cloud Policy overview (updated 2026-07-31) says **Apps** > **Policy** > **Policies for Office apps**. I couldn't see the portal, so the label must be checked there. The quiz doesn't use the path.
- **Removing an assignment**: "Removing an assignment doesn't normally uninstall the app". Learn (`configure-assignment-scope`) gives the exception: on Android Enterprise dedicated, fully managed and corporate-owned work profile devices, the app is removed. The word "normally" is right, but the exception is worth adding.

## Learn pages that contradict each other

- **Available to device groups on Android**: `assign-groups` limits the exception to fully managed and corporate-owned work profile devices, as in the chapter. `add-managed-google-play` says that apps can be made available to device groups "on both work profile devices and corporate-owned devices". q5 uses fully managed phones only, on which both pages agree.
- **Semi-Annual Enterprise Channel**: the update channels overview still says in its table that features arrive twice a year, under a banner that announces monthly updates from July 2026. The page on channel unification confirms the chapter. The quiz doesn't use this channel.
- **Supersedence limit**: the same page says 10 nodes, then 11. The quiz doesn't use the number.

## Deduced, not stated word for word

- q2, option d: "an unmet requirement gives the status Not applicable" comes from the chapter. The monitoring page only says that the status "isn't applicable".
- q6, s3: Learn says that an offboarded device "returns to the next highest-priority management source". The return to the channel of the settings catalog follows from that sentence.
- q9: Learn says that priority settles **conflicting** settings. The merge of settings that don't conflict (Setting2) and the GPO that applies to a user without any Cloud Policy configuration follow from it.
- q10, s3: Learn says that a missing dependency with **Automatically install** set to No stops the installation. The success after a separate assignment of Runtime follows from it.

## Design notes

- The new profile assignment of cloud update (q6) is described by Learn as rolling out gradually since May 2026, not as a preview.
- The decisions of the mock questions were avoided. Closest neighbours: `md102-4a-office-policy-tool-match` and `md102-4a-cloud-policy-priority` (q9 adds the merge and the ignored device), `md102-cs2c-lineview-supersedence` (q10 adds the dependency that isn't installed automatically).
