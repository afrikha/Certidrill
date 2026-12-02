Threat intelligence turns a generic detection into a prioritized one: the same outbound connection is noise to an unknown IP and an emergency to infrastructure used by an active breach. This chapter covers how to score alerts from IOC risk, how to search telemetry with fresh IOCs, how to measure and cut repetitive alerts, how to build rules from Google Threat Intelligence (GTI) TTPs and IOCs, and how Applied Threat Intelligence (ATI) and the Emerging Threats Center show your exposure.

<!-- section: ioc-risk-scoring | objectives: 4.2.1 -->
## Scoring alerts from IOC risk

Three mechanisms put IOC risk into alert priority.

| Mechanism | How the score is set | Use when |
| --- | --- | --- |
| **ATI prioritization** (curated) | Google labels each IOC match **Active breach**, **High** or **Medium** priority from GTI context and the context of the matching event (for example the network direction of a connection) | You have Enterprise Plus and want Google-maintained prioritization without writing rules |
| **Custom rule outcome** | `$risk_score` computed in the `outcome` section from the threat context joined in the rule | You ingest your own or partner feeds, or you need your own weighting |
| **Risk Analytics** | Detection risk scores add up per entity | You want to escalate an entity that keeps touching risky indicators |

A custom rule joins events with IOC entities from the Entity Context Graph and grades the result:

```text
rule ioc_ip_outbound_scored {
  meta:
    author = "soc-detection"
    description = "Outbound connection to an IP present in a threat intelligence feed"
  events:
    $e.metadata.event_type = "NETWORK_CONNECTION"
    $e.network.direction = "OUTBOUND"
    $e.target.ip = $ip
    $e.principal.hostname = $host
    $ioc.graph.metadata.entity_type = "IP_ADDRESS"
    $ioc.graph.metadata.source_type = "ENTITY_CONTEXT"
    $ioc.graph.entity.ip = $ip
  match:
    $host, $ip over 1h
  outcome:
    $risk_score = max(if($ioc.graph.metadata.threat.severity = "CRITICAL", 95, if($ioc.graph.metadata.threat.severity = "HIGH", 80, 40)))
    $connections = count_distinct($e.metadata.id)
  condition:
    $e and $ioc
}
```

Scoring choices the exam expects:

- Raise the score when the indicator has **high confidence and recent activity**, when the event was **allowed** rather than blocked, when the direction is **outbound** (a host reaching attacker infrastructure), and when the asset is critical (entity context).
- Lower it for blocked traffic, low-confidence or aged indicators, and shared infrastructure (CDNs, cloud provider ranges) that creates false matches.
- Keep **severity** for the analyst-facing label and **risk score** for ranking and Risk Analytics; both can be set in the same rule.

> **Exam trap.** A blocked inbound scan from a known-bad IP is low priority; an allowed outbound connection from a server to the same IP is high priority. Scoring on the indicator alone, ignoring direction and action, produces the alert floods the scenario complains about.

<!-- section: ioc-searches | objectives: 4.2.2 -->
## Searching telemetry with the latest IOCs

| Need | Tool |
| --- | --- |
| Automatic matching of ingested IOCs against your events | **IOC Matches** page (Alerts & IOCs); ATI rule sets populate it even with alerting off |
| A one-off check of a few new indicators from a report | **UDM search** on the right UDM fields |
| Test a new IOC rule against past data | **Retrohunt** of the rule over a historical time range |
| Keep matching a list that changes daily | A **data table** of indicators used by a live rule, updated by API or SOAR |
| New samples or infrastructure in the global GTI corpus | **GTI LiveHunt** (YARA rules on new files) and GTI searches, not your telemetry |

UDM search fields by indicator type:

```text
target.ip = "198.51.100.23" OR principal.ip = "198.51.100.23"
network.dns.questions.name = "update-check.example.net"
target.url = /login-verify\.example\.org/
target.file.sha256 = "3f7a9c2e5b1d4e8f0a6c7b9d2e4f6a8c1b3d5e7f9a0c2e4b6d8f1a3c5e7b9d0f"
```

