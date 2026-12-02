# QZ-gcp-pde-21-pipeline-planning — report

File: `content/gcp-pde/quizzes/21-pipeline-planning.yaml` (10 questions, 8 single + 2 multi, English only). Check: `npx tsx factory/check-quiz.ts gcp-pde 21-pipeline-planning` → 0 problem(s), 0 warning(s).

Objectives: 2.1.1 (q1, q3, q8), 2.1.2 (q5, q6), 2.1.3 (q4, q10), 2.1.4 (q2, q7, q9). Mock-exam questions of these objectives were read; the quiz tests other decisions (Managed Kafka entry point, default encryption, topic schemas, VPC Service Controls against exfiltration, idempotent partition overwrite, event-driven launch with Eventarc + Workflows, Cloud EKM vs CSEK/import/HSM, Bigtable + BigQuery sinks, AEAD crypto-deletion, PSC endpoint for on-premises access).

## Pages fetched (2026-12-01)

Managed Service for Apache Kafka overview, Pub/Sub schema overview, Overview of VPC Service Controls, Load data into partitioned tables, Trigger a workflow with events or Pub/Sub messages, Cloud External Key Manager, AEAD encryption concepts, Access global Google APIs through endpoints (PSC), Bigtable overview, Default encryption at rest.

## Doubts / not verified on a fetched page

- q2, q7: "BigQuery doesn't support customer-supplied encryption keys" comes from the chapter and memory; no fetched page states it.
- q6: the Workflows page confirms direct Cloud Storage events through Eventarc, but not the "object finalized" event name nor a Dataflow launch from Workflows (Dataflow connector), and shows no launch stage; both are from memory (GA).
- q8: the Bigtable overview no longer gives a "single-digit millisecond" figure; the question says "low latency" only. The Cloud SQL write-rate argument (3 million meters / 10 s ≈ 300,000 writes/s) is reasoning, not a quoted limit.
- q10: the PSC page also requires on-premises DNS forwarding to a Cloud DNS inbound forwarder; the stem hands DNS to another team to keep exactly two required actions. This level of hybrid networking detail goes slightly beyond the chapter's one-line PSC entry.

## Chapter issues (21-pipeline-planning.en.md)

- Bigtable: the chapter says "single-digit millisecond"; the current overview page doesn't give this figure (it mentions an in-memory tier in Preview with sub-millisecond reads). Consider "low latency" wording.
- PSC endpoint row: for on-premises access the docs require a Cloud Router custom route advertisement and DNS forwarding through a Cloud DNS inbound server policy; also VMs without external IPs need Private Google Access to use the endpoint. The chapter could add these.
- Managed Kafka: the docs say no application code change, but TLS is mandatory and only SASL or mTLS authentication is supported (no SASL/GSSAPI or SCRAM); the chapter could mention connection-setting changes. Schema registry is Preview.
- Pub/Sub schemas: max 20 revisions per schema (not in the chapter; fine).
