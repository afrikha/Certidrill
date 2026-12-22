# QZ-ensdwi-14-cloud-onramp — report

`content/ensdwi/quizzes/14-cloud-onramp.yaml`: 10 questions, all `draft`, English only. `check-quiz`: 0 problem(s), 0 warning(s).

- Objectives: 1.3.1 = 4 (q1, q4, q6, q10), 1.3.2 = 2 (q2, q8), 1.3.3 = 2 (q3, q7), 1.3.4 = 2 (q5, q9).
- Types: 6 single, 2 multi (q6, q10), 1 dragdrop (q8), 1 ordering (q9). Difficulty 1, 1, 2, 2, 2, then 3.

## Sources (WebFetch, 2026-12-22)

- Cloud OnRamp guide, Release 26.x and Later: SaaS 20.3.1–20.14.x, SaaS 20.15.1 and later (read, not cited), Multicloud, AWS, Megaport.
- Colocation Solution Guide, Release 20.10.1: Information About, Configure, High Availability.
- WebFetch returns short quotes and summaries, not full pages. Page titles are copied from the mock-exam references corrected by FIX-ensdwi-bank-architecture.

## Doubts

- q7 (Colocation): what happens when a CSP device fails is in the 20.10.1 High Availability page, not in the chapter. The chapter gives the reasoning (VNFs run on the CSP devices, switches are only the fabric), not the recovery step. A sentence in the chapter would help.
- q10: the guide also says that, when no local DIA path is available, traffic follows the other routing features of the site. The stem therefore states the hybrid scenario, and the gateway exit has 0 % loss. The guide gives no numeric rule for comparing exits; the values were chosen so that one exit is clearly better.
- q10 exhibit: both layouts (`local-exits`, `gateway-exits`) were seen on the SaaS 20.3.1–20.14.x page; the values are ours.
- q6: the VLAN TLOC and DNS-over-tunnel restrictions were found on the SaaS 20.3.1–20.14.x page only, so the stem names SD-WAN Manager 20.14.1 and IOS XE 17.14.1a.
- q9: the order is the one of the Megaport page. Template, license and segment steps are given as done, and VPC tagging is a distractor, because their exact place in the order is not fixed by a dependency.

## Chapter 14 points to check

- `show sdwan cloudexpress load-balance applications` was not found in the parts of the SaaS 20.3.1–20.14.x page that were read; the command reference page tried returned 404. No question uses it. Confirm or remove it.
- "A DIA exit is considered unavailable… the traffic follows normal routing": say that this applies when no gateway exit is available either (hybrid scenario).
- The section title "Colocation (17.x guide)" and the IaaS section: already reported in FIX-ensdwi-bank-architecture.

No error found in the mock-exam questions of 1.3.1–1.3.4 (stems, options and answers read; most explanations not read).
