Metrics tell an on-call team how a service behaves over time; dashboards give the shared picture; alerting policies wake someone up only when users are, or soon will be, affected. This chapter covers Metrics Explorer, custom dashboards with PromQL, filters, variables and sharing, alerting policies built on SLOs and cost signals, notification channels for third-party tools, and AI-assisted interpretation. Questions test the right aggregation, the right condition type, the right channel and the SRE rule of alerting on symptoms.

<!-- section: metrics-explorer | objectives: 4.3.1 -->
## Analyzing metrics with Metrics Explorer

**Metrics Explorer** (Monitoring > Metrics Explorer) charts any metric in the metrics scope without saving anything. Two editors:

| Editor | Use |
| --- | --- |
| **Builder** (menus) | Pick a metric, filter by labels, choose aggregation and grouping, pick a chart type |
| **Code** (PromQL) | Full PromQL on every metric, including Google Cloud system metrics, custom metrics and Managed Service for Prometheus data |

Concepts the exam expects you to apply:

- A **metric** has a **kind** (gauge, delta, cumulative) and a value type (int, double, distribution). Each combination of label values is a separate **time series**.
- **Alignment** turns each series into regular points: an alignment period (for example 1 minute) and a per-series aligner (mean, max, rate, delta, percentile for distributions). **Reduction** (cross-series aggregation: sum, mean, percentile) then combines series, optionally **grouped by** labels (for example `zone` or `service_name`).
- Rates on cumulative counters need a rate aligner (PromQL `rate()`); percentiles are computed from distribution metrics, not from averages.
- The **metrics scope** decides which projects you see: add monitored projects to a scoping project to chart a whole environment from one place.
- From a chart: **Save chart** to a dashboard, create an **alerting policy** from the same query, export the data, or compare with an earlier period.

```text
# Requests per second per Cloud Run service
sum by (service_name) (rate(run_googleapis_com:request_count{monitored_resource="cloud_run_revision"}[5m]))

# 95th percentile latency per service from a distribution metric
histogram_quantile(0.95, sum by (service_name, le) (rate(run_googleapis_com:request_latencies_bucket{monitored_resource="cloud_run_revision"}[5m])))

# CPU utilization of one VM; the UTF-8 form keeps the original metric name
{"compute.googleapis.com/instance/cpu/utilization", monitored_resource="gce_instance", instance_name="web-1"}
```

Mapping of names to PromQL: the first `/` becomes `:` and other dots and slashes become `_` (`compute.googleapis.com/instance/cpu/utilization` becomes `compute_googleapis_com:instance_cpu_utilization`); distribution metrics take `_sum`, `_count` or `_bucket`; add `monitored_resource` when a metric exists on several resource types (log-based and user-defined metrics often do), or the query fails. The **PromQL** button in the builder shows the equivalent query.

> **Exam trap.** Averaging latency hides the slow tail; use a percentile of a distribution metric. Summing a cumulative counter without a rate gives a meaningless ever-growing line. High label cardinality (user IDs, request IDs in labels) makes charts slow and metrics expensive.

<!-- section: dashboards | objectives: 4.3.2 -->
## Managing dashboards

| Kind | Origin | Editable |
| --- | --- | --- |
| Google Cloud service dashboards | Installed automatically for products you use (for example VM Instances, Cloud Run) | No; copy their charts to a custom dashboard |
| Integration dashboards | Installed when a supported third-party app sends metrics | Copy and edit |
| Custom dashboards | Console, gcloud, API, Terraform, sample library, Grafana import | Yes |

Custom dashboard widgets include line, stacked area, stacked bar and heatmap charts; tables, gauges and scorecards (latest value); **text** (Markdown); **alert and alerting-policy** displays; **log** panels; **SLO** widgets; and **collapsible groups**. A chart can use the builder, PromQL or an Observability Analytics SQL query.

**Filters and variables**

| Mechanism | Scope | Reference |
| --- | --- | --- |
| **Temporary filter** | Current session only; not saved | Toolbar |
| **Pinned filter** (label, default value) | Every widget that shows that label and doesn't set its own filter on it | Automatic |
| **Label-based variable** | Only widgets whose query you edit to use it | PromQL `${env}` inserts the whole filter; `${env.value}` inserts the value, used with `=~` |
| **Value-only variable** (custom list, text input or SQL query source) | Only widgets that use it | `${name}` in PromQL and logs, `@name` in SQL |

```text
sum by (cluster) (rate(kubernetes_io:container_restart_count{monitored_resource="k8s_container", ${cluster}}[10m]))
```

