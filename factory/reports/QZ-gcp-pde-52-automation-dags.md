# QZ-gcp-pde-52-automation-dags — report

File: `content/gcp-pde/quizzes/52-automation-dags.yaml` (10 questions, 8 single + 2 multi, English only). Check: `npx tsx factory/check-quiz.ts gcp-pde 52-automation-dags` → 0 problem(s), 0 warning(s).

Objectives: 5.2.1 (q1, q2, q4, q7, q8), 5.2.2 (q3, q5, q6, q9, q10). Decisions not used by the mock bank: `>>` direction, `default_args` retries, Dataform for SQL graphs, splitting a multi-step task, Workflows + Cloud Scheduler, Managed Airflow vs Workflows/templates/Dataform for migrated DAGs, Secret Manager backend setup and lookup order, Eventarc trigger to Workflows, on-the-hour duplicate scheduled-query runs.

## Pages fetched (2026-12-01)
composer-3/write-dags, composer-3/configure-secret-manager, composer-3/composer-overview, workflows/docs/choose-orchestration, workflows/docs/schedule-workflow, eventarc/standard/docs/workflows/quickstart-storage, dataform/docs/overview, bigquery/docs/scheduling-queries. (`composer/docs/composer-3/composer-vs-workflows` and `composer/docs/composer-vs-workflows` return errors; the comparison lives at `workflows/docs/choose-orchestration`.)

## Doubts / unverified
- q1 option d (`set_upstream`) and q2 (`default_args` applying to every operator, `max_active_runs`, `catchup` semantics) rely on Airflow behavior; write-dags shows `>>`, `<<` and `default_args` but not `set_upstream`.
- q9 distractor `google.cloud.storage.object.v1.metadataUpdated` is a real Cloud Storage event type from memory, not on the fetched page.
- q6: "Workflow templates can't wait for partner files or run BigQuery steps" is from the chapter, not a fetched page.

## Chapter issues found against current docs
- Chapter 52 says Gen 3 examples; write-dags still shows Airflow 2 syntax (`schedule_interval`) while Managed Airflow (Gen 3) supports Airflow 2 and 3 (composer-overview). The chapter's `schedule=` usage is fine for both; no change needed, but `schedule=None` and list dependencies (`a >> [b, c] >> d`) are not on Google pages (Airflow docs only).
- scheduling-queries: DML/DDL scheduled queries can't use the write preference option; schedules exactly on the hour "might trigger multiple times" (chapter's "schedule slightly off the hour" row is correct).
- Secret Manager page warns against the old `airflow.contrib.secrets.gcp_secrets_manager.CloudSecretsManagerBackend` class and against `gcp_key_path`; the chapter only says "Connections, backed by Secret Manager" (could add the lookup order: Secret Manager, then environment variables, then the Airflow database).
