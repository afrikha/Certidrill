# Report Q-gcp-pde-2c (GCP-PDE, domain ingestion, objectives 2.2.7, 2.2.8, 2.3.1, 2.3.2)

36 standalone questions in `content/gcp-pde/questions/ingestion/gcppde-2c-*.yaml`: 9 per objective, single 29 / multi 7,
difficulty 7 easy / 18 medium / 11 hard. English only, `status: draft`, no scoring NOTE (multi is all_or_nothing in the
blueprint). Checks: `CERT=gcp-pde npx tsx factory/validate.ts --prefix gcppde-2c-` and
`npm run content:validate -- --cert gcp-pde --prefix gcppde-2c-` both report 0 problem(s), 0 warning(s).

No other ingestion question existed when the batch was written (2a/2b not yet present), so overlap was checked only
against the course chapters 22 and 23. 2.3.1 avoids DAG-authoring details (5.2.1/5.2.2 belong to Q-gcp-pde-5a): it tests
orchestrator choice, Workflows callbacks/connectors, Eventarc triggers and Dataform workflow configurations.

## Pages fetched (2026-12-01) and used as references
STS event-driven transfers; Transfer Appliance overview; STS transfer agents; Storage Write API (gRPC); Pub/Sub BigQuery
subscriptions; Pub/Sub schema overview; associate a schema with a topic; Kinesis import topic; BigQuery federated queries
intro; BigLake tables intro; BigQuery DTS intro; Datastream overview; Modifying table schemas; Scheduling queries;
Choose Workflows or Managed Airflow; Workflows callbacks; Workflows connectors; Eventarc Cloud Storage to Workflows;
Dataflow update pipeline; Dataflow snapshots; Flex Template example; Dataform configure compilations; Managed Airflow
test DAGs; Managed Airflow DAG CI/CD from GitHub.

## Doubts and facts not confirmed on a fetched page
- Reference titles: the fetch returned "Transfer Appliance | Google Cloud Documentation", "Introduction to the Storage
  Write API (gRPC)" (suffix "| BigQuery | Google Cloud Documentation" added), "Use Dataflow snapshots | Google Cloud
  Documentation" (I used "... | Cloud Dataflow | ..."), "Introduction to the BigQuery Data Transfer Service" (suffix added).
  Check the exact titles.
- `cicd-inflight-max-workers`: the `--max-num-workers` flag name of `gcloud dataflow jobs update-options` is from memory
  (the page confirms the command and that min/max workers are updatable in flight).
- `src-federated-to-datastream`: "materialized views can't be defined over federated queries" is from memory.
- `orch-connector-lro-timeout`: the claim that a single Workflows HTTP request can't wait two hours (1,800 s maximum)
  is from memory; the connector page confirms the 30-minute default and `connector_params` timeout up to one year.
- `orch-workflows-callback-approval`: relies on the maximum workflow execution duration exceeding two days (one year,
  from memory; the callback page refers to the quotas page).
- `acq-bq-subscription-dead-letter`: "exactly-once delivery is a pull subscription feature" is from memory.
- `src-kinesis-import-topic`: the page doesn't state the launch stage of Kinesis import topics (GA per my knowledge).
- `acq-sts-event-driven-s3`: the event-driven transfers page doesn't state the launch stage (GA per my knowledge).
- `acq-write-api-committed-offsets`: "insertId is best-effort deduplication" is from memory.
- `cicd-dag-update-procedure` option d: that DAG files in subfolders of `dags/` are parsed and scheduled is from memory.
