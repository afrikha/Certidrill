# QZ-md-102-23-intune-suite — notes

`content/md-102/quizzes/23-intune-suite.yaml`: 10 questions, `draft`. Checker: 0 problem, 0 warning.
Objectives: 2.3.1 (q8, q10), 2.3.2 (q4, q6), 2.3.3 (q5), 2.3.4 (q2, q9), 2.3.5 (q1, q7), 2.3.6 (q3). Positions 6–10: multi, yesno_statements, single, ordering, dropdown.
Sources: Learn pages read on 2026-12-28. Nothing was run in a tenant.

## Chapter: sentences to complete (minor)

- Cloud PKI, "The revocation list is published every 3.5 days and is valid for 7": add that it is also refreshed at each revocation.
- Remote Help, "both licensed": on Android Enterprise dedicated devices, only the helper needs a license.
- Licence table, Remote Help and Advanced Analytics ("Plan 2, Intune Suite or standalone"): both Learn pages now ask for "a subscription in addition to Microsoft Intune Plan 1 or Plan 2", so Plan 2 alone doesn't seem to be enough. Already a known doubt; no question depends on it.

No mock-exam question of 2.3.x was found wrong on the points checked.

## Deduced or not stated word for word on Learn

- q2: the three wrong profile types are described from general knowledge; the page that was read confirms only that Cloud PKI uses SCEP.
- q7: the prerequisites page lists UDP 443 as required; the overview says that the TCP/TLS channel is the backup data channel when UDP can't be established. The question follows the overview, like the chapter.
- q8: two settings policies with different values on one device conflict, and the client goes back to its default behavior. The question doesn't ask for this temporary result.
- q9: the question states that the old hierarchy must be removed before any creation, because after the deletion of the issuing CA a new root could otherwise be created before the deletion of the old one. The order revoke, delete the issuing CA, delete the root comes from the page on CA deletion; the chapter doesn't describe it.
- q10: the precedence (Deny, then user before device, then hash) is read as an ordered list on the planning page. The case "user rule without hash against device rule with hash" is deduced from this order; Learn gives no example.

## Avoided

- Licence plans, LAPS, child process details of EPM, reusable settings, CIS audit baseline (preview).

## French

French labels follow the French chapter; not checked in a French portal.
