# A-psm-i — architect report, Professional Scrum Master I (PSM I)

Date: 2026-12-28. Page fetched: https://scrumguides.org/scrum-guide.html (HTTP 200, read entirely). scrum.org was not fetched: the exam facts are those of the task file.

## Files written

- `content/psm-i/blueprint.yaml`, `content/psm-i/objectives.yaml` (7 domains, 15 groups, 54 objectives), `content/psm-i/course/course.yaml` (8 modules, 14 chapters), `factory/plans/psm-i.json` (bankTotal 420), `factory/profiles/psm-i.md` (369 words).

## Checks

- `npx tsx factory/check-cert.ts psm-i`: `referential OK: psm-i vScrum Guide 2020, 7 domains, 54 objectives`; 68 course problems, all expected (14 missing chapters, 54 objectives covered by no section yet).

## Decisions (Certidrill's, not Scrum.org's)

| Domain | Weight | Objectives | Questions per objective (of 420) |
|---|---|---|---|
| theory | 15 % | 8 | 7.9 |
| team | 20 % | 11 | 7.6 |
| events | 20 % | 12 | 7.0 |
| artifacts | 15 % | 8 | 7.9 |
| done | 10 % | 5 | 8.4 |
| people | 10 % | 5 | 8.4 |
| products | 10 % | 5 | 8.4 |

- maxPerObjective 3 = ceil(80 × weight / objectives) + 1, the same in every domain.
- Readiness and progression: `gcp-ace` + 15 (minScore 91, domainFloor 77, scale 70–97, mastery 77 / 85 / 97, hatTrick 91).
- Free chapters: `00-getting-started` and `11-scrum-framework`.

## Doubts

- `people` and `products` are the domains where the Guide says least, for 42 questions each. Writers must keep every answer derivable from the Guide; if they start to repeat, lower these two weights rather than use other sources.
- Weights, type mix, difficulty mix and all-or-nothing scoring are assumptions. The stem style in the profile comes from the task file, not from questions we read.
