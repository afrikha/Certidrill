A security operations team proves its value and finds its weaknesses with numbers: how much telemetry arrives, what the detections find, how fast cases are closed and how exposed the environment is. This chapter covers which security analytics to track, how to build Google SecOps dashboards over SIEM and SOAR data, and which reports each tool produces (SecOps, Google Threat Intelligence and Security Command Center).

<!-- section: security-kpis | objectives: 6.1.1 -->
## Choosing security metrics, KPIs and trends

A metric is a measurement; a KPI is a metric with a target that drives a decision; a trend is a metric over time. Pick them by audience:

| Audience | Question | Metrics and KPIs |
| --- | --- | --- |
| SOC manager | Are we fast enough? | Mean time to acknowledge, assign and resolve; SLA compliance rate; open cases by priority and age |
| SOC manager | Is the team overloaded? | Cases per analyst or SOC role, backlog trend, automation rate (cases closed automatically) |
| Detection engineering | Are rules useful? | Alerts per rule, false positive rate per rule (closure disposition), detections per MITRE ATT&CK tactic, rules without detections |
| Detection engineering | Are we blind somewhere? | Ingestion volume per log type, parsing failures, silent sources, log types without rules |
| Threat intelligence | Are known threats present? | IOC matches by type and source, matches on critical assets, emerging threat campaigns relevant to the organization |
| CISO, leadership | Is risk decreasing? | Incidents per month, critical findings trend, compliance posture per framework, high-risk entities |
| Platform owner | Is the pipeline healthy and affordable? | Daily ingested bytes against contract, events per log type, playbook failures |

Good KPIs are tied to a decision ("rules above 80 % false positives are reviewed this sprint"), have a stable definition, and come from fields set consistently (closure reasons, tags, priorities). Trends matter more than single values: a falling volume for a log type or a rising false positive rate are signals; an absolute count without baseline is not.

> **Exam trap.** Alert count is a poor effectiveness KPI: more alerts can mean more noise. Pair volume with outcome metrics such as false positive rate per rule or true positive cases per use case.

<!-- section: secops-dashboards | objectives: 6.1.2 -->
## Google SecOps dashboards

Google SecOps **dashboards** are built from charts (widgets) whose queries use **YARA-L 2.0** syntax with aggregation functions. Each query reads one data source, identified by a prefix:

| Data source | Prefix | Query window | Typical charts |
| --- | --- | --- | --- |
| Events (UDM) | none | 90 days | Sign-ins by country, top blocked destinations, process creations |
| Entity graph | `graph` | 365 days | Assets and users by attribute, context coverage |
| Ingestion metrics | `ingestion` | 365 days | Bytes and events per log type, parsing failures |
| IOC matches | `ioc` | 365 days | Matches by IOC type, by asset, over time |
| Detections | `detection` | 365 days | Detections per rule, severity, ATT&CK tactic |
| Rules and rule sets | `rules`, `ruleset` | Rules: no limit; rule sets: 365 days | Enabled rules, curated rule set status |
| Cases and alerts, case history | `case`, `case_history` | 365 days | Open cases by priority, MTTR, SLA breaches, closure reasons |
| Playbooks | `playbook` | 365 days | Playbook runs, failures, action durations |
| Data tables | `%` (joined to another source) | governed by the joined source | Enrichment and allow lists in charts |

Other characteristics:

- **Curated dashboards** (predefined, for example User sign in overview, Firewall activity monitoring, DNS monitoring, MFA monitoring, Network traffic overview, and the Data Ingestion and Health dashboard) cannot be edited or deleted; **duplicate** one to customize it. **Custom dashboards** are created from scratch.
- Chart queries return 1,000 rows by default, up to 10,000 with a `limit` section (custom queries only).
- Dashboard filters and a global time filter apply to all charts; personal dashboards can be shared.
- SOAR case data is queryable only if generated on or after May 10, 2025.
- Legacy SIEM dashboards (Looker based) and legacy SOAR dashboards still exist on older instances; for instances provisioned after August 6, 2025, Looker can no longer be used for SOAR reports, and dashboards are the replacement.

A detection chart grouped by rule:

```text
detection.detection.rule_name = $rule
match:
  $rule
outcome:
  $detections = count(detection.id)
order:
  $detections desc
limit:
  20
```

An events chart of failed sign-ins per country:

```text
metadata.event_type = "USER_LOGIN"
security_result.action = "BLOCK"
principal.ip_geo_artifact.location.country_or_region = $country
match:
  $country
outcome:
  $failures = count(metadata.id)
order:
  $failures desc
```

SOAR fields useful in charts: case `stage`, `priority`, `status`, `assignee`, `tags`, `important`, `incident`, `closure_details` (reason, root cause, closed automatically or manually), custom fields (`case.custom_fields["business impact"]`), case history activities (STAGE_CHANGE, CLOSE_CASE, EXCEEDED_SLA with SLA type), and playbook run status (COMPLETED, FAILED, TERMINATED...).

