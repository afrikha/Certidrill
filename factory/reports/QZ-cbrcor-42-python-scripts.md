# QZ-cbrcor-42-python-scripts: quiz of chapter 42 (2026-12-22)

10 questions: 6 single (01 to 03, 05 to 07), 2 multi (04, 10), 1 dragdrop (08), 1 ordering (09). Objectives: 4.2.1 in 01, 04, 06, 08; 4.3.1 in 02, 03, 05, 07, 09, 10. Difficulty 1, 1, 2, 2, 2, then 3. The correct answer is the longest option in 1 of the 6 single questions.
Check: `npx tsx factory/check-quiz.ts cbrcor 42-python-scripts`: 0 problem(s), 0 warning(s).

## Scripts run

- The code of the exhibits and options of 01, 03, 04, 06, 07, 08, 09 and 10 was read from the quiz file and run (Python 3.13, requests 2.34.2). Each expected result was obtained, and each wrong option gave the result described in its explanation.
- 05: the two outputs were produced by a test script with the counts shown. The modified version used `startswith("10.20.9.5")`.
- 09 and 10: the API calls were made to a local test server that answers 201, 409 and 503. In 10, the corrected script lists in dry run exactly the two addresses that it sends with `--apply`.
- 02 has no code to run.

## Differences from the 42 mock-exam questions of 4.2.1 and 4.3.1

- 02: the token stayed in the history. `py-token-code-and-log` says that the token will be replaced, and asks for the lines to change.
- 03: added lines hidden by a `continue`. `py-skip-scanner` asks for the `continue` itself.
- 05: reading of a before/after comparison. `py-internal-network` asks for the right test on a network.
- 06: `return` inside the loop. `py-outside-networks` uses the correct test with `any()`.
- 08: five changes traced on one data set. Two elements are near `py-or-and-priority` (one element of five) and `py-seen-reset` (not used here).
- 09: inventory, ledger and 409. `py-block-loop-order` has neither a restart nor a 409.
- 10: IPv6, position of the dry-run test, one bad value. `py-safe-default` tests the default of the option, `py-one-bad-record` the place of the `try` only: this is one element of three here.
- Timeouts, JSON decoding errors and duplicate tickets were left out: the bank already tests them (`4c-to-*`, `4c-rp-204-decoding-error`).

## Doubts

- 05: the page of SSDF v1.1 (SP 800-218) supports testing before release in general (task PW.8.2, read in the PDF text). It doesn't describe a before/after comparison on the same input: this comes from the chapter.
- 07: the layout "message repeated N times: [ ... ]" is given as data and the stem says what it means. No source was read for this format.
- 10: the documentation of `ipaddress` doesn't say what `in` gives for an IPv6 address and an IPv4 network. The test gives `False` on Python 3.13. The question doesn't depend on it: the exhibit shows the result.
- 09, 10: the EDR, the inventory and the firewall API are invented. The meaning of 409 is given in the stems.
- `AGENTS.md`, imported by `CLAUDE.md`, isn't in the repository folder: it could not be read.

## Mock-exam questions

- No error noticed in the questions of these two objectives, beyond the public address of `cbrcor-4a-py-regex-dots`, already noted in the pipeline.

## Chapter to complete / correct

- `42-python-scripts`, section `safe-action-script`, line `if int(row["confidence"]) < MIN_CONFIDENCE:`: the conversion is outside the `try`, so an empty or non-numeric confidence stops the run halfway with a `ValueError`, although the table says "Quality filter | `confidence`, converted to a number". Convert it in a `try` that reports the row and continues, or say it as a limit of the script. Source: https://docs.python.org/3/tutorial/errors.html (tested in question 10)
- Same section, table row "Allow list | `NEVER_BLOCK`: internal ranges and your own public services": add "in IPv4 **and** IPv6: an IPv6 address never matches an IPv4 network". Source: https://docs.python.org/3/library/ipaddress.html (the page doesn't state the result; checked by running it; question 10)
- Same section, sentence "Note the order: the checks cost nothing and come first, the call that changes something comes last.": add "The test of `--apply` comes just before this call. Placed higher, the dry run would list addresses that the real run skips." Deduction from the script, checked by running it (question 10).
- Section `reading-method`, table of constructs: add a row for `return` ("Ends the function at once: inside a loop, the next items are never tested"). Source: https://docs.python.org/3/tutorial/controlflow.html (question 06)
- Section `log-script`, last Exam trap, "Ask what it **ignores**: other log formats, rotated files, IPv6, successes, time.": IPv6 isn't ignored by the script of this section, because `(\S+)` reads any text without spaces. Remove IPv6 from the list, or present the list as valid for scripts in general. Source: https://docs.python.org/3/library/re.html
- Same section: add that an optional group that takes no part in the match gives `None`. Source: https://docs.python.org/3/library/re.html (question 07)
- The additions proposed for this chapter in `factory/reports/Q-cbrcor-4a.md` and `factory/reports/Q-cbrcor-4b.md` remain valid.