A data table lets one rule follow a changing indicator list without edits:

```text
rule ioc_domain_from_table {
  meta:
    author = "soc-detection"
  events:
    $e.metadata.event_type = "NETWORK_DNS"
    $e.network.dns.questions.name in %fresh_ioc_domains.domain
  condition:
    $e
}
```

Order of operations after a new threat report: search (or check IOC Matches) for historical hits first, scope any hit as a potential incident, then add the indicators to the data table or feed so future events match, and retrohunt rules that depend on them.

> **Exam trap.** A new rule does not look backward: it matches events ingested after it is enabled. To know whether the indicators were seen last month, run a search or a retrohunt. LiveHunt watches new files submitted to GTI, not your logs.

<!-- section: alert-frequency-false-positives | objectives: 4.2.3 -->
## Measuring repetitive alerts and reducing false positives

Measure before tuning:

- Count detections and alerts **per rule**, **per entity** and **per indicator** over a period (detection counts on the Rules & Detections pages, dashboards built on detection and alert data, outcome variables such as `$connections` that show how many events each detection aggregated).
- Track how often alerts of each rule are **closed as false positive** (case closure reasons) to get a precision rate per rule.
- Look for one entity or indicator producing most hits (a scanner, a backup server, a CDN IP in a feed).

Reduction levers, from most targeted to broadest:

| Lever | Effect | Keep in mind |
| --- | --- | --- |
| Exclusion for the known benign entity or value | Removes the source of noise only | Document why; review periodically |
| Data table allowlist in a custom rule (`not ... in %allowlist.col`) | Exclusions maintained without editing the rule | Same table can be updated by SOAR |
| Curated detection **rule exclusions** | Excludes values from curated rule sets you cannot edit | Prefer over disabling the whole rule set |
| Use **Precise** rather than **Broad** curated rules, or turn alerting off on Broad | Fewer, higher-confidence alerts; Broad detections still recorded | ATI Medium Priority rule sets: Google advises alerting off |
| Change the logic: match window, threshold (`#e > 20`), add context conditions | Fewer repeated alerts for the same activity | Retrohunt to compare before and after |
| Alerting off, detections still generated | Feeds risk scores and hunting without alert fatigue | Not the same as disabling the rule |
| Group alerts into cases (SOAR alert grouping) | Fewer cases, same alerts | Does not reduce detection volume |

> **Exam trap.** Disabling a noisy rule loses coverage of the technique. The expected answer is a targeted exclusion or a logic change validated with a retrohunt, unless the scenario says the rule has no value.

<!-- section: gti-ttp-ioc-rules | objectives: 4.2.4 -->
## Building detection rules from GTI TTPs and IOCs

GTI reports, threat actor and malware profiles describe **IOCs** (hashes, domains, IPs, URLs) and **TTPs** (ATT&CK techniques, command lines, persistence methods). Choose the rule style by the durability of the signal:

| Signal from GTI | Detection approach | Durability |
| --- | --- | --- |
| File hashes, specific URLs | IOC matching (ATI rule sets, feed join, data table) | Hours to days: attackers change them easily |
| Domains and IPs | IOC matching scored by direction and action | Days to weeks |
| Tools and command-line patterns | Single-event rule on process launch (`PROCESS_LAUNCH`, `target.process.command_line` regex) | Weeks to months |
| Behavior chains (TTPs) | Multi-event rule with a match window, or a composite rule over other detections | Most durable; most tuning |

Example: GTI reports an actor that creates a scheduled task from an Office process, then reaches a new domain. A multi-event rule correlates the process launch and the network event on the same host within a short window:

