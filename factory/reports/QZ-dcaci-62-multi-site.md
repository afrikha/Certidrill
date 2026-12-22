# QZ-dcaci-62-multi-site — end-of-chapter quiz, DCACI chapter 62

File: `content/dcaci/quizzes/62-multi-site.yaml`, 10 questions `dcaci-qz-62-01` to `-10`, objective 6.2.1, English only, all `draft`.
Check (2026-12-22): `npx tsx factory/check-quiz.ts dcaci 62-multi-site` → 0 problem(s), 0 warning(s).

## Layout

| # | Diff. | Type | Decision tested |
|---|---|---|---|
| 1 | 1 | single | Role of the orchestrator |
| 2 | 1 | single | The sites of the template make an object local or stretched |
| 3 | 2 | single | VLAN 4 subinterface missing on the first ISN router |
| 4 | 2 | single | Shadow objects found on an APIC: keep them |
| 5 | 2 | single | Host routes for a stretched subnet behind stateful firewalls |
| 6 | 3 | ordering (4 of 6) | Undeploy templates in the order of their dependencies |
| 7 | 3 | dragdrop (5 targets, 6 items) | Template in which each object is defined, or shadow object |
| 8 | 3 | multi (2 of 5) | BGP speakers in two different pods, same number of sessions |
| 9 | 3 | single | Multi-Pod fabric as one site, with the TEP pool rules |
| 10 | 3 | multi (3 of 6) | Communications that fail with a given policy |

## Mock-exam overlap

The 23 bank questions of 6.2.1 were read. The closest ones, with the difference:

- 3 / `ms-isn-provider-needs`: there, VLAN 4 is only a wrong option (not extended between the sites); here, it is the missing router setting.
- 4 / `ms-shadow-epg-list`: the bank asks which EPGs exist; here, what to do with them.
- 7 / `ms-template-deploys-everywhere`: same rule for one of the five targets.
- 8 / `ms-count-overlay-teps`: same type of fabric; the bank counts addresses, the quiz places the speakers.
- 9 / `ms-change-domain-choice`, `ms-overlapping-tep-pools`, `6a-tep-pool-third-pod`: the same rules, combined in one design. The closest group.
- 10 / `ms-translation-triggers`: objects created by hand on both APICs are one of the three failures here.

## Sources

Four pages read with WebFetch on 2026-12-22: Multi-Site white paper, Multi-Pod white paper, and the Nexus Dashboard 4.3.1 articles on Orchestration and on Schemas and Application Templates. WebFetch returns extracts, not the full text (the site refused curl with HTTP 403), so the pages were not read from end to end. The reference titles are those of the bank questions; WebFetch gave a shorter title for the Multi-Site white paper and for the Schemas article.

## Not confirmed

- Nothing was tested on a fabric. The exhibits are written for the quiz; the interface of question 3 was not tested on a router.
- Question 3: the missing OSPF neighbor is deduced from the VLAN 4 tag of the spines and the need for a subinterface on the router.
- Question 6: the white paper gives the rule for all policy objects, with a VRF and a bridge domain as its example. Its use for contracts is an application of this rule.
- Question 8: the white paper recommends two speakers in different pods. It does not describe the loss of a pod: the effect is deduced from the fact that only speakers have sessions with other sites.
- Question 10: no extract read says explicitly that objects created with the same names on both APICs stay independent. The chapter and the bank (`ms-translation-triggers`) say so. The white paper says it for autonomous templates, and says that traffic without translation entries is dropped.

## Doubtful points avoided

CloudSec, scale figures, the 9150-byte MTU of the wizard as an answer (it appears only as a matching value in question 3), back-to-back spines in Multi-Pod, Remote Leaf multicast, the exact labels of the BUM option (the quiz says "BUM traffic between the sites").

## Chapter 62, points to check (not edited)

- The corrections listed in `FIX-dcaci-bank-anywhere.md` are still open (label `Inter-Fabric BUM Traffic Allow`, ARP flooding, third site, mixed paths).
- "The inter-site network": say explicitly that the first router also needs a subinterface tagged with VLAN 4 (question 3).
- "Schemas, templates and sites": the circular dependency could have the example of the white paper (VRF1 in template 1, BD1 in template 2, then EPG1 on BD1 added to template 1: refused).

No error was found in the bank questions of 6.2.1 for the points used here.
