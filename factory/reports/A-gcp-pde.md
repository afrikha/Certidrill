# A-gcp-pde — ARCHITECT Google Cloud Professional Data Engineer (2026-11-30)

## Sources read
- Certification page https://cloud.google.com/learn/certification/data-engineer (WebFetch): standard exam 2 hours, **40–50** multiple choice and multiple select questions, $200, English and Japanese, online or test-centre proctoring, no prerequisite, 3+ years of industry experience including 1+ year designing and managing solutions on Google Cloud recommended, valid 2 years. No retirement or new-version banner. Renewal exam (not modelled): 1 hour, 20 questions, $100, own guide.
- Exam guide (standard) https://services.google.com/fh/files/misc/professional_data_engineer_exam_guide_english.pdf (WebFetch; curl to services.google.com is blocked by the session proxy, 403). 5 pages, **no version or date printed**. Bullets read three times (full list, then verbatim spot quotes of the long bullets and of the nesting in 2.2); every subsection is headed "Considerations include:".

## Counts
- 5 domains (design 22, ingestion 25, storage 20, analysis 15, maintenance 18 %), 19 subsections, **70 objectives**.
- 17 chapters: `00-getting-started` + 16. Merged: 1.3 + 1.4, 3.3 + 3.4, 5.1 + 5.3. Not merged: 2.3 (2 objectives) and 4.2 (2), the only small subsection of their section; 5.2 (2) stays alone because 5.1 + 5.3 were merged instead.
- `npx tsx factory/check-cert.ts gcp-pde`: `referential OK: gcp-pde v2026-11-30, 5 domains, 70 objectives`; 87 course problems = 17 missing chapter files + 70 uncovered objectives (expected).

## Unusual points and doubts
- **No case study**: the page does not mention one and the guide has none (the old PDE case studies are gone). Blueprint copies gcp-ace (caseStudies 0) with professional difficulty 20/50/30.
- **Question count 40–50** (fewer than gcp-pca / gcp-ace 50–60) in 2 hours.
- **Nested bullets in 2.2**: "Transformations" has four sub-bullets (Batch; Streaming (e.g., windowing, late arriving data); Processing logic; AI data enrichment). Each became an objective written `Transformations: <sub-bullet>` (2.2.3–2.2.6); the next bullets are 2.2.7 and 2.2.8. Stated in the objectives.yaml header.
- **5.1 + 5.3 merge is non-adjacent** (51-cost-capacity: costs, resources, persistent vs job clusters, editions/reservations, interactive vs batch). Chosen by theme; 5.2 (DAGs, scheduling) is its own chapter 52. Writers of 23 (orchestration, 2.3.1) and 52 (DAGs, 5.2) must split the angle: 23 = choosing the orchestrator (Airflow vs Workflows vs scheduled queries) and CI/CD; 52 = DAG authoring and repeatable scheduling.
- **Course code fences**: BRIEF-GCP §7 allows bash/yaml/json/text only, but this exam is heavy on BigQuery SQL and Beam/Airflow Python; `lib/content/course.ts` accepts `sql` and `python`. course.yaml header allows them; main session to confirm (otherwise writers use `text`).
- Guide wording is older than the products: guide names Dataplex / Dataplex Catalog, BigLake, Cloud DLP, Cloud Composer, Dataproc, "Redis clusters", "BigQueryML", "BigQuery sharing (Analytics Hub)". Objectives keep the guide wording verbatim; the profile gives current names.
- 1.2.1 puts "prompting LLMs for query generation" under data preparation (Gemini in BigQuery SQL generation; some Gemini code-assist features are Preview).

## Renames and stages verified on docs.cloud.google.com (2026-11-30)
- Dataplex Universal Catalog → **Knowledge Catalog** (as of 2026-04-10; API, client library, CLI and IAM names unchanged); data quality tasks marked legacy.
- BigLake → **Lakehouse** ("borderless Lakehouse", 2026-04-20); BigLake metastore → Lakehouse runtime catalog; APIs/CLI/IAM still BigLake. Preview: BigQuery writes and DDL/DML on Iceberg tables, table management, AlloyDB access to Iceberg, cross-region replication/DR, Iceberg V3. Iceberg V2 GA.
- Analytics Hub → **BigQuery sharing** (IAM roles still `roles/analyticshub.*`).
- Cloud DLP → part of **Sensitive Data Protection** (API still DLP API).
- Dataproc (clusters and Serverless for Apache Spark) → **Managed Service for Apache Spark**.
- Cloud Composer → **Managed Service for Apache Airflow** ("Managed Airflow"; Gen 3 Airflow 2/3, Gen 2, Legacy Gen 1).
- Looker Studio → **Data Studio** (April 2026; Data Studio and Data Studio Pro; docs at docs.cloud.google.com/data-studio; lookerstudio.google.com redirects to datastudio.google.com). Looker stays Looker (docs.cloud.google.com/looker/docs).
- Feature Store and RAG Engine are now under **Gemini Enterprise Agent Platform** ("Agent Platform Feature Store", "RAG Engine on Gemini Enterprise Agent Platform"; RAG Engine stage varies by region, GA only in some, Preview or allowlist in others; "Agent Retrieval (formerly Vector Search 2.0)").
- Unchanged: Cloud Data Fusion (Developer/Basic/Enterprise), Dataform, BI Engine (needs a supported edition reservation), Memorystore for Redis Cluster, BigQuery editions Standard/Enterprise/Enterprise Plus + on-demand.

## Documentation hosts
All references fit the allowed hosts (Data Studio and Looker docs are on docs.cloud.google.com). Apache Beam (beam.apache.org) and Apache Airflow (airflow.apache.org) docs may be useful for windowing/triggers and DAG syntax; use them only if the main session adds them, otherwise the Dataflow and Managed Airflow pages on docs.cloud.google.com cover the exam level.
