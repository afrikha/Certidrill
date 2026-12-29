# QZ-pl-300-14-combine-load-data — quiz of chapter 14 (EN + FR), 2026-12-28

`check-quiz.ts pl-300 14-combine-load-data`: 0 problem, 0 warning. Types: single 6, yesno_statements 2, hotarea 1, dropdown 1. Objectives: 1.3.6 (05, 10), 1.3.7 (03, 08), 1.3.8 (01, 06, 09), 1.3.9 (02, 07), 1.3.10 (04).

## Not seen as such on a fetched page
- 06: "a lower threshold can give more rows" is deduced from two Learn facts (several matches per input row are possible; the threshold sets which pairs are accepted). The names of the example were not run.
- 07: whole number, then text, to remove the leading zeros: general Power Query behaviour, not run.
- 08: a duplicate of a query built by reference keeps `Source = <base query>`, so it still depends on the base query. Deduced from "Duplicate creates a copy of the query"; not run.
- 10: design deduced from the star schema and many-to-many pages. For a target by category, Learn proposes a many-to-many relationship; the stem excludes it (one-to-many only), and the mock-exam question `pl300-2a-target-by-category` keeps the Learn answer.

## Left out on purpose
- Finding the surrogate key of an SCD type 2 version by date in Power Query: the star schema page can be read as saying that Power Query can't do it.
- Case sensitivity of keys: already tested by `pl300-1a-normalize-key-steps`.

## Chapter and mock-exam questions
No error found in the chapter or in the mock-exam questions read.
