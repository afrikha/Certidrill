Threat hunting assumes that an attacker may already be present without having triggered a detection. A hunt starts from a hypothesis, queries the data that can confirm or refute it, and ends with either an incident handed to responders or a new detection rule. The exam tests the query tools (UDM search, statistical searches, Logs Explorer, BigQuery), how to pick the right one, how to build a hypothesis from Google Cloud signals, and when the Security Command Center (SCC) security graph or the Google SecOps Entity Context Graph answers the question.

<!-- section: udm-search | objectives: 3.1.1 -->
## Querying environment logs with UDM search

**UDM search** (Investigation > SIEM Search) queries normalized events across every log source with one syntax, because parsers map every product to the same Unified Data Model fields. It is the default hunting tool in Google SecOps.

```text
metadata.event_type = "PROCESS_LAUNCH"
principal.hostname = /^web-prod-/
target.process.command_line = /-enc(odedcommand)? / nocase
NOT principal.user.userid = "svc-deploy"
```

| Element | Syntax |
| --- | --- |
| Equality, inequality | `=`, `!=`, `>`, `>=` and the reverse comparisons on numbers and timestamps |
| Regular expression | `/pattern/`, case-insensitive with `/pattern/ nocase`; function form `re.regex(field, "pattern")` |
| Case-insensitive string | `"value" nocase` |
| Boolean logic | `AND` (implicit between lines), `OR`, `NOT`, parentheses |
| Lists | `field in %reference_list` or a data table column `field in %table.column` |
| Entity context | `graph.` fields in an entity context search; to correlate events with context, a rule supports up to two entity context joins |

String comparisons in YARA-L 2.0 syntax are **case-sensitive by default**; append `nocase` at the end of a condition (string or regular expression) whenever letter case must not matter, so the query does not depend on any default.

Typical anomaly hunts in UDM search:

| Hunt | Filter idea |
| --- | --- |
| Encoded PowerShell, LOLBins | `PROCESS_LAUNCH` with command-line regex |
| Outbound traffic to rare ports | `NETWORK_CONNECTION`, `target.port` not in an approved list |
| Service account key creation | `metadata.product_event_type = "google.iam.admin.v1.CreateServiceAccountKey"` |
| Logins outside business hours | `USER_LOGIN` plus statistics grouped by hour |
| Activity from a host after decommissioning | Hostname filter on events newer than the CMDB end date |

**Raw log search** looks for a string in unparsed logs. Use it when a log source has no parser or when the value is not mapped to a UDM field; it is slower and does not benefit from normalization.

> **Exam trap.** A UDM search that returns nothing for a value you can see in the raw log usually points to a parser gap, not to an absence of activity. Confirm with raw log search, then fix the mapping with a parser extension.

<!-- section: stats-queries | objectives: 3.1.2 -->
## Analyzing user behavior with statistical searches

Statistical searches aggregate events into rows, which reveals outliers that a list of events hides. Structure: filtering statements, then optional `match` (grouping), `outcome` (aggregations), `order`, `limit` and `dedup`.

```text
metadata.event_type = "USER_LOGIN"
security_result.action = "BLOCK"
$user = target.user.userid
match:
  $user
outcome:
  $failures = count(metadata.id)
  $source_ips = count_distinct(principal.ip)
  $countries = array_distinct(principal.ip_geo_artifact.location.country_or_region)
order:
  $failures desc
limit:
  20
```

Aggregation functions: `count`, `count_distinct`, `sum`, `avg`, `min`, `max`, `stddev`, `earliest`, `latest`, `array`, `array_distinct` (search keeps up to 1,000 elements per array; rules and dashboards keep 25).

Search does not use detection match windows, but it can group by time with `by` or `over every` and a granularity of minute, hour, day, week or month:

```text
metadata.log_type = "OKTA"
metadata.event_type = "USER_LOGIN"
$user = target.user.userid
match:
  $user by day
outcome:
  $distinct_ips = count_distinct(principal.ip)
order:
  $distinct_ips desc
```

| Behavior to find | Aggregation |
| --- | --- |
| Password spraying (one IP, many users) | Group by `principal.ip`, `count_distinct(target.user.userid)` |
| Brute force (one user, many failures) | Group by user, `count` of `BLOCK` logins |
| Impossible travel, unusual geography | Group by user, `count_distinct` of countries |
| Data hoarding | Group by user, `sum(network.sent_bytes)` or count of downloads per day |
| Rare process on few hosts | Group by process hash, `count_distinct(principal.hostname)`, `order` ascending |

Statistical results appear only after ingestion processing completes, so very recent events can be missing.

