# Q-mla-c02-4a: report

56 questions in `content/mla-c02/questions/operations/`, prefix `mlac02-4a-`, all `draft`, English only. Seven for each of 4.1.1 to 4.1.6, 4.2.1 and 4.2.2.

- Types: 46 single, 10 multi (all "Choose two").
- Difficulty: 17 easy, 27 medium, 12 hard (target 17/28/11).
- Position of the right answer in the singles: a 12, b 12, c 11, d 11. The right answer is the longest option in 8 of the 46.
- Check: `CERT=mla-c02 npx tsx factory/validate.ts --prefix mlac02-4a-` gives `56 files, 0 problem(s)`.

## Duplicates

- `python3 factory/dups.py mla-c02 0.42 80` was run twice, last on the 683 questions in the bank at that time. **No question was replaced.**
- Pairs with 1x to 3x above 0.42: two, and neither tests the same decision with the same answer.
  - `three-variant-weights` (compute a share) / `2c-shadow-no-user-impact` (shadow variant).
  - `agent-prompt-ab-same-code` (A/B test of two bundle versions) / `3c-agent-config-bundle` (move the settings out of the code).
- I also read the pairs with 1x to 3x down to 0.29. The closest in topic is `purchases-per-variant` / `2c-ab-test-conversion`: mine asks how to attribute a purchase to a variant, the other one asks how to set up the test. Kept.
- Pairs with 4b, kept as instructed:
  - `throttled-with-short-answers` / `4b-throttled-far-below-the-quota` (0.50): **same decision, same answer** (lower `max_tokens`). One of the two should change.
  - `genai-dashboard` / `4b-bedrock-view-without-building` (0.44): close, but the 4b question also needs invocation logging.
- The batches written in parallel may have grown since this run, so the check is worth repeating at the end.

## Sources

Every reference is an AWS documentation page that I downloaded on 2026-12-28; the titles are the page titles (H1). No site refused access. Some guessed addresses returned 404 and are not cited.

## Facts that rest on general knowledge, not on a sentence of an AWS page

- `ks-millions-of-rows`: with very large samples, negligible differences are statistically significant.
- `stop-test-on-good-day`: checking an A/B test every day and stopping at the first p-value below 0.05 increases false positives. The AgentCore page only gives the 0.05 threshold.
- `ab-by-country-confounded`: random assignment. `same-user-same-variant`: hash of the user ID (`TargetVariant` itself is documented).
- `llm-7b-smallest-gpu`, `llm-70b-minimum-memory`: 2 bytes per parameter in 16-bit precision. The GPU memory of the instances comes from the EC2 pages.
- `new-topics-in-questions`: comparison and clustering of embeddings to find new subjects.
- `unit-change-after-release`, `holiday-season-reference`: reasoning on the cause of a drift. The lens pages cited cover drift and seasonal changes in general.
- `stream-without-stop-event`: the API page defines `messageStop` as the stop event of a message. "No event means an interrupted stream" is a deduction.
- `xgboost-on-gpu-waste`, `model-fills-main-memory`: choice of the family from the utilization. Relative costs are not checked against the price pages.

## Doubts for the reviewer

- `tool-error-back-to-model`: the `status` field of a tool result is supported only by some model families. The stem says that the model supports it.
- `serverless-first-request-slow`: only `ModelSetupTime` is asked. The AWS page on serverless monitoring says that `OverheadLatency` can also include the cold start, so it is not used as a wrong option.
- `oversized-gpu-endpoint`: Compute Optimizer is not mentioned. AWS documents *idle* recommendations for SageMaker AI endpoints, while the course (chapter 42) says that it does not size these endpoints. Both are true, but the course could be more precise.
- `prompt-cache-not-used`: valid for explicit caching with a checkpoint. Implicit caching is not always reported in the metrics.

## Deviations

- One hard question more and one medium question less than the target.
- Model Monitor, Clarify and the other closed services are not a right answer anywhere. Five questions cite pages of the Model Monitor section because AWS documents data capture, the baseline, the ground truth merge and the replacement solutions there.
