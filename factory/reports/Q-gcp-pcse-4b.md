# Q-gcp-pcse-4b — report

40 questions in `content/gcp-pcse/questions/operations/`, prefix `gcppcse-4b-`: 10 per objective (4.2.1–4.2.4), single 32 / multi 8, difficulty 8 / 20 / 12. `CERT=gcp-pcse npx tsx factory/validate.ts --prefix gcppcse-4b-` and `npm run content:validate -- --cert gcp-pcse --prefix gcppcse-4b-`: 0 problem(s).

## Sources (fetched 2026-11-30/12-01)
VPC Flow Logs, Configure VPC Flow Logs, Firewall policy rules logging overview, Manage firewall policy rules logging, Packet Mirroring, Cloud IDS overview / Configure Cloud IDS / Cloud IDS logging, Cloud NGFW Threat logs, Hierarchical firewall policies, Observability Analytics, log views, Logging IAM, field-level access, log buckets, default resource settings, CMEK for log buckets / for Cloud Logging, log-based alerting policies, log-based metrics, Route log entries, Logging quotas, copy logs, Observability pricing, Security log analytics (Architecture Center), compromised credentials, SCC investigate / Compute Engine threat response, Cloud Asset Inventory, SCC notifications, Bucket Lock, Cloud Armor per-request logging, BigQuery IAM, domain-restricted sharing.

## Doubts and deviations
- **Overlap with the parallel 4c batch**: I dropped three of my drafts after reading 4c's files (SCC NotificationConfig remediation = `4c-scc-notify-remediate`; retroactive `gcloud logging copy` = `4c-sink-retroactive-copy`; `_Default` sink exclusion = close to `4c-sink-exclude-debug`) and one auditor/Private Logs Viewer item close to `4c-audit-bigquery-default`. Replacements: hierarchical firewall block after a Cloud IDS alert, domain-restricted sharing after an anomalous grant, org default `--disable-default-sink`, Logs Writer for an app service account.
- **Three 4.2.2 items use the organization's Logging default settings** (storage location, CMEK default, disable `_Default` sink for new projects): different decisions, but a reviewer may want one moved to another mechanism.
- `implied-deny-logging`: the explicit priority-65534 deny-all-with-logging workaround is standard practice; the fetched page only states that implied rules can't be logged.
- `vm-evidence-contain-multi`: Google's Compute Engine response page says "consider" backups and doesn't prescribe tag-based isolation or an order; the answer (snapshot + tag-targeted deny rules, VM left running) follows the stated requirement to preserve memory evidence. Whether new deny rules cut already-established connections immediately is not documented on the pages read.
- `revoke-gcloud-tokens`: relies on Google's statement that suspending the user or resetting password/cookies doesn't invalidate tokens already held by an attacker.
- `flow-logs-cost-source`: relies on the pricing page: flow logs sent to Logging waive generation charges, but excluded flow logs incur them.
- `metric-on-excluded-logs`: relies on "user-defined log-based metrics count included and excluded logs" and "log-based alerting policies don't operate on excluded logs".
- `required-bucket-view`: assumes the `_AllLogs` view exists on the `_Required` bucket (docs: "_AllLogs exists on every log bucket"); not shown explicitly for `_Required`.
- `anomalous-grant-domain`: the docs don't say whether the domain constraint is retroactive; the question removes the binding explicitly and the explanation makes no claim about existing grants.
- `config-writer-no-read`: the Logging IAM page lists what Logs Configuration Writer manages but doesn't state explicitly that it lacks `logging.logEntries.list`; consistent with the course chapter ("no log reading").
- Reference title for pricing is "Pricing | Google Cloud Observability" at `cloud.google.com/stackdriver/pricing` (canonical `cloud.google.com/products/observability/pricing`).
- Not used (unverified or Preview): `sample()` in exclusion filters, NSI out-of-band mirroring, Firewall Insights observation details, PAM (already covered in 1c).
