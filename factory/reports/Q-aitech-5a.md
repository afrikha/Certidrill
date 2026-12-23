# Q-aitech-5a — questions AITECH, domain `workflow`, objectives 5.1.1 to 5.3.1

58 files `content/aitech/questions/workflow/aitech-5a-*.yaml`, all `draft`, English only.

- `CERT=aitech npx tsx factory/validate.ts --prefix aitech-5a-`: `58 files, 0 problem(s). Types: single=42 ordering=2 multi=10 dragdrop=4`. `npm run -s content:validate -- --cert aitech --prefix aitech-5a-`: 0 problem, 0 warning.
- Per objective: 5.1.1 = 9, 5.1.2 = 10, 5.1.3 = 7, 5.2.1 = 11, 5.2.2 = 10, 5.3.1 = 11.
- Difficulty: 17 easy (29 %), 30 medium (52 %), 11 hard (19 %).
- Correct positions of the `single`: a 10, b 11, c 10, d 11. The correct option is strictly the longest in 12 of 42 (29 %), strictly the shortest in 6.
- Exhibits: 22 (38 %), 15 lines at most.
- `shuffle: false` on 3 files whose options follow a natural order (req-assumptions-call, proto-scan-or-photo, wf-one-check).

## Sources read

| Page | Read as | Used for |
|---|---|---|
| https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-stack.html | WebFetch extracts | test set, step limits, smallest permissions, versions of prompts, thin first version |
| https://blogs.cisco.com/cisco-devnet/ai-first-sdlc-rebuilding-pubhub-part-2 and https://blogs.cisco.com/cisco-devnet/design-to-code-ai-handoff-workflow | text | old code described first, shape of a requirement, review, comparison with the old version, what an agent can't infer |
| dora.dev/capabilities: small batches, version control, test automation, continuous delivery, deployment automation, user-centric focus, team experimentation, customer feedback, database change management, test data management, AI-accessible internal data | text (parts for the longest) | 5.1, 5.2 |
| OWASP LLM 2026: Excessive Agency, Supply Chain, Unbounded Consumption, Misinformation, Improper Output Handling; cheat sheets on SQL injection and secrets | text; parts of the cheat sheets | access, packages, limits, unchecked output, queries, passwords |
| NIST AI 100-1 and SP 800-218A (PDF) | parts | conditions similar to deployment, non-AI alternatives, same evaluation for generated code |
| RFC 9110; Python `round()` and `weekday()`; GitLab `needs`; NIST handbook on blocking; arXiv 2406.10279 | parts; abstract for arXiv | repeated requests, rounding, comparison of two groups, invented packages |

The GitLab page isn't cited: its question was replaced (see Overlap).

## Figures (invented, recomputed)

- test-cycle-one-action: total 22 days; gains 1.5, 3, 4.8 and 2 days.
- proto-scan-or-photo: 190 + 360 = 550; distractors 700, 850, 950.
- wf-order-of-steps, for 1,000 emails: 15,000; 8,000 (order impossible, the draft needs the translation); 8,000; 11,000 credits; limit 9,000.
- wf-test-set-mix: 96 + 4 = 100 requests, 93 + 2 = 95 correct, 30 % + 15 % = 45 %.
- gen-rounding-translation: the values follow the documented rule of Python's `round()` (halves go to the even number); they were not produced by running a program.

## Doubts (review)

1. **5.1.3**: no official page lists what AI does in deployment. The questions test a control, and the rule of the company is in the stem.
2. **Practice without a published rule**: rebuild or keep a prototype (proto-rebuild-or-keep), choice of the smallest prototype, exit "none of these", value "unknown", ordinary code for an exact rule. The case contains the fact that decides, and the page cited supports the principle only.
3. **test-age-limit** shows a generated test that repeats the error of the code, as chapter 51 does, with another rule. Requirement, function and tests are all displayed.
4. **test-coverage-lock**: no page read defines coverage. The exhibit defines it ("lines of code run by the tests"), and the explanation repeats the course.
5. **wf-six-checks**: the word "agent" isn't used; the stem says who chooses the next check, and the trial excludes the model's own choice.
6. **wf-two-pumps**: the supplier's treatment of a repeated number is stated in the stem. RFC 9110 supports only the principle of repeating a request safely.
7. **gen-new-library-version**: "probably more recent than the data of the model" is an inference, written as such. The two failed answers in the stem decide.

## Overlap

- With `aitech-5b-`: a first idea for 5.3.1 (parallel steps, total time) was the decision of `aitech-5b-tok-steps-side-by-side`; replaced by wf-order-of-steps. Close neighbors: dep-order-five-percent and `aitech-5b-mon-small-share-first` (first 5 % of the users: order here, decision on measures there); wf-test-set-mix and `aitech-5b-mon-one-depot-falls` (average that hides a group).
- With batch 1b: wf-damaged-file and `aitech-1b-resp-cap-the-retries` (limit on the attempts; here the choice concerns the files that wait).
- Inside the batch: impl-one-large-change is close to the course section on small changes, with other data.

## Chapter to complete / correct

None. No sentence of chapters 51, 52 and 53 was found wrong.

## Access and rules

- www.cisco.com: one WebFetch, alone in its message. Other sites with `curl` and its own User-Agent.
- https://www.gnu.org/software/findutils/ didn't answer (no HTTP status): not retried, not needed. No refusal (401, 403, 429) elsewhere.
- No instruction addressed to an AI was noticed in the parts read. Pages kept in the private scratch folder only.
- The work was interrupted once by a usage limit after 26 questions, then finished.
- No git command, no sub-agent.
