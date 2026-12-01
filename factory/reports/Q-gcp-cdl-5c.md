# Q-gcp-cdl-5c — report

35 questions (EN + FR), `content/gcp-cdl/questions/security/gcpcdl-5c-*.yaml`: 7 per objective 5.2.4–5.2.8; single 28 / multi 7; difficulty 14 / 16 / 5. Validator: 0 problem(s).

Note: BRIEF-GCP says English only, but the task and `blueprint.yaml` (`languages: [en, fr]`) say English and French for GCP-CDL, so every text has both `en` and `fr`.

## Doubts / verification notes
- **Transparency Report (trust-transparency-report)**: the transparencyreport.google.com pages render without content through WebFetch. A web search confirms that an "enterprise cloud requests for customer information" section exists (transparencyreport.google.com/user-data/enterprise). The reference used is the fetched page cloud.google.com/transparency ("Transparency & Data Protection | Google Cloud"), which mentions the Transparency Reports in general terms only.
- **Google SecOps retention**: "one year of security telemetry retention at no additional cost" comes from the product page (cloud.google.com/security/products/security-operations). The docs overview page was truncated by WebFetch. The Gemini features used (natural-language search, case summaries, AI-assisted detection and playbook creation) also come from the product page. Triage agents were avoided because their launch stage is not verified.
- **Model Armor launch stage**: the overview page shows no Preview label (GA assumed). Inspect only / inspect and block modes and malicious URL detection were checked on the overview.
- **AI Protection**: used only as a distractor or in a statement. Its Preview parts (Agent Platform Threat Detection, Vulnerability Assessment, Notebook Security Scanner) are never the answer. Over-privileged agent detection was avoided because its stage is unclear.
- **Google Cloud Dedicated / S3NS / SecNumCloud** (trust-sovereign-dedicated): from cloud.google.com/sovereign-cloud. The wording says "designed to meet" SecNumCloud requirements, as that page does.
- **Access Approval reference title**: the fetched page heading is "Overview of Access Approval". The " | Google Cloud Documentation" suffix is assumed by analogy with the Access Transparency page.
- **French terms not in a GCP glossary** (there is no `content/gcp-cdl/glossary.yaml`): « règle d'administration » (organization policy, Google FR), « récepteurs agrégés » (aggregated sinks), « journaux d'audit des activités d'administration / des accès aux données », « bucket ». Please review.
- **Overlap avoided with 5b**: Model Armor for a model on another cloud, AI Protection inventory, Confidential Computing on GPUs, masking with SDP before training. Confidential Computing appears here only for multi-party collaboration (Confidential Space).
