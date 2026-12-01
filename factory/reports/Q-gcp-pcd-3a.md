# Q-gcp-pcd-3a — report

66 standalone questions in `content/gcp-pcd/questions/deploy/`, prefix `gcppcd-3a-`: 3.1.1 = 22, 3.1.2 = 22, 3.1.3 = 22; single 53, multi 13; difficulty 13 / 33 / 20 (20 / 50 / 30 %). `CERT=gcp-pcd npx tsx factory/validate.ts --prefix gcppcd-3a-` and `npm run content:validate -- --cert gcp-pcd --prefix gcppcd-3a-`: 0 problem(s), 0 warning(s). No existing gcp-pcd questions to deduplicate against.

## Doubts and deviations

- **WebFetch budget ran out** (shared 800/hour) mid-task. Not fetched: Cloud Scheduler with Cloud Run page (no Scheduler question written), Workflows retry syntax, Cloud Run jobs execution API, Cloud Tasks queue configuration page. Questions relying on these (`receiver-long-processing-handoff` uses a Cloud Run job hand-off; `eventarc-workflows-ack` uses a workflow step retry policy; `cloud-tasks-scheduled-delivery`) state only well-established facts, and their references cover the deciding point (ack deadline, Eventarc acknowledging at execution start, Cloud Tasks scheduled delivery and rate controls).
- **Facts from memory, not on a fetched page**: push ack deadline maximum 600 s and default 10 s; exactly-once delivery is pull-only; Pub/Sub subscriptions can be created in a different project from their topic (`cross-project-topic-push`); Cloud Storage object writes are Data Access audit entries; Artifact Registry repositories can't be renamed.
- **`audit-log-compute-location`** depends on a documented "known issue" (Compute Engine audit log events limited to us-central1). If Google fixes it, the question must be retired.
- **`audit-log-path-pattern`**: the path-pattern wildcard syntax (`tables/*`) is from memory; the page confirms `--event-filters-path-pattern` for sets of resources.
- **Base image identifiers disagree between pages**: "Deploy a Cloud Run function" lists `nodejs24`, `python314`, `java25`; "Deploy services from source code" shows `nodejs26`, `python315`. Questions use `nodejs24` / `java25` from the functions page; the course chapter uses `nodejs24` / `python314`.
- **Course chapter 31 discrepancy**: it says `--max-retry-attempts` "limits" retries on Pub/Sub-based Eventarc triggers; the Eventarc pages say the flag only accepts `1` (single attempt, no retries). The questions follow the docs (`eventarc-single-attempt`, `eventarc-workflows-ack`). The chapter should be corrected by its owner.
- **Max instances flag**: the doc now uses `--max` (service level) and `--max-instances` (revision level); `receiver-protect-database` avoids naming the flag.
- `push-secure-setup` assumes a project created after 2021-04-08, so no Token Creator grant is needed; `pubsub-agent-token-creator` tests the older-project case.
