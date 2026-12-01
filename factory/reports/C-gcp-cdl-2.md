# C-gcp-cdl-2 — COURSE gcp-cdl, chapters 22, 23, 31, 32 (2026-12-01)

## Output
- `content/gcp-cdl/course/chapters/{22-data-products,23-analytics,31-ai-ml-concepts,32-ai-offerings}.{en,fr}.md` — 8 files; English prose about 1,060–1,280 words per chapter (tables excluded), in line with the sibling chapters.
- `npx tsx factory/check-cert.ts gcp-cdl 22-data-products 23-analytics 31-ai-ml-concepts 32-ai-offerings` → 0 problems; `npm run content:validate -- --cert gcp-cdl --course --chapters ...` → 0 problem(s), 69/69 objectives covered.

## Facts verified (WebFetch, 2026-11-30 / 12-01)
- Cloud Storage classes (min durations 30/90/365 days, retrieval fees, millisecond access for all classes, default Standard) and Autoclass (30 days → Nearline; 90 → Coldline and 365 → Archive only when Archive is the terminal class; default terminal Nearline; read → Standard; management fee, no retrieval/early-deletion fees; recommended for unknown/unpredictable access).
- Database product descriptions (cloud.google.com/products/databases, Spanner, AlloyDB, Bigtable, Firestore pages). Database Migration Service: homogeneous (MySQL/PostgreSQL/SQL Server → Cloud SQL, PostgreSQL → AlloyDB) and heterogeneous (Oracle or SQL Server → Cloud SQL for PostgreSQL / AlloyDB), CDC, serverless, conversion workspace with Gemini. Datastream, Bare Metal Solution for Oracle, Oracle Database@Google Cloud.
- Looker product page; **Looker Studio was renamed back to "Data Studio"** (Google Cloud blog, 2026-04-10; Data Studio and Data Studio Pro). Taught as "Data Studio (formerly Looker Studio)".
- Pub/Sub, Dataflow (Apache Beam, unified batch/stream, fully managed) and **Managed Service for Apache Spark** (replaces "Dataproc on Compute Engine" and "Google Cloud Serverless for Apache Spark").
- Agent Platform overview (Build/Scale/Govern/Optimize pillars) and the "Name changes from Vertex AI" page (Vertex AI Studio → Agent Studio, Vertex AI API → Gemini Enterprise Agent Platform API, Agent Engine → Agent Runtime, Vertex AI Search → Agent Search, AutoML → AutoML on Gemini Enterprise Agent Platform).
- "Choose a training method" page (AutoML codeless, no data science; BigQuery ML; custom training). AutoML navigation shows image (classification, object detection) and tabular (classification/regression, forecasting) only — text/video AutoML not mentioned, so not taught.
- AI Hypercomputer overview (three layers; Spot VMs, reservations, flex-start, Dynamic Workload Scheduler). BigQuery ML introduction (model types, remote models on Agent Platform, imported models).

## Doubts / not verified (WebFetch hourly limit reached mid-task)
- **Agent Studio "tune"**: chapter 32 says Agent Studio lets users ground and tune foundation models. Vertex AI Studio had tuning; the Agent Platform overview only describes Agent Studio as a low-code canvas for agents and models. Check before review.
- **Gemini Enterprise** (the employee agent app) is deliberately not named: the AI products page calls it "Gemini for your business". Pre-built agents are illustrated with Agent Garden only.
- Looker **alerts** (chapter 23 table) not verified on a fetched page (scheduling and Connected Sheets were).
- Google AI Principles taught generically (no headings quoted); Explainable AI taught as a concept (feature attributions), product name not used (docs still say "Vertex Explainable AI").
- Pre-trained API names follow the exam guide (Vision API, Cloud Translation API, Speech-to-Text API); the products page now says Vision AI / Translation AI / Natural Language AI.
- BigQuery ML SQL sample in a `text` fence (no `sql` fence allowed); ML.PREDICT/ML.EVALUATE not on the fetched intro page but long-standing GA functions.
- French: no gcp-cdl glossary exists; terms chosen from Google's French exam guide where possible (insights, IA agentique, modèle de fondation, informatique décisionnelle). "orienté colonnes" used for wide-column, "ancrage/ancrer" for grounding, "réglage/régler" for tuning — to confirm in a glossary.
