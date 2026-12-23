# Q-aitech-5b — questions for 5.3.2, 5.4.1, 5.4.2, 5.5.1, 5.5.2, 5.5.3 (2026-12-23)

## Result
- 58 files in `content/aitech/questions/workflow/`, prefix `aitech-5b-`: 5.3.2 = 11 (`mon-`), 5.4.1 = 13 (`tok-`), 5.4.2 = 11 (`ctx-`), 5.5.1 = 9 (`dbg-`), 5.5.2 = 8 (`err-`), 5.5.3 = 6 (`doc-`).
- Types: single 42, multi 10, dragdrop 4, ordering 2. Difficulty: easy 18 (31 %), medium 30 (52 %), hard 10 (17 %).
- Exhibits: 26 (45 %, more than the third asked): the table, trace or log decides the answer.
- Correct positions of the `single`: a 8, b 11, c 13, d 10. The correct option is strictly the longest in 11 of 42, strictly the shortest in 5.
- `shuffle: false` on 7 files whose options follow a natural order (numbers, lines of an exhibit).
- `CERT=aitech npx tsx factory/validate.ts --prefix aitech-5b-`: 0 problem. `npm run -s content:validate -- --cert aitech --prefix aitech-5b-`: 0 problem, 0 warning.

## Sources read
- www.cisco.com with WebFetch, which returns extracts: `ai-stack.html`, `agent-tokenomics.html`. Both extracts are short; the explanations paraphrase them.
- With `curl`, all 200: OWASP LLM 2026 pages 02, 06, 07, 10; OWASP cheat sheets on error handling and logging; RFC 9110 (idempotent methods); RFC 6585 (429); Python tutorial (errors), `doctest`; `git bisect`; DORA pages on monitoring, failure notification, version control, small batches, test automation, documentation quality, AI-accessible internal data; NVIDIA metrics page; blogs.cisco.com (PubHub, part 2); arXiv 2307.03172 and 2304.05128 (abstracts); NIST AI 100-1 (MEASURE and MANAGE tables).

## Figures (invented, recomputed)
- `mon-one-depot-falls`: totals 910 and 890 of 1,000. `mon-one-in-ten-waits`: (90 × 3 + 10 × 25) / 100 = 5.2 s. `mon-ratings-against-experts`: 22 / 200 = 11 %. `mon-small-share-first`: 0.003 / 0.020 = 15 %.
- `tok-cached-instructions`: 1,000 + 8 + 998 = 2,006 (saved: 2,994). `tok-input-of-turn-six`: 900 + 1,500 + 80 = 2,480. `tok-stay-under-budget`: 22,000 requests; 88,000 / 92,400 / 99,000 / 101,200 against 90,000. `tok-steps-side-by-side`: 3 + 4 + 5 = 12 s. `tok-thirty-tools`: 11,260 in all, 8,100 saved. `tok-hidden-output-tokens`: 90,000 + 120,000 + 50,000 = 260,000.
- `ctx-shorter-history-longer-cases`: 21,600 against 25,600 tokens. `dbg-more-time-or-fewer-queries`: 900 × 0.1 = 90 s, stop at line 600 = 60 s. `dbg-first-bad-version`: 8 versions, 3 tests against 7. `err-attempts-within-ten-seconds`: 2 × 4 = 8 s.

## Doubts
1. **Caching** (`tok-cached-instructions`, `tok-fixed-part-first`): the price rule and the "identical from the first token" rule are given in the stem. They describe the service of the case, not every service.
2. **Quality curves** (`ctx-twenty-extracts`, `ctx-reasoning-allowance`, `ctx-comments-per-request`, `ctx-what-can-be-removed`): the measures in the exhibit decide. The paper cited deals with the position of the information in a long input, not with the number of extracts or of comments.
3. **`ctx-contradictions-need-all`**: a deliberate case where the longer input wins, by the measured result only. The explanation says that two contradictions were still missed.
4. **Debugging and documentation**: no official page lists what to give to an assistant, or says that a reason can't be read in the code (doubt of C-aitech-7). The missing evidence or the invented reason is shown in each stem.
5. **DORA "Documentation quality"** is a general reference: it says that documentation must be created and maintained, not how. `doctest` supports only the idea of checking documentation by running it.
6. **`dbg-two-sales-one-stock`**: the hardest item for a reader who doesn't program. The four lines of the log are enough to answer.

## Overlap to watch
- A first draft on the first wrong step of a trace asked the same decision as `aitech-2a-first-wrong-output`: replaced by `mon-one-in-ten-waits`.
- Close neighbors kept, with another decision: `mon-traces-under-policy` and `aitech-3a-sec-log-contents` / `aitech-4a-ctl-names-in-the-trace`; `ctx-two-projects-mixed` and `dbg-after-six-attempts` with `aitech-2a-restart-conversation`; `tok-thirty-tools` and `aitech-6a-des-thirty-five-tools`; `tok-useless-tool-fields` and `aitech-6a-des-five-thousand-lines`; `err-two-missing-tests` and `aitech-5a-test-weight-form`; `err-no-phone-number` and `aitech-5a-req-loan-renewals`.
- Batch 5a wasn't finished when this one was compared with it (26 files on 5.1, none yet on 5.2 and 5.3.1). Compare `mon-stop-the-damage`, `mon-small-share-first` and `tok-steps-side-by-side` with its questions on 5.3.1.

## Chapter to complete / correct
None.

## Access and rules
- www.cisco.com: 2 WebFetch calls, each alone in its message. No refusal on any site.
- The NVIDIA page carries a line for AI agents (index `llms.txt`): ignored.
- No git command, no sub-agent. Pages kept in the private scratch folder; the scripts are in `Q-aitech-5b-tools`, beside it.