> **Exam tip.** Ordering ascending on a distinct count (for example, hosts per process hash) is a quick way to surface low-prevalence artifacts. If the same pattern must run continuously, turn the query into a YARA-L rule.

<!-- section: google-cloud-tools | objectives: 3.1.3 -->
## Investigating with Logs Explorer, BigQuery and Google SecOps

Each tool fits a different investigation:

| Requirement | Tool |
| --- | --- |
| Correlate Google Cloud, endpoint, network and SaaS telemetry with one syntax and long retention | Google SecOps UDM search |
| Check quickly what happened in one Google Cloud project, including logs not sent to SecOps | Logs Explorer (Cloud Logging query language) |
| SQL analysis, joins with other datasets, aggregation over large volumes of exported logs | BigQuery (log sink to a dataset) or Observability Analytics on a log bucket |
| Network flows between VMs, exfiltration volumes | VPC Flow Logs, searched in Logs Explorer, BigQuery or SecOps |
| Firewall rule hits | Firewall Rules Logging |

Logs Explorer query for IAM policy changes in one project:

```text
logName="projects/example-prod/logs/cloudaudit.googleapis.com%2Factivity"
protoPayload.methodName="SetIamPolicy"
protoPayload.authenticationInfo.principalEmail!="terraform@example-prod.iam.gserviceaccount.com"
```

BigQuery on audit logs exported by a sink (partitioned table):

```text
SELECT
  protopayload_auditlog.authenticationInfo.principalEmail AS principal,
  COUNT(*) AS calls
FROM `example-prod.audit_logs.cloudaudit_googleapis_com_activity`
WHERE protopayload_auditlog.methodName = 'SetIamPolicy'
  AND timestamp > TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 DAY)
GROUP BY principal
ORDER BY calls DESC
```

Facts that decide answers:

- **Admin Activity** audit logs are always written; **Data Access** audit logs are off by default (except for BigQuery) and must be enabled before you can hunt on data reads.
- The `_Required` bucket keeps Admin Activity and System Event logs for 400 days (not configurable); the `_Default` bucket keeps other logs for 30 days by default (configurable).
- Logs Explorer can only search logs that still exist in Cloud Logging. For a longer or cross-cloud hunt, use SecOps or a sink to BigQuery created **before** the period you need.

> **Exam trap.** Enabling Data Access audit logs during an incident does not recover past reads. When a question asks how to investigate past data access, check first whether those logs were enabled at the time.

<!-- section: ir-collaboration | objectives: 3.1.4 -->
## Collaborating with incident response

A hunt that finds an active threat becomes an incident. Good collaboration means sharing evidence, not re-doing the work:

| Hunting finding | Hand-off to the incident response team |
| --- | --- |
| Confirmed malicious activity | Create or attach to a case in Google SecOps SOAR, with the queries, affected entities and time range |
| Suspected compromise of an identity | Share the user's timeline, sessions and source IPs; responders decide on suspension or credential reset |
| New IOC discovered | Add it to a data table so that rules and other hunters use it immediately |
| Pattern likely to recur | Write a YARA-L rule and run a retrohunt to find other occurrences |

During an active incident:

- Agree on **who acts**: hunters keep searching for scope (other hosts, other accounts, persistence) while responders contain. Containment actions by hunters can alert the attacker and destroy evidence.
- Use the same **timeline and entity** views (alert graph, entity pages, case wall) so findings stay attached to the case.
- Feed responders' findings back into the hunt: an IOC found during forensics becomes a new search across the whole environment.

> **Exam tip.** When a scenario says the incident response team needs to know whether other systems are affected, the answer is a scoping hunt across all telemetry (UDM search, retrohunt with the new IOC), not containment of the first host only.

<!-- section: hypotheses | objectives: 3.1.5 -->
## Developing hunting hypotheses

A hypothesis is a testable statement: "If an attacker abused the exposed service account found by SCC, we should see API calls from that account from IP addresses outside our ranges in the last 30 days."

| Source of the hypothesis | Example signal | Resulting hunt |
| --- | --- | --- |
| Behavior and baselines | A user downloads ten times more than usual | Statistical search per user and day |
| Threat intelligence (GTI) | A campaign targeting your industry uses a specific persistence technique | Search for the technique's artifacts (scheduled tasks, new service account keys) |
| Attack path exposures (SCC) | Toxic combination: a public VM with a critical CVE and a service account with broad roles | Hunt for exploitation and for use of that service account |
| Incident data | A previous incident used a specific VPN appliance vulnerability | Hunt for the same initial access on other appliances |
| SCC findings | Event Threat Detection reports anomalous IAM grants | Look for the same principal's other actions |

