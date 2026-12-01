Rules that fire on a single bad event are only half of detection engineering. The other half is knowing **which entities are accumulating risk**, **which cloud-native detectors are switched on and where their findings go**, **which posture drifts deserve an alert**, and **which ATT&CK techniques you cannot see at all**. This chapter covers Google SecOps Risk Analytics and the UEBA curated detections, Compliance Manager and posture-driven rules, the Security Command Center (SCC) threat detectors and scanners, how SCC findings reach Google SecOps, and the MITRE ATT&CK matrix in SecOps.

<!-- section: risk-analytics | objectives: 4.1.5 -->
## Risk Analytics and anomalous behavior

**Risk Analytics** identifies unusual behavior and the risk that users and assets pose. It is available with the SecOps **Enterprise** and **Enterprise Plus** licenses, or as an add-on to a SIEM standalone license. With data RBAC, only users with **global scope** can use it.

How the entity risk score is built:

| Element | Value or rule |
| --- | --- |
| Base entity risk score | Highest detection risk score + (weighting × sum of the other detection risk scores) |
| Weighting | 0 to 1, default **0.2** (1 applies no damping: the other scores add up in full) |
| Normalized risk score | Min-max normalized across entities, **1 to 1000**; entities with zero risk are excluded |
| Default detection risk score | **15** when a rule sets none; an alert defaults to **40** |
| Closed alert coefficient | 0 to 1, default 1 (lower it so that closed alerts weigh less) |
| Entities scored | Users and assets resolved from `principal`, `src`, `target`, `about` through aliasing; not `RESOURCE` or `GROUP` |
| Trend | Normalized trend and base change versus the previous risk window |

Settings changes apply only to new detections and can take up to 30 minutes. A **short risk window** surfaces bursts (brute force); a **long window** surfaces slow, persistent activity.

The **Risk Analytics dashboard** has two views: **Behavioral Analytics** (entities ranked by SecOps entity risk scores) and **Watchlist** (entities you track from your own enterprise risk calculations, for example departing employees or privileged accounts).

**Feeding risk from your own rules.** Every YARA-L rule can set the reserved outcome variable `$risk_score`; the detection then contributes that value to the entity. The outcome variable `risk_entity_to_score` chooses which entity receives it. You can also write **entity risk score rules** that alert when an entity's score crosses a threshold within a 24-hour or 7-day window (86,400 or 604,800 seconds); such rules set their own outcome risk score to 0 so they do not feed back into the score they read.

```text
rule high_risk_user_7d {
  meta:
    author = "soc-detection"
    severity = "High"
  events:
    $e.graph.metadata.entity_type = "USER"
    $e.graph.risk_score.risk_window_size.seconds = 604800
    $e.graph.risk_score.normalized_risk_score > 700
    $e.graph.entity.user.userid = $user
  match:
    $user over 1h
  outcome:
    $risk_score = 0
  condition:
    $e
}
```

**UEBA curated detections** (category *Risk Analytics for UEBA*) compare recent activity with historical usage:

| Rule set group | Examples | Typical log types |
| --- | --- | --- |
| Authentication | New Login by User to Device; Anomalous Authentication Events by User; Failed Authentications by User or by Device | `AZURE_AD_AUDIT`, `WINEVTLOG` |
| Network traffic analysis | Anomalous Inbound, Outbound or Total Bytes by Device or User; Brute Force then Successful Login by User | Firewalls, web proxies, EDR (`ZSCALER_WEBPROXY`, `CS_EDR`...) |
| Peer group-based | Anomalous or Excessive Logins (or Suspicious Actions) for a Newly Created User | `AZURE_AD_AUDIT`, `WINEVTLOG` |
| Suspicious actions | Excessive Account Creation by Device; Excessive Alerts by User | `WINEVTLOG`, EDR |
| Data loss prevention | Anomalous or Excessive Processes with Data Exfiltration Capabilities | EDR |

> **Exam trap.** Risk score is not severity. Severity describes one detection; the entity risk score aggregates many detections on the same user or host over a window. "Alert only when a user accumulates many low-severity detections" is a risk-based rule on the entity risk score, not a lower severity threshold on each rule.

> **Exam tip.** UEBA rules need the right telemetry and resolvable identities. If the scenario says the rules never fire, first check that the required log types are ingested and that aliasing maps events to the same user or asset.

<!-- section: posture-ai-risk-rules | objectives: 4.1.6 -->
## Detecting posture, AI infrastructure and risk profile changes

Posture drift is detected in two complementary places.

**Compliance Manager (SCC).** Vocabulary the exam uses:

