# QZ-gcp-pdbe-13-choosing-databases — report

File: `content/gcp-pdbe/quizzes/13-choosing-databases.yaml` (10 questions, 8 single + 2 multi in positions 9–10; objectives 1.4.1–1.4.8 all tested). Check: 0 problem(s), 0 warning(s).

## Facts verified (docs fetched 2026-12-01)
- Oracle Database@Google Cloud: Exadata Database Service etc. on OCI hardware in Google data centers; ordered in Google Cloud Marketplace; Google Cloud manages billing (overview, Purchase and billing).
- Bare Metal Solution: "transitioning to a specialized, allowlist-only model" (Plan for Bare Metal Solution).
- Firestore document max 1 MiB, same for Standard and Enterprise editions (Native quotas); 16 MiB with MongoDB compatibility.
- Cloud SQL stop: instance charges suspended, storage and IP still billed; CUD 25 %/52 %, CPU and memory only, not cancellable.
- Domain-restricted sharing: error text FAILED_PRECONDITION, exceptions through the policy.
- Cloud SQL for MySQL: InnoDB only, FEDERATED unsupported, LOAD DATA LOCAL INFILE supported.
- Cloud SQL CMEK: Cloud EKM supported, CSEK not supported, key ring in the instance's region (no global/multi-region), CMEK not addable to an existing instance.
- BigQuery Spanner federation: Data Boost for EXTERNAL_QUERY must be enabled when the connection is created; roles/spanner.databaseReaderWithDataBoost includes all reader permissions.
- AlloyDB: no index = exact KNN; ScaNN = ANN; inline filtering only with ScaNN.
- Spanner: managed autoscaler only in Enterprise and Enterprise Plus; downgrade without migration or downtime; min ≥ 1 node and ≥ 10 % of max, max ≤ 10× min; regional node prices Standard < Enterprise < Enterprise Plus (pricing page).
- pgAudit: cloudsql.enable_pgaudit, object-level auditing with pgaudit.role, logs as Data Access audit logs; log bucket retention 1–3650 days, lock irreversible.

## Not fetched (used only in distractor explanations, stated from product knowledge)
- Query Insights is a performance tool with limited retention; Access Transparency logs Google personnel actions (q10).
- Firestore supports a bytes type (q2); Vector Search filtering by tenant (q8 distractor wording kept generic: "filtered by tenant_id").

## Chapter remarks (not edited)
- Section 1.4.1 table says Oracle Database@Google Cloud is chosen for "Oracle features (RAC, Exadata)": the overview page fetched does not mention RAC; could not confirm there.
- Section 1.4.3 cost table: "Start at 100 PU; managed autoscaler" — the managed autoscaler exists only in Enterprise and Enterprise Plus (Standard has only the open source Autoscaler); worth stating, as it changes edition-downgrade cost analyses. Spanner CUDs (20 % / 40 %, all editions) are not mentioned.
- Firestore table row "Fewer, larger reads" and Data Boost "billed in processing units used" not re-verified.
