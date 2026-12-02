A SOC on Google's platforms combines three products: Google Security Operations (SecOps) SIEM to collect, normalize, search and detect; SecOps SOAR to automate response; Security Command Center (SCC) to find misconfigurations and threats in Google Cloud; and Google Threat Intelligence (GTI) to tell you which indicators and techniques matter. The exam asks you to choose which telemetry to bring in first, which tool should own a detection, how to extend the platform with Content Hub, how to search the data, and how to judge and use threat intelligence.

<!-- section: telemetry-priorities | objectives: 1.1.1 -->
## Prioritizing telemetry sources

Bring in telemetry in the order of the threats you must detect, not in the order of what is easy to connect. Start from the assets that matter (identities, production projects, endpoints with sensitive data), list the attacker techniques you must cover, then check which sources those detections need.

| Source | What it tells you | Typical detections |
| --- | --- | --- |
| **Identity provider** (Cloud Identity, Okta, Microsoft Entra ID) | Sign-ins, MFA, group changes | Credential stuffing, impossible travel, privilege grants |
| **Cloud Audit Logs** (through Cloud Logging) | Who changed what in Google Cloud; with Data Access logs, who read data | IAM policy changes, service account key creation, logging disabled |
| **SCC findings** | Misconfigurations, vulnerabilities, threats and toxic combinations already analyzed by Google | Public buckets, cryptomining, anomalous IAM grants, exposed high-value resources |
| **Network logs** (VPC Flow Logs, Cloud DNS, Cloud NAT, firewall) | Connections and name resolution | Command-and-control, exfiltration volume, newly seen domains |
| **Endpoint** (EDR, Windows Event logs, Sysmon) | Processes, command lines, logons on hosts | Lateral movement, suspicious PowerShell, persistence |
| **Chrome Enterprise** (browser reporting events) | Downloads, visits to unsafe sites, password reuse, extension installs on managed browsers | Phishing clicks, malware downloads, risky extensions |

Rules of thumb the exam uses:

- **Coverage before volume.** A source that closes a gap in a high-risk technique beats a noisy duplicate source.
- **Findings before raw logs for Google Cloud posture.** SCC already turns asset metadata and logs into findings; ingest the findings (and Cloud Asset metadata for context) rather than rebuilding misconfiguration detection from raw logs.
- **Data Access audit logs are off by default** for most Google Cloud services (BigQuery is the exception). A detection of data reads on Cloud Storage or Cloud SQL needs them enabled first.
- **Chrome Enterprise** reporting needs managed browsers (Chrome Enterprise Core or Premium) and the reporting connector to SecOps; unmanaged browsers send nothing.

> **Exam trap.** GTI is not a log source that detects anything by itself. "Detect connections to known command-and-control servers" needs network or DNS telemetry in SecOps **and** threat intelligence to match against it. Ingesting more indicators without the matching telemetry adds no coverage.

<!-- section: content-hub | objectives: 1.1.2 -->
## Content Hub: prebuilt integrations and content

Content Hub (formerly the SOAR Marketplace) is the catalog of prebuilt content for SecOps. Its page for the unified SecOps platform is covered by **Pre-GA** terms: the exam guide names it, so know what it holds, but let the integration and how a playbook uses it decide an answer, not a Content Hub-only capability.

| Content | Use |
| --- | --- |
| **Response integrations** | Connectors and actions for third-party tools (EDR, email, ticketing, firewalls, GTI) used by playbooks and manual actions |
| **Content packs** | Bundles for a use case: ingestion feeds, curated detections, dashboards and related response content; Google recommends them instead of the legacy SOAR use cases |
| **Playbooks and blocks** | Ready-made response workflows; a block is a reusable nested playbook |
| **Power Ups** | Utility actions for playbooks (data manipulation, functions) |

Content comes from four sources: **Google** (developed and verified by Google), **Partner** and **Community** (validated by automated checks; partners publish support contacts) and **Custom** (private to your instance, not verified by Google).

Integrating and maintaining an integration:

1. **Install** it from Content Hub, then **Configure** an instance: credentials (API key, service account), the environment it serves, and **Test** the connection.
2. Use a **shared instance** when every environment uses the same tool; configure one instance per environment when a managed service provider or business unit has its own tenant of the tool.
3. Reach tools inside a private network through a **remote agent** installed in that network rather than opening the tool to the internet.
4. **Keep it current**: review the release notes of each new version, test it, and roll back to the previous version if an update breaks a playbook.

Permissions: after SOAR is migrated to Google Cloud IAM, viewing Content Hub needs read permissions and installing content needs write permissions on the SecOps project; before migration, the SOAR permission groups (Marketplace, Response Integrations) control it.

> **Exam tip.** "Enrich every phishing alert with the sender's reputation and quarantine the message, with the least development effort" is an installed Content Hub integration used in a playbook, not a custom script calling the vendor's API.

<!-- section: complementary-tools | objectives: 1.1.3 -->
## Choosing the tool that owns a detection

Several tools can detect the same activity. Each one is the right owner for a different requirement:

