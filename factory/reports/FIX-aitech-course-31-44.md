# FIX-aitech-course, chapters 31 to 44 — correction pass (2026-12-23)

8 chapters and 8 quizzes (80 questions) read in full. 6 chapters and 1 quiz changed. One statement was incomplete (chapter 34, emotion recognition); the other changes are the additions asked for by the reports. Ids, objectives, types, difficulty, section markers and draft status kept. No bank question changed.

Checks: `check-cert.ts aitech` 0 problem, `check-quiz.ts aitech` 0 problem and 0 warning, `content:validate -- --cert aitech` 0 problem and 0 warning. Every chapter has 2,200 words or fewer.

## Changed files

| File | Change | Source |
|---|---|---|
| `chapters/32-protecting-corporate-data` | `security-controls`: a model that has learned the data must be withdrawn, or trained again without it. Quiz question 32-03 relies on this and the chapter didn't say it | https://genai.owasp.org/llm2026/llm022026-sensitive-information-disclosure/ ("unlearning, retraining, or withdrawal") |
| `chapters/33-ai-threats-misinformation` | `attacks-in-use`: one planted document can make a RAG assistant refuse to answer on a subject (question 33-06). `threat-map`: availability suffers "mainly" from exhaustion | https://genai.owasp.org/llm2026/llm092026-vector-and-embedding-weaknesses/ (Retrieval Jamming) |
| `chapters/34-ai-governance` | `compliance`, corrected: emotion recognition in the workplace is prohibited "except for medical or safety reasons" | https://ec.europa.eu/newsroom/dae/redirection/document/112367 (Commission guidelines on prohibited practices, C(2025) 5052, section 7, which quotes Article 5(1)(f)) |
| same | `compliance`, added: the deployer of a high-risk system keeps the logs it controls for at least six months, unless other law provides otherwise | https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26 (paragraph 6) |
| same | `compliance`, added: the obligations of each level start on their own date, check the text in force. No date given | https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai |
| `chapters/41-exploratory-analysis` | `what-is-missing`: weight the rate of each group by its real share (question 41-10) | Arithmetic: (80 + 40) / 2 = 60; 0.9 × 80 + 0.1 × 40 = 76 |
| `chapters/42-data-preparation` | `transformation` and key points: a join that keeps only the matches drops rows without a message (question 42-08) | https://pandas.pydata.org/docs/reference/api/pandas.merge.html, https://pandas.pydata.org/docs/user_guide/merging.html |
| same | `split-before-learning`: the choice of the most useful columns is also learned from the training part only (question 42-10) | https://scikit-learn.org/stable/common_pitfalls.html (feature selection example) |
| `chapters/43-privacy-in-analysis` | `small-groups`: "Hide a second cell" became "Hide further cells until neither a row nor a column gives the value back, even in several steps, or combine small departments" (question 43-10) | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-188.pdf (glossary, "suppression" and "threshold rule") |
| same | `inference-bias-decisions`: a model can be right for 90 % of the staff and wrong for most of the employees it marks (bank question `aitech-4a-eth-part-time-column`) | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf (section 3.1, false positive rates and results by segment); the example is ours |
| `quizzes/34-ai-governance` | 34-02, explanation: removed a sentence about an internal approval that the case never mentions | none needed |

A few sentences of chapters 34, 41 and 42 were shortened to stay within 2,200 words, without a change of meaning.

## Notes of the orchestrator and doubts settled

- **34-02, social scoring** (Article 5 not read, 429): settled without opening that page. The Commission guidelines quote Article 5(1)(c) and give, as a prohibited example, a government that rates citizens on various aspects of their life and restricts their access to public services. The answer is confirmed.
- **Emotion recognition at work** (doubt 4 of `C-aitech-4`): the exception exists, see above. No bank or quiz question names this practice.
- **Notes on chapters 31 to 34 and 41 to 44** (clear cases of the AI RMF, rules in the stem, no choice between two names of a check, no order between duplicates and split): the 80 questions were read against them, no question breaks them.
- **Reports with "none" in "Chapter to complete / correct"**: `C-aitech-4`, `C-aitech-5`, `Q-aitech-3a`, `3b`, `4a`, `QZ-aitech-31`, `32`, `44`. Chapters 31 and 44: figures of the exhibits checked, no change.
- **Quiz questions decided by the case and not by a page** (33-08, 42-01, 44-02, 44-04, 44-07, 44-08, 44-09): the rule or the fact is already in the stem. Kept.

## Not confirmed / left as is

- Article 5 of the AI Act on the Service Desk: not requested, because an earlier agent received 429. The guidelines quote it, but they are the Commission's reading and are not binding.
- `ec.europa.eu` and the `/en/library/` pages of `digital-strategy.ec.europa.eu` are not accepted by `lib/vendors.ts`, so 34-02 keeps the Commission policy page as its reference.
- Ideation, drafting stages, names of the quality checks, order of the steps after a leak: working advice without an official page. The chapters don't present them as a published rule.
- ISO/IEC 42001: page not read, only named.
- `factory/profiles/aitech.md`: no outdated trap found for these chapters, not changed.

## Priority for the human review

- Chapter 34, `compliance`: read the Commission page again before publication, since the act was amended in 2026.
- Chapter 41, `what-is-missing`, and chapter 43, `small-groups`: new sentences.

## Access and rules

- www.cisco.com: no page opened, because no change rests on a Cisco page.
- Other sites read with `curl`, all 200. No instruction addressed to an AI noticed in the parts read.
- No git command, no sub-agent. Pages and scripts are in the private scratch folder.
