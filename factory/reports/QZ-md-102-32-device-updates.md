# QZ-md-102-32-device-updates — notes

`content/md-102/quizzes/32-device-updates.yaml`: 10 questions, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 3.2.1 (q7), 3.2.2 (q1, q6, q10), 3.2.3 (q2, q9), 3.2.4 (q8), 3.2.5 (q3), 3.2.6 (q5), 3.2.7 (q4). Positions 6–10: hotarea, multi, yes/no ×2, dropdown.

## Chapter vs current Learn (fix in the chapter, not done here)

- **Delivery Optimization table, row LAN (1)** is out of date. EN: "LAN (1), the default | Devices behind the same public IP address". FR: « LAN (1), par défaut | Appareils derrière la même adresse IP publique ». The Delivery Optimization reference (updated 2026-12-09) says that on Windows 11 the LAN mode restricts peers to the local subnet by default. No quiz question depends on this row. Mock questions that use the LAN mode should be checked for the same point.
- **Undoing a hotpatch**: the chapter says to uninstall it and to install the standard cumulative update. Learn adds that a restart is needed. The explanation of q9 mentions the restart.

## To check (not verified)

- The chapter lists Teams among the workloads of Windows Autopatch. The table of the Autopatch groups page I fetched lists Windows, drivers, Microsoft 365 Apps and Edge, not Teams. I didn't look for another page. The quiz doesn't use this point.
- Apple: one Learn page says that a device ignores the other software update settings when an update enforcement is assigned, and the iOS/iPadOS planning guide says to use the two kinds of settings together. The quiz avoids this case.

## Deduced, not stated word for word

- q10: Learn says that **Uninstall** also pauses the same update type, and that a pause expires after 35 days. The end date of April 24 combines these two sentences. The statements use April 19 and April 28 to stay away from the exact day.
- q9: the calendar (April and July baselines, June as a hotpatch month) is the planned one. Microsoft can release an unplanned baseline, so the stem says that the planned calendar is followed.

## Design notes

- The decisions of the mock questions were avoided. New ones: a forgotten pause that expires, a cache age that is too short, a ring that blocks two other policies, a grace period with Conditional Access on personal devices, former MDM update policies on iPadOS 27, and an uninstall that also pauses.