| Tool | Strength | Limits | Choose it when |
| --- | --- | --- | --- |
| **Cloud Logging log-based alerts** (Cloud Monitoring) | Simple, near real time, no SIEM needed | One log query at a time; no correlation across sources, no entity context | A single condition on Google Cloud logs must page an on-call team (for example, a change to a sink or an audit configuration) |
| **SCC built-in detectors** (Security Health Analytics or Compliance Manager, Event Threat Detection, Container, Cloud Run and VM Threat Detection) | Managed by Google, updated without your work, cover Google Cloud runtimes from logs, kernels and hypervisor | Google Cloud only; you tune with mute rules, you don't change detector logic | Threats and misconfigurations inside Google Cloud with the least operational overhead |
| **SecOps curated detections** | Google-maintained YARA-L rule sets per category (cloud threats, Windows, Applied Threat Intelligence) | Need the documented log types to be ingested and parsed | Broad coverage without writing rules |
| **SecOps custom YARA-L rules** | Correlation across sources and over time, entity and threat intelligence joins, outcome variables and risk scores | You write, test and maintain them | A detection specific to your environment, or spanning cloud, identity and endpoint data |

Most threat detectors (Event Threat Detection, Container Threat Detection, VM Threat Detection, Cloud Run Threat Detection, Web Security Scanner, attack paths and toxic combinations) need **SCC Premium**. In organizations where SCC is newly activated, misconfiguration scanning is done by **Compliance Manager** rather than Security Health Analytics. The Enterprise tier is deprecated and is never the answer.

The common design: SCC detects in Google Cloud, SecOps ingests its findings and correlates them with identity, endpoint and network data, SOAR responds.

> **Exam trap.** Don't rebuild an SCC detector as a custom YARA-L rule "to have it in the SIEM". Ingest the SCC findings into SecOps instead: you keep Google's maintained logic and still correlate in SecOps.

<!-- section: coverage-gaps | objectives: 1.1.4 -->
## Finding gaps in detection coverage

Evaluate the tools you have against the threats you must cover:

1. **Map detections to MITRE ATT&CK.** List the techniques covered by enabled curated rule sets, custom rules and SCC detectors; uncovered techniques relevant to your threat profile are gaps.
2. **Check data prerequisites.** Each curated rule set documents the log types it needs. A rule set enabled without its data produces no detections and looks like coverage that doesn't exist.
3. **Check parsing quality.** A source ingested but parsed as a generic event, or missing the UDM fields a rule uses, is a gap. Compare a raw log with its UDM output.
4. **Check ingestion health.** A source that has gone silent removes coverage without any error; monitor ingestion volume per log type and alert on silence.
5. **Test.** Simulate the technique and confirm a detection appears.

| Symptom | Likely gap | Action |
| --- | --- | --- |
| Rule set enabled, zero detections in months | Required log type not ingested or not parsed | Ingest the source; check the parser |
| Detections on Windows hosts but none on Linux | Missing endpoint source | Add auditd or EDR telemetry |
| SCC shows threats in some projects only | SCC Premium activated on a few projects | Activate Premium at the organization level |

<!-- section: ai-automation | objectives: 1.1.5 -->
## AI and automation in detection and response

| Need | Capability |
| --- | --- |
| Analysts who don't know UDM syntax must search | Gemini in SecOps: natural-language questions turned into UDM searches, which the analyst reviews and runs |
| Summarize a case for a shift handover | Gemini case summaries in SOAR |
| Draft a rule from a description | Gemini rule generation, always reviewed and tested before enabling |
| Repeat the same enrichment, containment or notification | SOAR playbooks with Content Hub integrations |
| Pre-triage alerts and gather evidence | The Triage and Investigation Agent (chapters 32, 51 and 52) |
| Act on every new SCC finding in Google Cloud | SCC notifications or continuous export to Pub/Sub, then a SOAR playbook or a Cloud Run function |

