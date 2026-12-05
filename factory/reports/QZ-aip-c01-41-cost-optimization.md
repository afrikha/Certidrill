# QZ-aip-c01-41-cost-optimization — report

File: `content/aip-c01/quizzes/41-cost-optimization.yaml` (10 questions, 7 single / 3 multi; objectives 4.1.1–4.1.4 covered). `npx tsx factory/check-quiz.ts aip-c01 41-cost-optimization`: 0 problem(s), 0 warning(s).

## Facts verified (pages fetched 2026-12-05)
- Application inference profiles: tags track on-demand costs; called by ARN; can wrap a single-Region model or a system-defined profile.
- Prompt caching: model still invoked; cache-write rate (can exceed input rate) and cache-read rate; `inputTokens` excludes cached tokens (total = inputTokens + cacheRead + cacheWrite); order tools → system → messages; minimum 512–4,096 tokens cumulative; not supported with batch inference.
- Service tiers: Flex (discount, longer processing, evaluations/agentic workflows), Priority (premium), Reserved (1 or 3 months); on-demand quota shared by priority/default/flex.
- Batch inference: no tool calling with the `Converse` invocation type; not supported for provisioned models; EventBridge notifications.
- Global cross-Region inference ~10% savings vs geographic (standard pricing); no routing cost; SCPs must allow `aws:RequestedRegion` = `unspecified`.
- Provisioned Throughput: no commitment / 1 month / 6 months, hourly billing, longer term = lower hourly price, committed PT can't be deleted before term end.
- API Gateway REST cache: default TTL 300 s, max 3,600 s, TTL 0 disables, GET only by default, max cached response 1,048,576 bytes, `Cache-Control: max-age=0` bypasses the cache.
- Token burndown: reservation = total input + max_tokens; settlement formula; cache reads excluded, cache writes included; billing on actual tokens; `EstimatedTPMQuotaUsage` not a sole capacity-planning indicator.

## Doubts / not verified
- Q8 assumes a 1-month commitment is cheaper than no commitment for a full month of use (derived from "the longer the commitment, the more discounted the hourly price"); no price table fetched.
- Q5: the ElastiCache best-practices page does not compare exact-match and semantic caching; the hash-cache rationale comes from the chapter.
- Q6: dropping or summarizing used tool results is chapter guidance, not an AWS page statement.

## Chapter / mock-exam remarks
- The burndown page now lists rates per model: 15x (Claude 4.8), 10x (Opus 5.5, Sonnet 5, Opus 5, Fable 5.1/5.2, GPT-5.6), 2.5x (Mythos 5.x), 5x (Fable 5 and Claude ≤ 4.7). The chapter's "a multiplier of 5 or more" is still true but not precise; mock `aipc01-4b-tpm-burndown-planning` uses a generic 5x model (fine).
- The Provisioned Throughput page still says "If you customized a model, you must purchase Provisioned Throughput", while the chapter says a customized model can also use on-demand custom model deployment where supported. Not contradicted, but the PT page does not mention it: worth re-checking the custom model deployment page.
- The cross-Region inference page does not describe a throughput benefit (it points to Provisioned Throughput for throughput); chapter 42 ("distributes requests across Regions for higher throughput") and the 4.2.3 table rely on it.
- Prompt caching page: Nova minimum 1K tokens and 20K cached tokens; some models (GPT-5.6+) use a 30-minute TTL. The chapter's "default TTL is 5 minutes" is true for many models only.
