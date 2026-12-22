# QZ-dcaci-16-contracts — quiz report (2026-12-22)

`content/dcaci/quizzes/16-contracts.yaml`: 10 questions, English only, draft, all on 1.6.6. Types: single 6 (01, 02, 03, 05, 08, 09), multi 2 (07, 10), dragdrop 1 (04), ordering 1 (06). Difficulty 1, 1, 2, 2, 2, then 3. Exhibits (07, 08, 10) are in the `exhibits:` field.

Check: `npx tsx factory/check-quiz.ts dcaci 16-contracts` → 0 problem(s), 0 warning(s).

## Decisions tested

| Q | Decision | Source of the deciding fact |
| --- | --- | --- |
| 01 | Traffic permitted without a contract | Contract Guide, FAQ |
| 02 | Place of vzAny in the GUI | vzAny KB, Contract Guide |
| 03 | Preferred group enabled on the VRF only | Contract Guide; Basic Configuration Guide 6.2(x) |
| 04 | Taboo, contract master, export, Log | Contract Guide; contract inheritance 6.2(x) |
| 05 | Return filter when Apply Both Directions is off | Contract Guide |
| 06 | Relative order of five rules that match one packet | Contract Guide, zoning-rule priorities |
| 07 | Membership of the preferred group read from the zoning rules | Contract Guide, preferred group example |
| 08 | Deny priority level: permit, then deny, then vzAny | 6.2(x) page on permit and deny rules; Contract Guide, "Deny priorities" |
| 09 | Provider and consumer of a deny contract between vzAny and an external EPG | Contract Guide, priorities and vzAny |
| 10 | Preferred group combined with two vzAny contracts (`default` filter and specific filter) | Design Guide, "Contracts and Filtering Rule Priorities"; Contract Guide |

## Sources

The pages were downloaded with curl and searched as full text, not read through WebFetch: Contract Guide (updated 2026-12-02), Design Guide, vzAny KB, Fundamentals 6.2(x) policy model, and 12 pages of the Basic Configuration Guide 6.2(x). First requests with a browser user agent were refused by www.cisco.com; curl's default user agent was accepted.

The former URL of the Contract Guide (`.../solutions/collateral/.../white-paper-c11-743951.html`), used in the bank and in other quizzes, now redirects to `.../products/collateral/networking/cloud-networking/application-centric-infrastructure/contract-guide.html`. This quiz cites the new URL.

## Doubtful points kept out of the answers

- Contract labels with ESGs, ESG with an external EPG, vzAny permit-all compared with an unenforced VRF (C-dcaci-2, doubts 1, 3, 6): not used.
- Priority numbers (doubt 4): no answer requires a number by heart. 06 and 10 use the relative order, 07 shows the numbers, 08 describes the levels.
- Inter-VRF contracts: not used. Contract export (04) appears only as a definition.

## For a human reviewer

1. Nothing was run on a fabric. The exhibit of 07 follows the layout and the priority names of the Contract Guide with other IDs and names; some rules and columns are omitted, as its title says. The exhibits of 08 and 10 are lists of settings, not APIC output.
2. 08, 09 and 10: results deduced from the documented priorities. No Cisco page shows these exact scenarios. For 09, the Contract Guide lists the deny action as supported for vzAny-to-EPG and EPG-to-vzAny rules.
3. 08: the Lowest level would also meet the requirement (deny wins over the vzAny permit at the same level). It is in the exhibit but not in the options.
4. Closest bank questions, with a different decision: `dcaci-1c-ctr-reverse-filter` (05: separate filters instead of an option to enable), `dcaci-1c-ctr-preferred-group-members` (10 adds vzAny; 07 starts from the leaf rules), `dcaci-1c-ctr-deny-over-vzany` (08 and 09: configuration choice instead of reading rules).

## Chapter 16

No wrong statement found in the points tested. Possible corrections and additions:

- "vzAny", limit on the scope Application Profile: the chapter says that the wildcard is expanded into individual rules. The Contract Guide says this for vzAny-to-EPG, and that the behavior is not implemented for vzAny-to-vzAny. Not tested.
- "Actions": name the deny priority levels (default, highest, medium, lowest) and their equivalents. Question 08 gives them in its exhibit.
- "Preferred group": say that a vzAny-to-vzAny contract with a specific filter still applies to excluded EPGs, while one with the `default` filter comes after the deny rules. The priority table contains the facts, but question 10 needs the conclusion.
- "Inheritance": an EPG can have several contract masters.

No error found in the mock-exam questions of 1.6.6.
