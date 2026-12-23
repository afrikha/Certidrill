# QZ-clcor-32-partitions-css-time-of-day — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/32-partitions-css-time-of-day.yaml`: 10 questions. Objectives: 3.3.5 (5), 3.3.4 (5). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 2 of the 6 `single` questions (one is a tie). The pattern tables, the night schedule and the two time zones were replayed with a short script: it checks the arithmetic, not a cluster.

## Sources read (www.cisco.com with WebFetch, which returns extracts)

- System Configuration Guide 15: partitions (`chapter_010000`), call routing (`chapter_010010`).
- Troubleshooting Guide 12.5(1), dial plans; note 22325 (partitions and calling search spaces).
- System Guide 4.2(1): time-of-day routing, route plans.

## Doubts and choices

- **Order of partitions, null partition last**: Troubleshooting Guide 12.5(1). **Line before phone**: note 22325. **A pattern in `<None>` that is a closer match** (06, number 7431) is an application of these rules; no Cisco page shows this exact case.
- **A period can't cross midnight**: 4.2 guide only. Question 07 gives the two periods, so it doesn't ask this rule.
- **Partition of the route pattern changed while the system is in use** (08): the pages read don't describe the effect of the change on calls in progress. The question asks only about the reachability of new calls.
- Closest mock-exam questions: `clcor-3c-tod-two-periods-night` (which periods to create; 07 asks which calls go wrong), `clcor-3c-tod-each-office-clock` (04 starts from a symptom), `clcor-3a-closer-beats-block` (09 has another solution, a schedule).

## Access

- Every www.cisco.com WebFetch was alone in its message. No curl on that site, no git, no sub-agent, no refusal, no instruction addressed to an AI in what was read.

## Chapter to complete / correct

No error found. The optional additions of `factory/reports/Q-clcor-3c.md` remain valid.
