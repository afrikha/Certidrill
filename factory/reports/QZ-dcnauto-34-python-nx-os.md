# QZ-dcnauto-34-python-nx-os — end-of-chapter quiz, 300-635 DCNAUTO v2.0, objective 3.3.2

Date: 2026-12-22. File: `content/dcnauto/quizzes/34-python-nx-os.yaml`, 10 questions: single 6, multi 2, dragdrop 1, ordering 1. Difficulty 1, 1, 2, 2, 2, then 3 for the five others.

- Check: `npx tsx factory/check-quiz.ts dcnauto 34-python-nx-os` → 0 problem(s), 0 warning(s).
- The correct option is strictly the longest in 2 of the 6 `single` questions.

## Source

Python API chapter of the NX-OS Programmability Guide 10.6(x) (`m-python-api.html`), read twice with WebFetch, which answers with summaries and short quotes. No access refused.

## What was run

The scripts of questions 1, 4, 6, 8, 9 and 10, and the `JSONDecodeError` of question 7, were run with Python 3 and stubs of the `cli`, `nxos` and `cisco.vrf` modules, with a local web server for question 8. The Python errors and the printed lines are real. Nothing was run on a switch.

## Doubts

1. Question 3 (`source tools/drift.py`): that `source` accepts a subdirectory of `bootflash:scripts` comes from Cisco's example `source sys/cgrep policy-map`. The path that option c designates is deduced from the same rule.
2. Question 5: the results of the wrong versions are deduced from the rule "the state is not persistent"; they were not seen on a switch.
3. Question 6: the split of the counters between index 0 and index 1 follows Cisco's `deltaCounters.py`. The values are invented and shown in the exhibit.
4. Question 7: the `PermissionError` and the privileged roles come from the guide's security examples. The guide does not describe the content of a custom role that permits Python, so question 10 describes the rights in words.
5. Question 9: the status that `show scheduler schedule` displays for a script that exits with 2 was not verified, and the question does not mention it.

## Chapter to complete / correct

- `34-python-nx-os`: nothing wrong found. Possible addition in section storage-execution, after "Relative to **`bootflash:scripts`**": a subdirectory is written in the command, as in `source sys/cgrep`. Another one after the scheduler job: the arguments of the script are part of the `python` line of the job. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-python-api.html
- Mock-exam questions of 3.3.2: no error found.
