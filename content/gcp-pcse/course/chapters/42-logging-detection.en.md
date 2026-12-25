Detection on Google Cloud rests on network telemetry, Cloud Audit Logs and Security Command Center findings. The exam asks you to pick the right log source, enable it at the right level, route it to a protected central destination or an external SIEM, grant least-privilege read access, and respond to findings with the least disruption.

<!-- section: network-logs | objectives: 4.2.1 -->
## Network logs, Packet Mirroring and Cloud IDS

| Need | Tool | Key facts |
| --- | --- | --- |
| Who talked to whom (5-tuple, bytes, packets), forensics, capacity | **VPC Flow Logs** | Enabled per subnet, VPC network, organization, VLAN attachment or Cloud VPN tunnel; sampled; TCP, UDP, ICMP, ESP, GRE and RDMA flows |
| Which firewall rule allowed or denied a connection | **Firewall rules logging** | Enabled per rule; TCP and UDP only; implied rules are never logged |
| Unused, shadowed or overly permissive rules | **Firewall Insights** (Network Intelligence Center) | Uses Recommender; usage metrics need firewall rules logging |
| Threats blocked inline (IPS) | **Cloud NGFW Enterprise** with a security profile group | Session-level firewall log plus threat logs per inspected connection |
| Full packets (headers and payload) for a third-party IDS or forensic capture | **Packet Mirroring** | Copies VM traffic to an internal passthrough Network Load Balancer collector |
| Managed intrusion detection without running appliances | **Cloud IDS** | Palo Alto Networks threat detection on mirrored traffic; detects and alerts, does not block |
| SQL analysis of logs, joins with BigQuery data | **Observability Analytics** (the exam guide says Log Analytics) | Upgrade the log bucket; optional linked BigQuery dataset |

**VPC Flow Logs.** Default aggregation interval 5 seconds (up to 15 minutes); the primary sampling rate is dynamic and not configurable, the secondary rate defaults to 50 % with the Compute Engine API and 100 % with the Network Management API. Metadata annotations (VM names, geographic region of external endpoints) are on by default. Egress packets are sampled before egress firewall rules; ingress packets after ingress rules, so ingress traffic denied by a firewall rule is not sampled. Mirrored packets are not recorded. Reduce cost with a longer interval, lower sampling, filters.

```bash
gcloud compute networks subnets update payments-subnet --region=europe-west1 \
  --enable-flow-logs --logging-aggregation-interval=interval-30-sec \
  --logging-flow-sampling=0.5 --logging-metadata=include-all

gcloud compute firewall-rules update allow-ssh-from-iap --enable-logging \
  --logging-metadata=exclude-all
```

**Firewall rules logging** is connection-based: one entry per allowed connection, one per denied 5-tuple every 5 seconds. To see denied traffic that matches the implied deny ingress rule, create an explicit low-priority deny-all ingress rule with logging enabled.

**Packet Mirroring.** Sources are selected by subnet (existing and future VMs), network tag or instance name; filters on protocol, CIDR range and direction; all IPv4 traffic by default. Sources and collector must be in the same region; the collector can sit in a peered VPC network for a central security project. Mirroring consumes the VMs' bandwidth. Roles: `roles/compute.packetMirroringAdmin` on the sources, `roles/compute.packetMirroringUser` in the collector's project. For new third-party appliance deployments, Google recommends the Network Security Integration out-of-band (direct mode) mirroring driven by firewall policy rules with a `MIRROR` action.

**Cloud IDS** needs private services access (Service Networking API, an allocated RFC 1918 range) and one endpoint per region to monitor (zonal resource, 5 Gbps capacity each). Alerts go to the Cloud IDS threat log; minimum alert severity is set on the endpoint.

```bash
gcloud ids endpoints create ids-euw1 --network=prod-vpc \
  --zone=europe-west1-b --severity=MEDIUM

gcloud compute packet-mirrorings create ids-mirror --region=europe-west1 \
  --collector-ilb=ENDPOINT_FORWARDING_RULE --network=prod-vpc \
  --mirrored-subnets=web-subnet
```

> **Exam trap.** Cloud IDS detects but never blocks. "Detect and block known exploits inline" is Cloud NGFW Enterprise intrusion prevention, not Cloud IDS and not Packet Mirroring. If both a Cloud NGFW Layer 7 inspection rule and a Cloud IDS mirroring policy match, the Layer 7 policy wins and the traffic is not mirrored.

<!-- section: audit-logs | objectives: 4.2.6 -->
## Cloud Audit Logs and Data Access logs

