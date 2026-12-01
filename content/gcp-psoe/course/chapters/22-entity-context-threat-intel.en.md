Detections and hunts are only as good as the context around each event. Google Security Operations (Google SecOps) separates **events** (what happened) from **entities** (who and what things are), links the identifiers of one user or one host through **aliasing**, and stores context and threat intelligence in the **Entity Context Graph (ECG)**. Exam questions in this area ask which log source is event or entity data, why an enrichment did not happen, how to make your own indicators of compromise (IOCs) usable by rules, and which Google Threat Intelligence (GTI) capability answers a given need.

<!-- section: relevant-threat-intel | objectives: 2.2.1 -->
## Identifying relevant threat intelligence

Threat intelligence is relevant when it can change a decision in **your** environment. A feed of millions of indicators that never match your telemetry only adds cost and noise. Judge intelligence with these questions:

| Question | What to check | Where in Google SecOps or GTI |
| --- | --- | --- |
| Does it match my telemetry? | The IOC type exists in my logs (DNS for domains, proxy for URLs, EDR for hashes, firewall for IPs) | IoC matches page, UDM search on the indicator |
| Is it still active? | The indicator's validity interval (`metadata.interval`) covers the event time | Entity record of the IOC |
| Is it trustworthy? | Confidence and severity of the indicator, source reputation | `metadata.threat.confidence`, `metadata.threat.severity` |
| Does it target organizations like mine? | Industry and region of the campaign, actor motivation | GTI threat actor and campaign pages, Google Insights prevalence by vertical and region |
| Is it actionable for detection? | Behaviors (TTPs) that a rule can express, not only atomic IOCs | GTI reports, Emerging Threats Center campaigns |

Google-curated intelligence reaches your tenant in several ways:

- **Global context** in the ECG: GTI data, Safe Browsing threat lists, WHOIS, Tor exit nodes. You do not ingest it; you join it in rules and searches with `graph.metadata.source_type = "GLOBAL_CONTEXT"`.
- **Applied Threat Intelligence (ATI)** curated detections, which match GTI indicators against your events and prioritize the matches.
- The **Emerging Threats Center**, which shows GTI campaigns, whether their IOCs match your environment and which rules cover them (Enterprise Plus license only).

Atomic indicators (IP addresses, domains, hashes) age quickly; behaviors (a process chain, a sequence of API calls) survive infrastructure changes. Prioritize intelligence that you can turn into a rule over a long list of IOCs.

> **Exam trap.** "Ingest every available feed" is rarely the right answer. When the requirement is relevance or lower noise, choose intelligence that matches your telemetry, your industry and your attack surface, with confidence and expiry metadata.

<!-- section: event-vs-entity | objectives: 2.2.2 -->
## Event data versus entity data

Google SecOps has two data models, both expressed in the Unified Data Model (UDM):

| | Event data | Entity data (context) |
| --- | --- | --- |
| Meaning | Something happened at a point in time | Facts about a user, asset, resource, group, IP, domain or file |
| Time | `metadata.event_timestamp` | Validity interval `metadata.interval` (start and end time) |
| Examples | Cloud Audit Logs (`GCP_CLOUDAUDIT`), Okta System Log (`OKTA`), EDR process launches, DNS, VPC Flow Logs | Okta user context (`OKTA_USER_CONTEXT`), Microsoft Entra ID context (`AZURE_AD_CONTEXT`), CMDB and asset inventory, vulnerability scans, IOC feeds |
| Used for | Detection triggers, UDM search, timelines | Enrichment, joins in rules, filtering expected activity, risk scoring |
| Rule field prefix | `$e.` (default source `udm`) | `$x.graph.` |

The same product often produces both: an identity provider sends **sign-in events** (event data) and a **user directory export** with title, department, manager and group membership (entity data). Cloud Audit Logs are always event data: they record who called which API, when. Cloud Asset Inventory describes what resources exist and how they are configured: entity data.

The ECG holds three kinds of context:

| `source_type` | Origin | Examples |
| --- | --- | --- |
| `ENTITY_CONTEXT` | Ingested by you | Identity providers, CMDB, Microsoft Intune or JAMF inventory, your own IOC feeds |
| `DERIVED_CONTEXT` | Computed by Google SecOps from your events | Prevalence, first-seen and last-seen times |
| `GLOBAL_CONTEXT` | Provided by Google | GTI, Safe Browsing, WHOIS |

Rules about entity data that the exam tests:

- An entity record matches an event only if the event time falls inside the entity's validity interval. The detection engine enforces this implicitly.
- The ECG builds entity context with a **five-day look-back**. Ingest context sources at least once a day; with less frequent snapshots, live rules still work but retrohunts can miss context.
- **Prevalence** statistics take about 36 hours to be calculated and are not computed retroactively for data ingested before.
- **Safe Browsing** context is timeless and usable only in rules; a retrohunt can therefore produce detections that a live rule did not. **Tor exit nodes** are global context with `graph.metadata.threat.threat_feed_name = "Tor Exit Nodes"` and the IPs in `graph.entity.artifact.ip`.
- Joins with entity context: at most two per rule, one in search and dashboards.
- A rule cannot be driven by entity data alone: a multi-event rule must include at least one UDM event. Entity context also cannot be the pivot of a sliding window.

