A SIEM is only as good as the data it receives. Topic 2.16 covers the management of security data: what to collect, how to parse and normalize it, how to keep time consistent, how long to keep the data and how to protect it. Topic 2.17 covers what a SIEM does with this data: search, statistics, correlation, prioritization, and its limits. Exam items show raw events, a search result or a retention requirement, and ask what the data proves or what must change.

<!-- section: data-lifecycle | objectives: 2.16.1 -->
## The life cycle of security data

| Stage | What happens | What goes wrong without it |
| --- | --- | --- |
| Generation | Systems record events according to their audit settings | The event never existed: no tool can recover it |
| Collection | Agents, syslog or APIs send events to a central point | The evidence stays on the compromised host |
| Parsing | Values are extracted from the raw text | Events are searchable as text only |
| Normalization | Each field gets a common name, format and category | A rule works for one vendor and misses the others |
| Enrichment | Context is added: asset owner, criticality, user department, threat intelligence, location | Every alert looks equally important |
| Storage | Events are indexed, protected, moved to cheaper storage | Slow searches, or data gone when needed |
| Disposal | Data is deleted when its retention ends | Cost, and personal data kept without a reason |

NIST SP 800-92 defines functions that exam answers like to exchange:

| Function | Definition | Example |
| --- | --- | --- |
| Filtering | Entries unlikely to be of interest are kept out of analysis or long-term storage | Health checks of a load balancer are dropped |
| Aggregation | Similar entries become one entry with a count | 1,000 denied connections become one line, count 1,000 |
| Correlation | Relationships are found between two or more entries | Failed logons, then a success, then a new service on the same host |
| Reduction | Unneeded entries (log reduction) or unneeded fields (event reduction) are removed to create a smaller log | Only authentication events go to the archive |
| Normalization | Each field is converted to one representation and category | Every time becomes UTC |

> **Exam trap.** Aggregation **counts** similar events; correlation **links** different ones. "One alert in place of 1,000 identical ones" is aggregation. "VPN logon plus badge entry in another city" is correlation. Aggregation also loses every field that the summary doesn't keep, such as the port or the exact time: check what the rules need before you discard the originals.

<!-- section: collection-choices | objectives: 2.16.1 -->
## What to collect, and how reliably

Start from the use case: which attack must be seen, which event shows it, which system produces that event? Collecting everything costs money and hides gaps; collecting too little makes an investigation impossible.

| Requirement | Useful sources |
| --- | --- |
| Account misuse | Identity provider, domain controllers, VPN, MFA |
| Execution on a host | EDR, process creation events |
| Command and control, exfiltration | DNS, proxy, flow records, firewall |
| Changes in the cloud | Audit log of the cloud control plane |
| Damage to data | Database, file server, DLP |

Three design points decide many questions:

- **Transport.** Traditional syslog over UDP gives no assurance that messages arrive, or arrive in order, and no encryption. TCP improves delivery; TLS protects the content on the way. Syslog over TLS (RFC 5425) runs over TCP but has no acknowledgment at the application level: if the connection breaks, messages can be lost and the sender can't always know which ones.
- **Filtering point.** Dropping events at the collector saves license and storage, but they are lost for investigations. When unsure, send them to cheap storage in place of deleting them.
- **Silence.** A source that stops sending looks like a quiet day. Alert when an expected source has been silent for longer than its normal interval: an attacker or an administrator may have stopped the agent.

> **Exam tip.** Send logs off the host as they are created. An intruder with administrator rights can erase the local copy, not the one already received by a separate system with other credentials.

<!-- section: normalization-time | objectives: 2.16.1 -->
## Normalization and time: an example

Two devices report a failed logon of the same person:

```text
Dec 15 09:02:11 web01 sshd[2214]: Failed password for tmoreau from 198.51.100.44 port 50122 ssh2
2026-12-15T08:02:40Z fw01 : %ASA-6-113005: AAA user authentication Rejected : reason = AAA failure : server = 10.10.0.5 : user = t.moreau : user IP = 198.51.100.44
```

As text, the first event seems to be an hour later. It has no year and no time zone. The configuration of `web01` says UTC+1. After normalization, with the field names of the Splunk Common Information Model (CIM):