| Log | Records | Default | Disable? | Bucket |
| --- | --- | --- | --- | --- |
| Admin Activity (`activity`) | Calls that change configuration or metadata | On | No | `_Required` |
| System Event (`system_event`) | Changes made by Google systems | On | No | `_Required` |
| Data Access (`data_access`) | `ADMIN_READ` (read config or metadata), `DATA_READ`, `DATA_WRITE` | Off, except BigQuery | Yes | `_Default` |
| Policy Denied (`policy`) | Access denied by a security policy, such as VPC Service Controls or an organization policy | On | No, but can be excluded from storage | `_Default` |

Resources made public to `allUsers` or `allAuthenticatedUsers` generate **no audit logs** for that access: for public Cloud Storage objects, use usage logs.

Data Access logs are configured in the `auditConfigs` section of the IAM policy of an organization, folder, project or billing account, per service or for `allServices`, with optional exempted principals:

```yaml
auditConfigs:
- service: allServices
  auditLogConfigs:
  - logType: ADMIN_READ
- service: storage.googleapis.com
  auditLogConfigs:
  - logType: DATA_READ
  - logType: DATA_WRITE
    exemptedMembers:
    - serviceAccount:etl-loader@pay-prod.iam.gserviceaccount.com
```

```bash
gcloud projects get-iam-policy pay-prod --format=yaml > policy.yaml
# edit auditConfigs only, keep bindings and etag
gcloud projects set-iam-policy pay-prod policy.yaml
```

The configuration is a **union** across the hierarchy: a project can add services, log types or exemptions, but cannot turn off what the organization or folder enabled. Enable at the organization or folder for coverage of future projects. An audit entry carries `protoPayload` (an `AuditLog`): `authenticationInfo.principalEmail`, `requestMetadata.callerIp`, `methodName`, `resourceName`, `authorizationInfo`.

> **Exam trap.** "Who read objects in this bucket last week?" cannot be answered unless `DATA_READ` was enabled for Cloud Storage beforehand; logs are never generated retroactively. Data Access logs can be very large: enable them where a requirement needs read auditing, and use exempted principals for noisy pipeline service accounts.

<!-- section: log-sinks | objectives: 4.2.7 -->
## Log sinks and aggregated sinks

Each resource's **Log Router** applies sinks. A sink has one inclusion filter and up to 50 exclusion filters; an entry is routed if it matches the inclusion filter and no exclusion. Sinks route only entries received after their creation.

| System sink | Routes | Can you change it? |
| --- | --- | --- |
| `_Required` | Admin Activity, System Event and Access Transparency logs to the `_Required` bucket (400 days) | No: cannot be modified, disabled or deleted |
| `_Default` | Everything else to the `_Default` bucket (30 days, 1 to 3,650 days in projects) | Yes: edit filter, add exclusions, disable |

Destinations: a log bucket, a BigQuery dataset (write-enabled, not a linked dataset), a Cloud Storage bucket (hourly batches, JSON files), a Pub/Sub topic (third-party tools), or another Google Cloud project (one hop). Use global endpoints, never regional ones.

**Aggregated sinks** are created on a folder or organization:

| Type | Flag | Behaviour | Destinations |
| --- | --- | --- | --- |
| Non-intercepting | `--include-children` | Copies matching entries from all children; child sinks still receive them | All destination types |
| Intercepting | `--include-children --intercept-children` | Child sinks no longer receive matching entries, except each resource's `_Required` sink | A Google Cloud project only |

```bash
gcloud logging sinks create org-audit-sink \
  logging.googleapis.com/projects/sec-logs/locations/europe-west1/buckets/org-audit \
  --organization=482917305512 --include-children \
  --log-filter='logName:"cloudaudit.googleapis.com"'

gcloud logging sinks describe org-audit-sink --organization=482917305512 \
  --format='value(writerIdentity)'
```

Grant the sink's **writer identity** (a Logging-managed service account) Logs Writer (`roles/logging.logWriter`), listed for every destination including another Google Cloud project, plus the role of the destination: `roles/logging.bucketWriter` for a log bucket in another project, `roles/bigquery.dataEditor` for BigQuery, `roles/storage.objectCreator` for Cloud Storage, `roles/pubsub.publisher` for Pub/Sub. A sink to a log bucket in the same project needs no grant. If the destination is in a VPC Service Controls perimeter, an aggregated sink needs an ingress rule for its identity.

> **Exam trap.** Creating the sink is not enough: until the writer identity has the destination role, nothing arrives. And an organization sink without `--include-children` routes only the organization's own logs, not those of its projects.

<!-- section: log-access | objectives: 4.2.4 -->
## Securing access to logs

