# QZ-md-102-31-endpoint-security — notes

`content/md-102/quizzes/31-endpoint-security.yaml`: 10 questions, `draft`. Checker: 0 problem, 0 warning.
Objectives: 3.1.1 (q3), 3.1.2 (q7), 3.1.3 (q4), 3.1.4 (q2, q9), 3.1.5 (q1), 3.1.6 (q6, q10), 3.1.7 (q8), 3.1.8 (q5). Positions 6–10: ordering, yesno_statements, dropdown, dropdown, multi.
Sources: Learn pages read on 2026-12-28. Nothing was run in a tenant.

## Chapter: points to complete (no wrong sentence found)

- Tamper protection: the security settings management page says that the setting is now an option of **Controlled Configuration (Device)** in the Windows Security experience profile, with "Tamper Protection (On)" as before. The chapter doesn't name this setting. Controlled configuration itself is in preview.
- Security settings management: the chapter lists antivirus, firewall, ASR and EDR. In the ASR type, only the Attack Surface Reduction Rules profile is supported; Device Control isn't.
- FileVault: users also find their key in the mobile Company Portal apps. The website stays the primary method.

No mock-exam question of 3.1.x was found wrong on the points checked.

## Deduced or not stated word for word on Learn

- q8: "disk encryption isn't delivered to an unenrolled PC" is deduced from its absence in the table of supported profiles.
- q9: Learn says that a global exclusion applies to all the ASR rules of the device, because the device gets a superset of the settings. The case of a rule and an exclusion that come from two profiles is the direct application, not a Learn example.
- q7: "the key of a deleted object is no longer shown in Intune" combines the Entra page (deleting a device removes its BitLocker keys) with the storage of the keys in Microsoft Entra ID.
- q10: each fact is on the configuration page; the diagnosis of the three faults is a combination.
- q6: the order follows the workflow example of Learn; the first step comes from the prerequisites.

## Avoided

- Warn mode and Unblock, location of the Defender connector (Learn pages disagree), My Account portal, Plan 1 response actions, reusable settings groups, CIS baseline and other previews.
- Antivirus agent status report as an answer choice of q3: Learn says that it also calls out unhealthy devices, so it would compete with Unhealthy endpoints.

## Close to mock-exam questions, but a different decision

- q10 and `md102-3a-mde-integration-places`, `md102-3a-mde-risk-levels`: here the candidate repairs an existing configuration.
- q6 and `md102-5a-security-team-tracking`: here the order of the work, not the name of the feature.

## French

French labels follow the French chapter; not checked in a French portal.
