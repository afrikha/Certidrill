# QZ-enauto-25-day-0-ztp — report (2026-12-22)

10 questions, objective 2.5.1, all `draft`. Positions 1–5: `single`. Positions 6–10: dragdrop, multi, ordering, dragdrop, multi. `check-quiz.ts enauto 25-day-0-ztp`: 0 problem(s), 0 warning(s).

## Checks

- Sources: the 17.18.x Zero-Touch Provisioning and Python API pages, read with WebFetch (extracts, not the full text: cisco.com refuses other clients), and RFC 8572, sections 5.3 to 5.6, read in full text.
- The scripts of questions 8 and 10 were run on a workstation with a fake `cli` module and a local web server: missing file, wrong file, right file, with and without `raise`. Nothing was run on a device or in Guest Shell.

## Points for the reviewer

- Question 4: option 124 (product ID) is clear in Cisco's table. The cells for option 61 contain the stray word "toggles"; option 61 only supports a distractor.
- Question 6: the console lines are simplified, and the exhibit says so. The Python 404 text is the one of a workstation. The `CLISyntaxError` exception is documented, its display on the console is not.
- Question 9: the refusal on SW4 and the absence of progress reports on SW2 follow RFC 8572, sections 5.4 and 5.6. The Cisco page agrees that untrusted servers receive no report and that trust anchors in unsigned redirect information are discarded.
- Question 10: that a reload starts ZTP again when nothing was saved is reasoning from the documented trigger (no startup configuration), as in the mock-exam question `enauto-2c-ztp-no-write-memory`.
- Closest mock-exam questions: `enauto-2c-ztp-execute-config-lines` and `enauto-2c-ztp-executep-none` (question 8, where these facts only support distractors), `enauto-2c-sztp-masa` (question 7, one of three answers), `enauto-2c-sztp-trusted-redirect` (question 9, SW3 only).

## Left out on purpose

State of Guest Shell after ZTP, order of Guest Shell activation and script download, Python 2 syntax of Cisco's sample, image upgrade inside a Day-0 script, VRF of the HTTP download, iPXE, behaviour of `cli.configure()` beyond "one result per line, exception for a syntax error".

## Chapter 25

- DHCP relay: the chapter says that a DHCP server in another subnet works with `ip helper-address`. The Cisco page says that the DHCP server must run on the same network as the new device and shows no relay. No question depends on it; add a source or a nuance to the chapter.
- The corrections already listed in `FIX-enauto-bank-device.md` still apply (wording for `configure`, iPXE paragraph).
- No mock-exam question of 2.5.1 was found wrong.