| Concept | Meaning |
| --- | --- |
| Rule | A technical check: organization policy, IAM policy, cloud setting or CEL-based detection logic |
| Cloud control | A set of rules plus remediation guidance and finding severity; built-in or custom |
| Regulatory control | A requirement of a standard; mapped many-to-many to cloud controls |
| Framework | Cloud controls + regulatory controls (NIST SP 800-53, ISO 27001, PCI DSS 4.0, CIS benchmarks...); built-in, customized or your own |
| Framework deployment | A framework bound to an organization, folder or project |

- Detective controls report violations as **findings**; nothing is remediated automatically.
- Batch scans: every **16 hours** on Premium, **38 hours** on Standard (the same page also warns of up to 96 hours of initial latency on Standard); **near-real-time** scans on configuration change are **Premium only**. The first scan starts about an hour after activation and can take up to 48 hours.
- Standard gets only the **Security Essentials** framework; Premium gets all built-in frameworks and audits (evidence collection).
- AI infrastructure: the built-in frameworks **Google Recommended AI Essentials - Gemini Enterprise Agent Platform** and **NIST AI 600-1 Privacy Controls** (Premium) check the posture of AI workloads.
- Compliance Manager cannot be disabled once enabled; it can duplicate Security Health Analytics findings for the same setting (mute or disable one side).

**Google SecOps rules on posture and risk changes.** Once SCC findings and Cloud Audit Logs are ingested, YARA-L rules can turn posture events into detections that matter to the SOC:

- A new posture violation or misconfiguration on a resource tagged as production or as an AI workload (join the finding with asset context).
- A change that weakens a control: an organization policy removed, a VPC Service Controls perimeter edited, a log sink deleted, Data Access audit logs turned off (`SetIamPolicy` with `auditConfigs`).
- A risk profile change: an entity whose risk score jumps (entity risk score rule above), a service account suddenly granted owner-level roles, a model endpoint made public.

> **Exam trap.** Compliance Manager detects and reports; it does not block. "Prevent the change" is an organization policy constraint (a preventive control); "alert the SOC within minutes when the setting drifts" is a SecOps rule on the audit log or a near-real-time Premium scan.

<!-- section: scc-runtime-to-secops | objectives: 4.1.7 -->
## Sending SCC scanner and runtime findings to Google SecOps

**Web Security Scanner** finds web application vulnerabilities (cross-site scripting, mixed content, outdated or vulnerable libraries, cleartext passwords) in App Engine, GKE and Compute Engine applications. It is available on Standard-legacy and Premium (and the deprecated Enterprise tier), not on the new Standard tier. Managed scans on Premium discover and scan public endpoints automatically; custom scans target a starting URL you define, with authentication and a schedule. Scan only test or staging deployments if the scanner may submit forms that change data.

**Path to SecOps** (direct ingestion, no sink to manage):

1. In the SecOps ingestion settings for Google Cloud, link the organization (Chronicle Service Admin `roles/chroniclesm.admin` to configure).
2. Turn on **Security Command Center Premium findings** next to Cloud Logging and Cloud Asset Metadata (asset metadata needs `roles/securitycenter.adminEditor`).
3. Findings arrive with log types by finding class: `GCP_SECURITYCENTER_VULNERABILITY` (Web Security Scanner and other vulnerabilities), `GCP_SECURITYCENTER_THREAT`, `GCP_SECURITYCENTER_MISCONFIGURATION`, `GCP_SECURITYCENTER_OBSERVATION`, `GCP_SECURITYCENTER_POSTURE_VIOLATION`, `GCP_SECURITYCENTER_TOXIC_COMBINATION` and others.
4. Write or enable rules on those log types, and let findings enrich cases (SOAR Security Command Center integration).

Collection through direct ingestion starts when it is configured: earlier logs are not backfilled. If you need filtering beyond the supported filters, asset namespaces or labels, route data through a Cloud Storage sink and a Cloud Storage v2 feed instead.

> **Exam tip.** "Run-time vulnerabilities in SecOps with the least operational overhead" means enabling SCC findings in SecOps direct ingestion, not building a Pub/Sub notification, a Cloud Run function and a webhook feed.

<!-- section: scc-threat-detectors | objectives: 4.1.10 -->
## Configuring SCC threat detectors

All four threat detection services need **SCC Premium** (Enterprise is deprecated and shuts down on 2027-05-21).

