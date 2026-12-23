# FIX-clhct-bank-migration: correction pass, CLHCT domain `migration`, batches 5a and 5b (2026-12-23)

68 questions read in full (41 `clhct-5a`, 27 `clhct-5b`), their deciding facts compared with copies of the source pages saved the same day (long pages partly by keyword search). 1 file changed. No wrong answer key found. Ids, objectives, types, difficulty and `status: draft` are unchanged.

Checks: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-5`: 68 files, 0 problem(s). `npm run -s content:validate -- --cert clhct`: 682 question files, 0 problem(s), 0 warning(s). Correct answer strictly the longest option: 11 of 49 single questions (22 %).

`WX/` = `https://help.webex.com/en-us/article/`; `PA` = `https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf` (August 2025).

## Changed files

- `clhct-5a-ccuc-directory-remove-a-group`: the page says in one place that a removed group isn't propagated by the periodic synchronization, and in another that the group settings can still be modified after the provisioning. The stem now gives the observed fact: the group was removed from the agreement three days ago, and its members are still synchronized. Option a and its explanation adapted; answer unchanged. WX/14611x

## Not confirmed / left as is

Doubts settled without a change:

- Figures, masks and patterns recomputed: trunk peak 41 of 48 calls, adoption 225 of 1,200, region with 2,300 of 2,850 users, ESN prefixes and +E.164 patterns. No difference.
- `5a-mig-*`: one PSTN choice for each location, final PSTN move, options 66 and 150, batch dependencies, +E.164 work phone. WX/nqijxlv, WX/mtvlkdb, WX/q0pgpb, WX/nqojzwt
- `5a-ccuc-*`: warning icon and Renew, trace level Detailed, verification code, deletion of a cluster group. WX/np48a3j, WX/n8xe443, WX/nzt6c0b
- `5b-*`: class of a call from a trunk, caller ID, precedence of `Diversion`, screening, unknown extensions. PA, WX/n0xb944

Left as is:

- A "Route lists: none" line, as in the CLCOR bank, was considered for `5b-third-gateway-one-call-in-three`, `5b-withheld-number-to-extension`, `5b-legacy-behavior-to-undo` and `5b-webex-between-two-clusters`, and not added: the symptom or the options already exclude a route list as a solution.
- Similar questions kept, because the decision or the facts differ: `mig-same-batch-relations` / `mig-features-that-link-batches` / `mig-review-assistant-plan`; `mig-cleanup-before-the-port` / `mig-queue-number-stays-behind` / `mig-test-after-the-batch`; `5b-route-list-user-can-call-inside-only` / `5a-mig-cloud-pstn-before-users`.

Reference titles: compared by script with the live pages of help.webex.com, no difference. The title of the PA is the one of its cover page.

## Priority for the human review

- `clhct-5b-withheld-number-to-extension`: the use of `P-Asserted-Identity` for a call with privacy rests on one paragraph of the PA.
- `clhct-5b-route-list-user-can-call-inside-only`, `clhct-5a-mig-cloud-pstn-before-users`: the PA reserves route lists for customers of Dedicated Instance; the more recent page WX/x3f0tm (November 2025) opens them to any on-premises call control. The questions follow the recent page.
- `clhct-5a-ccuc-directory-remove-a-group`: the page describes the turn-off and the new provisioning, but dates from April 2025; check that Control Hub still requires it.
- Most of batch 5b rests on the PA alone (24 of the 68 questions cite it). A new edition would require a new check.

## Chapter to complete / correct

Nothing beyond the reports `Q-clhct-5a` and `Q-clhct-5b`. The chapters 52 and 53 already present route lists without the limit to Dedicated Instance.

No git command, no sub-agent, no page saved in the repository, no request to www.cisco.com in this pass (saved copy of the PA used). No refusal by a site. No instruction addressed to an AI noticed.
