# QZ-aitech-66-data-mapping — report (2026-12-23)

`content/aitech/quizzes/66-data-mapping.yaml`: 10 questions, all 6.5.1. `check-quiz`: 0 problem, 0 warning.

- Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty 1, 1, 2, 2, 2, then 3 five times.
- Answers of the `single`: 1st, 4th, 4th, 3rd, 2nd, 2nd position. The right option is strictly the longest in 1 of 6 (02, the number 200).
- `shuffle: false` on 02, 06 (ascending numbers) and 09 (order of the exhibit).

| Position | Decision |
|---|---|
| 01 | where the target of a mapping is described |
| 02 | cartons turned into pieces |
| 03 | very long identifier changed on the way |
| 04 | list of three values, target that takes one |
| 05 | absent, `null` and empty in an update |
| 06 | two fields named `total` with different content |
| 07 | which check detects which fault |
| 08 | model, catalogue, conversion, limit, call |
| 09 | changes of format that pass every check |
| 10 | UTC value used as a local date and time |

## Sources read
- https://modelcontextprotocol.io/specification/2026-07-28/server/tools (passages by keyword): input and output schemas, validation of inputs and results, errors.
- https://datatracker.ietf.org/doc/html/rfc8259 (passages by keyword): `null`, whole numbers exact up to 2^53 - 1.
- https://datatracker.ietf.org/doc/html/rfc3339 (passages by keyword): offsets, UTC, unqualified local time.
- https://genai.owasp.org/llm2026/llm072026-misinformation/ (passages by keyword): plausible output taken as true, checks before acting.

## Figures (invented, recomputed)
- 02: 5 x 40 = 200.
- 03: 2^53 + 1 = 9007199254740993, stored as 9007199254740992 in double precision (recomputed with Python).
- 06: (1,512 - 72) / 1.2 = 1,200. Distractors: 1,440 x 0.8 = 1,152; 1,512 / 1.2 = 1,260; 1,512 - 72 = 1,440.
- 08: 60 x 12 = 720.
- 10: 00:40 at +02:00 on 11 June = 22:40 UTC on 10 June.

## Doubts
- 6.5.1 has no official definition. No question asks for the difference between mapping and transformation. The references support the principle (schemas, checks, number and time formats), not the exact case.
- 05: the meaning of an absent field, `null` and an empty text is given by the documentation in the exhibit. It isn't a rule of JSON.
- 07: the kinds of checks come from the chapter's own grouping. Each one is described by what it compares, and no number, name or order is asked.
- 08: the stem says that exact rules are applied by a program, because the sharing between model and code is design reasoning.

## Neighbors in the bank
- 03 / `map-container-reference`: there, the model changes a character; here, a program stores the number.
- 06 / `map-parcel-weight`: there, choosing among fields; here, no field fits and the value must be calculated.
- 07 / `map-lund-chairs`: there, two checks to add; here, one check for each fault, with syntax, schema and rights.
- 09 / `map-day-or-month` and `map-recall-code`: there, explaining or handling a value; here, which changes escape the checks.
- 10 / `map-berth-utc` and `map-tank-quote`: there, a conversion to make; here, a right conversion used in the wrong place.

## Chapter to complete / correct
None. No sentence of the chapter or question of the bank was found wrong.

## Access and rules
No page of www.cisco.com was needed for this chapter. No refusal. The MCP pages carry a line that points readers to an `llms.txt` index: ignored. No git command, no sub-agent. Pages kept in the private scratch folder only.
