# QZ-gcp-cdl-23-analytics — report

File: `content/gcp-cdl/quizzes/23-analytics.yaml` (10 questions, en + fr; 8 single, 2 multi at positions 7 and 9). Check: `npx tsx factory/check-quiz.ts gcp-cdl 23-analytics` → 0 problem(s), 0 warning(s).

Objectives: 2.3.1 (Q1, Q6), 2.3.2 (Q4), 2.3.3 (Q3, Q7, Q8), 2.3.4 (Q2, Q5, Q9, Q10). The mock bank already covers almost every single-fact decision of this chapter (31 questions). The quiz therefore tests the reverse cases and combinations: Data Studio as the right answer, batch and streaming in the same company, retraining vs scoring on arrival, existing Spark jobs + Pub/Sub fan-out, and Beam pipelines on a Spark runner moving to Dataflow.

## Facts checked (WebFetch, 2026-12-01)
- Data Studio (formerly Looker Studio): Google Cloud blog of 2026-04-10. No-cost individual analysis, ad hoc reports across BigQuery, Google Sheets and Ads; Data Studio Pro for teams.
- Managed Service for Apache Spark on clusters is the new name for Dataproc on Compute Engine. The serverless deployment was "Google Cloud Serverless for Apache Spark". Existing projects move "without redevelopment".
- Dataflow overview: it runs Apache Beam pipelines; the runner decides the platform, and a pipeline can move between runners (Flink, Spark) without rewriting; same model for batch and stream; autoscaling; Google-provided templates; real-time ML analysis of streaming data is listed as a use case.
- Pub/Sub overview: asynchronous, decouples producers and consumers, delivers events to all the services that react to them.
- Looker generates SQL and submits it to the database connection (How Looker generates SQL).
- Looker–Tableau BI Connector: Looker Explores as a live data source in Tableau, through the Open SQL Interface. GA is stated only in the August 2024 blog ("Opening up the Looker semantic layer"); the docs pages don't show a launch stage.

## Doubts and chapter remarks
- Q6 relies on the Looker connector for Tableau, which the chapter doesn't name (it mentions only Connected Sheets). Suggestion: add a sentence to section `looker-democratizes` saying that the semantic layer is also open to other BI tools (Connected Sheets, Tableau, Power BI, Data Studio) through the BI connectors and the Open SQL Interface.
- Chapter section `bigquery-looker` presents the Conversational Analytics API without a stage. Its overview page states no overall stage, and it lists its database data sources (AlloyDB, Spanner, Cloud SQL) as Preview in `v1beta`. The quiz doesn't use the API.
- Chapter section `pipeline-products`: "serverless Spark batches" is right, but the docs now call the deployment types "on clusters" and "serverless" under one product name. The wording is fine.
- No mock-exam question was found to be wrong.
