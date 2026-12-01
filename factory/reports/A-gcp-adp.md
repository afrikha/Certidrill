# A-gcp-adp — ARCHITECT Google Cloud Associate Data Practitioner (2026-11-30)

## Sources
- Certification page https://cloud.google.com/learn/certification/data-practitioner (WebFetch): 2 hours, "50-60 multiple choice questions", $125 plus tax, English and Japanese, online or test-centre proctoring, valid 3 years, no prerequisite, 6+ months of experience working with data on Google Cloud recommended. No case study. No retirement or new version announced. Renewal is through a Google Skills learning path (courses/skill badges), not a renewal exam, so there is no renewal guide.
- Exam guide (standard): https://services.google.com/fh/files/misc/v1.0_associate_data_practitioner_exam_guide_english.pdf. "v1.0" in the file name only; no version or date printed. curl to services.google.com is blocked by the proxy (403), so the PDF was read twice with WebFetch (full listing, then a verbatim cross-check of 1.2, 2.3, 3.2, 4.1 and the introduction). Both reads agree. PDF ligature losses restored ("Dataow" → "Dataflow", "dierent" → "different", "Congure", "Dene", "aer", "predened", "Workow(s)").
- `blueprint.version: '2026-11-30'` (date read).

## Counts
- 4 domains: ingestion 30 %, analysis 27 %, orchestration 18 %, management 25 % (weights from the guide, sum 1).
- 11 subsections, **44 objectives**. Nested sub-bullets are separate objectives: 1.2.4 and 1.2.5 (under "Select the appropriate storage solution") and 4.1.2 (under "Establish the principles of least privileged access").
- **10 chapters**: `00-getting-started` + 9. Merged: 2.1 + 2.2 (`21-analyze-visualize`), 4.2 + 4.3 (`42-lifecycle-resilience`). No split (largest subsection has 6 objectives). 3.1 (3 objectives) and 4.4 (3) stay alone because they have no 1–3-objective partner left in their section.
- `npx tsx factory/check-cert.ts gcp-adp`: `referential OK: gcp-adp v2026-11-30, 4 domains, 44 objectives`; 54 course problems, all expected (10 missing chapter files + 44 uncovered objectives).

## Unusual points and doubts
- **Question format**: the page says "multiple choice" only, no "multiple select". I kept the gcp-ace type mix (single 75–85 %, multi 15–25 %) as BRIEF-GCP prescribes for Google exams. If the owner wants to follow the page literally, set `multi` to 0.
- **Code fences**: BRIEF-GCP lists bash/yaml/json/text, but this exam is SQL-heavy (BigQuery, BigQuery ML) and mentions notebooks. `lib/content/course.ts` accepts `sql` and `python`, so `course.yaml` announces `bash, sql, python, yaml, json, text` (LookML in `text`). Please confirm, or course writers must put SQL in `text`.
- **The guide uses old product names**; objectives keep them verbatim. Renames verified on docs.cloud.google.com on 2026-11-30:
  - Looker Studio → **Data Studio** (Google Cloud blog of 2026-04-10, "Data Studio (formerly Looker Studio)"; docs at docs.cloud.google.com/data-studio, "Looker Studio is now called Data Studio"; paid edition "Data Studio Pro"). Objective 2.2.2 ("Compare Looker and Looker Studio") therefore compares Looker with Data Studio.
  - Analytics Hub → **BigQuery sharing** ("BigQuery sharing (formerly Analytics Hub)") for objective 4.1.4.
  - Model Registry → **Agent Platform Model Registry** (Gemini Enterprise Agent Platform); AutoML and Colab Enterprise are documented under Gemini Enterprise Agent Platform.
  - Dataproc → **Managed Service for Apache Spark** (page "Overview of Managed Service for Apache Spark Workflow Templates"); Cloud Composer → **Managed Service for Apache Airflow**; Cloud Functions → Cloud Run functions (from the gcp-ace/gcp-pca profiles).
  - BigQuery documents both `AI.GENERATE_TEXT` and `ML.GENERATE_TEXT` (no deprecation notice seen on the ML page); remote model syntax `REMOTE WITH CONNECTION {DEFAULT | project.region.connection}`. Stage of the AI.* functions not stated on the pages read: course writers must check.
- **Still current** (no retirement found): Cloud Data Fusion (release 6.11.1.5 on 2026-11-06), Transfer Appliance (no notice; last release note 2023), Dataform (no rename, no Preview label).
- **CSEK** (objective 4.4.1): deprecated for Compute Engine (gcp-ace/gcp-pca profiles); still supported for Cloud Storage, with limits (per-object only, not usable with Storage Transfer Service or Dataflow, key never stored by Google).
- AutoML on the Agent Platform: the AutoML training page lists image (classification, object detection) and tabular (classification/regression, forecasting); text and video AutoML were not listed. Question writers should keep AutoML to tabular and image unless verified.

## Documentation hosts
No host outside the allowed list is needed: Looker (`docs.cloud.google.com/looker/docs/...`), Data Studio (`docs.cloud.google.com/data-studio/...`) and Colab Enterprise (`docs.cloud.google.com/colab/...`) are on docs.cloud.google.com.
