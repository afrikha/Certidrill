Threat intelligence turns hunting from guesswork into targeted searches: a new indicator or technique tells you what to look for, and historical data tells you whether it already happened. This chapter covers searching for IOCs in past logs, spotting new attack patterns as they emerge, reading entity risk scores, choosing between a retrohunt, a search, BigQuery and Cloud Logging, and analyzing what the Triage and Investigation Agent concludes about an alert.

<!-- section: historical-ioc-search | objectives: 3.2.1 -->
## Searching for IOCs in historical logs

Google SecOps offers several ways to answer "have we ever seen this indicator?":

| Situation | Tool |
| --- | --- |
| Indicators from GTI or your ingested feeds, matched automatically | **IoC matches** page (Alerts & IoCs): streaming matches in near real time; new indicators are also matched retroactively against past data |
| One indicator just received from a partner or report | UDM search on the value (all fields with that IP, domain or hash) |
| A list of indicators | Put them in a data table and search with `in %table.column` |
| An indicator in logs that no parser maps | Raw log search |
| Indicators that must also be matched in the future | YARA-L rule joining events with the indicators, plus a retrohunt for the past |

UDM search with an indicator list stored in a data table:

```text
metadata.event_type = "NETWORK_DNS"
network.dns.questions.name in %partner_ioc_domains.domain
```

Considerations:

- Search the **right fields** for each IOC type: domains in DNS questions, HTTP hosts and URLs; IPs in `principal.ip` and `target.ip`; hashes in `target.process.file.sha256` and `target.file.sha256`.
- Search across the **whole retention** of the tenant, not only the default time range of the search page.
- Matching an IOC in a log does not prove compromise: a blocked connection (`security_result.action = "BLOCK"`) and a successful one require different responses.

> **Exam trap.** The IoC matches page only covers indicator types and fields that automatic matching supports, and only indicators with a valid interval. For a fresh list from a partner, a direct search or a rule plus retrohunt is the reliable answer.

<!-- section: new-attack-patterns | objectives: 3.2.2 -->
## Identifying new attack patterns in real time

New techniques appear before anyone has written a rule for your environment. Several services shorten that gap:

| Service | What it gives you | Requirement |
| --- | --- | --- |
| Applied Threat Intelligence (ATI) curated detections | GTI indicators (`GTI_IOC` feed) matched against your events, with prioritization | Google SecOps license that includes curated detections |
| Emerging Threats Center | GTI campaigns (coordinated attacks across organizations) and operations (focused missions, often from Mandiant Threat Defense investigations), IoC match badges, rules that cover them and generated detections | Enterprise Plus license |
| GTI Livehunt | Notifications when newly analyzed malware or infrastructure matches your YARA rules | GTI |
| Curated and custom detection rules | Behavior-based detections that catch new infrastructure using known techniques | Google SecOps |
| SCC toxic combinations | Groups of issues that form an attack path to high-value resources; chokepoints where several paths converge | SCC Premium (or the deprecated Enterprise tier) |

**Toxic combinations** come from Risk Engine attack path simulations, which run about every 48 hours. Each toxic combination and chokepoint has an attack exposure score: 10 or higher is Critical, below 10 is High; chokepoints are always Critical. Filter the Findings page by the **Toxic combination** or **Chokepoint** finding class, or start from the Risk Overview and Issues pages. Fixing a chokepoint remediates several toxic combinations at once.

The Emerging Threats Center only lists threat collections updated within the past year and only GTI-produced reports (no crowdsourced reports).

> **Exam tip.** "Real time" in a question usually rules out manual report reading. ATI and the Emerging Threats Center bring new indicators and campaigns to you; toxic combinations tell you which new exposure in Google Cloud matters first.

<!-- section: entity-risk | objectives: 3.2.3 -->
## Analyzing entity risk scores

**Risk Analytics** scores users and assets from the detections and alerts associated with them, so a hunter can rank entities instead of reading alerts one by one. It is included with Enterprise and Enterprise Plus licenses (or as an add-on to SIEM standalone); with data RBAC, only global-scope users can access it.

How the score is built:

