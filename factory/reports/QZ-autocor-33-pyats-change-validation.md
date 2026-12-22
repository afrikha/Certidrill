# QZ-autocor-33-pyats-change-validation — end-of-chapter quiz, chapter 33

Date: 2026-12-22. 10 questions, all objective 3.4.1, `status: draft`. Check: `npx tsx factory/check-quiz.ts autocor 33-pyats-change-validation` → 0 problem(s), 0 warning(s).

| # | Type | Difficulty | Decision tested |
| --- | --- | --- | --- |
| 01 | single | 1 | Broad baseline with `pyats learn all` |
| 02 | single | 1 | Role of the `os` key in the testbed |
| 03 | single | 2 | `pyats validate testbed --connect` after a password rotation |
| 04 | single | 2 | No feature model for the OS: use `pyats parse` |
| 05 | single | 2 | `--no-default-exclusion` combined with `--exclude` |
| 06 | dragdrop | 3 | Which snapshot, console, exception or diff file holds a piece of evidence |
| 07 | multi | 3 | Diff compared with a change request: wrong area, unrequested priority |
| 08 | single | 3 | Snapshot placed after the gate in a GitLab job: no evidence when a check fails |
| 09 | ordering | 3 | Validation of a rollback against the original baseline |
| 10 | multi | 3 | A neighbor that disappeared is never examined by the test loop |

## Sources and checks

- Fetched today: Genie Learn, Genie Parse, Genie Diff, pyats validate, Behavior & Flow, Section Results, Topology Schema, Device Connection (Get Started), Connection Basics (Unicon), Scripts and job logs (GitLab).
- Run in the scratch folder with pyATS 26.11: the diff of question 07 (the exhibit is an excerpt of this output, from hand-made snapshot files); options a, b and d of question 05 (option c, with `--list-order`, rests on the documentation); the test of question 10 and its options, with the IOS XE parser on the output of the exhibit; `pyats learn` without a feature ("No feature provided"); `pyats validate testbed --connect` on a mock device.

## Doubts

- Question 04: the exhibit follows the Genie Learn page, which shows this exact message for `stp` on NX-OS. pyATS 26.11 also fails to learn `stp` on NX-OS, but its summary lists an exception file, an ops file and a console file, and the exception is `NotImplementedError`. The answer is the same with both outputs. `show spanning-tree detail` has an NX-OS parser in 26.11; it was not run on real switch output.
- Question 08: not run on a GitLab server. It follows from two documented facts: `pyats run job` returns a non-zero code when a test fails, and GitLab does not run the commands that follow a failed one. The diff is in another job, so that nothing depends on the exit code of `pyats diff`.
- The Genie documentation pages for `learn`, `parse` and `diff` still show the form `genie learn`, `genie parse`, `genie diff`.

## Chapter and mock-exam questions

- Points already in `FIX-autocor-bank-operations-2.md` (`--raw` without a parser, exit code 0, `pyats[library]`, secret strings): no answer depends on them.
- Chapter 33, "Comparing snapshots": the default exclusions of `learn` snapshots are said to come from `pts_datafile.yaml`, as the Genie Diff page says. In pyATS 26.11, the `ospf` and `interface` entries of that file have an empty `exclude` list; the keys come from the `_exclude` list that `pyats learn` writes in each `_ops.txt` file. For OSPF on IOS XE, this list contains `state`. A neighbor that leaves the FULL state may therefore be missing from the default diff, which is worth a sentence in the chapter (one more reason for an explicit check).
- Chapter 33, AEtest script `all_full`: it does not detect a neighbor that has disappeared, because it only examines the neighbors listed (question 10). Worth a sentence after the script, with a comparison against an expected list.
- Chapter 33, table "How to choose": with 26.11, a missing model can also be reported as `NotImplementedError` in the exception file, without the text "Feature not yet developed for this os".
- `autocor-3d-diff-neighbor-removed`: its exhibit has a removed neighbor with a `state` line. With real `pyats learn` files, the `_exclude` list would probably hide that key; the answer (neighbor removed) does not change.
- No wrong answer found in the mock-exam questions of 3.4.1.
