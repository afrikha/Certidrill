# Q-mla-c02-4b: report

60 questions in `content/mla-c02/questions/operations/`, prefix `mlac02-4b-`, English only, `status: draft`.
Validator (`--prefix mlac02-4b-`): `60 files, 0 problem(s)`.

| Objective | 4.2.3 | 4.2.4 | 4.2.5 | 4.2.6 | 4.2.7 | 4.2.8 | 4.2.9 | 4.2.10 | 4.3.1 |
|---|---|---|---|---|---|---|---|---|---|
| Questions | 7 | 7 | 7 | 7 | 7 | 7 | 6 | 6 | 6 |

- Types: 50 single, 10 multi (all "Choose two"). Difficulty: 18 easy, 30 medium, 12 hard.
- Positions of the right answer (single): a 12, b 13, c 13, d 12. The right answer is the longest option in 14 of 50, by 13 characters at most.
- `shuffle: false` in `break-even-self-hosting` and `instances-if-one-zone-fails` (numeric options in ascending order).

## Duplicates (`python3 factory/dups.py mla-c02 0.42 80`)
Replaced by a different decision of the same objective:

| Objective | Decision removed (already in) | New question |
|---|---|---|
| 4.2.3 | Model Invocations dashboard and invocation logging (4a) | `dashboard-for-external-experts`: share a dashboard with email addresses |
| 4.2.4 | longer scale-in cooldown (3b) | `endpoint-stops-growing-at-eight`: instance quota for endpoint usage |
| 4.2.8 | limit on the steps of a looping agent (4a) | `cpu-while-waiting-for-the-model`: consumption-based billing of AgentCore Runtime |
| 4.2.9 | date and time that breaks the prompt cache (4a, close to 2a) | `requests-every-twenty-minutes`: 1-hour cache lifetime |
| 4.2.9 | `max_tokens` that reserves the quota (4a) | `ten-questions-per-contract`: several questions in one request |
| 4.2.9 | semantic search for tools (3b) | `one-word-answers-many-output-tokens`: reasoning tokens |

The loop question was below the threshold and was found by reading the 4a questions.
Pairs above 0.42 that remain, all kept:
- `requests-can-go-anywhere`, `graphs-across-accounts`, `logs-cost-more-each-month`: close to 4c, with other decisions.
- `certain-to-restart-in-zone` and 3b `guaranteed-gpu-inference`: both use a Capacity Reservation, but mine is about its combination with an EC2 Instance Savings Plan. To be judged by the reviewer.
- `vulnerability-published-later` and `vulnerable-python-package`: both mine (continuous scan with an event; language packages).
- `vulnerable-python-package` is close to 4c `scan-inference-images`; mine is kept, as instructed.

## Sources
The referenced pages were read as Markdown copies of docs.aws.amazon.com on 2026-12-28, and the titles come from the page headings. No site refused access; some guessed addresses returned 404. No practice assessment, sample question or third-party question site was opened.

## Facts that rest on general knowledge, not on a sentence of a page read
- `thousands-of-identical-questions`: response cache in the application.
- `long-chats-get-expensive`: summary of the older turns.
- `ten-questions-per-contract`: several questions in one request; the stem gives the test of accuracy.
- `cpu-while-waiting-for-the-model`: billing of Fargate on reserved vCPUs (wrong option).
- `endpoint-stops-growing-at-eight`: the wording of the scaling error. The quota for each instance type for endpoint usage is documented.
- `instances-if-one-zone-fails`: the calculation is mine, and the stem states the even distribution over the zones.

## Prices
All the prices in the calculations are given in the stems and are examples, not real prices. No model is named.

## Points on which AWS pages disagree: not used
- Amazon ECR: tag immutability for a part of the tags; default duration of continuous scanning (ECR and Inspector pages differ).
- OpenSearch: maximum number of vector dimensions.
- Provisioned Throughput presented as mandatory for custom models: `bill-does-not-fall` says "base model".

## To watch
- `stop-bedrock-in-sandboxes`: AI cost budgets are recent. Only blocking by linked account is used, not the budgets for users and groups (preview).
- `cpu-while-waiting-for-the-model`: AgentCore Runtime also offers a committed baseline, which is billed during waits. The option says "default consumption-based pricing".
- `requests-can-go-anywhere`: the saving of about 10% comes from the global cross-Region inference page.
- `one-word-answers-many-output-tokens`: reasoning can't be turned off on every model; the stem says that a test without it was run. The address of the referenced page contains a model brand, but the question doesn't.
- `scan-a-new-github-repository`: CodeGuru Reviewer is a wrong option because it's closed to new associations.
