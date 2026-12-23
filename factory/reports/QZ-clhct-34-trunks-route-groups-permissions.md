# QZ-clhct-34-trunks-route-groups-permissions: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/34-trunks-route-groups-permissions.yaml`, 10 questions.

| Objective | Questions |
|---|---|
| 3.2.5 Trunks and route groups | 1, 2, 5, 6, 8, 9 |
| 3.2.7 Call permissions | 3, 4, 7, 10 |

- Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Four exhibits.
- The right answer is never the only longest option in the 6 `single` questions (two questions have four options of the same length). Positions: b, c, d, a, d, c.
- Check: `npx tsx factory/check-quiz.ts clhct 34-trunks-route-groups-permissions` gives 0 problem, 0 warning.
- The 31 mock-exam questions of these objectives were read. The quiz tests other decisions: status Unknown, choice of priorities, calls to Canada, automatic transfer of a call type, direction in the message of a trunk, five responses of a gateway, four results of the permissions, change of the address of a trunk, effect of a lost gateway on several uses, choice of a complete set of permissions.

## Pages read

- With `curl`, code 200: `https://help.webex.com/en-us/article/` + `n0xb944`, `nt2lz3d`, `q94e8c`, `t9xctu` (not cited).
- www.cisco.com: the Preferred Architecture for Webex Calling (August 2025), read with one WebFetch, alone in its message, for chapter 33 of the same group.

## Doubts

1. Question 6 rests only on the Preferred Architecture for the list of responses. The help pages speak of an unavailable trunk without any code.
2. Question 7: the pages give the order of the rules (user patterns, location patterns, call type), but no example with four results. The numbers are dialed in +E.164, since the form of the number compared with a pattern isn't documented.
3. Question 8: the page asks for a new trunk and the deletion of the old one. The check of the status before the change follows from the constraint of the stem (short interruption).
4. Question 5: the message is number 11 in the table of `n0xb944`. The stem says that the gateway answers `OPTIONS`, so the other direction is excluded.

## Chapter to complete / correct

Chapter `34-trunks-route-groups-permissions`: no wrong sentence found. Optional additions:

- Section `trunk-messages`: some messages (transport, name missing from CN or SAN, no `OPTIONS` from the gateway, server error) appear only when all the edge proxies meet the problem. With an **Impaired** trunk, they may be absent. Source: https://help.webex.com/en-us/article/n0xb944
- Section `trunk-messages`: two trunks can't use the same host name, even with different ports, and an FQDN must resolve to an A record, not to a CNAME. Same source.
- Section `permission-order`: among the digit patterns of one level, the pattern with the fewest expansions wins, as for the translation patterns. The numbers for the automatic transfer and the codes must be entered before they are selected. Source: https://help.webex.com/en-us/article/nt2lz3d

No instruction addressed to an AI was noticed in the pages.