| Role | Grants |
| --- | --- |
| `roles/logging.viewer` (Logs Viewer) | `_Required` and `_Default` logs, except Data Access logs |
| `roles/logging.privateLogViewer` (Private Logs Viewer) | Logs Viewer plus private logs: Data Access and Access Transparency |
| `roles/logging.viewAccessor` (Logs View Accessor) | Logs in log views; scope to one view with an IAM condition or a binding on the view |
| `roles/logging.fieldAccessor` (Log Field Accessor) | Restricted fields of a bucket |
| `roles/logging.configWriter` | Sinks, buckets, views, links; no log reading |
| `roles/logging.admin` | Everything in Logging |

Controls, from coarse to fine:

1. **Central project** owned by the security team, receiving an aggregated sink; application teams have no role there.
2. **Log views** expose a filtered subset of a bucket (for example only the logs of one team's projects); up to 30 per bucket by default.
3. **Field-level access**: restrict fields such as `jsonPayload` on a bucket, grant `fieldAccessor` only to investigators (Observability Analytics queries on the bucket fail for users without access to all its restricted fields).
4. **Locked retention**: `gcloud logging buckets update org-audit --location=europe-west1 --locked` makes the retention and configuration irreversible and prevents deletion of the bucket until entries expire; add a project lien.
5. **CMEK**: per bucket, or as an organization or folder default (`gcloud logging settings update --kms-key-name=...`) for new `_Required` and `_Default` buckets; the key location must match the bucket location.
6. Once logs are routed elsewhere, the destination's IAM (BigQuery, Cloud Storage) controls access; avoid basic roles.

> **Exam tip.** "Developers must see application logs of their own projects but not the other teams' logs in the central bucket" is log views plus `roles/logging.viewAccessor` with a condition on the view name, not separate buckets per team or Private Logs Viewer on the whole project.

<!-- section: logging-strategy | objectives: 4.2.2 -->
## Designing a logging strategy

| Requirement | Design |
| --- | --- |
| Every project, including future ones, covered | Aggregated sink at the organization, Data Access configuration at the organization or folder |
| Teams must not delete or alter security logs | Intercepting or non-intercepting sink to a security project; locked bucket; no Logging roles for teams there |
| Retain audit logs 7 years, write-once | Log bucket with 2,555-day retention, locked, or Cloud Storage with a locked retention policy (Bucket Lock) |
| SQL investigation across projects | Observability Analytics on an upgraded bucket; linked BigQuery dataset for joins |
| Logs must stay in the EU | Regional or `eu` bucket location (fixed at creation), organization default storage location |
| Reduce cost | Exclusion filters on high-volume debug logs, flow log sampling, Data Access only where required |
| Alert on a sensitive action | Log-based alerting policy in Cloud Monitoring (for example on `SetIamPolicy` or service account key creation) |

Exclusion filters reduce storage cost, not `entries.write` quota usage. Policy Denied entries can be excluded, Admin Activity entries cannot.

<!-- section: external-export | objectives: 4.2.5 -->
## Exporting logs to external security systems

| Target | Google-recommended path |
| --- | --- |
| **Google Security Operations** | Direct ingestion: link the organization in SecOps ingestion settings and pick export filters (Cloud Audit Logs `activity` and `system_event` by default; add `policy` and Access Transparency); no sink to manage |
| **Splunk** | Organization aggregated sink → Pub/Sub topic → Dataflow **Pub/Sub to Splunk** template → Splunk HTTP Event Collector (HEC) |
| Other SIEM pulling data | Aggregated sink → Pub/Sub pull subscription |
| Batch or archive ingestion | Sink → Cloud Storage bucket (hourly files) |

Splunk architecture details: HEC token in **Secret Manager**; a dead-letter topic plus a replay pipeline; private worker IPs with Cloud NAT and Private Google Access; a custom worker service account. The push model (Dataflow) avoids the service account key that the pull model (Splunk Add-on) needs.

> **Exam trap.** A Pub/Sub topic with a message storage policy (in-transit location restriction) is not a supported sink destination and loses logs. And a Cloud Storage sink is not near real time: use Pub/Sub for streaming to a SIEM.

<!-- section: security-command-center | objectives: 4.2.8 -->
## Security Command Center

| Tier | Activation | Content |
| --- | --- | --- |
| Standard | Organization, no charge | Basic posture management (Security Health Analytics core detectors), Security Essentials compliance framework |
| Premium | Project or organization; pay-as-you-go or subscription | All Security Health Analytics detectors and custom modules, Event Threat Detection, Container Threat Detection, VM Threat Detection, Cloud Run Threat Detection, Web Security Scanner, attack path simulation, toxic combinations, compliance monitoring and audit |
| Enterprise | Deprecated: shuts down on May 21, 2027, organizations move to Premium | Never the answer |

Security Health Analytics isn't available in organizations where the Standard or Premium tier is **newly activated**: they scan for misconfigurations with **Compliance Manager** (Standard: Security Essentials framework and Vulnerability Assessment for Google Cloud). SHA answers fit organizations that already use it.

| Service | Detects |
| --- | --- |
| Security Health Analytics | Misconfigurations: public buckets, open firewall rules, user-managed keys, missing logging, location violations |
| Event Threat Detection | Threats in logs: malware and cryptomining domains or IPs (also from VPC Flow Logs, firewall rules logs and Cloud NAT logs), anomalous IAM grants, BigQuery and Cloud SQL exfiltration, SSH brute force; some rules need Data Access logs |
| Container Threat Detection | Runtime attacks in GKE nodes (reverse shells, added binaries) |
| VM Threat Detection | Cryptomining and kernel rootkits from the hypervisor, no agent |
| Web Security Scanner | XSS, mixed content, outdated libraries in public web apps |

Operations:

- **Notifications**: a NotificationConfig streams findings matching a filter to Pub/Sub, then Cloud Run functions or a SOAR remediate. Continuous exports to Pub/Sub, BigQuery and Cloud Logging are the console equivalent. A BigQuery export (`gcloud scc bqexports create`, up to 500 per organization) appends each new or updated finding as a row (duplicates possible); existing findings are exported only when they are next updated.
- **Mute rules** hide expected findings (for example a deliberately public website bucket); muted findings are still generated and still count in compliance. Prefer dynamic mute rules, which can expire.
- **Roles**: `roles/securitycenter.adminViewer` (read everything; organization level to see all), `roles/securitycenter.findingsViewer` at folder or project level for a team, `roles/securitycenter.findingsEditor` to change finding state, `roles/securitycenter.admin` to configure.

```bash
gcloud scc notifications create high-findings \
  --organization=482917305512 --location=global \
  --pubsub-topic=projects/sec-ops/topics/scc-high \
  --filter='state="ACTIVE" AND severity="HIGH"'
```

> **Exam trap.** Security Health Analytics finds a public bucket; it does not stop the next one. Prevention is an organization policy (`storage.publicAccessPrevention`); detection and response is Security Command Center. Event Threat Detection cannot flag Cloud SQL exfiltration if the database's Data Access logs are off (the over-privileged grant rule on PostgreSQL also needs pgAudit); BigQuery Data Access logs are on by default.

<!-- section: incident-response | objectives: 4.2.3 -->
## Responding to and remediating incidents

| Phase | Google Cloud actions |
| --- | --- |
| Detect | Security Command Center findings, Cloud IDS and Cloud NGFW threat logs, log-based alerts, Google SecOps detections |
| Triage | Finding details, Observability Analytics queries on audit and flow logs, Cloud Asset Inventory history |
| Contain | Add a network tag with a high-priority deny firewall rule to isolate the VM; disable the compromised service account or delete its keys; remove IAM bindings; tighten VPC Service Controls |
| Preserve evidence | Snapshot the disks before changes; copy logs to a locked bucket in a forensics project |
| Eradicate and recover | Rebuild from a hardened image rather than cleaning in place; rotate secrets in Secret Manager and keys |
| Automate | NotificationConfig → Pub/Sub → Cloud Run functions, or SecOps SOAR playbooks |

> **Exam tip.** When the scenario says "preserve evidence for an investigation", snapshot and isolate before you stop or delete the VM: deleting destroys memory and disk evidence, and stopping loses memory.

<!-- section: key-points -->
## Key points

- VPC Flow Logs: sampled, subnet to organization; firewall rules logging: per rule, TCP and UDP, implied rules never logged.
- Packet Mirroring copies full packets to an internal passthrough load balancer collector in the same region; Cloud IDS detects on mirrored traffic and never blocks; Cloud NGFW Enterprise blocks.
- Admin Activity, System Event: always on, `_Required`, 400 days; Data Access off by default (except BigQuery), enabled in `auditConfigs`, union across the hierarchy.
- `_Required` sink and bucket cannot be changed; `_Default` can. Aggregated sinks need `--include-children`; intercepting sinks only target a project.
- Grant the sink writer identity the destination role; Private Logs Viewer for Data Access logs; log views and field-level access for least privilege; locked buckets for tamper-proof retention.
- SIEM: SecOps direct ingestion; Splunk through Pub/Sub and the Dataflow template.
- Security Command Center Premium for threat detection and compliance; Standard is free and basic; Enterprise is deprecated. Notifications to Pub/Sub drive automated response; mute rules hide, never delete.
