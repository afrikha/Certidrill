# QZ-aip-c01-42-performance — report

File: `content/aip-c01/quizzes/42-performance.yaml` (10 questions, 6 single / 4 multi; objectives 4.2.1–4.2.6 covered). `npx tsx factory/check-quiz.ts aip-c01 42-performance`: 0 problem(s), 0 warning(s).

## Facts verified (pages fetched 2026-12-05)
- Runtime metrics: `TimeToFirstToken` (streaming only), `InvocationLatency` to the last token, throttles not counted in `Invocations`.
- Inference parameters: Top P = share of the cumulative distribution (0.8 / 0.9 examples), Top K = number of candidates, temperature shapes the distribution.
- Knowledge base query configuration: `HYBRID` needs RDS, OpenSearch Serverless or MongoDB with a filterable text field; `QUERY_DECOMPOSITION`; implicit filtering with Anthropic Claude models; default 5 results.
- SDK retry modes: standard (default) vs adaptive (client-side rate limiter that can delay initial requests; recommended for a single resource with frequent throttling, latency tolerant) vs legacy (backward compatibility).
- "Token Counts by Model" automatic dashboard (named on the token burndown page).
- Amazon Nova with Converse: top-k goes in `additionalModelRequestFields` as `{"inferenceConfig": {"topK": n}}`.
- Interface VPC endpoints: `bedrock` (control plane), `bedrock-runtime`, `bedrock-agent`, `bedrock-agent-runtime`, private DNS means no code change.
- Prompt caching minimums (512–4,096 tokens).

## Doubts / not verified
- Q3: rewriting follow-ups into standalone questions is chapter guidance; the fetched query-configuration page does not cover conversational context.
- Q7: that Nova's native InvokeModel body also nests `topK` under `inferenceConfig` was not checked on a native-request page (only the Converse page was fetched).
- Q8: assumes Retrieve is served by `bedrock-agent-runtime` (consistent with the endpoint table, "Agents Runtime").

## Chapter / mock-exam remarks
- **Latency-optimized inference** is labeled a preview feature by the chapter itself, yet mock question `aipc01-4a-latency-optimized-fallback` (4.2.1) makes it the subject of the correct answer. The quiz avoids it. Consider whether that mock question complies with the "no preview feature as correct answer" rule.
- Chapter 42 (4.2.3 table and exam tip) says a cross-Region inference profile "distributes requests across Regions for higher throughput"; the cross-Region inference page fetched today does not state a throughput benefit and recommends Provisioned Throughput to increase throughput.
- The SDK retry page now says the documented behavior requires opting in with `AWS_NEW_RETRIES_2026=true` until it becomes the default; mock `aipc01-4a-throttle-backoff-jitter` and the chapter describe standard/adaptive without this note (no answer changes).
- Knowledge base prerequisites page: OpenSearch Serverless engine must be faiss; for managed clusters nmslib "is not supported". The chapter's sentence about nmslib indexes needing a new faiss index for metadata filtering is not stated as such on that page.
- Lambda response streaming: Node.js managed runtimes only (others via custom runtime or Lambda Web Adapter), and function URLs do not support streaming within a VPC; chapter 42 recommends "Lambda response streaming" without these limits.
