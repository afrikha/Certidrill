Detections and hunts are only as good as the data under them. This chapter follows a log from its source to a normalized UDM event: the pipeline that carries it (direct ingestion, Bindplane, feeds, the Chronicle API), the logs worth collecting, the parser that normalizes it and the extension that fixes what the parser misses, the labels that tag it, and the cost of keeping it all.

<!-- section: ingestion-pipelines | objectives: 2.1.1 -->
## Architecting ingestion pipelines

| Source | Pipeline | Notes |
| --- | --- | --- |
| Google Cloud logs (Cloud Audit Logs, VPC Flow Logs, Cloud DNS, firewall, Cloud NAT, GKE) | **Direct ingestion** from Google Cloud, configured per organization in SecOps | Near real time; export filters choose the log types; collection starts when the filter is set (no backfill) |
| SCC findings | Direct ingestion, **Security Command Center Premium Findings** toggle | Needs SCC Premium at the organization level; no custom filter: all findings of the supported classes are exported |
| Cloud Asset Inventory metadata | Direct ingestion, **Cloud Asset Metadata** toggle | Entity context (Compute Engine, IAM, BigQuery, Cloud Storage…); needs the organization onboarded to SCC (Standard or Premium) and `roles/securitycenter.adminEditor`; ingested periodically |
| Google Cloud logs that need regex exclusions, namespaces or ingestion labels, or from separate organizations (MSSP); Compute Engine or GKE application logs (Apache, Nginx, IIS) | Log sink to **Cloud Storage**, then a SecOps **feed** | Adds Cloud Storage charges |
| Windows Event logs, Sysmon, Linux syslog, files on premises (or on VMs when you collect at the host) | **Bindplane collector** (or the Google SecOps forwarder) | Collector on the host or a gateway collector; for Google Cloud VMs whose OS logs already reach Cloud Logging, direct ingestion also lists Windows Event logs, Linux syslog, Sysmon, `auditd` and Zeek |
| SaaS and cloud tools (identity providers, EDR, other clouds' storage) | SecOps **feeds**: third-party APIs, cloud storage buckets, webhooks | Managed by SecOps, no infrastructure |
| Custom applications | The **Chronicle API** | The Ingestion API is deprecated, discontinued on July 20, 2027 |

Direct ingestion needs `roles/chroniclesm.admin` (Chronicle Service Admin) to configure; `roles/chroniclesm.viewer` only shows status. One SecOps instance can receive data from several organizations. No extra VPC Service Controls rule is needed. The default export filters send Cloud Audit Logs `activity` and `system_event` and Cloud DNS queries; add others (Data Access, VPC Flow Logs) deliberately: high Data Access volume can be throttled by burst limits. Export filters are scoped with `log_id(...)`, for example `log_id("cloudaudit.googleapis.com/activity")`. Supported SCC finding classes include `THREAT`, `VULNERABILITY`, `MISCONFIGURATION`, `TOXIC_COMBINATION`, `POSTURE_VIOLATION`, `OBSERVATION` and `ERROR`.

**Bindplane** has two parts: the **Bindplane collector** (open source, built on the OpenTelemetry Collector, the agent) and the optional **Bindplane Server** that manages collector fleets. **Bindplane (Google Edition)** is available to every SecOps customer, with basic regular-expression filtering and routing to Google destinations. **Bindplane Enterprise (Google Edition)**, included with SecOps Enterprise Plus, adds advanced filtering, data reduction, sampling, deduplication and PII masking, and temporary routing to a non-Google SIEM during a migration. Large deployments send collectors to **gateway collectors**, which do the heavy processing.

A collector configuration that reads the Windows Security channel and sends it to SecOps:

```yaml
receivers:
  windowseventlog/security:
    channel: security
    raw: true
processors:
  batch: {}
exporters:
  chronicle/winevtlog:
    creds_file_path: /etc/bindplane/secops-ingestion-auth.json
    customer_id: CUSTOMER_ID
    endpoint: malachiteingestion-pa.googleapis.com
    log_type: WINEVTLOG
    namespace: corp-ad
    ingestion_labels:
      env: prod
    raw_log_field: body
    compression: gzip
service:
  pipelines:
    logs/winevtlog:
      receivers: [windowseventlog/security]
      processors: [batch]
      exporters: [chronicle/winevtlog]
```

The exporter needs the customer ID (SecOps Settings > Profile), the regional endpoint, the log type that selects the parser, and credentials: the ingestion authentication file over gRPC, or a service account with the Chronicle Editor role over HTTPS.

> **Exam trap.** To ingest SCC findings, don't build a NotificationConfig, Pub/Sub and a Cloud Run function that calls SecOps: enable direct ingestion of SCC Premium findings. Direct ingestion also can't filter findings; filter in SecOps rules instead.

<!-- section: required-logs | objectives: 2.1.2 -->
## Logs needed for detection and response

Start from the detections you need and work back to the logs. Curated rule sets list their required log types; your own rules list the UDM fields they read.

| Detection need | Logs |
| --- | --- |
| Changes to IAM, sinks, firewall rules, keys in Google Cloud | Cloud Audit Logs Admin Activity (always on) |
| Reads of sensitive data in Cloud Storage, Cloud SQL | Data Access audit logs (enable them per service; BigQuery has them by default) |
| Command-and-control, DNS tunneling, cryptomining pools | Cloud DNS logs, VPC Flow Logs, Cloud NAT and firewall logs |
| Windows logons, process creation with command lines, account and group changes | Windows Security events (with process creation auditing and command-line logging enabled) and Sysmon |
| Account takeover | Identity provider sign-in and MFA logs |
| Threats inside Google Cloud runtimes | SCC findings from Event Threat Detection, Container, VM and Cloud Run Threat Detection |

**Automated sources** need no collection work from you: SCC detectors analyze Google Cloud logs and runtimes themselves and produce findings. **Event Threat Detection** reads Cloud Logging streams: Admin Activity logs, and also VPC Flow Logs, Cloud DNS, firewall and Cloud NAT logs when they are enabled; some of its rules (Cloud SQL exfiltration, for example) need Data Access logs on the service. A log type that is disabled in Cloud Logging is invisible to both ETD and SecOps.

> **Exam trap.** If ETD raises no exfiltration finding for a Cloud SQL database, check that Data Access audit logs are enabled for Cloud SQL before suspecting the detector.

<!-- section: evaluate-parsers | objectives: 2.1.3 -->
## Evaluating parsers

A **parser** turns a raw log of a given **log type** into UDM events. SecOps ships **prebuilt (default) parsers** for hundreds of log types; the log type set on the feed or collector selects the parser.

How prebuilt parsers change:

- Updates are usually released in the **fourth week of each month**. Before that, the update appears as **Pending**: you can view it, activate it early (effective after about 20 minutes, revertible until auto-activation), skip it, or let it apply.
- The **Compare parsers** page shows the code diff, the changelog and the UDM output of both versions for a sample raw log (editable to test your own logs).
- Turning off auto-updates keeps the current version until you update manually (always to the latest version). Only the latest stable prebuilt parser receives fixes.
- **Rollback** to the last used version is possible once; an update or rollback takes about 30 minutes.

When evaluating a parser for a source, check that:

1. The log type matches the actual format (for example XML Windows events versus a JSON export of the same events).
2. Sample raw logs produce the right `metadata.event_type`, not a generic event.
3. The UDM fields your rules and searches use are populated (`principal`, `target`, `network`, `security_result`).
4. Timestamps and time zones are right; a wrong time zone hides events from rules and searches.

| Situation | Decision |
| --- | --- |
| A prebuilt parser exists and maps what you need | Use it, keep auto-updates on |
| A prebuilt parser exists but misses some fields | **Parser extension** |
| No prebuilt parser exists for the log source | **Custom parser** |
| You must freeze parsing behavior | Turn off auto-updates (temporary), or a custom parser (you then own every change) |

<!-- section: parser-extensions | objectives: 2.1.4 -->
## Parser extensions and custom parsers

A **parser extension** adds to the active default or custom parser without replacing it: it extracts more fields, transforms them, and updates or removes UDM mappings. A **custom parser** replaces the prebuilt parser for that log type: future prebuilt updates no longer apply while it is active, and only one custom parser can exist per log source.

| Approach | Use |
| --- | --- |
| **No-code** (map data fields) | Simple extraction from structured logs: up to 10 fields with simple equality conditions |
| **Code snippet** | Logstash-like syntax, the same as parsers (`grok`, `json`, `kv`, `mutate`, `date`): unstructured logs, conditional logic, removing mappings, reserved keywords |

Rules of extensions:

- **One extension per log type**, using one approach.
- Prerequisites: an active parser for the log type, which normalizes the logs, and raw logs from the **last 30 days** containing the fields to extract (used to validate).
- Extracted values **overwrite** the UDM field; the extension wins over the parser on conflicts. For repeated fields, choose **Append Values** or **Replace Values**.
- It can't fix errors of the base parser, can't handle several events in one record, can't read `metadata.ingestion_labels` (parsers see only the raw log), and can't unset hostname mappings such as `principal.hostname`.
- It applies to logs ingested **after** activation; reparsing older logs needs a log replay request through Google Cloud Customer Care.

A code-snippet extension that copies a `tier` field of a JSON application log into `additional.fields`:

```text
filter {
  json {
    source => "message"
    array_function => "split_columns"
    on_error => "_not_json"
  }
  if ![_not_json] {
    mutate {
      replace => {
        "tier_field.key" => "app_tier"
        "tier_field.value.string_value" => "%{tier}"
      }
      on_error => "_no_tier"
    }
    if ![_no_tier] {
      mutate {
        merge => { "event.idm.read_only_udm.additional.fields" => "tier_field" }
      }
    }
  }
  mutate {
    merge => { "@output" => "event" }
  }
}
```

> **Exam trap.** "The prebuilt parser works but doesn't map the user agent" is a parser extension. Writing a custom parser copies Google's parser into your maintenance and stops future prebuilt fixes for that log type.

<!-- section: normalization | objectives: 2.1.5 -->
## Data normalization in UDM

The **Unified Data Model** gives every source the same field names:

| UDM element | Meaning |
| --- | --- |
| `metadata.event_type` | What happened: `USER_LOGIN`, `NETWORK_CONNECTION`, `NETWORK_DNS`, `PROCESS_LAUNCH`, `FILE_CREATION`, `USER_RESOURCE_UPDATE_PERMISSIONS`… Each type has required fields |
| `principal` | The actor: the user, process or host that initiated the action |
| `target` | The object acted on: the destination host, the file, the account changed |
| `src`, `intermediary`, `observer` | The source of a copy or move, a proxy or relay, the device that reported the event |
| `network`, `security_result` | Protocol and DNS details; the security verdict and action (`ALLOW`, `BLOCK`) |
| `additional.fields` | Key-value pairs for source data with no UDM field |
| `metadata.log_type`, `metadata.ingestion_labels` | Where the event came from and how it was labeled |

Evaluate normalization by its effect on detections:

- **Specific event types beat generic ones.** An event parsed as `GENERIC_EVENT` or `STATUS_UPDATE` is skipped by rules that filter on `USER_LOGIN`.
- **Consistent roles.** A login must put the account in `target.user` and the source machine in `principal`, for every identity source, so one rule covers them all.
- **Typed fields over free text.** An IP in `principal.ip` can be joined with threat intelligence and aliasing; the same IP buried in `metadata.description` can't.
- **Event versus entity.** Event logs become UDM events; context sources (asset inventory, user directory, IOC feeds) become **entity** data in the Entity Context Graph (chapter 22).
- Logs that fail to parse are still searchable with raw log search, but invisible to UDM rules.

<!-- section: ingestion-labels | objectives: 2.1.6 -->
## Ingestion labels and namespaces

Labels are set where data enters SecOps: on the feed, the forwarder, the Bindplane exporter or the API call.

| Label | Purpose |
| --- | --- |
| **Namespace** | Separates overlapping address spaces (two networks using 10.0.0.0/8) so assets with the same IP aren't merged; also a default data RBAC label |
| **Ingestion labels** (key-value) | Tag data by environment, region, business unit or customer; stored in `metadata.ingestion_labels`; usable in searches, rules, dashboards and data RBAC scopes |

Before adding a new label, check:

1. **The need.** A data RBAC scope, a per-source volume dashboard, or a rule exclusion needs a label; curiosity doesn't.
2. **Cardinality.** Keep values few and stable (`env: prod`, `region: emea`). SecOps allows 300 unique ingestion key-value labels; host names or user names as label values exhaust it.
3. **The path.** Direct ingestion from Google Cloud can't add namespaces or ingestion labels: route through a sink, Cloud Storage and a feed when a label is mandatory.
4. **Timing.** Labels apply to newly ingested data only; past data keeps its old labels, so scopes based on a new label don't cover history.

> **Exam trap.** A parser extension can't read ingestion labels, and labels can't be added to already ingested data. Plan labels on the collection side before the data arrives.

<!-- section: ingestion-costs | objectives: 2.1.7 -->
## Managing log and ingestion costs

Costs appear in two places: Cloud Logging (where Google Cloud logs are stored) and the SIEM ingestion volume.

| Lever | Effect |
| --- | --- |
| **Export filters** in SecOps direct ingestion | Send only the log types detections need; Data Access audit logs are high-volume and can hit burst limits, so filter routine reads |
| **Cloud Asset Metadata** toggle | Exports all supported context types at once; volume grows fast in environments with many BigQuery resources |
| **Cloud Logging exclusion filters** on `_Default` or a sink | Excluded entries aren't stored or charged (storage is charged per GiB ingested beyond the free 50 GiB per project per month); `_Required` logs cost nothing and can't be excluded |
| **VPC Flow Logs** sampling and aggregation interval | Fewer records for the same visibility of large flows |
| **Bindplane** filtering, sampling, deduplication | Drop debug or duplicate events at the source; Enterprise edition for advanced reduction |
| **Cheap long-term storage** | Keep compliance-only logs in Cloud Storage (Archive) instead of the SIEM |

Rules for cutting volume safely:

- Check which rules and curated rule sets read a log type before dropping it; cost savings that silently remove coverage fail the requirement.
- Reduce at the source (Bindplane, export filters) rather than after ingestion.
- The Cloud Storage feed path adds Cloud Storage charges; prefer direct ingestion for high-volume Google Cloud logs such as VPC Flow Logs and DNS.
- A change of SCC licence (downgrade, expired trial) can stop direct ingestion of Google Cloud logs; logs from the gap can't be recovered. Monitor ingestion volume per log type.

> **Exam tip.** "Reduce SIEM ingestion of verbose Windows logs while keeping detections for logons and process creation" means filtering event IDs at the collector, not disabling the Windows source or excluding the whole log type.

<!-- section: key-points -->
## Key points

- Direct ingestion for Google Cloud logs, SCC Premium findings and Cloud Asset metadata (organization level, `roles/chroniclesm.admin`, no backfill, no finding filters); sink to Cloud Storage plus a feed when you need exclusions, namespaces or labels.
- Bindplane collector (OpenTelemetry) with `windowseventlog` receivers and the Chronicle exporter (customer ID, endpoint, log type, namespace, labels); gateway collectors for scale; Enterprise edition for advanced reduction.
- Feeds for SaaS and storage sources; the Chronicle API for custom apps (Ingestion API discontinued July 20, 2027).
- Start from detections to choose logs; enable Data Access logs where data reads matter; SCC detectors are automated sources.
- Prebuilt parsers update in the fourth week of each month with a Pending period, a Compare parsers page and a single rollback.
- Parser extension (one per log type, no-code or code snippet, overwrites fields, forward only) to add fields; custom parser only when no prebuilt parser exists or you accept owning it.
- Good normalization: specific event types, consistent principal and target roles, typed fields; entity data goes to the Entity Context Graph.
- Namespaces for overlapping IP spaces, low-cardinality ingestion labels for scopes and dashboards, set before ingestion.
- Cut cost with export filters, exclusion filters, sampling and collector filtering, after checking which detections depend on the data.