Automate a step when it is frequent, well defined and low risk to run without a human (enrichment, ticket creation, notifications). Keep a manual approval for disruptive actions (isolating a production host, disabling an executive's account).

> **Exam trap.** AI output is a starting point. An option that enables a Gemini-generated rule directly in production, without testing it against historical data, ignores the false-positive requirement.

<!-- section: udm-stats-search | objectives: 1.1.6 -->
## UDM search and stats search

**UDM search** queries normalized events (and entity data) with UDM field names. Strings are quoted, `nocase` makes a comparison case-insensitive, regular expressions go between slashes, and `AND`, `OR`, `NOT` combine conditions.

```text
metadata.event_type = "USER_LOGIN"
AND security_result.action = "BLOCK"
AND target.user.userid = "j.morel" nocase
```

```text
metadata.event_type = "NETWORK_DNS"
AND network.dns.questions.name = /\.top$/
```

A **raw log search** looks for a string in the original logs; use it when the data is not parsed or the field isn't mapped.

A **stats search** aggregates the events a filter selects. Its sections come in this order: the filter, `match` (the grouping fields, optional), `outcome` (aggregations), `dedup` (optional), `order` (`asc` by default) and `limit` (optional).

```text
metadata.event_type = "USER_LOGIN"
AND security_result.action = "BLOCK"
match:
  principal.ip
outcome:
  $failed = count(metadata.id)
  $users = count_distinct(target.user.userid)
order:
  $users desc
limit:
  20
```

Aggregation functions include `count`, `count_distinct`, `sum`, `avg`, `min`, `max`, `stddev`, `array`, `array_distinct`, `earliest` and `latest`. To group by time, add `by` (or `over every`) and a granularity to the match fields: `match: target.user.userid by day`. Granularities are minute, hour, day, week and month. Stats results include only events that have finished ingestion processing, so the last few minutes may be missing.

| Question | Tool |
| --- | --- |
| "Show me the events of this user yesterday" | UDM search |
| "Which IPs failed logins for the most distinct users?" | Stats search |
| "Find this string; the log type isn't parsed" | Raw log search |
| "Alert whenever this happens again" | A YARA-L rule, not a search |

> **Exam trap.** A UDM search with a `match` section and `outcome` variables is a stats search, not a detection rule: it runs once and alerts no one. The syntax looks like YARA-L because it is the same language.

<!-- section: ioc-ttp-evaluation | objectives: 1.1.7 -->
## Evaluating surfaced IOCs and TTPs

Not every indicator match deserves an alert. Judge an IOC on:

| Criterion | Question |
| --- | --- |
| **GTI score and verdict** | GTI scores domains, IPs, file hashes and URLs from 0 to 100 (potential impact if detected) and gives a verdict. Is it malicious, or only suspicious? |
| **Severity and attribution** | Is it tied to a known actor or malware family relevant to your sector? |
| **Freshness** | Was it seen recently? IP addresses and domains are reassigned; old network indicators decay fast, file hashes last longer |
| **Prevalence and context** | Is the IP a shared CDN or cloud address? Does the hit come from inbound scanning or outbound traffic from your host? |
| **Active breach context** | Was it seen in an active incident investigated by Mandiant? |

Applied Threat Intelligence (ATI) uses these features (GTI verdict and severity, active incident response, prevalence, attribution, blocked, network direction) to prioritize IOC matches: **Active breach** (seen in Mandiant investigations, malicious and high severity), **High** (tied to an actor or malware, outbound network matches only), **Medium** (malicious and high severity, recommended in non-alerting mode because of volume), plus a model for inbound IP addresses that authenticate to your infrastructure. The ATI curated prioritization rule pack needs the Enterprise Plus licence.

TTPs are judged differently: a technique used by an actor that targets your sector deserves a behavioral detection, which survives infrastructure changes; hash and IP matches are cheap to evade.

> **Exam trap.** An IOC match on inbound traffic to a public web server is usually internet scanning. ATI's High and Medium models match network indicators on outbound traffic only, for this reason.

<!-- section: integrate-gti | objectives: 1.1.8 -->
## Integrating GTI indicators and TTPs

| Use case | Integration |
| --- | --- |
| Match current indicators against all telemetry without writing rules | Ingest the **GTI_IOC** feed and enable ATI curated detections; review hits on the IOC Matches page |
| Replace the Mandiant IOC feeds | Move to GTI_IOC: the Mandiant active breach, fusion and open source feeds are deprecated and removed on March 18, 2027 |
| Enrich an alert's IPs, domains and hashes during triage | The GTI integration from Content Hub in a SOAR playbook |
| Detect an actor's behavior | Custom YARA-L rules written from the actor's TTPs in GTI reports, mapped to ATT&CK |
| Alert on indicators from your own sector partners | Ingest them as entity data into the Entity Context Graph and join them in rules (chapter 22) |
| Monitor mentions of your brand, domains or leaked credentials | Digital Threat Monitoring in GTI (chapter 22) |

Indicators enter SecOps as **entity data** in the Entity Context Graph: rules join events to them, and their context (verdict, severity, actor) can drive the rule's risk score. A detection rule that compares events with a static list copied from a report goes stale; one that joins the graph follows the feed.

> **Exam tip.** "Most current indicators, least maintenance" points to the GTI_IOC feed with curated detections, not to a reference list updated by hand from PDF reports.

<!-- section: key-points -->
## Key points

- Prioritize telemetry by threat coverage: identity, Cloud Audit Logs, SCC findings, network, endpoint, Chrome Enterprise; GTI enriches, it doesn't detect alone.
- Content Hub provides integrations, content packs, playbooks and Power Ups; configure and test an instance per tool, use remote agents for private tools, roll back a broken update.
- Log-based alerts for one simple Google Cloud condition; SCC Premium detectors for Google Cloud threats with no rule work; curated detections for broad coverage; custom YARA-L for cross-source correlation.
- Measure coverage with ATT&CK, data prerequisites, parsing quality, ingestion health and tests.
- UDM search finds events; stats search aggregates with `match`, `outcome`, `order` and `limit`; raw log search finds unparsed strings; only rules alert.
- Judge IOCs on GTI score and verdict, freshness, prevalence and direction; ATI prioritizes matches (Active breach, High, Medium); TTP-based rules outlast indicators.
- Use GTI_IOC (Mandiant IOC feeds removed March 18, 2027), ATI curated detections, the GTI SOAR integration and entity joins in rules.
