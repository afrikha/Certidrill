# A-gcp-pmle — Professional Machine Learning Engineer architect report (2026-11-30)

## Sources read
- Certification page https://cloud.google.com/learn/certification/machine-learning-engineer: 2 hours, "50-60 multiple choice questions", $200 (plus tax), English and Japanese, online or test-centre proctoring, valid 2 years, no prerequisite, 3+ years of industry experience including 1+ year designing and managing solutions on Google Cloud. No case study. Not retired. Banner: the exam was updated for the transition from Vertex AI to Gemini Enterprise Agent Platform, Google Cloud's data and analytics stack updates, and Google Cloud native solutions (no date). Renewal is through Google Skills courses/skill badges (validity 1 year), no renewal exam guide.
- Exam guide (standard): https://services.google.com/fh/files/misc/professional_machine_learning_engineer_exam_guide_english_new.pdf, printed "Certification exam guide as of June 1, 2026", no version number. 6 sections, 14 subsections, 52 bullets, no nested bullets, no case study. Note: the exam does not directly assess coding skills (Python/SQL snippets may appear).
- Docs: Gemini Enterprise Agent Platform name changes page (docs.cloud.google.com/gemini-enterprise-agent-platform/vertex-ai-name-changes), Vertex AI deprecations page, Feature Store overview, Model Monitoring overview, Tabular Workflows overview, Model Armor overview, Agent Platform release notes (headings).

## Counts
6 domains (lowcode, collaboration, modeling, serving, pipelines, monitoring), 14 groups, 52 objectives, 12 chapters (00-getting-started + 11). Merges: 2.2 + 2.3, 5.1 + 5.2, 6.1 + 6.2. 3.3 (2 objectives) kept alone: no sibling of 1–3 objectives in section 3 (3.1 has 4, 3.2 has 6). No split (largest subsection 3.2 = 6). Free chapters: 00 and 11.

## Unusual points / deviations
- **Question types**: the page says "multiple choice" only, without "multiple select" (the gcp-ace/gcp-pca pages mention both). typeMix kept single 0.75–0.85 / multi 0.15–0.25 per BRIEF-GCP; not confirmed by Google for this exam. If the factory wants single only, change typeMix.
- **Weights sum to 101 %** (~13/16/21/20/18/13): blueprint uses ranges [published − 1 pt, published] (min sum 0.95, max sum 1.01) instead of fixed shares.
- **No case study** -> structure like gcp-ace (count 0, placement end).
- **Explainable AI is deprecated** (Vertex Explainable AI deprecated 2026-03-16, shutdown 2027-03-16, deprecations page suggests SHAP/LIME), yet objective 6.1.3 "Model explainability on Agent Platform (e.g., Agent Platform Inference)" tests it. Writers must state the stage and avoid questions whose answer depends on its continued availability.
- **Feature Store**: Feature Store (Legacy) and Optimized online serving deprecated 2026-02-17, shutdown 2027-02-17, critical patches only after 2026-05-17; Bigtable online serving recommended (Vector Search for embeddings). Relevant to 2.1.3 and 4.2.1.
- **Model Monitoring v2 is Preview, v1 GA** (6.2.1): v1 does training-serving skew and inference drift on endpoints; v2 adds feature attribution drift objectives. Feature attribution drift (6.2.2) depends on v2 Preview or Explainable AI (deprecated): question writers must handle this carefully.
- **Tabular Workflows** (3.2.3): launch stage of each workflow (End-to-End AutoML, Forecasting, TabNet, Wide & Deep) not visible on the overview page; to check before writing.
- Subsection titles end with a period followed by "Considerations include:" in the guide: periods dropped in group titles.
- Objective 1.1.5 "Fine-tuning Gemini models using BigQuery" is new and unusual; verify the BigQuery ML supported tuning path before writing.
- Level titles rewritten (Notebook tinkerer … ML engineer); readiness/progression copied from gcp-ace.

## Documentation hosts
The Google vendor docsHosts (lib/vendors.ts) already cover cloud.google.com, docs.cloud.google.com, ai.google.dev, developers.google.com, github.com. Possibly useful extra hosts for this exam (not in the list): kubeflow.org (Kubeflow Pipelines), www.tensorflow.org (TFX, TensorFlow Data Validation/Transform), docs.ray.io (Ray). Google Cloud docs cover the exam-relevant parts of each, so they are optional.

## Check
`npx tsx factory/check-cert.ts gcp-pmle`: `referential OK: gcp-pmle v2026-11-30, 6 domains, 52 objectives`; 64 course problems = 12 missing chapter files + 52 uncovered objectives (expected).
