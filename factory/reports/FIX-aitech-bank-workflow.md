# FIX-aitech-bank-workflow — correction pass, domain `workflow` (2026-12-23)

116 questions read (`aitech-5a-*`, `aitech-5b-*`), figures and exhibits recomputed. 10 files changed, no file created or deleted, all still `draft`.
Checks: `factory/validate.ts --prefix aitech-5a-` and `aitech-5b-`: 58 files each, 0 problem. `content:validate -- --cert aitech`: 0 problem, 0 warning. The correct option is strictly the longest in 24 of the 84 `single` (29 %); positions a 18, b 22, c 23, d 21.

## Changed files

| File | Change | Source |
|---|---|---|
| `aitech-5b-err-order-sent-twice` | Same decision as `5a-wf-two-pumps` (same number at each attempt): rewritten. A retry block repeats the sending because the printing fails; the printing leaves the block. | https://docs.python.org/3/tutorial/errors.html (the rest of the `try` clause is skipped after an exception; don't add to it code that it isn't meant to protect) |
| `aitech-5b-ctx-comments-per-request` | Same decision as `ctx-reasoning-allowance` and `ctx-what-can-be-removed` (cheapest line that reaches 90 %): rewritten. A proposal of 500 comments per request is judged with the tests. `shuffle: false` removed, the options are sentences now. | https://arxiv.org/abs/2307.03172 ; https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-stack.html |
| `aitech-5b-ctx-what-can-be-removed` | Same reason: rewritten. A test without any case that needs a rule doesn't show that the rule is useless. | ai-stack.html (test set of real examples) ; https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf |
| `aitech-5a-proto-long-names` | Same decision as `5a-test-invented-files` (invented data with the difficult cases): rewritten. Three generated layouts compared by the users before the expensive work. | https://dora.dev/capabilities/team-experimentation/ ; https://dora.dev/capabilities/working-in-small-batches/ |
| `aitech-5b-ctx-one-extract-left` | The figures were those of chapter 54 (five extracts to one): now eight to one, exception in the fourth. | chapter 54, context-and-quality |
| `aitech-5b-ctx-long-agent-session` | The explanation said that the decisions are still in the session: the stem now says that nothing has been removed from it. | stem only |
| `aitech-5b-err-match-reaction` | Reference: an overloaded service that says how long to wait is status 503 with Retry-After, in RFC 9110. RFC 6585 describes 429 (too many requests). | https://www.rfc-editor.org/rfc/rfc9110.html |
| `aitech-5b-mon-one-in-ten-waits` | "one clerk in ten waits" replaced by "one answer in ten takes": the exhibit counts answers. | exhibit |
| `aitech-5a-gen-new-library-version` | The inference "probably more recent than the data of the model" is removed: the two failed answers of the stem decide (doubt 7 of Q-aitech-5a). | stem only |
| `aitech-5a-gen-package-lookalike` | Reference title completed with the arXiv number, as on the page and in the other questions. | https://arxiv.org/abs/2406.10279 |

## Pairs compared and kept

- `5a-dep-prompt-sentence` / `5b-mon-versions-in-the-log`: test and return before a release / versions in each log line to separate two changes.
- `5b-mon-stop-the-damage` / `5a-dep-rollback-column`; `5b-mon-small-share-first` / `5a-dep-order-five-percent` (order of the actions / decision on three conditions); `5b-tok-steps-side-by-side` / `5a-wf-order-of-steps` (time / cost): other decisions.
- `5b-tok-thirty-tools` / `6a-des-thirty-five-tools`: calculation of the input / choice with two targets and a transfer to the staff. `5b-tok-useless-tool-fields` / `6a-des-five-thousand-lines`: two savings / filter of a tool that gives wrong answers.
- `5b-dbg-after-six-attempts` / `2a-restart-conversation`: the new conversation is common, but 5b also asks for the return to the saved code.
- `5b-err-two-missing-tests` / `5a-test-weight-form`; `5b-err-no-phone-number` / `5a-req-loan-renewals` / `5a-req-old-discount-rule`: neighbors, other facts and other faults.
- `5a-wf-damaged-file` / `1b-resp-cap-the-retries`: both limit the attempts. In 5a the limit is in three options, and the fate of the other files decides.

## Doubts settled

- Python `round()` (halves to the even number): confirmed on the page of the built-in functions. Invented package names registered by attackers: confirmed by OWASP, LLM04:2026.
- Titles of all the pages outside www.cisco.com read again. The RFC 6585 page has no title tag, but this reference is no longer used. The two titles of www.cisco.com were confirmed by WebFetch.
- No retired product, no commercial model or assistant name in the domain.

## Not confirmed / left as is

- 5.1.3: no official page lists what AI does in deployment. The rule of the company is in each stem.
- `5a-proto-rebuild-or-keep`, `5a-wf-none-of-these`, `5a-wf-quantity-in-words`, `5a-wf-six-checks`: engineering practice. The stem decides, the page supports the principle.
- `5a-test-coverage-lock`: no accepted page read defines coverage. The exhibit gives the definition.
- `5b-tok-cached-instructions`, `5b-tok-fixed-part-first`: the caching rules are those of the stem.
- `5b-ctx-twenty-extracts`, `5b-ctx-reasoning-allowance`, `5b-ctx-comments-per-request`: the measures are invented. The paper supports only the tendency in a long input.
- The titles of docs.python.org contain the version (3.15.3) and will change with the next one.

## Priority for the human review

- The four rewritten questions: `5b-err-order-sent-twice`, `5b-ctx-comments-per-request`, `5b-ctx-what-can-be-removed`, `5a-proto-long-names`.
- `5b-dbg-two-sales-one-stock` and `5b-err-order-sent-twice`: the hardest to read for a candidate who doesn't program. The log is enough to answer.

## Chapter to complete / correct

None.

## Access and rules

- www.cisco.com: 2 WebFetch calls, each alone in its message. Other sites with `curl`, all 200, no refusal. No instruction addressed to an AI was noticed in the parts read.
- No git command, no sub-agent. Pages and a copy of the former files in the private scratch folder.
