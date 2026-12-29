# G-psm-i-02: report (2026-12-29)

23 questions of the 42 requested, English only, draft, in `content/psm-i/questions/team/` (prefix `psmi-x02-`): 19 single, of which 4 True/False (2 True, 2 False), and 4 multi (two answers out of five). Difficulty: 7 easy, 11 medium, 5 hard.

| Objective | Written | Missing |
| --- | --- | --- |
| 2.1.1 | 4 | 3 |
| 2.1.2 | 5 | 2 |
| 2.1.3 | 4 | 3 |
| 2.1.4 | 3 | 4 |
| 2.2.1 | 5 | 2 |
| 2.2.2 | 2 | 5 |

Checks: `factory/validate.ts` 0 problem; `content:validate` 0 problem, 0 warning.

Only source: https://scrumguides.org/scrum-guide.html, read entirely. scrum.org was not opened, and no practice assessment or question site either. No refusal.

## Why questions are missing

These objectives rest on about one page of the Guide, and 64 questions already cover them; those of the other domains use the same sentences. The following ideas were dropped because the same decision is already tested:

- 2.1.1: two Product Owners or two Scrum Masters in one team, one objective at a time, the limit of 10.
- 2.1.2: outside advice, a specialist who leaves, a product that starts to need a new skill (written, then removed: same answer as `psmi-2a-database-dependency`).
- 2.1.3: the list of product-related activities, sustainable pace, a Sprint without an Increment, empowerment by the organization.
- 2.1.4: "should" and "must" for several teams (written, then removed: same answer as `psmi-2a-common-done`), one Product Goal, one order, a split by specialty.
- 2.2.1: daily adaptation of the plan, mutual accountability, a check that is skipped, the choice of the method.
- 2.2.2: every other form of delegation, a hidden or unclear Product Backlog, a Product Goal that nobody knows, output confused with value. Delegated ordering was avoided (point listed in `C-psm-i-2.md`).

## Unverified facts

None.

## Answers deduced from the Guide (one step of reasoning)

- `three-on-one-item`: the Guide doesn't define a sub-team. The stem excludes a leader, a separate objective and a lasting split.
- `most-experienced-adviser`: the Guide doesn't speak of advice. The answer rests on "no hierarchies" and on decisions made by the Developers together.
- `three-line-managers`: rests on the words "within a Scrum Team". The Guide says nothing about holidays or pay.
- `sorting-the-archives`: "anything else that might be required" is read as part of the product-related activities, in the same sentence.
- `two-members-meet-customers`: combines the responsibility of the team with "who does what, when, and how".
- `three-of-eight-items`: the stem doesn't mention the Sprint Goal, because the question is only about the joint accountability for the Increment.
- `split-for-a-missing-skill`: the Guide doesn't forbid splitting a small team. The question is whether its advice applies.

## Closest existing questions, compared by meaning

- `two-words-for-the-increment` and `psmi-2a-increment-accountable` (0.66 in `dups.py`): the old question asks who is accountable and shows the two words; the new one asks for the two words. Keep them out of the same exam if possible.
- `all-members-developers` and `psmi-2a-increment-accountable`: the new one tests that a shared accountability doesn't make everyone a Developer.
- `different-products` and `psmi-2a-share-backlog`: reverse situation (different products), opposite answer.
- `plan-made-together` and `psmi-2a-plan-for-sprint`: same accountability, but the new one opposes it to the collaboration described in "Sprint Planning".
- `one-sprint-in-three` and `psmi-2a-database-dependency`: the skill exists here, but not in each Sprint.

## Rule 19

The options were reread without the stems by the writer only. An independent reader still has to test them (`factory/nostem.py`). The True/False questions and the questions on the words of the Guide are recall questions, as in the profile.

## Deviations

- None besides the count: type and difficulty mixes are close to those of the task.

## Errors found elsewhere

None in the content. `CLAUDE.md` refers to `AGENTS.md`, which doesn't exist at the root of the repository.
