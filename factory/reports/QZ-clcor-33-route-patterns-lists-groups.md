# QZ-clcor-33-route-patterns-lists-groups — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/33-route-patterns-lists-groups.yaml`: 10 questions. Objectives: 3.3.1 (5), 3.3.3 (5). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 2 of the 6 `single` questions. The pattern tables of 06 and 07 were replayed with a short script (arithmetic only).

## Sources read (www.cisco.com with WebFetch, which returns extracts)

- System Configuration Guide 15, call routing (`chapter_010010`).
- System Guide 4.2(1), route plans (first 100,000 characters).
- Validated design 12.x, call control (characters 0 to 200,000).
- Troubleshooting Guide 12.5(1), dial plans.

## Doubts and choices

- **Next route group when a trunk isn't available, and number settings for each route group of a route list**: 4.2 guide. The exhibits of 04 and 10 show the number that each entry sends, so they don't rest on the rule of precedence between the pattern and the route list.
- **Precedence of the discard option in a route list**: the 4.2 guide says that any setting other than `<None>` replaces that of the route pattern; the 4.x design guide says that the route list replaces it completely. Not asked. A question on this point should give a value in both places.
- **Circular for a route group** (05): seen in the validated design (route group of gateways). The 4.2 page gives the algorithms on line groups only.
- **Order of the change in 08**: application of the documented rule (a trunk used directly by a route pattern isn't available for a route group). The guide has no such migration procedure.
- **Local route groups "for centralized call-deployment scenarios only"**: sentence of the guide for 15, not used.
- Closest mock-exam questions: `clcor-3c-lrg-match-call-exit` (06 adds the choice of the pattern and a trunk out of service), `clcor-3b-tp-format-per-gateway` (10 asks which calls fail), `clcor-3b-rp-trunk-not-available` (08 is the order of the migration).

## Access

- Every www.cisco.com WebFetch was alone in its message. No curl on that site, no git, no sub-agent, no refusal, no instruction addressed to an AI in what was read.

## Chapter to complete / correct

No error found. The optional additions of `factory/reports/Q-clcor-3b.md` and `Q-clcor-3c.md` remain valid.
