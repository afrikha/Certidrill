# FIX-aitech-bank-data — correction pass, domain `data` (2026-12-23)

58 questions read in full, figures of the exhibits recomputed. 5 files changed; ids, objectives, types and difficulty kept. Checks: `factory/validate.ts --prefix aitech-4a-` and `content:validate -- --cert aitech`: 0 problem, 0 warning. The right answer is the longest option (ties included) in 8 of the 42 `single` questions.

## Changed files

| File | Change | Source |
|---|---|---|
| `aitech-4a-eth-part-time-column` | Rewritten. Same decision as `aitech-3a-fair-form-language` (another column carries the removed information). Now: a model right for 90 % of the staff is wrong for 85 of the 120 employees that it marks | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf (false positive rates, results by segment of the data) |
| `aitech-4a-eth-comments-in-german` | Rewritten. Same decision as `aitech-3a-fair-island-accent` and `aitech-3a-fair-open-languages` (a total hides one language). Now: a report hides the translation by AI and the limits of the check; the charter is in the stem | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf (transparency on the system and its outputs), Cisco principles (PDF) |
| `aitech-4a-ctl-comments-still-personal` | Rewritten. Same decision as `aitech-3a-priv-head-of-laboratory` (a role identifies a person without the name). Now: a sample shows that a cleaning tool leaves descriptions that point to one person; which ways of working respect the rule | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-188.pdf (unstructured text can contain identifiers and quasi-identifiers), https://genai.owasp.org/llm2026/llm022026-sensitive-information-disclosure/ |
| `aitech-4a-ctl-codes-from-numbers` | Question and options changed. Same answer as `aitech-4a-ctl-follow-students` (one random code, table kept inside), a pair that no report named. Now: what the consultant can find out from codes calculated without a secret | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-188.pdf (4.3.1 and 4.3.2: without a key, all the possible values can be tried) |
| `aitech-4a-ctl-hidden-team-average` | The stem says that the averages are exact: with rounded averages, the result would only be close to 8.0 | arithmetic; same NIST SP 800-188 |

Figures of the rewritten questions: 35 + 85 = 120; 15 + 865 = 880; 35 + 865 = 900 of 1,000; 85 / 120 = 71 %; 980 - 300 = 680 comments not translated; 6 / 200 = 3 %, about 114 of 3,800; 100,000 numbers of five digits.

## Pairs compared

- The agent of the domain `ethics` also rewrote `aitech-3a-fair-form-language`, `aitech-3a-fair-open-languages` and `aitech-3a-priv-head-of-laboratory` during this pass, so both sides of these pairs changed. Read again: no new pair with the questions here. `ctl-comments-still-personal` keeps, as a fact of the stem, the idea that a description identifies a person without the name. The idea that a remaining column carries a removed one (proxy) is now tested in the bank by one target of `aitech-3a-fair-match-cause-action` only.
- `res-five-articles` / `aitech-3b-mis-five-pages-one-origin`: left as is here, as instructed. The 3b question was changed by the agent of the domain `ethics` during this pass (origin of a photo).
- `prep-task-for-the-model` / `aitech-6c-map-fault-codes` (not named by a report): close, both give free text to the model and fixed rules to a program. Kept: here a rule is applied to four tasks, there measured results decide.
- `fmt-november-deliveries` / `aitech-6c-map-day-or-month`: kept. The repair here, the cause there.
- `prep-silent-meter` / `aitech-6c-map-unanswered-ratings`: kept. Effect of a zero on an average here, value to send there.
- `ctl-names-in-the-trace` / `aitech-3a-sec-log-contents`: kept. Place of the exposure here, content of the log there.
- `eth-wifi-logs-ranking` / `aitech-3a-priv-meter-readings`: kept. Approval of a new purpose here, reading of a table of consents there.
- `eda-supplier-totals-reversed` / `eda-printers-and-sick-days`: kept. Reversed total; third factor.

## Reference titles

All the titles of the domain were compared with the pages read today: no correction.

## Not confirmed / left as is

- Ideation and drafting (`idea-*`, `draft-*`), `prep-match-reaction`: no official page describes the exact case. The stem gives the deciding fact or rule.
- `trf-codes-with-an-order`: the stem says how the model reads the codes. Kept.
- `eda-two-groups-of-waits`: asks for the step that tests the idea of two groups, not for a certainty. Kept.
- `eda-supplier-totals-reversed`: the two references cover exploration and association in general, not the reversal of a total. The figures decide.
- The titles of scikit-learn (1.10.0) and pandas (3.1.2) carry the version of today and will age.

## Priority for the human review

- The four rewritten questions: new text, not yet read by anyone else.

## Chapter to complete / correct

- No false sentence found. Optional, chapter `43-privacy-in-analysis`, section `inference-bias-decisions`: "A model can be right for 90 % of the staff and wrong for most of the people that it marks. Look at the errors in the group that the decision affects." The rewritten `eth-part-time-column` uses this idea. Source: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf (section 3.1; the example is ours).

## Access and rules

- www.cisco.com: one WebFetch (the principles PDF), alone in its message. The tool saved the PDF, whose text was then read locally.
- Other sites read with `curl`, all 200. No instruction addressed to an AI noticed in the parts read.
- No git command, no sub-agent. Pages kept in the private scratch folder only.