| `_time` (UTC) | `app` | `action` | `user` | `src` | `dest` |
| --- | --- | --- | --- | --- | --- |
| 2026-12-15 08:02:11 | sshd | failure | tmoreau | 198.51.100.44 | web01 |
| 2026-12-15 08:02:40 | vpn | failure | t.moreau | 198.51.100.44 | fw01 |

- **Proves**: one address tried two services 29 seconds apart, with two spellings of a name. One search, `action=failure src=198.51.100.44`, now finds both.
- **Does not prove**: that `tmoreau` and `t.moreau` are the same person. Normalizing field **names** does not unify **values**. That takes an identity table that maps every alias to one person.
- **Next**: resolve the identity, then look for a success from the same source.

Time deserves its own controls:

- Synchronize every source with **NTP**. NIST gives the example of a wrong clock that puts event A before event B when the reverse is true.
- Send timestamps with a time zone, preferably UTC. When an event has none, the platform must guess. Splunk uses, in order: the zone in the event, the configured zone for that host or source, the zone given by the forwarder, then the zone of the indexing host.
- Keep both the time of the event and the time of reception. A growing difference reveals a delay or a wrong clock. In RFC 5424 messages, `isSynced="0"` says that the clock of the source isn't synchronized: the collector can then use its own time for correlation.

Normalization happens when data is written or when it is searched. The CIM is applied **at search time**: raw events are not modified, which preserves the original as evidence, and a wrong mapping can be corrected for old data too.

> **Exam trap.** If a dashboard shows nothing for a new firewall although its raw events are searchable, collection works. The missing part is parsing or normalization: the dashboard only reads normalized fields.

<!-- section: retention-protection | objectives: 2.16.1 -->
## Retention, storage tiers and protection

Retention comes from requirements: law and contracts, the time attackers stay unnoticed, investigation needs, cost, and limits on keeping personal data. PCI DSS requirement 10.5.1, for example, asks for at least **12 months** of audit log history, with at least the most recent **three months immediately available** for analysis. Three months searchable, then nine months in an archive that can be restored, fits this requirement; three months in total does not.

Platforms move data from fast to cheap storage as it ages. A Splunk index uses these stages:

| Stage | Content | Searchable? |
| --- | --- | --- |
| Hot | New data being written | Yes |
| Warm | Recent data, no longer written | Yes |
| Cold | Older data, often on cheaper storage | Yes |
| Frozen | Past the retention limit: **deleted by default**, or archived if configured | No, unless restored |

Two limits apply, age and total size, and the **first one reached** decides. A sudden rise in volume can therefore delete data long before the planned age.

NIST separates **retention**, the regular archiving of logs, from **preservation**: keeping logs that would normally be discarded because they matter for an incident. When an investigation opens, stop the deletion of the relevant data first.

| Risk | Control |
| --- | --- |
| Logs altered or erased | Separate system, write-once storage, separate administrators |
| Undetected modification | Message digest of each archived file, stored elsewhere |
| Excessive reading | Role-based access; log the access to the logs |
| Personal data or secrets in events | Mask or drop the field at collection, limit retention. Replace a session identifier with its hash if its events must still be linked |

> **Exam trap.** A digest **detects** a modification; it doesn't prevent it, and it doesn't hide the content. Write-once storage prevents, encryption hides.

<!-- section: siem-analytics | objectives: 2.17.1 -->
## What a SIEM does with the data

| Technique | Question it answers | Limit |
| --- | --- | --- |
| Search | What happened to this host, user or address? | You must know what to look for |
| Simple match | Did this known bad event occur? | One event, little context |
| Threshold | Did it occur more than N times in a period? | Slow attacks stay below N |
| Correlation | Did A, then B, happen to the same entity? | Needs shared, normalized fields and correct time |
| Watchlist or intelligence match | Did we contact a known bad address? | Old indicators, shared hosting |
| Statistical baseline | Is it unusual for this entity? | Unusual is not malicious |
| Risk accumulation | Do many weak signals point to one entity? | Scores must be calibrated |

