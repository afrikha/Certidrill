# FIX-aitech-bank-ethics — correction pass, domain `ethics` (2026-12-23)

87 questions read in full (`aitech-3a-` 42, `aitech-3b-` 45), figures of the exhibits recomputed. 5 files changed: 3 rewritten, 2 stems. No wrong answer found. Ids, objectives, types, difficulty and draft status kept. Checks: `factory/validate.ts` for the two prefixes and `content:validate -- --cert aitech`: 0 problem, 0 warning. The right answer is the only longest option in 17 of the 63 `single` questions.

## Changed files

| File | Change | Source |
|---|---|---|
| `aitech-3b-mis-five-pages-one-origin` | Rewritten. Same decision as `aitech-4a-res-five-articles` (several pages, one source). Now: a photo said to show an event was online months before it | https://genai.owasp.org/llm2026/llm072026-misinformation/ ("Forged or Misattributed Evidence"), https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf (origin and history of content) |
| `aitech-3b-thr-order-clean-return` | Rewritten. Same decision and nearly the same facts as `aitech-3b-thr-false-label-batch` (fraud model, falsified labels, last clean version, new training), a pair that no report named. Now: order of the response to an altered library; the four conditions are in the stem | https://genai.owasp.org/llm2026/llm042026-supply-chain/ (inventory, hashes); the order comes from the stem |
| `aitech-3a-sec-key-pasted` | Rewritten. Same answer as `aitech-2b-def-key-in-prompt` and `aitech-5a-gen-password-in-script` (replace the exposed secret), not named by a report. Now: what is left after the key is cancelled, when personal data left with it | https://genai.owasp.org/llm2026/llm022026-sensitive-information-disclosure/, https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf |
| `aitech-3b-cmp-strict-obligations` | The stem no longer suggests that the obligations already apply: for this kind of use, the Commission page gives 2 December 2027. No date in the question; the explanation says to check the text in force | https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai |
| `aitech-3b-cmp-oversight-person` | Same reason. The bank now chooses to follow the rule of the act, so the answer doesn't depend on a date | https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26 (paragraph 2), Commission page above |

## Pairs compared

- `fair-form-language` / `aitech-4a-eth-part-time-column`, `priv-head-of-laboratory` / `aitech-4a-ctl-comments-still-personal`, `fair-open-languages` and `fair-island-accent` / `aitech-4a-eth-comments-in-german`: the agent of the domain `data` rewrote the 4a question of each pair during this pass. The 3a questions are right and unchanged, so that the bank keeps the proxy field, the person recognized by a role, and the total that hides one language.
- `mis-renewal-clause-absent` / `aitech-2b-err-missing-exception`, `mis-parcel-trace` / `aitech-2b-def-address-change`, `thr-compressed-file-tests` / `aitech-1b-hub-altered-behavior`: the other question was rewritten by its agent. Unchanged here.
- `priv-taxi-booking` / `aitech-6b-mcp-personal-data-in-a-search`: kept, as in the report of the domain `agents`.
- `rsk-order-before-launch` / `safe-crane-launch`: kept. Scores and acceptance; tests by experts and a first supervised team.
- `aitech-2b-inj-tuned-classifier` / the 3.3.1 questions: kept. Cause to find there; version, protection or name of the threat here.
- `pol-owner-of-quotes` / `acct-parking-fines`: kept. Person to choose; principle that is missing.
- `priv-delivery-message` / `aitech-1a-late-delivery-record` and `aitech-4a-eth-columns-for-weekdays`: all three apply minimization, with other fields and another form. Kept.
- `sec-branch-files` / `aitech-1b-rag-salaries-visible`: both apply the rights of the user in the search; here a second measure (abandoned session) is also required. Kept.

## Doubts of the Q- reports settled

- `fair-promotion-labels`, `priv-terms-change`, `priv-deleted-conversation`, `acct-hotel-chatbot`, `safe-sensor-lost`, `safe-water-valves`: the stem gives the deciding fact. AI RMF 1.0 confirms "fail safely" and the ability to shut down; article 14 of the AI Act, the stop in a safe state.
- `sec-combined-documents`: OWASP LLM02 asks for a join policy, so that permitted sources can't combine into a prohibited conclusion.
- `sec-report-last-chapter`, `sec-two-competitors`: OWASP LLM09 confirms access control at the level of the passage and separate indexes for sensitive clients.
- `thr-compressed-file-tests`: OWASP LLM04 says that tests of the full model don't transfer to the quantized file.
- `thr-heavy-requests-night`, `thr-ratings-overnight`, `thr-patient-in-the-data`, `mis-renewal-clause-absent`: the sentences on OWASP and NIST agree with LLM06, LLM05, NIST AI 100-2 E2025 and LLM07.
- `cmp-who-is-provider`, `cmp-scores-used-in-spain`: agree with articles 3 and 2.

## Reference titles

All the titles of the domain were compared with the pages and PDF files read today: no correction.

## Not confirmed / left as is

- `mis-no-origin-data`, `mis-director-video-call`, `mis-false-recording`, `pol-survey-file-size`, `cmp-binding-texts`, `cmp-proof-of-approval`: no page states the exact case. The stem or the exhibit gives the deciding fact.
- ISO/IEC 42001: page not read, only named.
- Article 5 of the AI Act: not requested (429 for an earlier agent). No question of the domain depends on it.

## Priority for the human review

- `aitech-3b-cmp-strict-obligations` and `aitech-3b-cmp-oversight-person`: the dates of the act changed in 2026. Read the Commission page again before publication.
- `aitech-3b-mis-five-pages-one-origin`, `aitech-3b-thr-order-clean-return`, `aitech-3a-sec-key-pasted`: new text, not yet read by anyone else.

## Chapter to complete / correct

- No false sentence found. Optional, chapter `34-ai-governance`, section `compliance`, after the table of levels: "The obligations of each level start on their own date: check the text in force." Source: https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai

## Access and rules

- www.cisco.com: two WebFetch calls (principles PDF and framework PDF), each alone in its message. The extracts were unreadable; the text was read in the copies that WebFetch saved.
- Other sites read with `curl`, all 200. No instruction addressed to an AI noticed in the parts read.
- No git command, no sub-agent. Pages kept in the private scratch folder.