Map each hypothesis to a MITRE ATT&CK technique: it tells you which data sources must exist and gives a common language with the detection team. If the needed data does not exist (for example, Data Access logs disabled), the first outcome of the hunt is a **visibility gap** to close.

> **Exam trap.** A hunt without a hypothesis ("look at everything for anything strange") is not the recommended approach. Pick the option that starts from a specific signal (GTI, SCC attack path, incident) and defines the data to query.

<!-- section: ai-hunting | objectives: 3.1.6 -->
## Prompting AI for threat hunting

Gemini in Google SecOps turns natural language into searches in two places:

| Where | How |
| --- | --- |
| Gemini pane (recommended) | Click the Gemini logo, type an English prompt, review the generated query, click **Run search**; Gemini then summarizes results and suggests actions, and you can ask follow-up questions ("Who is this user?") |
| SIEM Search bar | Type the statement in the natural language bar, click **Generate Query**, review the query and time range, then **Run Search** |

Prompts that work state the data, the entity and the time range: "Show me all failed logins for the last 3 days", "Search for all of the events associated with the IP 198.51.100.121 in the last 3 hours". Time expressions adjust the time picker automatically. If Gemini cannot interpret the statement, it answers that no valid query could be generated: rephrase it.

Good practice:

- **Review the generated query** before running it: check the fields, the operators and the time range.
- Refine the query manually or with a follow-up prompt, then save it or turn it into a rule.
- Use thumbs up or down feedback, optionally with a corrected query.

Gemini keeps chat histories private and does not use them to train models.

> **Exam trap.** AI-generated output is a starting point. An option that runs or deploys a generated query or rule without human review is weaker than one that reviews and validates it first.

<!-- section: graph-vs-ecg | objectives: 3.1.7 -->
## SCC security graph or SecOps Entity Context Graph

Two graphs answer different hunting questions:

| | SCC security graph (Graph search) | Google SecOps Entity Context Graph |
| --- | --- | --- |
| Content | Google Cloud resources, their configurations and relationships, findings such as CVE vulnerabilities, network exposure, identities and permissions | Users, assets, groups, resources, IOCs and derived statistics from ingested context and events, for any environment |
| Typical questions | Which internet-reachable VMs have a critical CVE with confirmed exploitation? Which service accounts with full API access can reach a BigQuery dataset? | Who is the owner and department of this host? Is this domain rare in my environment? Does this IP match an ingested IOC? |
| Interface | Visual query editor: primary node, Where filters, connections ("that affects", "that uses"), predefined suggestions | UDM search, rules and dashboards with `graph.` fields |
| Scope | Google Cloud organization activated at organization level | Every source ingested into SecOps |
| Licensing and stage | Premium or Enterprise (deprecated) tier, organization-level activation; **Preview** | Google SecOps SIEM |

In an entity context search, the **time picker** selects the context that was **active** in the Entity Graph during the range, not the time it was ingested: a record whose validity period ended months ago only appears when the range overlaps that period.

Use cases by question type:

| Question | Graph |
| --- | --- |
| Enumerate cloud assets of a type with a property (public, privileged, vulnerable) | SCC security graph |
| Known vulnerabilities on resources and their blast radius | SCC security graph (with attack paths and toxic combinations) |
| Which datasets hold sensitive data, from Sensitive Data Protection discovery | SCC (data profiles and findings) |
| Business context of a user or host seen in an alert | ECG |
| First-seen, prevalence of a domain, hash or IP | ECG (`DERIVED_CONTEXT`) |
| Match of an indicator against threat intelligence | ECG (`GLOBAL_CONTEXT`, `ENTITY_CONTEXT`) |

> **Exam tip.** SCC graph search is in Preview and needs an organization-level activation: it cannot be the answer for a project-level SCC activation. Attack paths and toxic combinations (Premium) remain the GA way to reason about exposure in Google Cloud.

<!-- section: key-points -->
## Key points

- UDM search is the default hunting tool; raw log search covers unparsed values.
- Statistical searches (`match`, `outcome`, `order`, `limit`) reveal outliers: spraying, brute force, rare processes, data hoarding.
- Logs Explorer for quick project-level checks, BigQuery for SQL over exported logs, SecOps for cross-source and long-term hunts.
- Data Access audit logs are off by default and are not retroactive; `_Required` keeps 400 days, `_Default` 30 days by default.
- Hand confirmed findings to responders through a case; keep hunting for scope while they contain.
- Hypotheses come from behavior, GTI, SCC attack paths and incidents, and map to ATT&CK techniques.
- Gemini generates searches from English prompts; always review before running.
- SCC security graph for cloud posture and exposure (Preview); ECG for identity, asset, prevalence and IOC context.
