# Q-aitech-3b — questions report (2026-12-23)

45 questions in `content/aitech/questions/ethics/`, prefix `aitech-3b-`, English only, all draft.

- 3.3.1: 13; 3.3.2: 8; 3.4.1: 8; 3.4.2: 9; 3.4.3: 7.
- Types: single 32, multi 8, dragdrop 3, ordering 2. Difficulty: 13 easy, 24 medium, 8 hard. Exhibits: 21.
- Correct answers of the `single` questions: 8 in each position. The correct option is the only longest one in 7 of 32.
- Check: `CERT=aitech npx tsx factory/validate.ts --prefix aitech-3b-` → `45 files, 0 problem(s)`; `content:validate` → 0 problem, 0 warning.

## Figures recomputed

- `thr-heavy-requests-night`: 20 × 480 min × 100,000 = 960 million tokens, $1,920; 10 per minute → $960; 1,000 requests → $200; 500,000 tokens → $1.
- `pol-survey-file-size`: 84 + 19 + 9 + 8 = 120; 84/120 = 70 %.
- `rsk-lifting-equipment`: 15, 10, 5, 15 (limit 6). `rsk-who-accepts`: 4 × 4 = 16 before, 2 × 4 = 8 after.
- `rsk-pilot-to-public`: 2/400 = 0.5 %; 0.5 % of 8,000 = 40.

## Sources read

- With `curl` (all 200): OWASP 2026 pages LLM02 to LLM08; NIST AI 100-1, AI 600-1 and AI 100-2 E2025 (by passages); European Commission page on the AI Act; articles 2, 3, 14, 26 and 50 on the AI Act Service Desk. LLM01 and article 4 were downloaded but not read, and are not referenced.
- www.cisco.com, two WebFetch calls, each alone in its message: `ai-application-security.html` (extracts, not used as a reference) and The Cisco Responsible AI Framework (PDF, unreadable for the extract; the text comes from the copy that WebFetch saved).

## Doubts

- **AI Act, high-risk obligations**: the Commission page says that they apply later (dates changed in 2026). `cmp-strict-obligations` and `cmp-oversight-person` describe the obligations without a date. Read them again before publishing.
- **Rules in the stem**: scales, limits, exception conditions and policy extracts are invented, and always shown in the question.
- **Reasoning, not a quoted page**: `mis-five-pages-one-origin`, `mis-no-origin-data`, `mis-director-video-call`, `mis-false-recording`, `pol-survey-file-size`, `cmp-binding-texts`, `cmp-proof-of-approval`. The deciding fact is in the stem or the exhibit; the reference covers the subject only.
- **ISO/IEC 42001**: page not read. It is only named, as a text that neither the law nor the contract mentions.
- `thr-wiki-return-address` treats a false fact in a knowledge base as poisoning; the stem says that the page contains no instruction. It agrees with `aitech-2b-inj-tuned-classifier`.

## Neighbors in the other batches, with another decision

- A chatbot notice question was replaced by `cmp-oversight-person`, because `aitech-3a-trans-voice-agent` tests the same decision.
- `rsk-order-before-launch` (score, treat, score again, accept) and `aitech-3a-safe-crane-launch` (test, correct, open to one team).
- `thr-compressed-file-tests` and `aitech-1b-hub-altered-behavior` (test of the behavior, for another file and another reason).
- `mis-parcel-trace` and `aitech-2b-def-address-change` (find the false line, against choose the check).
- `pol-owner-of-quotes` and `aitech-3a-acct-parking-fines` (choose the owner, against name what is missing).

## Chapter to complete / correct

None.

## Access and rules

- No refusal. Article 5 of the AI Act was not requested (429 for an earlier agent).
- No instruction addressed to an AI was noticed in the passages read.
- No git command, no sub-agent. Pages and scripts are in the private scratch folder.
