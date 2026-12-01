# Q-gcp-cdl-2a — questions GCP-CDL, domain `data`, objectives 2.1.1–2.1.5 (EN + FR)

Files: `content/gcp-cdl/questions/data/gcpcdl-2a-*.yaml` — 41 questions (2.1.1: 9, 2.1.2: 8, 2.1.3: 8, 2.1.4: 8, 2.1.5: 8).
Types: single 33, multi 8 (5 options, choose 2, "Choose two." / « Choisissez deux réponses. », no scoring NOTE because `blueprint.scoring.multi` is `all_or_nothing`).
Difficulty: 16 easy / 19 medium / 6 hard. Correct positions of singles: a 8, b 8, c 8, d 9; multi pairs varied.
Check: `CERT=gcp-cdl npx tsx factory/validate.ts --prefix gcpcdl-2a-` → `41 files, 0 problem(s)`; `npm run content:validate -- --cert gcp-cdl --prefix gcpcdl-2a-` → 0 problem(s), 0 warning(s).

## Sources read (2026-12-01)

- cloud.google.com/learn/what-is-a-data-warehouse (EDW definition, current + historical data, long-range view, separate from operational systems so reports don't slow them, ETL/ELT, BigQuery = serverless multicloud EDW, Dataflow, Managed Service for Apache Spark).
- cloud.google.com/learn/what-is-a-data-lake (native format, structured/semi-structured/unstructured, no predefined schema, Google Cloud Lakehouse, Knowledge Catalog, Cloud Storage).
- cloud.google.com/learn/what-is-data-governance (life-cycle definition; secure, private, accurate, available, usable; risks for AI: silos, poor quality → hallucinations, agent permissions, GDPR/CCPA; data stewards; six quality dimensions; data democratization via governed catalog; column-level security; Knowledge Catalog, Google Cloud Lakehouse with Iceberg across BigQuery and Spark).
- cloud.google.com/discover/unstructured-data (structured / semi-structured (JSON, XML) / unstructured definitions; RDBMS can't query free-form data; AI, NLP, speech-to-text extract value).
- cloud.google.com/solutions/customer-data-platform (first-party data importance; DLP to discover and classify PII).
- docs.cloud.google.com/pubsub/docs/overview ("What is Pub/Sub?": asynchronous, scalable messaging; ingesting user and server events; streaming analytics pipelines; delivery to all subscribing services) and docs.cloud.google.com/dataflow/docs/overview (unified stream and batch processing, ETL into BigQuery; not cited in the final batch).
- The course chapter `21-data-value.{en,fr}.md` (terms and stage names follow it).

The WebFetch hourly quota ran out after the first page; the other pages were read with the browser tool. One attempt to open the BigQuery data clean rooms page landed on an unrelated page (the browser appears shared), so that page is not used.

## Doubts

1. **First/second/third-party data (2.1.3)**: no Google Cloud documentation page defines the three terms. Questions follow the course chapter's definitions (the usual Cloud Digital Leader training wording). References for those questions are the Customer Data Platform solution page (first-party data) and the unstructured-data page; neither defines second- and third-party data.
2. **Data supply chain (2.1.4)**: no documentation page lists the six stages; questions follow the exam guide's stage list and the chapter's definitions (processing before storage; model training counted in analysis). The order question (`chain-stage-order`) relies on the guide's order.
3. **CSV**: Google's unstructured-data page classifies CSV as semi-structured; many sources call it structured. No question uses CSV; "spreadsheet with fixed columns" is used for structured data.
4. **Google Cloud Lakehouse** (formerly BigLake) is the name used on cloud.google.com pages read today; `dbwh-lakehouse-one-copy` uses it with Apache Iceberg.
5. Sensitive Data Protection's role ("discover and classify sensitive data") is taken from the governance and CDP pages (CDP page still says "Data Loss Prevention", the former name); no SDP documentation page was opened.
6. French: "insights" kept as in Google's French exam guide; « gestionnaire de données (data steward) », « données tierces » for third-party, first-party and second-party kept in English as in the chapter. Pub/Sub and Dataflow references are English documentation pages.
7. Overlap with the 2c batch (already in `questions/data/`): a first Pub/Sub ingestion question and a "more frequent batch vs real time" question duplicated `gcpcdl-2c-pubsub-ingest` and `gcpcdl-2c-stream-not-faster-batch`; they were replaced (`chain-collection-turbines` asks for the stage, `value-churn-predict` tests AI prediction vs trends/real-time). `chain-stage-products` avoids the Pub/Sub → Dataflow → BigQuery → Looker mapping of `gcpcdl-2c-pipeline-sequence`.
8. Two questions answer "activation" (`chain-activation-retention`: classify an action; `chain-dashboards-no-action`, hard: diagnose the missing stage when dashboards exist). Different decisions, same answer — a reviewer may prefer to change one.