1. Each finding (detection or alert) has a risk score. Rules set it; otherwise defaults apply: detection 15, alert 40 (Settings, range 0 to 1000).
2. Base entity score = highest finding score + weighting × sum of the other finding scores. The weighting is between 0 and 1, default 0.2.
3. Base scores are normalized with min-max normalization to **1 to 1000**; entities with zero risk are excluded.
4. Modifiers: a closed-alert coefficient (default 1), a watchlist weight for watched entities.

Only the `principal`, `src`, `target` and `about` nouns are scored, through user and asset alias fields. User alias priority: `windows_sid`, `email_addresses`, `userid`, `employee_id`, `product_object_id`. Asset priority: `hostname`, `mac`, `asset_id`, `ip`, `product_object_id`. Resource and group entities are not scored.

The calculation window is adjustable: short windows surface bursts (brute force), long windows surface slow, low-noise activity.

Reading scores:

| Observation | Interpretation |
| --- | --- |
| Many low-severity detections on one entity raise its score | Low-and-slow activity that no single alert reveals: hunt on that entity's timeline |
| A sudden jump in score | New behavior; compare with peer entities and the entity's history |
| High score from one noisy rule | Tune the rule's risk value instead of chasing the entity |
| Score unchanged after an obvious attack | Detections did not map to the entity's alias fields: check parsing |

Rules can alert on risk itself with the `ENTITY_RISK_CHANGE` UDM event type (these events do not count against ingestion limits):

```text
rule entity_risk_threshold {
  meta:
    description = "Entity risk score crossed 100"
    severity = "High"
  events:
    $e1.metadata.event_type = "ENTITY_RISK_CHANGE"
    $e1.extensions.entity_risk.risk_score >= 100
  outcome:
    $risk_score = 0
  condition:
    $e1
}
```

Setting `$risk_score = 0` in such a rule prevents its own detections from feeding the score again.

> **Exam trap.** Severity describes one detection; the entity risk score aggregates many findings over a window. "Prioritize the user most likely to be compromised" points to the entity risk score, not to the highest single-alert severity.

<!-- section: retrohunt-comparison | objectives: 3.2.4 -->
## Retrohunts with newly enriched data

When new intelligence arrives (a new IOC list, new entity context, a new rule), you want to re-examine past events. A **retrohunt** runs a YARA-L rule over historical data: Rules Dashboard > rule menu > **YARA-L Retrohunt**, choose the start and end time (default one week), **RUN**. Detections appear in the rule's detections view; a cancelled run keeps the detections already found.

| Requirement | Best choice |
| --- | --- |
| Apply exact detection logic (joins, match windows, outcomes) to past events and get detections | Google SecOps retrohunt |
| One-off question about an indicator, interactive exploration | UDM search |
| Join with business data or very large SQL aggregations over exported logs | BigQuery |
| Quick check of recent Google Cloud logs in one project | Logs Explorer |
| SQL over Google Cloud logs that stay in Cloud Logging | **Observability Analytics** (formerly Log Analytics): upgrade the log bucket, optionally link a BigQuery dataset to join with other data without exporting |

Rules that decide retrohunt answers:

- For a multi-event rule, the retrohunt time range must be at least as long as the match window.
- Run retrohunts with **alerting disabled**: if alerting is on, each detection creates a SOAR alert and can flood the case queue.
- Entity context is evaluated at the event time, through its validity interval. Gaps in entity ingestion can make a retrohunt lose some context that live rules had; timeless context such as Safe Browsing can make a retrohunt produce detections that live rules did not.
- Changing a reference list does not update previous results; create a new rule version to see new results.

Cloud Logging and BigQuery comparison for Google Cloud logs: Logs Explorer only searches what is still retained (Admin Activity 400 days in `_Required`, 30 days by default in `_Default`); BigQuery only contains logs routed by a sink **after** the sink was created. Upgrading a bucket to Observability Analytics cannot be undone, and entries written before the upgrade are backfilled, which can take several days. None of these re-applies SecOps enrichment or YARA-L logic.

> **Exam trap.** A new rule only evaluates new events. If the question says "and identify whether this already happened in the last 30 days", the answer combines the rule with a retrohunt.

<!-- section: proactive-ti-hunting | objectives: 3.2.5 -->
## Proactive hunting with threat intelligence

A repeatable workflow:

