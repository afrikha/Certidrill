# QZ-dcaci-12-object-model-faults-health — end-of-chapter quiz, DCACI chapter 12

File: `content/dcaci/quizzes/12-object-model-faults-health.yaml`, 10 questions `dcaci-qz-12-01` to `-10`, English only, all `draft`. Objective 1.2.1: questions 1, 3, 6, 7. Objective 1.3.1: questions 2, 4, 5, 8, 9, 10.
Check (2026-12-22): `npx tsx factory/check-quiz.ts dcaci 12-object-model-faults-health` → 0 problem(s), 0 warning(s), run again after the final reread.

## Layout

| # | Diff. | Type | Decision tested |
|---|---|---|---|
| 1 | 1 | single | `topology` branch for the physical fabric, `uni` for the configuration |
| 2 | 1 | single | Stateful fault, unchanging event record |
| 3 | 2 | single | Object Store Browser to read objects from a web browser |
| 4 | 2 | single | `created` gives the start of the problem, not `lastTransition` |
| 5 | 2 | single | Impact level None to exclude a category from a score |
| 6 | 3 | ordering (5 of 7) | DN of a relation object, containment against relation |
| 7 | 3 | multi (2 of 5) | "Renaming" a bridge domain in a payload creates a second one |
| 8 | 3 | dragdrop (4 targets, 5 items) | Lifecycle state of four faults at a given time |
| 9 | 3 | multi (3 of 6) | Reading events, faults, session and audit entries together |
| 10 | 3 | single | System score weighted by endpoints, after a migration |

## Mock-exam overlap

The 25 bank questions of 1.2.1 and 1.3.1 were read. The closest pairs:

- 6 and `epg-distinguished-name`: here the DN of a relation, without a drawing of the tree. The same form of DN is visible in the exhibit of `correlate-audit-fault`.
- 7 and `partial-post`, `tenant-alias`: the same rules, combined on a payload with a relation.
- 8 and `fault-deletion-time`: the same timers, but the state at a given time, including faults that were never raised.
- 10 and `epg-health-score`: weights by endpoints, but a choice of action on the system score, with weights that change.

## Sources

Read with WebFetch on 2026-12-22 (extracts, not raw pages); all the pages in the references were fetched. Direct downloads with curl were refused by www.cisco.com (HTTP 403). The exact wording was therefore checked in the text copies of the same pages saved the same day by the Q-dcaci-1a task.

## Doubtful points avoided

No answer depends on: a missing contract that raises no fault, the end of a fault delegate (C-dcaci-1, 12), the traffic effect of F0467 (C-dcaci-1, 8), SNMP reporting of faults, the number of records kept, squelching per switch (6.1(3)).

## Not confirmed

- Question 6: the relative name `rsdomAtt-[uni/phys-…]` is printed on the F0467 page; the full DN is built with the naming rule, not copied.
- Question 7: the update of `fvRsBd` in place is deduced from the POST rule and from the single bridge domain of an EPG (chapters 15 and 17). The Fundamentals page does not state a maximum of one in the extracts read. The payload was not sent to an APIC.
- Questions 8 and 9: the times are composed from the documented timers. The exhibits are summaries, not device output.
- Question 10: Cisco gives the formula as an image and the text describes a weighted average times a spine coefficient. The answer only needs the leaf weights. The points (1.2, 1.5, 4.5) assume a coefficient of 1 with spines at 100.

## Chapter 12 and bank, points to check (not edited)

- "Events, audit logs and session logs": a health record is created when a score changes by 5 points (Fundamentals 6.2(x), Monitoring). The chapter says only "When did a score change?".
- Same section: "an audit entry names the user" is correct, but the page adds that audit logs also contain changes made internally by the system. Since 6.0(1), a class query of `aaaModLR` returns each entry three times, with different IDs.
- "Health scores": an impact level that is None by default cannot be changed by the administrator. The chapter does not say so.
- SNMP: the statement of the chapter is on the Faults page. The same page also lists SNMP among the mechanisms of external reporting and among the destinations of monitoring sources.
- No error found in the bank questions of 1.2.1 and 1.3.1.
