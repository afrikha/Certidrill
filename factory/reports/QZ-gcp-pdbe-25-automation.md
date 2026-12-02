# QZ-gcp-pdbe-25-automation — report

File: `content/gcp-pdbe/quizzes/25-automation.yaml` (10 questions, 8 single + 2 multi; objectives 2.5.1 ×3, 2.5.2 ×2, 2.5.3 ×2, 2.5.4 ×3). `npx tsx factory/check-quiz.ts gcp-pdbe 25-automation`: 0 problem(s), 0 warning(s).

## Chapter out of date or imprecise (not edited)

- **SLO services.** The chapter says "auto-detected services are Cloud Service Mesh, Istio on GKE and App Engine". "Defining a microservice" (docs.cloud.google.com/stackdriver/docs/solutions/slo-monitoring/ui/define-svc) also lists GKE namespaces, services and workloads, and Cloud Run services. It calls them candidates that you choose to turn into services, not services that are detected automatically. Q5 follows the page.
- **Export bucket role.** The chapter says to grant the instance's service account `roles/storage.objectCreator`. "Export and import using SQL dump files" names `storage.objectAdmin`, or a custom role with `storage.objects.create`. Parallel exports also need `storage.objects.list` and `storage.objects.delete`. objectCreator holds the create permission, so the chapter isn't wrong for a single export, but it should mention the parallel-export permissions.
- **Spanner index guidance worth adding** ("Schema update best practices"): at most 10 statements that need validation or a backfill in one batch, and about 3 new backfilled indexes per day.
- **MySQL minor upgrades.** "Upgrade the database minor version of MySQL 8.0" adds three points that the chapter could include:
  - Automatic minor upgrades apply during scheduled maintenance, not during self-service maintenance.
  - Automatic minor upgrades can't be disabled once enabled.
  - A minor version can't be downgraded.

## Doubts and points not verified on a fetched page

- Q7: that one MySQL SQL export can include several databases rests on "Export and import using SQL dump files": the console option says "One or more databases in this instance", and `exportContext` has a `databases` array. The API reference page for ExportContext couldn't be fetched (site error).
- Q9: the SLA page confirms Enterprise Plus HA at 99.99 %, Enterprise HA at 99.95 %, and that single-zone instances are excluded. The edition-upgrade page confirms near-zero downtime, no endpoint change and MySQL 8.0.31+. Neither page says whether enabling HA afterward needs a restart. The question doesn't depend on it.
- Q10: "no index rebuild needed" is inferred from "Secondary indexes": when a row is updated, Spanner must also update its secondary indexes. It matches the chapter, but no page says it word for word.
