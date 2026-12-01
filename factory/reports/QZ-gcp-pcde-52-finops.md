# QZ-gcp-pcde-52-finops — report

File: `content/gcp-pcde/quizzes/52-finops.yaml` (10 questions, 8 single, 2 multi). Check: 0 problem(s), 0 warning(s).
Objectives: 5.2.1 (q2, q6), 5.2.2 (q1), 5.2.3 (q7), 5.2.4 (q3), 5.2.5 (q4), 5.2.6 (q5, q10), 5.2.7 (q8), 5.2.8 (q9). The 5.2.x bank is large (about 50 questions), so the quiz avoids its decisions. It tests: the Spot runtime, the free `_Required` bucket, the 25 % threshold for sustained use discounts, the idle IP recommender, the Cloud Run billing recommendation, retention with sampling and trace sampling, Artifact Registry cleanup policies, Provisioned Throughput spillover monitoring, explicit caching for sparse traffic, and instance-based billing with its 512 MiB minimum.

## Facts checked (WebFetch, 2026-12-01)
Observability pricing; Spot VMs; Sustained use discounts; Cloud Run billing settings; Configure cleanup policies (Artifact Registry); Use Provisioned Throughput; Provisioned Throughput overview; Context caching overview; Recommenders.

## Doubts / unverified
- Sustained use discounts: the fetched page was cut off before its list of eligible series, so N2 eligibility (the chapter's 20 %) wasn't re-checked. q3 depends only on the 25 % threshold.
- q6: `TraceIdRatioBased` sampling is standard OpenTelemetry. No OpenTelemetry page was fetched; the reference is the pricing page (spans billed per million).
- The machine type recommendations page for MIGs was cut off, so no question uses the MIG recommender.

## Chapter issues (against current docs)
- Context caching: the chapter says "Context caching works with Provisioned Throughput too". The overview marks caching with Provisioned Throughput as **Preview** (implicit and explicit), so the chapter should give the stage. The page also lists a 95 % implicit discount for Gemini 4+, and minimum sizes for implicit caching of 4,096 tokens (Gemini 3/4) and 2,048 (Gemini 2). The chapter gives only 90 % for 2.5 and 3, which is correct but incomplete.
- Observability costs: the chapter says excluded entries aren't charged. The pricing page makes an exception for VPC Flow Logs: if they are sent and then excluded, VPC flow log charges still apply. Add this caveat.
- Spot VMs: the page documents a preemption notice of 120 s that you set at creation (default 0), on top of the best-effort shutdown of up to 30 s. The chapter doesn't mention it. The page also says a stopped Spot VM isn't billed for VM hours, which agrees with the chapter's remark about disks.
- Cloud Run: the billing settings page says a recommender reviews the past month of traffic and can recommend instance-based billing. The chapter doesn't mention this recommender. The page also says every health check probe requires instance-based billing, which the chapter doesn't mention either.
- Recommender categories: see the report for chapter 51 (the Recommenders page lists machine type recommenders under Performance).
