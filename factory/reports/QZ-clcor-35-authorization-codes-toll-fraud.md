# QZ-clcor-35-authorization-codes-toll-fraud — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/35-authorization-codes-toll-fraud.yaml`: 10 questions. Objectives: 3.3.6 (5), 3.2.1 (5). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of the 6 `single` questions.

## Sources read (www.cisco.com with WebFetch, which returns extracts)

- Feature Configuration Guide 15: client matter codes and forced authorization codes, external call transfer restrictions, call forwarding, ad hoc conferencing.
- Validated design 14, security (first 100,000 characters). Call Reporting and Billing Administration Guide 15, CDR fields.
- System Configuration Guide 15, call routing. System Guide 4.2(1), route plans. Troubleshooting Guide 12.5(1), dial plans.

## Doubts and choices

- **Drop Ad Hoc Conference** (10): the guide recommends Never, to avoid conferences that end by accident; the validated design 14 recommends **When No OnNet Parties Remain in the Conference** against fraud. The question gives the value and asks only what stays possible.
- **Call Forward All and Block OffNet to OffNet Transfer**: no page says in these words that forwarding isn't concerned. In 06, the stem excludes any transfer; in 10, the open path rests on the forwarding policy.
- **Copy of a pattern without a code for the day** (08) and **order of the two partitions** (05): applications of documented rules (time schedule of a partition, equal matches), not Cisco examples.
- **Call records** (06): a short table, not a copy of a report. The guide for 15 says that the final number equals the original one when no forwarding occurred.
- Not asked: codes on speed dials (the guide contradicts itself), tone after a refused code (old guides only).
- Closest mock-exam questions: `clcor-3a-forward-all-policy` (04 starts from None), `clcor-3a-override-effect` (09 asks for a permission, not a refusal), `clcor-3d-fac-one-country-without-code` (07), `clcor-3a-match-path-protection` (06 starts from records).

## Access

- Every www.cisco.com WebFetch was alone in its message. No curl on that site, no git, no sub-agent, no refusal, no instruction addressed to an AI in what was read.

## Chapter to complete / correct

No error found. Optional, besides the additions of `factory/reports/Q-clcor-3a.md` and `Q-clcor-3d.md`:

- **35-authorization-codes-toll-fraud**, section `css-protections`, table row "**Use System Default** | The choice made for the cluster by the service parameter": add that the default value of this parameter is With Configured CSS. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_mp_c9779fc8_00_call-forwarding-12-0.html
- Same chapter, section `offnet-transfer`: patterns learned through ILS are OnNet, so a conference with such a party isn't dropped. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_mp_a61d542b_00_ad-hoc-conferencing-12-0.html