**Dashboards as code and sharing.** A dashboard is a JSON or YAML resource: export it, review it in Git, and create it in every environment with the same file. Dashboards can be copied between projects and shared with people and groups of the organization; access is controlled with IAM (Monitoring Dashboard Configuration Editor or Viewer, or Monitoring Viewer for read access) and can be narrowed with tags.

```bash
gcloud monitoring dashboards list --format='value(name,displayName)'
gcloud monitoring dashboards describe DASHBOARD_ID --format=json > checkout-dashboard.json
gcloud monitoring dashboards create --config-from-file=checkout-dashboard.json --project=shop-staging
```

**Playbooks on dashboards.** Put the on-call playbook where responders look: a **text** widget at the top of the service dashboard with the runbook links, escalation contacts and the first checks; the same links in the **documentation** of each alerting policy (see below), so the notification and the dashboard point to the same procedure.

Performance: load time grows with the number of widgets and time series; filter and group, reduce label cardinality, or split into collapsible groups.

> **Exam tip.** "Same dashboard in dev, staging and prod with no manual drift" → dashboard JSON in source control, created with `gcloud monitoring dashboards create --config-from-file` or Terraform from the pipeline. "Let each team pick its cluster on one shared dashboard" → a label-based variable or pinned filter, not one copy per team.

<!-- section: alerting-policies | objectives: 4.3.3 -->
## Configuring alerting policies

An **alerting policy** = conditions + notification channels + documentation + severity. Condition types: **metric threshold**, **metric absence**, **forecast**, **PromQL**, **SQL** (on Observability Analytics data), and **log-match** (log-based alert on one matching entry).

| Requirement | Condition |
| --- | --- |
| Page when users are hurt, tied to reliability targets | **SLO burn-rate** alert on the service's SLO |
| Error rate or latency above a threshold for 5 minutes | Metric threshold (or PromQL) with a retest window |
| A job stopped reporting, a heartbeat is missing | Metric absence |
| Disk will be full in the coming hours | Forecast |
| Notify on a specific log entry (IAM policy changed) | Log-match alert |
| Count of error log entries above N | Log-based counter metric + threshold condition |
| Spending or usage running away | Cloud Billing **budget** alerts (thresholds on actual or forecasted spend, Pub/Sub for automation); Monitoring alerts on usage metrics such as log bytes ingested |

**SLO alerts.** Define the service and SLO (Monitoring > SLOs, or the API), then alert on **burn rate** (how fast the error budget is consumed; 1 = exactly on budget). Google's guidance: a **fast-burn** alert near 10x with a 1 to 2 hour lookback, and a **slow-burn** alert near 2x with a 24-hour lookback (the lookback can't exceed 24 hours for budget-consumption alerts).

```json
{
  "displayName": "checkout SLO fast burn",
  "combiner": "OR",
  "severity": "CRITICAL",
  "conditions": [{
    "displayName": "Burn rate above 10 over 1 hour",
    "conditionThreshold": {
      "filter": "select_slo_burn_rate(\"projects/shop-prod/services/checkout/serviceLevelObjectives/availability-30d\", \"60m\")",
      "comparison": "COMPARISON_GT",
      "thresholdValue": 10,
      "duration": "0s"
    }
  }],
  "documentation": {
    "mimeType": "text/markdown",
    "subject": "checkout is burning its error budget",
    "content": "Runbook: https://wiki.example.com/runbooks/checkout. Check the last rollout in Cloud Deploy first."
  },
  "notificationChannels": ["projects/shop-prod/notificationChannels/1234567890"]
}
```

```bash
gcloud monitoring policies create --policy-from-file=checkout-fast-burn.json
```

Settings to know: alignment period of at least 60 s; retest window to avoid alerting on one spike; multiple conditions combined with `OR`, `AND` (every condition is met, possibly by different resources) or `AND_WITH_MATCHING_RESOURCE` (every condition is met by the same resource); missing-data behaviour; auto-close after 7 days by default; **snoozes** to silence notifications during maintenance; severity (critical, error, warning) carried into notifications.

**Cost control of alerting itself.** Alerting pricing is announced to start no sooner than 2027-09-01: $0.35 per month per metric reference in a condition plus $0.50 per million points returned. Consolidate conditions, filter and aggregate to return fewer series, lengthen PromQL evaluation periods, delete unused policies; log-match and SQL conditions return no points.