```text
rule office_child_schtasks_then_new_domain {
  meta:
    author = "soc-detection"
    technique = "T1053.005"
  events:
    $p.metadata.event_type = "PROCESS_LAUNCH"
    $p.principal.process.file.full_path = /(winword|excel)\.exe$/ nocase
    $p.target.process.command_line = /schtasks.*\/create/ nocase
    $p.principal.hostname = $host
    $n.metadata.event_type = "NETWORK_DNS"
    $n.principal.hostname = $host
    $p.metadata.event_timestamp.seconds < $n.metadata.event_timestamp.seconds
  match:
    $host over 30m
  outcome:
    $risk_score = 85
  condition:
    $p and $n
}
```

Good practice: map the rule to the ATT&CK technique in `meta` so it counts in the coverage matrix, retrohunt it before alerting, and keep IOC rules data-driven (feed or table) so analysts update indicators without editing rules. Use the threat-intelligence feed integrated in SecOps (`GTI_IOC`); the older Mandiant IOC feeds are deprecated and removed on 2027-03-18.

> **Exam tip.** "Detect the actor even after it rotates its infrastructure" points to a TTP (behavior) rule, not to more IOCs. "Detect this campaign's known infrastructure today with the least effort" points to IOC matching through ATI or a data table.

<!-- section: ati-exposure | objectives: 4.2.5 -->
## Applied Threat Intelligence and the Emerging Threats Center

**ATI curated detections** (Curated Prioritization category, Enterprise Plus):

| Rule set | Matches |
| --- | --- |
| Active Breach Priority Network Indicators / Host Indicators | IOCs seen in active breach investigations |
| High Priority Network Indicators / Host Indicators | IOCs labeled High priority |
| Medium Priority Network Indicators / Host Indicators | IOCs labeled Medium priority (keep alerting off) |
| Inbound IP Address Authentication Indicators | Known-bad IPs authenticating inbound to your infrastructure (High) |

Network indicators are domains, IPs and URLs; host indicators are file hashes. The rule sets are **enabled by default** for Enterprise Plus with **alerting off**: matches populate the IOC Matches page until you turn alerting on for the sets you trust.

The **Emerging Threats Center** (Enterprise Plus) builds on ATI and GTI to answer "are we exposed to this campaign?":

- Cards for **campaigns** (coordinated attacks across many organizations), **operations** (targeted missions, often from Mandiant incident response, victims anonymized) and **GTI reports**, updated within the past year, with associated actors and malware.
- An **IOCs** badge shows whether the campaign's indicators match your data; a **Rules** badge shows how many of the associated detection rules (broad and precise) you have enabled, for example "1/2 rules".
- Filters (AND/OR): associated malware, tools, threat actors, source and targeted regions, targeted industries, object type, **Has IoC matches**.

Exposure workflow: filter on your industry and regions → open campaigns with IOC matches first (possible compromise, start an investigation) → for campaigns without matches, enable the missing rules (closing the detection gap before the campaign reaches you) → hunt with the campaign's TTPs.

> **Exam trap.** An IOC match in the Emerging Threats Center is a lead to investigate, not proof of compromise; a campaign with no matches and "0/2 rules" is a coverage gap, not evidence of safety.

<!-- section: key-points -->
## Key points

- Score IOC alerts from indicator priority plus event context: allowed beats blocked, outbound beats inbound, critical asset beats lab host.
- ATI labels matches Active breach, High or Medium; rule sets on by default for Enterprise Plus, alerting off; keep Medium sets non-alerting.
- New indicators: search or IOC Matches for the past, retrohunt for rules, data tables for continuous matching; LiveHunt watches GTI, not your logs.
- Measure noise per rule, entity and indicator; prefer exclusions, allowlist tables, Precise rules and logic changes over disabling.
- IOCs are short-lived, TTP rules are durable; map rules to ATT&CK techniques; use the `GTI_IOC` feed, Mandiant IOC feeds are deprecated.
- Emerging Threats Center: campaigns, operations and reports with IOC and Rules badges to measure exposure (Enterprise Plus).
