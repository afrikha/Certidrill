# G-psm-i-09: report (2026-12-29)

16 questions of the 38 requested, English only, draft, in `content/psm-i/questions/products/` (prefix `psmi-x09-`): 14 single, of which 3 True/False (1 True, 2 False), and 2 multi (two answers out of five). Difficulty: 4 easy, 8 medium, 4 hard.

| Objective | Requested | Written | Missing |
| --- | --- | --- | --- |
| 7.1.1 | 7 | 2 | 5 |
| 7.1.2 | 7 | 5 | 2 |
| 7.1.3 | 8 | 3 | 5 |
| 7.1.4 | 8 | 4 | 4 |
| 7.1.5 | 8 | 2 | 6 |

Checks: `factory/validate.ts` 0 problem; `content:validate` 0 problem, 0 warning; `dups.py` at 0.6: no pair with this prefix. Highest score of this batch: 0.46.

Only source: https://scrumguides.org/scrum-guide.html, read entirely (HTTP 200). scrum.org was not opened, and no practice assessment or question site either. No refusal.

## Why questions are missing

Domain 7 applies sentences of the Guide that domains 1 to 6 already test. The new questions were compared with the 52 of these objectives and with the rest of the bank and quizzes, including the x01 to x08 files present at the time of writing. Ideas dropped because the decision is already tested:

- 7.1.1: to whom the Sprint is valuable (`psmi-x04-group-named-with-the-goal`), the commitments and the stakeholders (written, then removed: `psmi-x06-art-for-stakeholders`), Done work that is of little use, the freedom to choose a method, value and quantity.
- 7.1.2: a reorder and the current Sprint, useless items that are ready, an unfinished item, a forced or approved order, a change that does not require a new order.
- 7.1.3: facts against expectations (written, then removed: `psmi-7a-basis-of-decision`), optional charts, a chart instead of inspection, capacity, a missed forecast.
- 7.1.4: a new Product Goal at each Sprint (`psmi-x01-no-agreed-goal`, `psmi-qz-11-06`), items Done without progress, a second goal in parallel, a late goal. The reasons for abandoning a goal are not in the Guide.
- 7.1.5: following the work of the Sprint in the Sprint Backlog (written, then removed: `psmi-x08-how-is-it-going-today`), which stakeholders attend (`psmi-x05-review-all-stakeholders`), disappointed stakeholders (`psmi-x05-review-disliked-function`, `psmi-x07-other-layout`), convincing the Product Owner, early delivery, guests at Sprint Planning.

## Unverified facts

None. Each explanation names the section of the Guide that decides the answer.

## Answers deduced from the Guide (one step of reasoning)

- `order-during-planning`: combines "order" as a detail added by refinement with refinement during Sprint Planning. It does not rest on "at any time", which the Guide does not say.
- `new-goal-old-list`: "the rest of the Product Backlog emerges to define what will fulfill the Product Goal", applied to a change of goal.
- `increments-outlive-the-goal`: the Guide does not speak of Increments after a goal is abandoned. The answer rests on the conditions it sets for an Increment.
- `our-share-is-done`: the Guide says that teams on one product "should" share the Product Goal, so the stem asks for the best advice.
- `both-goals-lost`: the stem says that both goals lose all their value. The Guide says "could be cancelled", so the stem asks which steps it provides for, not which are compulsory. That the Developers can't replace the Sprint Goal is deduced from its creation during Sprint Planning.
- `figures-of-another-team`: rests on the word "their" in "their past performance".
- `make-it-better`: judging a goal as too vague to measure progress is deduced from "target" and "against which progress can be measured".

## Computed results

- `total-that-moves`: checked with a script (8 more Done and 6 more in total per Sprint; 78 - 32 = 46; 46 / 8 rounded up = 6).

## Closest questions kept

- `total-that-moves` and `psmi-x06-pb-longer-list`: a forecast that ignores new items, against a wrong conclusion on progress.
- `increments-outlive-the-goal` and `psmi-x07-next-product-goal`: goal abandoned, against goal fulfilled.
- `three-line-description` and `psmi-7a-unclear-audience`: same form, another missing characteristic.
- `both-goals-lost` and `psmi-7a-goal-dropped-mid-sprint`: reverse situation, where cancelling is possible.

## To check when the series is complete

- Batch 08 had not delivered its report when this batch was compared for the last time. If it added or changed questions after that, compare them by meaning.

## Rule 12

The options were reread without the stems by the writer only. An independent reader still has to test them (`factory/nostem.py`).

## Deviations

- 2 multi instead of about 4 for 16 questions, and 3 True/False: a consequence of the three removals.

## Errors found elsewhere

None in the content. `CLAUDE.md` refers to `AGENTS.md`, which doesn't exist at the root of the repository.
