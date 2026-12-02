# Q-gcp-pmle-6a — report

41 questions in `content/gcp-pmle/questions/monitoring/`, prefix `gcppmle-6a-`: 6.1.1 = 14, 6.1.2 = 14, 6.1.3 = 13; single 33, multi 8; difficulty 8 easy / 21 medium / 12 hard. `CERT=gcp-pmle npx tsx factory/validate.ts --prefix gcppmle-6a-` → 41 files, 0 problem(s).

Overlap check: VPC Service Controls exfiltration is already tested in 2a/4b, and BigQuery ML explanations (`ML.EXPLAIN_PREDICT`, `ML.GLOBAL_EXPLAIN`, Tree SHAP via open source) in 1a/3a. This batch tests Model Armor, Gemini safety filters, output rendering, agent least privilege (6.1.1); sliced evaluation, fairness metrics, proxies, labels, gen AI evaluation and monitoring (6.1.2); Agent Platform Explainable AI configuration and methods (6.1.3). VPC-SC appears only once, combined with Model Armor (`threat-control-mapping-multi`).

## Pages fetched (2026-12-01)

- Model Armor overview; Integrate Model Armor with Gemini Enterprise Agent Platform (floor settings vs templates, precedence, error when template + safety settings, `roles/modelarmor.user` on the Agent Platform service agent, no document screening in the integration, fail-open).
- Safety and content filters (thresholds, `OFF` default for recent models, non-configurable CSAM/PII filters, `SAFETY` / `RECITATION` / `SPII` finish reasons).
- Responsible AI (gen AI): limitations, English-centric fairness benchmarks, meaningful human supervision, safety testing, user feedback and monitoring, output sanitization and CSP.
- Model bias metrics for Agent Platform (metric definitions only).
- Introduction to Vertex Explainable AI; Configure feature-based explanations (pathCount 1–50 / 25, stepCount 1–100 / 50, zero baseline default, config at upload / deployment / batch / request override except method).

## Doubts

1. **Model evaluation for fairness (model bias metrics) is Preview**: it is never used as an answer. Its page is cited only for the metric definitions (recall difference = equal opportunity, DPPPL = demographic parity, specificity difference, treatment equality). Replace the reference if reviewers want only GA-feature pages.
2. **Explainable AI deprecated** (2026-03-16, shutdown 2027-03-16): 6.1.3 still tests it per the profile; `xai-deprecation-long-lived` makes open-source SHAP the answer for a five-year service. The fetched overview does not name a replacement (the course chapter says the notice suggests SHAP or LIME; not confirmed on the page).
3. **Reference URLs/titles**: the Explainable AI pages still carry the "Vertex AI" title on `docs.cloud.google.com/vertex-ai/...`; the bias page's canonical URL is under `gemini-enterprise-agent-platform/machine-learning/evaluation/`. Titles are those returned by the fetch.
4. **`safety-threshold-strict`**: with the default `SEVERITY` harm block method, blocking uses both probability and severity; the stem says "rates even a low likelihood" to stay close to the threshold semantics.
5. **`xai-enable-at-deployment`**: the doc says explanations can be configured at deployment even if the model was not configured at upload; it does not say whether an existing deployment can be modified in place, so the answer redeploys with a spec.
6. **`armor-sdp-advanced-deidentify`**: Model Armor's API returning de-identified text for the caller to forward is inferred from "Advanced: templates, inspection and de-identification" on the overview; the integration page states that de-identified content is not passed back to Agent Platform.
7. Model Armor launch stage is not stated on the fetched pages; treated as GA (the profile does not list it as Preview).
