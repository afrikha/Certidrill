# QZ-md-102-24-remote-actions — notes

`content/md-102/quizzes/24-remote-actions.yaml`: 10 questions, `draft`. Checker: 0 problem, 0 warning.
Objectives: 2.4.1 (q1, q6, q10), 2.4.2 (q8), 2.4.3 (q4), 2.4.4 (q7), 2.4.5 (q3), 2.4.6 (q5, q9), 2.4.7 (q2). Positions 6–10: dragdrop, yesno_statements, dropdown, ordering, multi.
Sources: Learn pages read on 2026-12-28. Nothing was run in a tenant, including the KQL query of q5.

## Chapter: sentences to correct or complete

- LAPS prerequisites, "Enable LAPS in the Microsoft Entra ID device settings": Learn requires it for Microsoft Entra joined devices, not for hybrid joined devices. Add "for Microsoft Entra joined devices".
- Device query, "The permission is Managed devices > Query": true for a single device. For multiple devices, the Learn page lists Help Desk Operator, or a custom role with Organization/Read and Managed devices/Read. The limits of that query (10 per minute, 1,000 per month, 3 joins) aren't in the chapter.
- Wipe with "keep enrollment state and associated user account": Learn says that user data and accounts are preserved. The table of the chapter says that personal data is removed.
- Minor: Autopilot automatic diagnostics capture is on by default, and Learn still labels it "(preview)".

No mock-exam question of 2.4.x was found wrong on the points checked.

## Contradiction on Learn

- BitLocker key rotation: the action page speaks of the operating system drive only, the BitLocker CSP (`RotateRecoveryPasswords`) of the operating system and fixed data drives. The chapter follows the action page. No question depends on it.

## Deduced or not stated word for word on Learn

- q5: "`take` returns any rows" is general KQL behavior, not on the Intune pages.
- q10: the order "delete the Autopilot registration once PC7 has left Intune" comes from the Autopilot registration page. The question asks for the three actions, not for their order. The sign-in with the local administrator after Retire is deduced from the loss of the Microsoft Entra join.

## Avoided

- Whether the security intelligence action also starts a scan, the exact role for the LAPS rotation, the Graph action `rotateBitLockerKeys` (beta only).

## French

French labels follow the French chapter; not checked in a French portal.
