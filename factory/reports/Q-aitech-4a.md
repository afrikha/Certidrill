# Q-aitech-4a — 58 questions, domain `data` (2026-12-23)

| Objective | Questions |
|---|---|
| 4.1.1 | 13 |
| 4.2.1 | 9 |
| 4.2.2 | 8 |
| 4.3.1 | 7 |
| 4.3.2 | 8 |
| 4.4.1 | 7 |
| 4.4.2 | 6 |

- Types: single 42, multi 10, dragdrop 4, ordering 2. Difficulty: easy 18, medium 27, hard 13.
- Exhibits: 29 questions. Right answers of the `single` questions: a 9, b 9, c 11, d 13.
- The right answer is the longest option (ties included) in 8 of the 42 `single` questions.
- `CERT=aitech npx tsx factory/validate.ts --prefix aitech-4a-`: 58 files, 0 problem(s). `content:validate` with the same prefix: 0 problem, 0 warning.
- `shuffle: false` on `eda-typical-order` only (numbers in ascending order).
- The figures of the exhibits were recomputed by hand while writing.

## Sources read

- NIST handbook: what EDA is, outliers (two pages), scatter plot, histogram, measures of location, box plot, run-sequence plot.
- scikit-learn 1.10.0: common pitfalls, imputation, preprocessing. pandas 3.1.2: merging, missing data, `to_datetime`, `to_numeric`, `drop_duplicates`, `read_csv`.
- NIST SP 800-188, SP 800-122 and AI 600-1; OWASP LLM02:2026 and LLM07:2026.
- Cisco Principles for Responsible Artificial Intelligence (PDF).

The reference titles carry the version of the documentation (scikit-learn 1.10.0, pandas 3.1.2), as the pages do today. The addresses are the "stable" ones: the titles will age.

## Choices

- The doubts of `C-aitech-5` decide no question: no name of a quality check, no order between duplicates and split, no "anonymized", minimum group size always given, no article of law.
- Rules that decide (policy, limit, capacity, unit, meaning of a column) are in the stem or the exhibit.
- Ideation and drafting (4.4.2): no official page describes the method. A stated fact decides each time (request already tried twice, evidence required from customers, rule of the editor or the journal).

## Doubts

- `eth-part-time-column` (a remaining column carries the removed information) and `eth-comments-in-german` (one group has a lower rate than the total) treat ideas close to `aitech-3a-fair-form-language` and `aitech-3a-fair-island-accent`, in another domain. The data and the question differ, but the final review should compare them. Only the first lines of these stems were read.
- `trf-codes-with-an-order` says that the model reads the codes as quantities: the stem states it, because some models don't.
- `prep-match-reaction`, `idea-*` and `draft-*`: the references cover the general point (missing values, uniform outputs, unverified claims), not the exact case. The case itself decides.
- Two peaks in a histogram "often" mean two groups (`eda-two-groups-of-waits`): the question asks for the step that tests it, not for a certainty.

## Chapter to complete / correct

Nothing found in chapters 41 to 44.

## Access and rules

- www.cisco.com: one WebFetch (the principles PDF), alone in its message. The tool saved the PDF, whose text was then read locally. No `curl` on that site.
- Other sites read with `curl` and its own User-Agent, all 200. No instruction addressed to an AI noticed in the parts read.
- No git command, no sub-agent. Pages and scripts are in the private scratch folder only. The work was interrupted once by a usage limit, then finished.