> **Exam trap.** Data RBAC applies to dashboards: events, entity graph, IOC matches and rules are limited to the user's scopes, while SOAR dashboards (cases, case history, playbooks, alerts) are visible only to global users and do not honor SOAR environments or SOC roles. A scoped analyst who sees no case charts is not facing a bug.

> **Exam tip.** To show SOC performance, chart the SOAR sources (cases, case history, playbooks); to show threat activity, chart detections and IOC matches; to show pipeline health, chart ingestion metrics. Mixing up the source is a common distractor.

<!-- section: dashboard-permissions | objectives: 6.1.2 -->
## Dashboard access and design practice

Feature access uses IAM permissions on `chronicle.nativeDashboards` (`list`, `get`, `create`, `duplicate`, `update`, `delete`); `update` covers editing charts and changing dashboard access. Grant viewers only list and get, and give creation rights to the engineers who maintain dashboards.

Design practice:

- One dashboard per audience (SOC floor, detection engineering, leadership, platform health) rather than one giant board.
- Start from a curated dashboard and duplicate it when it is close to the need.
- Use dashboard filters (log type, namespace, environment) instead of copies per team.
- Show trends with time series and baselines; put tables of top items (rules, assets, IOCs) next to them for drill-down.

<!-- section: secops-reports | objectives: 6.1.3 -->
## Reports in Google SecOps SIEM and SOAR

| Need | Feature | Details |
| --- | --- | --- |
| Recurring report from a dashboard | **Scheduled reports** (Reports page → Create New Report) | PDF, PNG or CSV; hourly, daily, weekly, monthly or a CRON expression; email attachment or secure delivery to a customer-owned Cloud Storage bucket (`dsr-` prefix) with a link; max 50 scheduled reports per tenant, 10 MB per file; recipient domains on an allowlist; runs with the creator's data scopes. **Pre-GA** on 2026-11-30 |
| Report on one case | Case Actions → **Report** | DOC, XLSX or CSV with case details, alerts, entities, insights, playbook actions and Case Wall entries |
| Export one case | **Export Case** playbook action | Case data for another system or archive |
| Legacy SOAR management reports | Dashboards and Reports → SOAR Reports | Predefined Management – SOC Status, Management – Closed Cases, Tier 1 – Open Cases, ROI – Analysts Benchmark; PDF or Word; scheduler tab |

> **Exam trap.** A scheduled report reflects the data scopes of its creator. When a report sent to a regional team shows global data, the fix is the report's data scope (or a creator with the right scope), not the recipients list.

<!-- section: gti-scc-reports | objectives: 6.1.3 -->
## Reports from Google Threat Intelligence and Security Command Center

**Google Threat Intelligence** reporting is organized around **threat profiles**: a profile defines the organization's industries, regions and, optionally, source regions, malware roles and actor motivations (at least 90 days of time period for accurate recommendations). It then:

- recommends threat actors, campaigns, malware and tools, IoC collections, vulnerabilities and finished intelligence **reports**, listed in the profile's **Reporting** tab;
- generates a **Brief**, a single summary of selected items focused on recent activity;
- runs **TTP Analysis**, mapping the profile's threats onto the MITRE ATT&CK matrix (a coverage input for detection engineering);
- sends a **Threat Profile Digest** by email (daily or weekly, at 9:00 UTC) through the Mail Hub;
- exports IoCs from recommendations as JSON, CSV or STIX;
- is shared with users and groups as owner, editor or viewer.

**Security Command Center** reporting:

| Need | Feature |
| --- | --- |
| Compliance evidence for auditors | **Compliance Manager audit** (Premium): runs a framework's controls against one folder or project and writes an audit summary report and per-control reports (ODS) and evidence (JSON) to a Cloud Storage bucket; needs Compliance Manager Admin and enrollment of the resources |
| Posture per framework over time | Compliance Manager compliance views per framework and control |
| Custom analytics on findings | Export findings to BigQuery (continuous export) and build reports or dashboards there |
| Findings in the SOC's reports | Ingest SCC findings into Google SecOps and chart them in SecOps dashboards |

Assessment statuses in an audit: Compliant, Violations (Non-Compliant in the report), Manual review needed, Skipped.

> **Exam tip.** "Auditors need evidence of control assessment for a project" points to a Compliance Manager audit, not to a findings export. "Leadership wants a weekly summary of threats targeting our sector" points to a GTI threat profile digest or brief.

<!-- section: key-points -->
## Key points

- Choose KPIs by audience and decision; pair volume metrics with outcome metrics such as false positive rate per rule.
- SecOps dashboards use YARA-L queries over events (90 days) and detections, IOC matches, ingestion metrics, entity graph, cases, case history and playbooks (365 days).
- Curated dashboards cannot be edited: duplicate them. Charts return 1,000 rows by default, 10,000 with `limit`.
- SOAR dashboards are visible only to global users and ignore SOAR environments.
- Scheduled reports (Pre-GA): PDF, PNG or CSV by email or Cloud Storage, creator's scopes, 50 per tenant.
- GTI threat profiles provide recommended reports, briefs, TTP analysis and digests; SCC Compliance Manager audits produce ODS reports and JSON evidence.