> **Exam trap.** SRE practice: alert on **symptoms** that hurt users (SLO burn, error rate, latency), not on every cause (CPU at 80 %, one pod restarting). Cause-based signals belong on dashboards or as low-severity tickets. A budget alert notifies; it doesn't cap spending unless you automate an action from its Pub/Sub messages.

<!-- section: third-party-alerting | objectives: 4.3.4 -->
## Integrating third-party alerting tools

| Channel | Setup facts |
| --- | --- |
| Email | One address per channel; a group must accept mail from `alerting-noreply@google.com` |
| SMS | Phone verification; not fully reliable, pair with another channel |
| Mobile App | Google Cloud console app, one device or all of a user's devices |
| **Slack** | Authorize the Monitoring app (Slack workspace owner or admin); `/invite` it into private channels |
| **PagerDuty** | Integration key of a PagerDuty service; two-way sync (resolving in PagerDuty while the incident is still open in Monitoring reopens it); severities appear as critical unless mapped with orchestration rules |
| **Webhook** | Public HTTPS endpoint, basic auth or token auth, payload schema version 1.2; **Test connection** button |
| **Pub/Sub** | Monitoring's notification service agent needs Pub/Sub Publisher on the topic; a subscriber processes messages |
| Google Chat | Preview |

**Tools without a native channel** (Discord, Microsoft Teams, ServiceNow, a chat bot): the webhook payload is Monitoring's own JSON, so put an adapter in between: a webhook to a Cloud Run function that reshapes the payload and calls the tool's incoming-webhook URL, or a Pub/Sub channel consumed by that function (buffered and retried, private endpoints allowed). Keep the destination URL secret in Secret Manager.

```bash
gcloud monitoring channels list --format='value(name,type,displayName)'
gcloud monitoring channels create --display-name="Ops Pub/Sub relay" --type=pubsub \
  --channel-labels=topic=projects/shop-prod/topics/alert-relay
```

> **Exam tip.** "Send alerts to Discord with the least effort and reliable delivery" → Pub/Sub (or webhook) channel plus a small Cloud Run function that formats the message for Discord; there is no native Discord channel. For an incident-management tool that is supported natively (PagerDuty, Slack), use the built-in channel.

<!-- section: ai-assisted-metrics | objectives: 4.3.5 -->
## AI-assisted metrics interpretation

**Gemini Cloud Assist** (Preview) can be asked in natural language about metrics, alerts and resources in the console, for example to explain a spike on a chart, suggest which metric or PromQL query answers a question, or summarize an open incident. **Investigations** (Preview) start from an alert or an anomaly, gather related metrics, logs, changes and configuration, and return observations and hypotheses with next steps; proactive alert investigations group related alerts and draft a preliminary root cause when a policy fires. Since 2026-04-10, investigations require a Premium Support contract or account-team access.

How to use it responsibly:

| Do | Don't |
| --- | --- |
| Use the answer as a starting hypothesis, then confirm in Metrics Explorer, Trace and logs | Treat a generated explanation or query as proven |
| Check that the query it suggests uses the right aggregation (rate, percentile) | Paste generated PromQL into a paging policy without testing it |
| Consider data location: Gemini Cloud Assist may process data in any region | Enable it in projects with strict residency or CMEK requirements without review |

Investigations act with the caller's own IAM permissions: a user who can't read a project's metrics won't get them analyzed.

> **Exam trap.** A Preview feature is never the recommended production design. For "detect abnormal behaviour automatically" the dependable answers are SLO burn-rate alerts, forecast conditions or anomaly logic in PromQL; Gemini Cloud Assist helps humans interpret what those alerts surface.

<!-- section: key-points -->
## Key points

- Metrics Explorer: builder or PromQL; align per series, then reduce across series and group by labels; percentiles from distributions, rates on counters; metrics scope for multi-project views.
- PromQL names: first `/` to `:`, other separators to `_`; add `monitored_resource` when needed.
- Dashboards: service dashboards are read-only; custom dashboards as JSON in Git; pinned filters apply automatically, variables only where referenced (`${var}`, `${var.value}`); text widgets and policy documentation carry the playbook.
- Alerting: SLO burn rate (fast about 10x over 1 to 2 h, slow about 2x over 24 h), threshold, absence, forecast, PromQL, SQL, log-match; alert on symptoms; budgets for spending.
- Channels: Slack, PagerDuty, webhooks, Pub/Sub native; Discord or Teams through a Cloud Run adapter.
- Gemini Cloud Assist is Preview: a helper for interpretation, never the production control.
