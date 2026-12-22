# QZ-autocor-24-cml-simulation — end-of-chapter quiz, AUTOCOR chapter 24

`content/autocor/quizzes/24-cml-simulation.yaml`: 10 questions, `draft`, English only, all for objective 2.4.1. `npx tsx factory/check-quiz.ts autocor 24-cml-simulation` → 0 problem(s), 0 warning(s).

Types: 1–4 single, 5 multi (two) (difficulty 1, 1, 2, 2, 2); 6 dragdrop, 7 single, 8 ordering, 9 single, 10 multi (three), all difficulty 3.

## Decisions tested, compared with the mock-exam batch 2d

- New: `BOOTED` against `STARTED` (1), exporting with `cml save` (2), writing a link entry when the interface identifiers of the two nodes are shifted (3), `state = "STOPPED"` against `"DEFINED_ON_CORE"` in `cml2_lifecycle` (4), `cml rm` refused on a lab that is stopped but not wiped (5), final state of three routers after extraction, stop and wipe (7), proving a rollback playbook without a wipe (8), a lab test that passes because the day-0 configuration already contains the change (9).
- Closest pairs, to compare in review: 3 and `autocor-2d-link-endpoints` / `autocor-2d-link-undeclared-iface` (3 constructs the entry, the others read it); 5 and `autocor-2d-ord-teardown`; 6, line t1, and `autocor-2b-virl2-old-controller`; 6, line t3, and `autocor-2d-start-no-wait`; 7 and `autocor-2d-wipe-for-baseline`; 8 and `autocor-2c-order-pyats-snapshots` (8 adds the rollback and the wipe trap); 9 and `autocor-2d-day0-baseline` (9 is a diagnosis); 10 combines `autocor-2d-nat-no-inbound`, the CML-Free limits and the GitLab keywords in one review.

## Verified on 2026-12-22

- Pages fetched: every page cited in the quiz, plus the PATty and reference platform pages of CML 2.11.
- `cml rm` and `cml wipe lab`: options and refusal read in the code on GitHub. `cml down` and `cml extract`: read in the installed cmlutils 2.7.0 package.
- Terraform: `STOPPED` stops the lab; `DEFINED_ON_CORE` stops, then wipes it (read in the `update.go` file of the provider).
- YAML exhibits were parsed and Python exhibits compiled.

## Not verified by execution

- No CML controller, GitLab instance or router was available. Questions 4, 5, 7, 9 and 10 rest on the documentation and the source code.
- `start()` waiting by default, and `ClientLibrary()` reading its settings from the environment, come from the installed 2.11.0 package. The part of the published page that was read does not show them, and the published documentation covers 2.10.
- Question 6: "IOSv does not answer requests based on IOS XE YANG models" rests on the chapter and on the platform page (IOSv is a classic IOS image); no page read says it in these words.
- Question 7: the CML page says that the first extraction after a first boot returns the startup configuration. The script saves to startup before the extraction, so the answer does not depend on this point.
- Question 9: the play recap follows the usual Ansible layout, without its last two counters; it was not reproduced.

## Chapter

1. Section "CML in a pipeline": "a failed teardown does not change the job result" is true by default only (`AFTER_SCRIPT_IGNORE_ERRORS`), and `after_script` does not run by default when the job times out. The first point is already in the FIX-autocor-bank-iac-1 report. No answer depends on either.
2. Section "Connecting the lab": the PATty row does not say that PATty needs a node on a NAT external connector (CML mapping page, tested by `autocor-2d-patty-needs-nat`). Worth adding. No answer depends on it.
3. Extract Config is never explained, although the bank tests it. Worth one sentence next to Stop and Wipe, with the advice to save the running configuration before a stop. Question 7 explains it in its stem.
4. Wiping also gives the node new MAC addresses (CML page on starting, stopping and wiping), which matters for DHCP reservations. Worth adding.

No error found in the mock-exam questions of batch 2d.