> **Exam trap.** Sending user directory data as events (for example, a daily CSV parsed as `USER_UNCATEGORIZED` events) does not enrich anything. Context must be ingested with an entity log type (or the Ingestion API entity format) so that it lands in the ECG.

<!-- section: aliasing | objectives: 2.2.3 -->
## Aliasing and enrichment

**Aliasing** keeps track of users and assets over time: it links the different identifiers of the same entity so that an event carrying only one of them can be enriched with the others and with their context. It runs during ingestion; UDM enrichment pipelines work in near real time and re-enrichment pipelines handle late-arriving data. ECG context, prevalence and data tables apply at search time.

Asset aliasing uses three steps:

| Step | Source | Indicators linked |
| --- | --- | --- |
| DHCP aliasing | DHCP events (`network.dhcp.yiaddr`, `network.dhcp.chaddr`, `network.dhcp.client_hostname`) | IP address ↔ MAC ↔ hostname, over time |
| EDR aliasing | EDR events (CrowdStrike `CS_EDR`) | Product-specific asset ID ↔ hostname |
| Asset context aliasing | Asset context entities | Hostname, IP, MAC, software, deployment status |

The ECG merges entity records from several sources into one profile with **merge keys**:

| Entity | Merge-key fields |
| --- | --- |
| User | `entity.user.product_object_id`, `entity.user.userid`, `entity.user.windows_sid`, `entity.user.email_addresses`, `entity.user.employee_id` |
| Asset | `entity.asset.product_object_id`, `entity.asset.hostname`, `entity.asset.asset_id`, `entity.asset.mac` |
| File | `entity.file.md5`, `entity.file.sha1`, `entity.file.sha256` |
| Domain | `entity.domain.domain` |

An IP address is not a merge key. When merged records hold conflicting values for a field, the ECG keeps the value with the **latest start time**. Identical entities ingested more than once are deduplicated (differences in `collected_timestamp`, `creation_timestamp` and `interval` are ignored).

**Evaluating a match.** When an event is not enriched, check in order:

1. Does the event carry an aliasing field in a supported noun (`principal`, `src`, `target`, `about`), for example `principal.user.email_addresses` or `principal.hostname`?
2. Does the entity data carry the **same value in a merge-key field**? An event with `jdoe` in `userid` will not join a context record that only has `jdoe@example.com` in `email_addresses`.
3. Was the context valid at the event time (interval, five-day look-back)?
4. For IP-to-host aliasing: are DHCP logs ingested? Without them, an IP address cannot be tied to the host that held it at that moment.

In the Event Viewer, the **Event Fields** tab marks enriched fields with an **E** icon and unenriched fields with a **U** icon, and lists the source of each enriched value.

Global enrichment adds data that does not depend on your context: file hash metadata from GTI and IP geolocation. Google's geolocation is user-centric and can differ from third-party providers; enrichment blocks can turn default GeoIP enrichment off for specific log types.

> **Exam tip.** If two users or hosts look like different entities in Risk Analytics or in a rule join, the fix is usually in the parser: map the identifier to the field that aliasing uses (for example, the Windows SID to `principal.user.windows_sid`, not to a custom label).

<!-- section: ioc-ingestion | objectives: 2.3.1 -->
## Ingesting GTI and third-party IOCs into the Entity Context Graph

GTI indicators are global context: they are already in the ECG and used by ATI curated detections. Since October 2026, ATI rules match the **`GTI_IOC`** feed; the former Mandiant IOC feeds (`MANDIANT_ACTIVE_BREACH_IOC`, `MANDIANT_FUSION_IOC`, `OPEN_SOURCE_INTEL_IOC`) are deprecated and will be removed on 2027-03-18. Query Google's own entities with `graph.metadata.vendor_name = "Google Threat Intelligence"` and `graph.metadata.product_name = "GTI Feed"`.

Your own or third-party IOCs must be **ingested as entities**:

| Mechanism | Typical use |
| --- | --- |
| Feed (Feed Management) from HTTPS, Cloud Storage or Amazon S3 | Scheduled pull of a CSV, JSON or STIX file |
| Ingestion API (entities in UDM `Entity` format) | Platform that already produces structured indicators |
| Bindplane agent or forwarder | On-premises threat intelligence platform exports |
| Cloud Run functions | TAXII servers, MISP |

Choose the matching IOC log type so that the default parser produces entities: `STIX`, `MISP_IOC`, `CSV_CUSTOM_IOC`, ThreatConnect, Recorded Future, Anomali ThreatStream and others. A generic or wrong log type fails parsing and nothing reaches the ECG. Use a parser extension if a vendor field is not mapped.

An entity works as an IOC only with these fields:

| Field | Value |
| --- | --- |
| `metadata.entity_type` | `IP_ADDRESS`, `DOMAIN_NAME`, `FILE`, `URL` |
| `metadata.source_type` | `ENTITY_CONTEXT` |
| Indicator value | `entity.ip`, `entity.hostname`, `entity.file.sha256`, `entity.url` |
| `metadata.threat` | `threat_feed_name`, `threat_name`, `category`, `severity`, `confidence` |
| `metadata.interval` | `start_time` **and** `end_time` |

Verify and use the indicators:

```text
graph.metadata.source_type = "ENTITY_CONTEXT"
graph.metadata.entity_type = "DOMAIN_NAME"
graph.entity.hostname = "update-cdn-example.com"
```

- Indicators are usually searchable within 2 to 5 minutes. If not, check the data ingestion dashboard for parser drops.
- The **IoC matches** page shows automatic matches: streaming matches in about 5 to 15 minutes, historical matches in 1 to 4 hours.
- Rules join the indicators with events (see the chapter on YARA-L rules); a retrohunt applies them to past events.

> **Exam trap.** An indicator without an end time, or whose interval has expired, is ignored by automatic matching and by time-scoped rules. "The feed is ingested but nothing matches" often means a parser that does not set `metadata.interval`.

<!-- section: gti-capabilities | objectives: 2.3.2 -->
## Using Google Threat Intelligence capabilities

Google Threat Intelligence (formerly VirusTotal and Mandiant threat intelligence) is a separate console and API that complements Google SecOps.

| Need | GTI capability |
| --- | --- |
| Investigate an IOC: verdicts, relationships, actors, campaigns | IOC investigation and search (search modifiers, saved searches, content search) |
| Be notified when a **new** file, URL, domain or IP matching my YARA rule is analyzed | **Livehunt** |
| Find **already analyzed** files matching a YARA rule | **Retrohunt** (job launched from the hunting editor) |
| Detect leaked credentials, brand abuse, typosquatting domains, data leaks or access sales on the open, deep and dark web | **Digital Threat Monitoring (DTM)** |
| Know how widespread an indicator is across organizations, industries and regions | **Google Insights** (in-the-wild prevalence) |
| Analyze a suspicious URL or file without sharing it with the community | **Private Scanning** |
| Analyze a URL with the community's engines and verdicts | Standard URL scanning |

**Livehunt** applies YARA rules, grouped in **rulesets**, to content that GTI analyzes, including re-analyses; a ruleset targets files, URLs, IPs or domains. Rules in a ruleset are limited to 1 MB of text, `include` is not allowed, files over 100 MB are not scanned, and the `vt` module adds GTI metadata conditions. Matches produce notifications (email, IOC Stream view) and you can cap notifications per 24 hours.

**DTM** works with **monitors**: search conditions (brand names, domains, executives, BIN numbers) evaluated against ingested web content (paste sites, forums, marketplaces, ransomware sites). A match creates an alert in near real time.

**Google Insights** (Telemetry tab, Google Insights sub-tab; Enterprise or Enterprise Plus GTI license) shows observation counts, number of organizations, first and last seen, industry and regional distribution over a 365-day rolling window, for hashes, domains, IPs and URLs. Few sightings concentrated in your industry raises priority. Prevalence is a priority amplifier, not an allowlist: zero sightings does not mean safe, and high prevalence on an IP often reflects shared infrastructure.

**Private Scanning** (paid) detonates files and URLs in sandboxes without adding them to the public corpus; reports stay inside your GTI group, are usually deleted after 24 hours, and contain no antivirus verdicts.

> **Exam trap.** Submitting a confidential internal URL or document to standard scanning shares it with the community. When confidentiality is a stated requirement, the answer is Private Scanning.

> **Exam tip.** Livehunt looks forward (new submissions), Retrohunt looks backward in the GTI corpus, and neither searches your own logs. To find an IOC in **your** telemetry, use Google SecOps (IoC matches, UDM search, rules and retrohunts).

<!-- section: key-points -->
## Key points

- Event data has a timestamp; entity data has a validity interval and lives in the ECG (`ENTITY_CONTEXT`, `DERIVED_CONTEXT`, `GLOBAL_CONTEXT`).
- Identity providers produce both: sign-in events and user context. Cloud Audit Logs are event data.
- Aliasing links identifiers (DHCP: IP, MAC, hostname; EDR: asset ID, hostname); ECG merges users on `product_object_id`, `userid`, `windows_sid`, `email_addresses`, `employee_id`, files on hashes, domains on `entity.domain.domain` (never on IP); latest start time wins on conflicts.
- A missed enrichment usually means the identifier is in the wrong field or the context is outside its interval.
- Own IOCs: entity ingestion with an IOC log type, `metadata.entity_type`, `metadata.threat` and a complete `metadata.interval`.
- ATI uses `GTI_IOC`; the Mandiant IOC feeds are deprecated.
- GTI: Livehunt (new content), Retrohunt (past corpus), DTM (web exposure), Google Insights (prevalence), Private Scanning (confidential analysis).
