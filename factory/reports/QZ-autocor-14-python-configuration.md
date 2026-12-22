# QZ-autocor-14-python-configuration — report

Date: 2026-12-22. File: `content/autocor/quizzes/14-python-configuration.yaml`, 10 questions (5 `single`, 3 `multi`, 1 `ordering`, 1 `dragdrop`), all `status: draft`, objective 1.4.1.

Types: positions 1, 2, 3, 4, 6 `single`; 5, 9, 10 `multi`; 7 `ordering`; 8 `dragdrop`. Difficulty: 1, 1, 2, 2, 2, then 3.

Check: `npx tsx factory/check-quiz.ts autocor 14-python-configuration` → 0 problem(s), 0 warning(s).

## How the facts were checked

- Fetched pages only as references: Cisco IOS XE 17.18 NETCONF guide, RFC 6241, 8040 and 2328, ncclient and Requests documentation, Catalyst Center and Meraki API pages, Meraki "Configuring ACLs". The Cisco guide was read through WebFetch only, as extracts.
- Questions 5 and 8: the code of the exhibits was run against a local HTTP/HTTPS server (Requests 2.34.2, shorter timeout for question 8); the results are the expected answers.
- Question 1: the four methods exist in the code of `dnacentersdk` 2.11.5 (`v3_1_6_0/devices.py`).
- Question 6: the namespaces and the `vlan-list` keys were compared with `Cisco-IOS-XE-vlan.yang` 17.18.1.

## Not confirmed on a device or a live service

- Questions 6, 7 and 10 follow RFC 6241 (stated in the stems of 6 and 10). No IOS XE device was available: `operation="replace"` on the native `vlan` container and the sequence confirmed commit, `discard_changes()`, `commit()` were not run.
- Question 9: the exhibit assumes that the dashboard accepts two identical switch ACL rules. The API page does not mention a uniqueness check. If the dashboard refused the duplicate, the exhibit would have to change; the first-match rule and the full-list update are documented.
- Question 4: the empty page after the last device is a condition given in the stem, not a documented behavior.

## Beyond the chapter (positions 6–8)

- 6 uses the `operation` attribute of RFC 6241, and 8 uses `requests.exceptions.SSLError`. The chapter names neither, but the bank does (`1d-nc-remove-vlan`, `1d-rc-verify-ca`). The chapter could add one line on each.

## Close to other questions (different decision, to compare in review)

- 4 shares the loop of `autocor-1f-cc-offset-loop` (start and increment of the offset); here the learner counts the calls when the total is a multiple of the page size.
- 5 uses the function of `autocor-1d-rc-idempotent-rerun`; here the default `enabled=True` cancels a deliberate shutdown.
- 6 against `autocor-1d-nc-default-replace` (danger of the default operation) and quiz 13, question 4 (PUT on one ACL): here the scope of the `operation` attribute decides.
- 7 against `autocor-1d-or-nc-transaction`: here the order of the two routers decides.
- 9 against `autocor-1d-or-meraki-acl`: here a diagnosis (rule order and duplicate runs).

## Chapter and bank

- Chapter 14, function `set_interface(name, description, enabled=True)`, called without `enabled` in the section `data-driven-scripts`: every run enables again a port that was shut down on purpose. Question 5 tests this. The chapter should warn about it, or take `enabled` from the intent file.
- Chapter 14, second `commit()`, "run it only after post-checks pass": the ncclient example calls both commits in a row without any check in between. A comment line would avoid copying this pattern.
- Chapter 14, "409 Conflict (`data-exists`)": already logged in FIX-autocor-bank-automation-2; no answer depends on it.
- No error found in the mock-exam questions that were read.
