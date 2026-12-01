Detection rules in Google SecOps are written in **YARA-L 2.0**. The exam expects you to read a rule and say what it detects, choose between a single-event and a multi-event design, pick the match window, use entity context and threat intelligence to reduce false positives, drive risk scores from data tables, chain detections with composite rules, and use Gemini to draft a rule. Rules appear in this chapter in `text` blocks.

<!-- section: rule-anatomy | objectives: 4.1.2, 4.1.3 -->
## Anatomy of a YARA-L rule

| Section | Required in a rule | Purpose |
| --- | --- | --- |
| `meta` | Yes | Author, description, severity and other descriptive key-value pairs |
| `events` | Yes | Event (and entity) variables, filters on UDM fields, joins through placeholders |
| `match` | Only for multi-event rules | Grouping keys and time window |
| `outcome` | No | Computed values: `$risk_score`, counts, lists (up to 20 outcome variables) |
| `condition` | Yes | What must be true to create a detection |
| `options` | No | Behavior switches such as `allow_zero_values` |

**Single-event rule**: no `match` section; every matching event creates a detection.

```text
rule gcp_sa_key_created_outside_pipeline {
  meta:
    description = "User-managed service account key created by someone other than the CI pipeline"
    severity = "Medium"
  events:
    $e.metadata.log_type = "GCP_CLOUDAUDIT"
    $e.metadata.product_event_type = "google.iam.admin.v1.CreateServiceAccountKey"
    $e.principal.user.email_addresses != "ci-pipeline@example-prod.iam.gserviceaccount.com"
  condition:
    $e
}
```

**Multi-event rule**: a `match` section groups events that share placeholder values within a time window.

```text
rule okta_bruteforce_then_success {
  meta:
    description = "Ten or more failed logins followed by a successful login for the same user"
    severity = "High"
  events:
    $fail.metadata.event_type = "USER_LOGIN"
    $fail.security_result.action = "BLOCK"
    $fail.target.user.userid = $user

    $ok.metadata.event_type = "USER_LOGIN"
    $ok.security_result.action = "ALLOW"
    $ok.target.user.userid = $user

    $fail.metadata.event_timestamp.seconds < $ok.metadata.event_timestamp.seconds
  match:
    $user over 15m
  outcome:
    $risk_score = 70
    $failed_attempts = count_distinct($fail.metadata.id)
    $source_ips = array_distinct($fail.principal.ip)
  condition:
    #fail >= 10 and $ok
}
```

Reading the condition: `$ok` means at least one event of that variable exists; `#fail >= 10` counts distinct `$fail` events; `!$e` (absence) requires a match window.

**Match windows** (event rules: minimum 1 minute, maximum 48 hours):

| Window | Syntax | Use |
| --- | --- | --- |
| Hop | `$user over 15m` | Default choice for correlation regardless of order; overlapping windows |
| Sliding | `$user over 1h after $first` or `before $pivot` | Order matters, or a follow-up event is missing; anchored on a UDM event pivot; more expensive |
| Tumbling | `$user by 1h` | **Pre-GA**, not available to all customers in all regions (1 minute to 72 hours); fixed, non-overlapping slots, at most one detection per key per slot, evaluated when the slot ends |

> **Exam tip.** Hop windows are the GA default. Tumbling windows (`by`) are Pre-GA: recognize them when reading a rule, but don't pick them as the answer when a GA design (hop or sliding window, deduplication by the match key) meets the need.

Placeholders used in `match` drop zero (empty) values implicitly; add `options: allow_zero_values = true` only when an empty key is meaningful.

> **Exam trap.** A rule without `match` cannot count or correlate: "five failures in ten minutes" always needs a multi-event rule with a window. And a single suspicious event (one forbidden API call) does not need one: adding a window only delays the detection.

<!-- section: ti-reconciliation | objectives: 4.1.1 -->
## Reconciling threat intelligence with user and asset activity

An IOC match means more when it is tied to a user or asset that matters. Join the event with the IOC entity, then with the asset or user context.

```text
rule dns_lookup_ingested_ioc_domain {
  meta:
    description = "DNS lookup of a domain present in an ingested threat intelligence feed"
    severity = "High"
  events:
    $dns.metadata.event_type = "NETWORK_DNS"
    $dns.network.dns.questions.name = $domain
    $dns.principal.hostname = $host

    $ioc.graph.metadata.entity_type = "DOMAIN_NAME"
    $ioc.graph.metadata.source_type = "ENTITY_CONTEXT"
    $ioc.graph.entity.hostname = $domain
  match:
    $host, $domain over 1h
  outcome:
    $risk_score = max(if($ioc.graph.metadata.threat.severity = "HIGH", 85, 50))
    $feeds = array_distinct($ioc.graph.metadata.threat.threat_feed_name)
  condition:
    $dns and $ioc
}
```

- Google indicators are already used by **Applied Threat Intelligence** curated detections (the `GTI_IOC` feed); write your own rule for your feeds or for a logic ATI does not cover.
- A rule with a `graph` join is a multi-event rule and needs `match`. Rules support at most two joins with entity context.
- Filter the event side tightly (event type, direction, action) before joining: joining high-volume streams without filters causes timeouts and false positives.

