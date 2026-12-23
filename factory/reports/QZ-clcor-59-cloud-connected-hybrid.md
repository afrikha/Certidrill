# QZ-clcor-59-cloud-connected-hybrid — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/59-cloud-connected-hybrid.yaml`: 10 questions: 5.9.1 (01, 03, 07), 5.10.1 (02, 04, 05, 06, 08, 09, 10). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is never the only longest option in the `single` questions.

## Sources read (2026-12-23)

`help.webex.com`, in full or, for the long guides, the parts on the points tested: `jv0u1db`, `55mug2`, `nzt6c0b`, `nfeu3q7`, `fg3qim`, `oh49ck` (Cloud-Connected UC); `ngcto76`, `jja499`, `nfv3e4v`, `n6cwujdb` (ports and connector host), `n5hs5mg` (task flow, trial, ports), `2r5gv7` (overflow), `cy2l2z` (Webex Edge for Devices). No www.cisco.com page was needed.

## Doubts and choices

- **Internet failure** (01): the overview says that the calling workload stays on premises. That the phones keep working is the direct consequence, not a sentence of the page.
- **Verification codes** (03): the values are fictitious. The page only says that the code of the node and that of Control Hub must be the same.
- **Overflow** (04): the stem says that the meeting isn't private and that there is only one cluster.
- **Volume without quality** (07): the role of `Call Diagnostics Enabled` is written under the exhibit, because the page only lists the parameter as mandatory. The "ungraded" calls of WEST come from `nfeu3q7` ("only for endpoints that support CMRs").
- **Hybrid Data Security** (08): installing the database servers comes before, as the stem says. The step for a proxy and the additional nodes are left out.
- **End of a trial** (09): the guide says that the keys of a space are set by its creator, and that everyone loses the spaces created by pilot users. The exhibit has no space created by a pilot user before the trial, a case that the guide doesn't separate.
- **Firewall** (10): only two references are given; the rule for Unified CM nodes is on `fg3qim` ("outbound only"), and that for Expressway-C on `n6cwujdb`. Port 5062 is the example recommended by `jja499`.
- Closest mock-exam questions: `clcor-5f-hyb-calendar-microsoft-365` (one target of 06), `clcor-5f-ccuc-unconnected-calls` (07 has another parameter), `clcor-5f-hyb-mutual-tls-on-5061` (10 asks for the direction of the rules).

## Access

No refusal, no git, no sub-agent, no instruction addressed to an AI.

## Chapter to complete / correct

Nothing wrong was found. Optional additions:

- **59-cloud-connected-hybrid**, section `ccuc-onboarding`, "**Verify** each new node. A code proves that this server is really yours.": say where the code is read (sign-in page of the node, compared with Control Hub). Source: https://help.webex.com/en-us/article/nzt6c0b
- **59-cloud-connected-hybrid**, section `security-media`, "A pilot group tests it first, then the whole organization follows.": the creator of a space decides which key service holds its keys; if the deployment is deactivated after the trial, the spaces created by pilot users are lost for all their members. Give also the order ISO file, virtual machine, mounting, registration, trial. Source: https://help.webex.com/en-us/article/n5hs5mg
