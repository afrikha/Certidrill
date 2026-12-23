# C-aitech-5 — course chapters 41 to 44 (2026-12-23)

| Chapter | Words | Objectives |
|---|---|---|
| `41-exploratory-analysis` | 2,161 | 4.1.1 |
| `42-data-preparation` | 2,164 | 4.2.1, 4.2.2 |
| `43-privacy-in-analysis` | 2,061 | 4.3.1, 4.3.2 |
| `44-research-drafting` | 1,859 | 4.4.1, 4.4.2 |

`check-cert.ts` and `content:validate` on the four chapters: 0 problem. All figures of the exhibits recomputed by script or by hand.

## Sources read (candidates for `references:`; course.yaml not edited)

| Chapter | Source |
|---|---|
| 41 | https://www.itl.nist.gov/div898/handbook/eda/section1/eda11.htm (what EDA is) |
| 41 | https://www.itl.nist.gov/div898/handbook/eda/section3/eda35h.htm (outliers: correct or delete if erroneous, don't simply delete otherwise) |
| 41 | https://www.itl.nist.gov/div898/handbook/prc/section1/prc16.htm (1.5 × interquartile range) |
| 41 | https://www.itl.nist.gov/div898/handbook/eda/section3/scatterp.htm (association isn't causality) |
| 41 | https://www.itl.nist.gov/div898/handbook/eda/section3/histogra.htm and `eda351.htm` (histogram, mean and median) |
| 42 | https://scikit-learn.org/stable/common_pitfalls.html (split first, learn on the training part) |
| 42 | https://scikit-learn.org/stable/modules/impute.html (imputation, indicator of missing values) |
| 42 | https://scikit-learn.org/stable/modules/preprocessing.html (scaling, one column per category, false order) |
| 42 | https://pandas.pydata.org/docs/user_guide/merging.html (duplicate keys in a join) ; `reference/api/pandas.to_datetime.html`, `pandas.to_numeric.html` (error or empty value) ; `pandas.DataFrame.drop_duplicates.html` |
| 43 | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-188.pdf (pseudonyms, indirect identifiers, small cells, noise, synthetic data, several releases) |
| 43 | https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf (linked or linkable, minimization, separate table of codes) |
| 43 | Cisco Responsible AI principles (PDF on www.cisco.com): "permitted, purpose-aligned, proportional, and fair" |
| 43 | https://genai.owasp.org/llm2026/llm022026-sensitive-information-disclosure/ (tool arguments, retrieved passages, logs; minimize context) |
| 43, 44 | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf (inference, bias, invented citations, uniform outputs, copyright) |
| 44 | https://genai.owasp.org/llm2026/llm072026-misinformation/ (omissions in summaries, claims checked before action) |

## Doubts (no question may depend on them)

- **Names of the quality checks** (completeness, uniqueness, validity, range, consistency, accuracy): common vocabulary, no accepted official list found. Describe the defect; never ask which of two neighboring names applies (validity against range, for example).
- **Duplicates and the split**: scikit-learn says to split before any preprocessing. The chapter doesn't say whether exact duplicates are removed before or after the split, only that copies must not be on both sides. Don't test the order.
- **Fixed rules (date format, unit) before or after the split**: scikit-learn's general advice is "split first". Test only values learned from the data (mean, minimum, maximum).
- **Hashing**: SP 800-122 calls it a common technique, SP 800-188 says that a hash without a key gives no security in general and doesn't recommend hashing for direct identifiers. Safe: a code calculated without a secret from a short number can be recalculated.
- **"Anonymized"**: not used in the chapters. Describe the data (is there a table of codes? who can recognize a person?).
- **Minimum group size**: no universal number. The stem gives the threshold of the policy.
- **Which technique is best** (mask, generalize, synthetic data…): only the stated need decides (follow a person over time, count, share outside).
- **Ideation (4.4.2)**: no official page describes the method. "Write your own ideas before reading those of the assistant", the separation of producing and choosing, and the drafting stages are working advice, not sourced facts: a question needs a stated fact in the case.
- **`[TO CHECK]` and "not found"**: reduce inventions, don't prevent them. Never a complete solution.
- **Bias through other columns** (a proxy of gender): reasoning explained by an example, no official page read for it. State the relation in the stem.
- **Law**: no article of any regulation is quoted.

## Chapter to complete / correct

Nothing known.

## Access and rules

- `eur-lex.europa.eu` (text of the GDPR): answered 202 with an empty page. Not opened another way; nothing in the chapters rests on it.
- One WebFetch on www.cisco.com (principles PDF), alone in its message. The tool saved the PDF; its text was read locally. No `curl` on that site.
- Other sites read with `curl` and its own User-Agent, all 200. No instruction addressed to an AI noticed in the parts read.
- No git command, no sub-agent, no file outside the task except this report and the private scratch folder.
