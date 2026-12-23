# QZ-dcnauto-41-simulation-pyats — chapter quiz (2026-12-22)

10 questions, English only, all draft: 6 single, 2 multi, 1 dragdrop, 1 ordering. Objectives: 4.1.1 (questions 1, 3, 4, 6) and 4.2.1 (2, 5, 7, 8, 9, 10). Difficulty 1, 1, 2, 2, 2, then 3 for positions 6 to 10. `npx tsx factory/check-quiz.ts dcnauto 41-simulation-pyats`: 0 problem, 0 warning. The correct option is the longest in 1 of the 6 `single` questions.

## Read

Nexus 9000v Guide 10.6(x) (overview); Genie pages `genie learn`, `genie parse`, `genie diff` and "Parse devices' outputs into structured output"; pyATS pages `pyats run`, `pyats validate`, "Behavior & Flow", "YAML File Markups", "Topology Schema"; Unicon "Connection Basics"; bash(1). All with WebFetch, through a page summariser. No site refused access. The CML pages of developer.cisco.com were not opened, and no question depends on them.

## What was run

pyATS 26.11 with the unicon mock device (scratch folder, no switch):

- 41-08: with VLAN 99 added, the job of the chapter passes (exit code 0). With `required != active`, it fails (exit code 1). The four conditions were evaluated in Python for five sets of VLANs.
- 41-09: `pyats run job … | tee` returns 0 although the job fails, also with `set -e`. With `set -o pipefail`, the result is 1.
- 41-07: a device named `Leaf-101` whose prompt is `N9K-1#`: `pyats validate testbed` accepts the file, and `--connect` fails. With the right name, it succeeds.
- Not run: the missing environment variable of 41-07, the complete pipeline of 41-10, the ordering of 41-06.

## Doubts

- **41-07**: the page on markups gives the syntax of `%ENV{ }` but doesn't say what happens when the variable is absent. The question only needs the name to be right.
- **41-09**: some CI products enable `pipefail` in their own shell. The stem says that the server runs `bash validate.sh`, a new shell that doesn't inherit the option.
- **41-04** and **41-06** are reasoning on the rules of the stem, not a procedure from a Cisco page.
- No question on the exit code of `pyats diff`, on the absence of a `vpc` feature in `pyats learn`, on `switchport trunk allowed vlan` without `add`, or on the CML throughput.

## Chapter to complete / correct

Chapter `41-simulation-pyats`:

- Section validation-workflow: "The device name should match the hostname of the switch, because pyATS looks for it in the prompt." Correct. Add that `pyats validate testbed` without `--connect` doesn't find this fault. Source: https://pubhub.devnetcloud.com/media/unicon/docs/user_guide/connection.html
- Section pass-fail: "it returns 0 only if every test passes". The documented condition is a success rate of 100 %, in which `Passed`, `Passx` and `Skipped` count as successes: a job whose checks are skipped can also return 0. Source: https://pubhub.devnetcloud.com/media/pyats/docs/easypy/behavior.html
- Section pass-fail, script `vpc_checks.py`: `required - active` finds missing VLANs only. Say that an unexpected VLAN isn't detected, and that `required != active` finds both when the list is complete (run).

The additions already asked by `Q-dcnauto-4a.md` are not repeated here.
