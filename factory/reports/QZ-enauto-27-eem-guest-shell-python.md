# QZ-enauto-27-eem-guest-shell-python — report (2026-12-22)

10 questions, objective 2.7.1, all `draft`. Positions 1–5: `single`. Positions 6–10: dragdrop, ordering, single, multi (three), multi (three). `check-quiz.ts enauto 27-eem-guest-shell-python`: 0 problem(s), 0 warning(s).

## Checks

- Sources, read with WebFetch (extracts and summaries, not the full text; cisco.com refuses curl): Guest Shell, Python API and EEM Python Module pages of the 17.18.x guide, EEM command reference (a1, a2, e1, e2, s1), EEM chapter of the System Management guide 17.x, tech notes 216091 and 217013.
- Question 9: the script was run on a workstation with a fake `cli` module, for each combination of the three corrections. Only the three together let it finish.
- Question 7: the label order was checked with a string sort.
- Nothing was run on a device or in Guest Shell.

## Points for the reviewer

- Question 6: the reference documents `sync`, `skip` and `_exit_status`. The stem gives an applet time of 2 seconds because the event detector waits 30 seconds by default, then runs the command.
- Question 7: that EEM continues after a rejected command is given in the stem, not deduced by the candidate.
- Question 9: the guide says that `configurep()` prints the results and shows no return value; it shows `None` only for `executep()`. The exception for a semicolon in `execute()` is not documented, only the prohibition, so the question gives no message.
- Question 10: the guide requires the gateway and the guest address in the same subnet. It does not say if the CLI refuses another gateway; the exhibit supposes that it is accepted. The test results are written for the question, not captured.
- Closest mock-exam questions: `enauto-2d-ob-session-username` (question 10 has the opposite constraint, so the opposite answer), `enauto-2d-ob-guest-dns` (same type of network, another fault), `enauto-2d-ob-dd-cli-functions` and `enauto-2d-ob-configure-result` (question 9, three faults in one script).

## Left out on purpose

`ratelimit`, `eem` and `cli` in the same policy, registering a policy again after a change, applets triggered by their own messages, behavior of `cli.configure()` when a line fails, `debug event manager action cli` as an answer, list of Catalyst models with AppGigabitEthernet, state of files after `guestshell destroy` outside the container.

## Chapter 27

- The corrections of `FIX-enauto-bank-device.md` still apply: Catalyst 9200 also supports AppGigabitEthernet (the 9200L does not support Guest Shell), and one wording is needed for `configure`. The Python API page also names a `CLIConfigurationError`, raised by `configure()` when the configuration fails, with the failed lines in `failed`. The sample script of the chapter tests only `result.success`.
- `debug event manager action cli` is confirmed by tech note 217013 (doubt 6 of `C-enauto-3.md`).
- Optional addition: with `sync yes`, the command runs if the policy has not ended after the default wait of 30 seconds.
- No mock-exam question of 2.7.1 was found wrong.