Alerts then need an order. Splunk Enterprise Security, for example, calculates **urgency** from the severity of the detection **and** the priority of the asset or identity. A medium severity becomes high urgency on an asset of critical priority and low urgency on one of low priority. Without an asset inventory, this advantage is lost.

A SIEM is used for more than alerts: investigation across sources, threat hunting, compliance reports, metrics for the SOC, and evidence kept outside the affected systems.

> **Exam tip.** Ten weak signals on one user, none worth an alert: choose risk accumulation. One alert for each signal gives the analysts ten reasons to ignore the user.

<!-- section: correlation-example | objectives: 2.17.1 -->
## Reading a correlation search

```text
index=auth tag=authentication
| bin _time span=10m
| stats count(eval(action="failure")) AS failures count(eval(action="success")) AS successes dc(user) AS users BY _time src
| where failures > 20 AND successes > 0

_time                  src              failures   successes   users
2026-12-15 08:00:00    198.51.100.44         146           1      73
2026-12-15 08:10:00    10.20.0.15            212         198     187
```

The search groups authentication events by 10-minute period and source, counts failures, successes and distinct accounts, and keeps the sources with both.

- **First row.** 147 attempts on 73 accounts is about two per account: this is consistent with **password spraying**, not with many passwords tried on one account. The search doesn't show the passwords. Each account stays below a lockout limit, which is why counting by source finds it and counting by user does not.
- **Second row.** Nearly as many successes as failures, 187 users, an internal address: probably a shared system such as a proxy or a VPN gateway. This is a hypothesis to check in the asset inventory, then a candidate for a narrow exception.
- **What it does not prove.** That the success came **after** the failures: `stats` counts, it does not keep the order. Nor that the account is compromised: one of the 73 could be a real user at that address.
- **Next.** List the events of 198.51.100.44 in order, identify the account that succeeded, and look at what this session did.

The fixed periods are also a limit. An attack from 08:05 to 08:15 is cut in two halves, and each may stay below 20. Overlapping searches or a sliding window correct this.

> **Exam trap.** A correlation joins on a common field. If the VPN log has the public address, the EDR has the internal one and nothing links them (DHCP, NAT or VPN assignment logs), the rule never matches. The missing piece is data, not a better rule.

<!-- section: siem-limits | objectives: 2.17.1 -->
## What a SIEM cannot do

- **See what is not logged.** An unmanaged device or an application without logs is invisible.
- **Prove that nothing happened.** An empty result can mean a wrong period, a wrong field name or a missing source.
- **Act on its own.** The SIEM raises the alert; containment goes through the EDR, the firewall, the identity provider or a SOAR workflow.
- **Replace the investigation.** The alert says that conditions were met, not what the attacker wanted.
- **Run without care.** New log formats, new assets and new attacks make rules obsolete. A SIEM needs an owner for data quality as much as for detections.

| Situation | Best recommendation |
| --- | --- |
| Rule works for one VPN vendor, misses another | Normalize the second source, don't duplicate the rule |
| Two events in an impossible order | Check clocks and time zones before the theory |
| Investigation needs data from 14 months ago, retention is 12 | Data is gone; review the retention requirement |
| Storage cost doubled | Filter low-value events or move them to a cheaper tier, by use case |
| All alerts have the same priority | Add asset and identity context |
| Several products, one timeline needed | SIEM with a common data model |

<!-- section: key-points -->
## Key points

- Life cycle: generate, collect, parse, normalize, enrich, store, dispose. A gap at the start can't be repaired later.
- Filtering removes, aggregation counts, correlation links, normalization makes fields comparable.
- UDP syslog can lose messages without a warning, and syslog over TLS has no application-level acknowledgment; monitor silent sources; send logs off the host at once.
- Use NTP and UTC, keep event time and reception time. Common field names do not unify user names: that is the work of an identity table.
- Retention follows requirements; age and size limits both delete data. Preserve relevant logs as soon as an investigation opens.
- A digest detects changes, write-once storage prevents them, encryption hides the content.
- SIEM techniques: match, threshold, correlation, watchlist, baseline, risk accumulation; urgency combines severity and asset priority.
- A search result has limits: grouped counts lose the order, fixed periods cut an attack in two, and an empty result is not proof of absence.
