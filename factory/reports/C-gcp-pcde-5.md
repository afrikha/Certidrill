# C-gcp-pcde-5 — course chapter 52-finops (2026-12-01)

## Output
- `content/gcp-pcde/course/chapters/52-finops.en.md` (English only), 8 sections + key points, objectives 5.2.1–5.2.8 each in one section.
- `npx tsx factory/check-cert.ts gcp-pcde 52-finops`: 0 problems for the chapter; `npm run content:validate -- --cert gcp-pcde --course --chapters 52-finops`: 0 problem(s).
- No questions exist yet in `content/gcp-pcde/questions/` (nothing to grep).

## Pages fetched
- Observability pricing (cloud.google.com/stackdriver/pricing): Logging $0.50/GiB, 50 GiB free per project, $0.01/GiB/month beyond 30 days, vended network logs $0.25/GiB, `_Required` free; Monitoring byte/sample tiers; API reads $0.50/M time series since 2025-10-02; uptime and synthetic monitor prices; Trace $0.20/M spans, 2.5 M free; alerting policy pricing no sooner than 2027-09-01.
- Spot VMs (compute/docs/instances/spot), CUD overview, sustained use discounts, Recommender overview, Cloud Run billing settings.
- Provisioned Throughput overview and "Use Provisioned Throughput" (docs.cloud.google.com/gemini-enterprise-agent-platform/...): spillover, `dedicated` / `shared` header values, metrics, 80/90 % alerts, order terms (1 week, 1/3 months, 1 year inferred from expiry-notification text).
- Flex PayGo (Preview, 50 % off), context caching overview, batch inference for Gemini.

## Doubts
- Length: ~3,500 words by `wc` (tables and code included), above the 1,300–2,200 guideline; the chapter carries 8 objectives (largest subsection of the guide). Trim if needed.
- Spot page now mentions a preemption notice of 0 s by default or 120 s if configured; only the 30-second best-effort shutdown is written (stage/details of the 120 s notice not checked).
- From memory, not re-fetched: Spot VMs not eligible for SUDs; Data Access audit logs off by default except BigQuery; `sample()` in exclusion filters; Network Service Tiers behavior (Standard = regional LBs only); GKE management fee $0.10/h and one-cluster monthly credit; `optimize-utilization` profile; Autopilot Spot Pods node selector; recommender states and BigQuery export via Data Transfer Service; the six recommender categories (the overview page shows them only as an image).
- Recommender reliability/manageability examples are kept generic; check against the recommenders list if questions target them.
- Flex PayGo is Preview and is stated as such (not a correct answer). Provisioned Throughput monitoring metrics are themselves marked Preview on the page.
- Context caching discounts differ by model generation (95 % Gemini 4 implicit, 90 % Gemini 2.5/3, 75 % Gemini 2); the chapter quotes 90 % for Gemini 2.5 and 3 only.
