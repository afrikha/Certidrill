# Q-gcp-pcde-5b — questions, GCP-PCDE, domain optimization (2026-12-01)

## Output
- 36 files `content/gcp-pcde/questions/optimization/gcppcde-5b-*.yaml` (English only, `status: draft`).
- Per objective: 5.2.4 = 8, 5.2.5 = 7, 5.2.6 = 7, 5.2.7 = 7, 5.2.8 = 7.
- Types: single 29, multi 7 ("Choose two.", 5 options, no scoring NOTE since `multi` is all_or_nothing). Difficulty: 7 easy / 19 medium / 10 hard.
- `CERT=gcp-pcde npx tsx factory/validate.ts --prefix gcppcde-5b-` → 36 files, 0 problem(s).
- Overlap check: no existing questions on these objectives; the only related one is `cicd/gcppcde-2d-iam-role-recommender` (IAM recommender), which this batch doesn't test as a correct answer. Batch 5a (5.2.1–5.2.3) did not exist yet; 5.2.6 questions stay workload-specific (Cloud Run billing/concurrency, Autopilot requests, autoscaling profile, cluster consolidation, custom machine type) to limit overlap with 5.2.3 rightsizing.

## Pages fetched (references)
CUD overview, SUD, Network Service Tiers overview, Recommenders list, What is Active Assist, Recommendations (key concepts), Export recommendations to BigQuery, Cloud Run billing settings, GKE cluster autoscaling, GKE pricing (cloud.google.com/kubernetes-engine/pricing), custom machine types, Use / Purchase Provisioned Throughput, Context caching overview, Thinking, Batch inference with Gemini, Use the Count Tokens API, Google models (`.md.txt` variant).

## Doubts
- `tok-smaller-model` references `.../models/google-models` with an assumed title ("Google models | Gemini Enterprise Agent Platform | Google Cloud Documentation"); only the `.md.txt` variant was fetched. Check the title.
- Title of the Thinking page assumed as "Thinking | Gemini Enterprise Agent Platform | Google Cloud Documentation" (fetch showed only "Thinking").
- `tok-thinking-not-maxoutput`: answer says "lower the `thinking_level`" without naming a level, because supported levels vary by model (MINIMAL not on Gemini 4).
- Context caching with Provisioned Throughput is marked Preview on the caching page: not used as a correct answer. Provisioned Throughput traffic monitoring (request_type metrics, recommended 80/90 % alerts) is Preview: not used as a correct answer.
- The key-concepts page says recommendations can't be dismissed or set back to ACTIVE "from the API"; not tested.
- Not re-verified, from the course chapter / common knowledge: Cloud Run `--concurrency` and `--min-instances` flags; Autopilot Spot Pods node selector `cloud.google.com/gke-spot`; VPA recommendations; unattended project recommender analyzing "usage activity"; CUD recommendations surfaced in the FinOps hub (overview page says "some recommenders").
- `cud-reservation-capacity` says compute flexible gives a lower discount than resource-based: true for the maxima (46 % vs 55 % three-year) but not compared per series.
- `cud-sharing-other-project`: relies on "sharing on by default only for billing accounts created on or after June 16, 2026"; assumes an older account has sharing off (the page says older accounts should check their configuration).