1. **Select** intelligence relevant to you: a GTI campaign or actor targeting your industry, an Emerging Threats Center entry, a DTM alert about your brand.
2. **Extract** both atomic IOCs (hashes, domains, IPs) and behaviors (ATT&CK techniques, command lines, cloud API sequences).
3. **Search** the IOCs in historical data (UDM search, data table lists, IoC matches).
4. **Hunt the behaviors** with UDM and statistical searches, because infrastructure changes faster than techniques.
5. **Detect**: turn confirmed patterns into YARA-L rules (or enable the matching curated rule set) and run a retrohunt.
6. **Monitor** forward: GTI Livehunt for new related malware, DTM monitors for leaked credentials or lookalike domains.

| Intelligence | Proactive action |
| --- | --- |
| New C2 domains of an actor | Data table of domains, DNS and proxy search, rule with retrohunt |
| Technique: OAuth consent phishing | Search for new third-party app grants in identity provider events |
| Leaked credentials found by DTM | Search sign-ins for those accounts, force reset, watch for reuse |
| Malware family YARA signature | Livehunt in GTI; hashes of new samples into a data table for SecOps |

> **Exam tip.** When two options both search IOCs, prefer the one that also turns the behavior into a rule: it keeps protecting after the indicators rotate.

<!-- section: triage-agent | objectives: 3.2.6 -->
## Analyzing Triage and Investigation Agent results

The **Triage and Investigation Agent (TIN)**, documented under the title "Triage alerts with the Triage Agent", investigates Google SecOps alerts with Gemini: it runs dynamic searches, enriches with GTI and the Entity Context Graph, analyzes command lines and reconstructs process trees.

| Aspect | Behavior |
| --- | --- |
| Automatic runs | Configured under Settings > Investigation > Gemini; by default on alerts from all supported log types, starting five minutes after the alert (delay configurable up to 20 minutes); optional criteria on fields such as `detection.rule_id`, `detection.rule_name` and `udm.metadata.log_type` |
| Manual runs | Alerts and IOCs page > select an alert > **Run Investigation** |
| Duration | Typically about 60 seconds, 20 minutes maximum |
| Quotas | Per tenant and per hour: 100 automatic and 100 manual investigations (10 and 10 on trials), counted separately; investigations are not queued, so alerts over the automatic quota are skipped for that hour (manual runs remain possible) |
| Scope | Alerts from data ingested through Google SecOps SIEM; not alerts from the SOAR connector |
| Compliance | Not FedRAMP compliant |

The output contains:

- **Summary by Gemini**: a disposition (true positive or false positive), a confidence level and an explanation.
- **Investigation timeline**: initial assessment, contextual enrichment (GTI, ECG, network context, case metadata, process tree) and deep-dive research steps, with the queries it ran.
- **Suggested next steps**: further investigation actions or data sources.

How to analyze it:

| Result | Analyst action |
| --- | --- |
| True positive, high confidence, evidence consistent | Validate key evidence in the timeline, then escalate or contain following the playbook |
| False positive, high confidence | Check the reasoning (for example, a known admin tool); if confirmed, tune the rule or add an exclusion instead of closing alerts one by one |
| Low confidence | Treat as unresolved: follow the suggested next steps, run the missing searches, bring in more data |
| Disposition contradicts your evidence | Trust the evidence, give thumbs-down feedback on the verdict |

> **Exam trap.** The agent's disposition is a recommendation, not an automatic closure. Options that close or contain solely on the agent's verdict, without reviewing the evidence in the investigation timeline, are weaker than options that validate first.

<!-- section: key-points -->
## Key points

- Historical IOC search: IoC matches page, UDM search, data table lists, raw log search; rules plus retrohunt for repeatable coverage.
- ATI and the Emerging Threats Center (Enterprise Plus) bring new GTI indicators and campaigns; SCC toxic combinations and chokepoints rank Google Cloud exposures.
- Entity risk = highest finding + weighted sum of others, normalized 1 to 1000; `ENTITY_RISK_CHANGE` rules alert on risk.
- Retrohunt applies YARA-L logic to the past; run it with alerting off; time range at least the match window.
- BigQuery and Logs Explorer only contain what was retained or routed at the time.
- The Triage and Investigation Agent gives a disposition, confidence, timeline and next steps; validate before acting.
