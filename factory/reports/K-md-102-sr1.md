# K-md-102-sr1: 6 Yes/No series, MD-102 (2026-12-28)

18 questions, validator: 0 problems. 8 Yes, 10 No.

| Series (`md102-sr1-`) | Objective | Decision tested | Answers |
| --- | --- | --- | --- |
| ade-mfa | 1.2.5 | Conditional Access resource that asks for MFA at enrollment only | No, No, Yes |
| cloudpc-region | 2.1.7 | Move existing Cloud PCs to another region without data loss | No, Yes, No |
| gpo-display | 2.2.1 | Intune value against a GPO on hybrid joined PCs | No, No, Yes |
| app-control | 3.1.8 | Managed installer and App Control for Business | Yes, No, No |
| leaver-data | 4.2.1 | Remove work data from unenrolled phones | No, Yes, Yes |
| audit-retention | 5.2.1 | KQL on Intune audit events for 18 months | No, No, Yes |

Six series for five domains: `devices`, the domain with the largest weight, has two.

## Sources
Learn pages listed in the references, all read on 2026-12-28. No access refused; a few guessed Learn URLs returned 404 and were replaced through the Intune table of contents. No practice assessment or question site opened. Nothing was run in a tenant.

## Doubts
- ade-mfa: Learn's procedure also selects "Require device to be marked as compliant" for the Microsoft Intune Enrollment app, although the same page advises against device-based rules for enrollment. No solution uses this control.
- ade-mfa: Learn describes the user action "Register security information" but doesn't say that it has no effect on enrollment: deduced.
- gpo-display: Learn doesn't say that a migration leaves the GPO in place. Deduced: the tool works on an imported XML copy. The effect of unlinking a GPO is general Active Directory knowledge.
- gpo-display: that the 1,800 seconds of the GPO win before the change is a scenario fact; Learn describes a race with no guaranteed winner.
- cloudpc-region: the **Move** device action is in preview, so no solution uses it.
- audit-retention: 30 days is the workspace default on Learn; the page of the `IntuneAuditLogs` table gives no different value.

## Duplicates
`factory/dups.py md-102 0.45 60`: the pairs that contain these questions are inside one series, by design, except `audit-retention-2` with `sr2-policy-change-alert-2` (retention here, alert rule there: different decisions). Reread against the bank and against cs1 to cs4 as they stood at the end of this task: 10 case studies, the third one of cs3 not written yet. Nearby but different decisions: `1c-hello-gpo-conflict` (MDM Wins Over GP has no effect there), `cs2c-ignore-update-gpo` (Windows Update setting), `2a-cpc-image-rollout` (image, not region), `cs2b-returning-freelancer` (removal from the user-level wipe list), `5a-data-destinations` (destinations, not retention).

## French terms
- analytics retention: « conservation analytique (analytics retention) », our choice; Learn fr-fr: « conservation des données Analytics ».
- built-in controls: « contrôles intégrés (built-in controls) », as Learn fr-fr.
- managed installer: « installateur géré », as the course; Learn fr-fr: « programme d'installation géré ».
- user-level wipe: « effacement au niveau de l'utilisateur ».
- Portal values (Block access, Wipe data, Apply this configuration, MDM Wins Over GP) stay in English.
