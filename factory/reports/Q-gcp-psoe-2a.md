# Q-gcp-psoe-2a — questions, domain `data` (2026-12-01)

## Result
- 44 files in `content/gcp-psoe/questions/data/gcppsoe-2a-*.yaml`, English only: 2.1.1 = 11, 2.1.2 = 11, 2.1.3 = 11, 2.1.4 = 11.
- Types: single 35, multi 9 (8 "Choose two", 1 "Choose three"; no scoring NOTE, multi is all_or_nothing). Difficulty: 9 easy / 21 medium / 14 hard. Single answers spread a 9, b 8, c 9, d 9.
- `CERT=gcp-psoe npx tsx factory/validate.ts --prefix gcppsoe-2a-`: 44 files, 0 problem(s). `npm run content:validate -- --cert gcp-psoe --prefix gcppsoe-2a-`: 0 problem(s), 0 warning(s).
- No earlier questions existed in `content/gcp-psoe/questions/` (nothing to grep). Questions agree with chapter `21-log-ingestion-parsers.en.md`.

## Pages fetched (docs.cloud.google.com, 2026-12-01) and used as references
- Ingest Google Cloud logs (roles chroniclesm.admin/viewer at org level, default filters activity/system_event/dns_queries, Cloud Storage option for regex exclusions, namespaces, labels, MSSP and Compute Engine/GKE application logs such as Nginx, no backfill, multiple orgs, Data Access burst limits).
- Deploy the Bindplane agent for collection (collector vs Server, Google Edition vs Enterprise (Google Edition) features, gateway collectors with at least two behind a load balancer, Ingestion API discontinued 2027-07-20).
- Manage prebuilt parsers (fourth-week releases, Pending, Compare parsers with editable sample, auto-update off, manual update to latest only, one consecutive rollback ~30 min, skipping creates an active custom parser, one custom parser per log source).
- Develop parser extensions (no-code vs code snippet, no XML and no mapping removal in no-code, one per log type, prerequisites, overwrite precedence, Append/Replace, limitations, log replay through Google Cloud Support).
- Overview of Event Threat Detection (rules needing Data Access logs: Cloud SQL exfiltration, BigQuery, GKE "can get sensitive Kubernetes object"; network rules on DNS/VPC flow/firewall/NAT logs; Premium tier).
- Enable Data Access audit logs (off by default, BigQuery on and can't be disabled, ADMIN_READ/DATA_READ/DATA_WRITE, org-level inheritance, exempted principals, cost).

## Doubts
- **Main doubt — `ext-missing-output-merge`**: the answer (final `mutate { merge => { "@output" => "event" } }`) follows the parser syntax used in the course chapter and Google's parser examples, but the fetched extension page excerpt didn't show it explicitly.
- `vmtd-agentless`: Virtual Machine Threat Detection (agentless memory scanning, Premium) from general knowledge; referenced the ingestion page (SCC findings ingestion), not a fetched VMTD page.
- `windows-process-cmdline`: Windows audit policy facts (process creation auditing plus "include command line") from general knowledge; reference is the Bindplane page.
- `getiampolicy-admin-read`: `getIamPolicy` logged as `ADMIN_READ` from general knowledge (consistent with the fetched definition "reads of metadata or configuration").
- `iam-changes-admin-activity` distractor `ADMIN_READ for Resource Manager` and `etd-network-logs-multi` (Cloud DNS logs via DNS server policy, VPC Flow Logs off by default): general knowledge, standard Google Cloud behavior.
- `scc-findings-severity-filter`: wrong option b says muting hides findings from SCC default views (true); whether muted findings still reach SecOps direct ingestion was not verified and the question doesn't depend on it.
- `bindplane-windows-dc`: the fetched excerpt said the collector "can run in Linux or Docker"; the question installs the collector on Windows domain controllers (the SecOps doc has Windows install steps, not re-fetched).
- `log-type-format-mismatch` is an evaluation-method question (check expected format, test sample) built from the course; no doc states the GENERIC_EVENT symptom verbatim.
- Not used as correct answers: the Compare parsers "impact check" on rules (Private Preview), Content Hub (Pre-GA per course report).
