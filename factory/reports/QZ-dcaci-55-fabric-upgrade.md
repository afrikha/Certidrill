# QZ-dcaci-55-fabric-upgrade — end-of-chapter quiz, DCACI chapter 55

File: `content/dcaci/quizzes/55-fabric-upgrade.yaml`, 10 questions `dcaci-qz-55-01` to `-10`, objective 5.5.1, English only, all `draft`.
Check (2026-12-22): `npx tsx factory/check-quiz.ts dcaci 55-fabric-upgrade` → 0 problem(s), 0 warning(s).

## Layout

| # | Diff. | Type | Decision tested |
|---|---|---|---|
| 1 | 1 | single | Controllers reload one after the other, without update groups |
| 2 | 1 | single | What graceful upgrade adds |
| 3 | 1 | single | First run of the validation script: at least two weeks before |
| 4 | 2 | single | Server firmware (CIMC) before the APIC cluster |
| 5 | 2 | single | vPCs still down after the first group: do not start the next one |
| 6 | 3 | dragdrop | Assessment of four mixed-version states |
| 7 | 3 | ordering | Multistep upgrade taken over in the middle of the first jump |
| 8 | 3 | multi (2 of 5) | From eight windows to two in a Multi-Pod fabric |
| 9 | 3 | single | Plan over two nights: complete the vPC pairs each night |
| 10 | 3 | single | Fewest update groups when two are not enough |

The conflicts of questions 9 and 10 were computed with a script: one valid plan in 9; in 10, no division into two groups exists and options c and d are both valid, with four and three groups.

## Mock-exam overlap

The 25 bank questions of 5.5.1 were read. The closest ones, with the difference:

- 6 and 9 / `upg-mixed-vpc-pair`: the bank asks which switch to upgrade tonight; 6 compares four states with all the conditions, 9 asks for a schedule.
- 7 / `upg-intermediate-release`, `upg-order-full-workflow`: the bank gives the plan from the start; here the first jump is half done.
- 8 / `upg-predownload-window`: here the images are already on the switches, and the number of windows is the problem.
- 9 and 10 / `upg-apic-connected-leaves`, `upg-spine-groups-rr`: same rules, but the bank corrects a plan of two groups; 9 adds the state between two nights, 10 shows that three groups are needed.
- 2 / `upg-graceful-single-spine`, `upg-maintenance-mode-leaf`: the bank tests the limits, the quiz tests the definition.

## Sources

Pages of the APIC Installation and ACI Upgrade and Downgrade Guide (updated July 12, 2026), downloaded on 2026-12-22 and read as text. Six of them are the references of the questions.

## Not confirmed

- The topologies, release tables and plans are written for the questions, not device outputs. The results are deduced from the documented rules.
- Question 5: the guide says to go on when all the nodes are Completed, and to keep one leaf of each vPC pair in service. The check of the vPC state between two groups comes from the chapter and from this second rule.
- Question 6: the stem states that the matrix lists mixed version support for the releases shown. The matrix itself was not read.
- Question 8: that a leaf and a spine can share a group, and that a group covers several pods, is in the examples of the guide (groups ODD and EVEN).

## Doubtful points avoided

- Schedulers, pairs of enhanced mixed versions, the list of typical validation findings, border leaves of one L3Out (doubts 3, 9 and 11 of C-dcaci-6).
- The limit on the pre-download (chapter correction in FIX-dcaci-bank-management): question 7 has the images in the repository only, and in question 8 the APICs already run the new release.

## Chapter 55, points to check (not edited)

- The correction on "Begin Download" listed in `FIX-dcaci-bank-management.md` is still open.
- "Pre-upgrade validation": the chapter says that the workflow of 6.2(1) *can* load the external rules. The controller procedure for 6.2 also says that the bundle is needed to go on with the upgrade. Source: "Upgrade or downgrade Cisco APIC from release 6.2 or later".
- "Running a switch upgrade", run mode: **Pause Upon Upgrade Failure** also pauses the group when the cluster is no longer Fully Fit. Source: "Leaf and spine switch upgrades and downgrades through APIC running release 5.1x or later".
- "Update groups for the switches": a sentence could say that two groups are not always enough (question 10).

No error was found in the bank questions of 5.5.1 for the points used here.