> **Exam tip.** Reconciling means combining: "IOC matched **and** the host is a production server owned by finance" is a better alert than either fact alone. Look for answers that join intelligence with entity context.

<!-- section: data-tables-risk | objectives: 4.1.4 -->
## Risk values with data tables

**Data tables** are multicolumn lookup tables (string, regex, CIDR or number columns) that rules and searches can read. Reference lists are one-dimensional; data tables let one row carry several attributes, such as a user and a risk tier.

| Syntax | Meaning |
| --- | --- |
| `$e.field = %table.column` | Row-based join: all equalities on the same table refer to the same row |
| `$e.field in %table.column` | Column membership, any row |
| `net.ip_in_range_cidr($e.principal.ip, %table.column)` | CIDR column |
| `re.regex($e.principal.hostname, %table.column)` | Regex column |

```text
rule privileged_user_login_from_new_country {
  meta:
    description = "Login by a user listed in the privileged_users data table, scored by risk tier"
    severity = "Medium"
  events:
    $e.metadata.event_type = "USER_LOGIN"
    $e.security_result.action = "ALLOW"
    $e.target.user.userid = $user
    $e.target.user.userid = %privileged_users.userid
    %privileged_users.risk_tier = $tier
  match:
    $user over 1h
  outcome:
    $risk_score = max(if($tier = "critical", 90, 60))
    $countries = array_distinct($e.principal.ip_geo_artifact.location.country_or_region)
  condition:
    $e
}
```

Facts the exam can use:

- A rule with a data table join is a multi-event rule and needs `match`.
- Limits: 1,000 data tables per account, 10 million rows and 10 GB per table, up to 10 join statements and 10 `in` statements (5 each for regex and CIDR).
- Row TTL from 1 hour to 365 days; a row TTL overrides the table default.
- Rules and searches can **write** to a data table with `write_row` in an `export` section (outcome variables only; updates queryable after about five minutes).
- Updating the table changes the rule's behavior without editing the rule: the SOC can raise a user's tier during an investigation.

> **Exam trap.** Hard-coding user names or risk values in the rule text forces a rule change each time the list changes. When the requirement is "maintainable by analysts" or "risk profile changes often", use a data table.

<!-- section: low-prevalence | objectives: 4.1.8 -->
## New and low-prevalence processes, domains and IP addresses

Unknown does not mean benign: new infrastructure has no reputation yet. Google SecOps computes **derived context** for this:

| Entity | Prevalence fields | First and last seen |
| --- | --- | --- |
| Domain | `entity.domain.prevalence.day_count`, `day_max`, `rolling_max` (and `_sub_domains` variants) | `entity.domain.first_seen_time`, `last_seen_time` |
| File hash | `entity.file.prevalence.*` | `entity.file.first_seen_time`, `last_seen_time` |
| IP address | `entity.artifact.prevalence.*` | `entity.artifact.first_seen_time`, `last_seen_time` |
| Asset, user | None | `first_seen_time` only |

`rolling_max` is the highest daily value over the previous 10 days. Statistics take about 36 hours to appear and are not computed retroactively.

```text
rule rare_domain_contacted {
  meta:
    description = "DNS lookup of a domain seen from at most three internal IPs in the last ten days"
    severity = "Low"
  events:
    $dns.metadata.event_type = "NETWORK_DNS"
    $dns.network.dns.questions.name = $domain
    $dns.principal.hostname = $host

    $prevalence.graph.metadata.entity_type = "DOMAIN_NAME"
    $prevalence.graph.metadata.source_type = "DERIVED_CONTEXT"
    $prevalence.graph.entity.hostname = $domain
    $prevalence.graph.entity.domain.prevalence.day_count = 10
    $prevalence.graph.entity.domain.prevalence.rolling_max > 0
    $prevalence.graph.entity.domain.prevalence.rolling_max <= 3
  match:
    $host over 1h
  outcome:
    $risk_score = 35
  condition:
    $dns and $prevalence
}
```

Other methods: a statistical search or dashboard ordered ascending on `count_distinct(principal.hostname)` per process hash or domain; a rule counting first occurrences per key. Prevalence joins increase the data queried and can cause a rule error: add filters or shorten the window.

> **Exam tip.** "Domains that are not in any threat intelligence feed but are rarely contacted" is a prevalence question, not an IOC question. Low prevalence plus another weak signal (newly registered domain, unusual process) makes a usable detection.

<!-- section: entity-context-rules | objectives: 4.1.9 -->
## Entity context for accuracy and dynamic risk scoring

Context lets one rule behave differently by asset or user, which cuts false positives without blind exclusions:

| Context source | Use in a rule |
| --- | --- |
| Identity provider context (title, department, groups) | Raise risk for administrators; exclude service accounts of a known team |
| Cloud Asset Inventory and CMDB (environment, owner, labels) | Alert only on production; raise risk for internet-facing resources |
| Vulnerability scan context | Raise risk when the target asset has an exploitable CVE |
| Threat intelligence (GTI, own feeds) | Raise risk when the remote IP or domain is a known indicator |

