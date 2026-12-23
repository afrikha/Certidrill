# QZ-wlcor-71-python — quiz of chapter `71-python` (2026-12-23)

`npx tsx factory/check-quiz.ts wlcor 71-python`: 0 problem(s), 0 warning(s). 10 questions, objective 7.1.1: 7 single, 1 ordering, 1 dragdrop, 1 multi. Difficulty 1, 1, 2, 2, 2, then 3.

- Right answers of the `single` questions: a 1, b 2, c 2, d 2. The right answer is the longest option in 2 of 7 (ties included).
- The statements and the wrong options of questions 1 and 3 to 10 were run with Python 3 and `requests` 2.34.2. The answers of the dashboard (questions 6 and 8) were simulated `Response` objects: no request was sent to the dashboard.
- Pages read: `docs.python.org` (3.15.3: control flow, data structures, errors, built-in types, built-in functions), Requests quickstart, ncclient index.

## Overlap with the bank

The 19 `wlcor-7a-py-*` questions were read first. The nearest ones: `py-average-snr-two-fixes` (`continue` instead of `pass`; question 7 uses the same statements, but asks for four results), `py-error-body-counted` (question 8 asks how to keep the loop going) and `py-while-task-status`. ENCOR `encor-qz-61-07` also has an HTTP error with `raise_for_status()`, but asks what happens, not how to correct the script.

## Doubts

- Question 8: the 404 of a deleted network and the shape of its body are given in the stem, not read on a page.
- Question 2 says "most probably": the imports show the library, not what the script does with it.

## Chapter to complete / correct

- Nothing wrong found in `71-python`. Possible addition, in the line of the exceptions table "`ValueError` | Right type, impossible value": `int("-79.0")` also raises a `ValueError`, and `float()` is needed for the values of `client-detail` (chapter 73). Source: https://docs.python.org/3/library/functions.html

## Access

- No page of `www.cisco.com` was needed. No git, no sub-agent. No page addressed an instruction to an AI.