| Detector | Source of signal | Detects | Configuration notes |
| --- | --- | --- | --- |
| **Event Threat Detection (ETD)** | Cloud Logging stream (audit logs, VPC Flow Logs, DNS, firewall, Cloud NAT logs) | Malware and cryptomining domains or IPs, anomalous IAM grants, data exfiltration from BigQuery and Cloud SQL, brute-force SSH, Cloud Run control plane attacks | Modules per rule; **custom modules** from templates (for example a configurable bad IP or bad domain list); some rules need Data Access logs enabled |
| **Container Threat Detection** | Kernel-level instrumentation of GKE nodes | Added binaries or libraries, reverse shells, malicious scripts, container escape | Clusters only; Inherit at folder or project behaves as Disable |
| **Cloud Run Threat Detection** | Runtime watcher (services, jobs, worker pools) + control plane detectors through ETD | Malicious binaries, reverse shells, malicious Bash and Python (NLP), cryptomining | Runtime detectors need the **second-generation** execution environment; after enabling, first-generation revisions can no longer be created; Inherit behaves as Disable |
| **VM Threat Detection** | Hypervisor-level memory scanning, no agent | Cryptomining software, kernel-mode rootkits, malware in memory | Nothing to install in the guest |

Enablement: SCC **Settings** → service → **Manage settings** → **Service enablement**, per organization, folder or project, with **Enable**, **Disable** or **Inherit** (children inherit by default). The **Modules** tab enables individual detectors. Some Cloud Run runtime detectors are off by default (for example *Find Google Cloud Credentials* and *Launch Remote File Copy Tools in Container*); control plane detectors are on by default.

> **Exam trap.** ETD sees only what is logged. "ETD missed exfiltration from Cloud SQL" usually means Data Access audit logs were not enabled for the service, not that the detector is broken. Container Threat Detection and Cloud Run Threat Detection must be enabled explicitly at a level that is not Inherit.

> **Exam tip.** A Cloud Run service still on the first-generation execution environment gets control plane detections only; redeploy a revision on the second-generation (or default) environment to get runtime detections.

<!-- section: mitre-coverage | objectives: 4.1.11 -->
## Analyzing detection coverage with MITRE ATT&CK

SecOps SIEM shows coverage in **Detection → Rules & Detections → MITRE ATT&CK Matrix**: tactics are columns, techniques are cards colored by coverage depth, with sub-technique indicators.

- Coverage comes from rules **mapped to techniques**. Curated rules are mapped by Google; map a custom rule with the `technique` key in its `meta` section, one ID or a comma-separated list.

```text
meta:
  author = "soc-detection"
  technique = "T1548,T1134.001"
```

- Filter by **rule type**, **live status** and **alerting status**: a rule that is not live does not provide coverage, and a live rule with alerting off detects without alerting.
- A card with no rules but a log type count ("7 log types") is a **detection opportunity**: you have the data but no rule. The technique panel lists log sources that sent data in the past **30 days** matched to the technique's ATT&CK data sources; custom log types are not shown.
- Search by technique name or ID, or **Search by** rule name, log type or MITRE data source.
- **Export** produces a JSON layer for the ATT&CK Navigator (share with red team or management).
- Reconnaissance and Resource Development appear only when the `PRE` platform is selected in preferences.

How to close a gap, in order: confirm the data source exists (otherwise onboard telemetry first), enable the matching curated rule set, then write a custom rule mapped to the technique, test it with a retrohunt, and set it live with alerting once false positives are acceptable.

> **Exam trap.** A technique with no coverage and no log types cannot be fixed by writing a rule: you must ingest a data source that observes it. A technique with log types but no rules is the cheapest gap to close.

<!-- section: key-points -->
## Key points

- Entity risk = highest detection score + 0.2 × the others by default, normalized 1–1000; rules feed it with `$risk_score`; entity risk score rules use 24-hour or 7-day windows and set their own score to 0.
- Risk Analytics needs Enterprise, Enterprise Plus or the add-on, and global scope under data RBAC; Watchlist ranks your own high-risk entities.
- Compliance Manager: frameworks of cloud controls, detective only, 16-hour scans on Premium, near-real-time on change (Premium), AI Essentials framework for Gemini Enterprise Agent Platform.
- Web Security Scanner and other SCC findings reach SecOps through direct ingestion (SCC Premium findings toggle), as `GCP_SECURITYCENTER_*` log types.
- ETD reads logs, Container Threat Detection reads GKE nodes, Cloud Run Threat Detection needs second-generation runtime, VM Threat Detection scans memory from the hypervisor; all Premium.
- The MITRE ATT&CK Matrix counts live rules mapped by `technique` metadata; log types without rules are detection opportunities; export to Navigator as JSON.