Dynamic risk scoring in the outcome, with an entity join on the user (excerpt of a rule):

```text
  events:
    $login.metadata.event_type = "USER_LOGIN"
    $login.target.user.userid = $user
    $ctx.graph.metadata.entity_type = "USER"
    $ctx.graph.metadata.source_type = "ENTITY_CONTEXT"
    $ctx.graph.entity.user.userid = $user
  match:
    $user over 1h
  outcome:
    $risk_score = max(30
      + if(re.regex($ctx.graph.entity.user.title, `(?i)admin`), 40, 0)
      + if($ctx.graph.entity.user.department = "Finance", 20, 0))
  condition:
    $login and $ctx
```

- Context is matched at the event time through its validity interval; stale context gives stale scores.
- Outcome variables do not split detections: two detections with the same match values and window are deduplicated even if their risk scores differ.
- The `$risk_score` outcome feeds Risk Analytics; the rule's `severity` in `meta` does not.

> **Exam trap.** Excluding a noisy host by name in the rule hides it forever. Using context (environment label, owner group) or a data table keeps the exclusion accurate as the inventory changes.

<!-- section: composite-detections | objectives: 4.1.12 -->
## Composite detections

A **composite rule** takes **detections** from other rules as input, optionally together with UDM events and entity data, to find multi-stage attacks. It is always a multi-event rule with `events`, `match` and `condition`.

| Detection field | Example |
| --- | --- |
| Rule ID (recommended, stable) | `$d.detection.detection.rule_id = "ru_e0d3f371-6832-4d20-b0ad-1f4e234acb2b"` |
| Rule name (exact or regex) | `$d.detection.detection.rule_name = /Recon/` |
| Outcome variable of the input rule | `$d.detection.detection.variables["user"].string_val` |
| Detection start time | `$d.detection.time_window.start_time.seconds` |

```text
rule recon_then_exfiltration_same_user {
  meta:
    description = "Recon detection followed by a large-download detection for the same user"
    severity = "Critical"
  events:
    $recon.detection.detection.rule_name = /Recon/
    $recon.detection.detection.variables["user"].string_val = $user

    $exfil.detection.detection.rule_name = /LargeDownload/
    $exfil.detection.detection.variables["user"].string_val = $user

    $recon.detection.time_window.start_time.seconds < $exfil.detection.time_window.start_time.seconds
  match:
    $user over 7d
  outcome:
    $risk_score = 95
  condition:
    $recon and $exfil
}
```

Design guidance:

- Input rules must expose the join key as an **outcome variable** (here `user`), otherwise the composite has nothing to join on.
- Composite rules accept long match windows: the documented maximum match window for rules over detections is **14 days** (the match section reference gives 48 hours for event rules), and each input detection already summarizes its own window. Long windows make the composite rule run less often. Maximum depth of a composite chain: 10 rules.
- Composite rules can reference `meta` fields, `match` variables and `outcome` variables of input rules; Google recommends joining on these rather than on event samples.
- Input rules are building blocks: run them without alerting so analysts only see the composite alert.
- Hop windows can make one detection match two adjacent windows; use a suppression window to rate-limit duplicates.

> **Exam trap.** To correlate "low-severity A, then B, then C over two days", do not widen one huge multi-event rule over raw events: write focused rules and correlate their detections in a composite rule.

<!-- section: gemini-rules | objectives: 4.1.13 -->
## Creating rules with Gemini

In the Gemini pane, describe the behavior in English, for example: "Create a rule to count how many DNS responses were truncated per principal asset host." Gemini returns a YARA-L rule with `meta` (author "Gemini in Google SecOps", the prompt as description), `events`, `match`, `outcome` and `condition`.

Workflow:

1. Prompt with the data source, the behavior, the grouping entity and the threshold.
2. Click **Open in rule editor** and review: fields, event types, window, condition, risk score.
3. Test the logic (for example with a retrohunt over a short period, alerting off) and tune thresholds.
4. Click **Save New Rule**; the rule is **not** enabled automatically. Enable **Live Rule** from the rule's menu when validated.

Treat the output as a draft: check every field, the window and the condition, and finish complex correlations, composite rules and data table logic by hand in the Rules Editor.

> **Exam trap.** A generated rule is never deployed as is. The correct sequence is generate, review in the Rules Editor, test, save, then enable.

<!-- section: key-points -->
## Key points

- Required sections: `meta`, `events`, `condition`; `match` makes a rule multi-event.
- Windows: hop (`over`), sliding (`over ... after/before $pivot`), 1 minute to 48 hours; tumbling (`by`) is Pre-GA.
- `#var` counts events, `$var` requires existence; `$risk_score` sets the detection risk.
- Join IOC entities (`graph.`) with events and user or asset context; at most two entity joins per rule.
- Data tables: row joins and `in` membership; analysts update risk tiers without editing rules.
- Prevalence and first-seen fields (`DERIVED_CONTEXT`) find rare domains, hashes and IPs absent from intelligence.
- Composite rules correlate detections via outcome, match or meta values; match window up to 14 days; depth up to 10; input rules without alerting.
- Gemini drafts rules; review, test, save and enable manually.
