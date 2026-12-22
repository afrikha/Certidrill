# QZ-ensdwi-54-appqoe — report

- File: `content/ensdwi/quizzes/54-appqoe.yaml`, 10 questions, all `status: draft`. `check-quiz`: 0 problems, 0 warnings.
- Types: single 7, dragdrop 1 (q6), ordering 1 (q7), multi 1 (q10, choose three). Difficulty: 1, 1, 2, 2, 2, then 3.
- Objectives: 5.5.1 (q1, q8), 5.5.2 (q5, q7, q10), 5.5.3 (q4), 5.5.4 (q2, q6), 5.5.5 (q3), 5.5.6 (q9).
- Sources: AppQoE, Policies and Policy Groups guides 26.x, fetched with WebFetch on 2026-12-22. WebFetch returns summaries and short quotes, not the raw page.

## Exhibits

- q5: `show sdwan appqoe dreopt statistics`, layout of the DRE CLI page. Volumes and ratio changed (500 GB, 200 GB, 60 %), four lines left out, none added.
- q8: lines of the IPv4 controller and service node examples (AppQoE CLI examples page), with other addresses and site IDs, trimmed. The Yellow status is in prose: the only `cluster-summary` sample on the CLI output page shows GREEN.

## Inferences to review

- q7: Cisco documents the DRE segments (overview) and "decrypt before the DRE container, encrypt again after" (Configure DRE note) on two pages. The single ordered sequence combines them. Decryption at the data center router is not a separate step, because the pages read do not describe it.
- q9: Cisco says traffic inspected by UTD IPS "might not be duplicated". The fix (Pass rules for voice above the Inspect rule) is deduced from this and from the Pass/Inspect actions; Cisco does not describe it. The stem gives evidence that isolates the cause (passed traffic is duplicated by the same rule).
- q10: the Cisco page requires flow symmetry for AppQoE and DRE; "bring both directions back to the same router" is our wording.
- q4: the release that introduced `packet-duplication max-preselect` (26.1.1) comes from the chapter. The stem names 26.2.1.

## Facts settled or contradictory

- FEC: FIX-ensdwi-bank-security says that Cisco does not state the one-loss rule. The 26.x Forward Error Correction page does: it "allows up to a single lost packet in the group to be recovered" if the receiver gets at least N-1 packets and the parity packet. Chapter 54 is therefore right on this point, and its line should not be removed. No answer here depends on it.
- Service node groups: the restrictions page says only one service node group per AppQoE cluster, but also gives SNG-APPQOE an index of 1 to 31, and the configuration page allows up to 32 groups per cluster. No question depends on it.
- The restrictions page still says that only Catalyst 8000V can be a service node; chapter 54 adds "a few listed platforms in later releases", which was not checked here. No question depends on it.

## Chapter 54, point for FIX-ensdwi-course

- Optional addition: the topologies page gives up to 8 service controllers per site. The chapter gives only the limit of 64 service nodes per controller.
