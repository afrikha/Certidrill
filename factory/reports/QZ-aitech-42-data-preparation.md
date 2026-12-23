# QZ-aitech-42-data-preparation — end-of-chapter quiz (2026-12-23)

- 10 questions: 4.2.1 five, 4.2.2 five. Types: single 6, multi 3, dragdrop 1.
- The right answer is the longest option in at most 1 of 6 `single` questions (42-07: four series of three numbers, same length).
- `check-quiz.ts aitech 42-data-preparation`: 0 problem, 0 warning. Figures recomputed (915 cells; median 10, mean 26; 0.50, 0.75, 1.25; 112 rows).

## Sources read today

- scikit-learn 1.10.0: common pitfalls, imputation, preprocessing.
- pandas 3.1.2: `to_numeric`, `read_csv`, merging, `drop_duplicates`.
- NIST handbook, Measures of Location. NIST AI 600-1. OWASP LLM07:2026.

## Choices and doubts

- The doubts of `C-aitech-5` decide no question: no name of a quality check, no order between duplicates and split, only values learned from the data decide on the split (42-10; the official factor of step 1 is a fixed value).
- 42-01: a rule run by a program against a model that rewrites the values: reasoning of the chapter. The two references cover wrong generated content in general, not this comparison.
- 42-03, 42-08, 42-09: the rule or the fact that decides is in the stem or the exhibit. The references cover the operation (conversion, join, duplicates), not the case.
- The reference titles carry the version of the documentation (scikit-learn 1.10.0, pandas 3.1.2), as in the mock exam: they will age.

## Chapter to complete / correct

Nothing wrong found. Optional: chapter `42-data-preparation`, section `transformation`, says that a join can add rows, but not that it can also lose the rows without a match (question 42-08 explains it in the stem). Source: https://pandas.pydata.org/docs/user_guide/merging.html

## Access and rules

- www.cisco.com: no page read for this quiz.
- Other sites read with `curl` and its own User-Agent, all 200. No instruction addressed to an AI noticed in the parts read.
