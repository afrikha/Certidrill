Detection that floods the analysts misses attacks as surely as detection that stays silent. Topic 2.15 asks you to recommend a tuning change across rules, filters and policies: which layer to change, and how narrowly. Topic 2.24 asks you to troubleshoot a detection rule that never fires, fires late or fires too often. Exam items give an alert history, a rule or a requirement ("stop the noise without losing coverage") and ask for the change that meets every stated constraint.

<!-- section: tuning-levers | objectives: 2.15.1 -->
## What you can tune: rules, filters and policies

NIST SP 800-94 lists the classic levers of a detection product: thresholds, lists of known bad and known good entities, alert settings (on or off, severity, what to record, who to notify, which prevention action) and, on some products, the detection code itself. The same levers exist from the firewall to the SIEM:

| Lever | What changes | What does not change |
| --- | --- | --- |
| Severity, priority, risk score | The order in which analysts look | The number of matches |
| Alert limiting or throttling | How many alerts one situation produces | Detection: the first alert still arrives |
| Rule logic (more specific condition) | Which events match | Other rules |
| Exception (allow list, `not filter`, pass rule) | Named, known activity stops matching | Everything outside the exception stays detected |
| Threshold inside the rule | How many matches are needed before an event exists | The matching itself |
| Suppression | Whether anyone is told | The rule still triggers |
| Disabling a rule | This detection disappears for everyone | The other rules |
| Trust or bypass policy | Traffic is no longer inspected by any rule | Nothing is left to detect it here |

From top to bottom, the table goes roughly from the least to the most coverage lost. Recommend the **narrowest** lever that satisfies the requirement.

> **Exam trap.** Suppression hides an event, it does not necessarily stop the action. Cisco warns that a suppressed intrusion rule set to drop still drops the traffic, now silently. "Users lose the connection and there is no event" points to a suppressed or non-logging drop rule.

<!-- section: classify-first | objectives: 2.15.1 -->
## Classify the alerts before touching the rule

The right change depends on **why** the alerts are unwanted. Record a disposition for each alert, because the pattern of dispositions tells you what to fix:

| What the investigation found | Meaning | Tuning |
| --- | --- | --- |
| The rule matched activity it was not written for | False positive, incorrect logic | Fix the rule: field, direction, more specific pattern |
| The data was wrong (bad parsing, stale asset record) | False positive, inaccurate data | Fix the source or the lookup, not the rule |
| The rule matched the right activity, which was authorized | Benign positive | Narrow exception, with an owner and a review date |
| Real attack, 200 alerts for one event | True positive, repeated | Limit or throttle by source and target; keep the first |
| Real attack, no alert | False negative | Correct the logic, add data, lower the threshold |

Every reduction of false positives can create false negatives. SP 800-61 Rev. 3 asks to tune monitoring technologies to bring **both** down to acceptable levels, not to bring alerts to zero.

A good exception answers four questions:

1. **Who and what?** Combine conditions: this account **and** this parent process **and** these servers. One condition alone ("any process run by this account") also covers whoever steals the account.
2. **Where?** In the one rule that is noisy, not in a global list.
3. **Until when?** Give it an expiry or a review date. NIST asks to check lists regularly and confirm that every entry is still accurate and necessary.
4. **Who decided?** Record the ticket, the owner and the evidence.

> **Exam trap.** "The vulnerability scanner sets off 3,000 IPS events every Sunday." Disabling the rules removes them for real attackers too. The answer is an exception limited to the scanner's address, and to its time window if the tool allows it.

<!-- section: tuning-by-device | objectives: 2.15.1 -->
## Tuning by device and policy

| Device or software | Typical noise | Recommended change | Change to avoid |
| --- | --- | --- | --- |
| Firewall | Broad permit rules, logs of every internet scan | Tighten or remove unused rules; log the rules you will really use | "Permit any" to stop complaints |
| IPS | Rules for software you don't run | Disable the rules for absent or patched software, correct the network variables | Bypassing inspection for a whole subnet |
| EDR | A backup or database program scanned constantly | Process exclusion with a full path | Excluding all of `C:\`, or interpreters such as `python` or `bash` |
| Email security | A supplier's messages in quarantine | Exception for that sender, valid only when DMARC passes (SPF or DKIM passes for a domain aligned with the visible From address) | Allowing a domain by its visible From address |
| DLP | Any 16 digits treated as a card number | Validation of the digits, nearby keywords, minimum count | Exempting a department |
| WAF | One form field blocked | Exclude that parameter from that one rule | Turning the WAF to monitoring only |
| SIEM | One rule creates half of the queue | Better logic, throttle, or a contribution to a risk score | Closing the alerts in bulk every morning |

For intrusion rules, Cisco documents each option with its cost:

- A **Trust** rule in the access control policy removes inspection for that traffic.
- **Disabling** a rule removes its coverage; it suits rules for old vulnerabilities that you have patched.
- A **threshold** reduces the number of events but keeps some.
- A Snort **pass** rule stops one detection for one host while its other traffic is still inspected, but it is written by hand and must be maintained.

Cisco Secure Endpoint guidance follows the same logic. Prefer process exclusions to path or wildcard ones, use as few wildcards as possible, document why each exclusion exists, and move a compromised computer to a policy **without** exclusions.

For a SIEM rule that is weak alone, a risk score is often the best choice: each match adds points to the user or host, and one alert is raised when the total exceeds a limit.

**Prevention needs more caution than detection.** A new blocking rule starts in alert mode; you compare its matches with normal traffic and move to blocking when they are confirmed abnormal.

<!-- section: snort-thresholds | objectives: 2.15.1, 2.24.1 -->
## Thresholds in practice: a Snort rule

```text
alert tcp $EXTERNAL_NET any -> $HOME_NET 22 (
    msg:"EXAMPLE many SSH connections from one source";
    flow:established,to_server;
    content:"SSH",nocase,offset 0,depth 4;
    detection_filter:track by_src,count 30,seconds 60;
    sid:1000401; rev:2;
)
```

- `flow` limits the rule to client traffic on an established connection, `content` looks for the SSH banner.
- `detection_filter` is evaluated **last**. The rate must be **exceeded**: here, the rule generates an event only after more than 30 matches in 60 seconds from the same source, all destinations together. A rule can have only one.
- `rev:2` shows that the rule was changed: the `sid` stays, `rev` goes up by one.

**An event proves** that one source opened many SSH connections in a minute. **It doesn't prove** that passwords failed (the rule never reads the result) or that someone got in. **Next**: read the authentication log of the target.

Limiting the **output** is a different setting. In the Snort documentation, `event_filter` has three types, which Cisco's threshold options also use:

| Type | With count 10, seconds 60 |
| --- | --- |
| `limit` | Reports the first 10 events in the period, ignores the rest |
| `threshold` | Reports every tenth event |
| `both` | Reports once per period, after 10 events |

> **Exam trap.** A threshold tracked **by source** has two weaknesses. Many users behind one NAT address or jump host add up and cross it together (false positive). A distributed attack keeps each source below it (false negative): count by **destination** or by target account instead.

<!-- section: sigma-exception | objectives: 2.15.1, 2.24.1 -->
## A narrow exception in a rule

Sigma describes detections in a format that is converted into the search language of a SIEM:

```yaml
title: Scheduled Task Created From A User Profile
status: test
logsource:
  category: process_creation
  product: windows
detection:
  selection:
    Image|endswith: '\schtasks.exe'
    CommandLine|contains|all:
      - '/create'
      - 'C:\Users\'
  filter_deployment:
    ParentImage: 'C:\Program Files\ExampleDeploy\agent.exe'
  condition: selection and not filter_deployment
falsepositives:
  - Software deployment tools
level: medium
```

Fields of one selection are combined with AND, the values of a list with OR unless `all` is added. The exception names the full path of one parent program. The `falsepositives` field is only advice for the analyst: converters ignore it, so writing "deployment tool" there filters nothing.

Two frequent errors: a filter that is defined but missing from `condition` has no effect, and `selection or not filter_deployment` matches almost every process on the network.

> **Exam tip.** To keep shared or vendor rules intact, put local exceptions in a separate layer. Sigma has filter files for this, applied at conversion. If you edit the vendor's rule itself, NIST notes that the edit may have to be repeated after each product update.

<!-- section: rule-never-fires | objectives: 2.24.1 -->
## Troubleshooting: the rule never fires

Work from the data to the alert, and stop at the first broken link:

| Order | Question | Typical cause |
| --- | --- | --- |
| 1 | Is the event generated on the source? | Audit policy off, no agent on the host |
| 2 | Does it reach the SIEM? | Forwarder stopped, port blocked, filter at collection |
| 3 | Is it parsed, with the right time? | Format changed after an upgrade, wrong time zone |
| 4 | Do field names and values match the rule? | `user` against `TargetUserName`, `EXAMPLE\ana` against `ana` |
| 5 | Does the logic match a known example? | AND in place of OR, wrong direction, threshold too high |
| 6 | Does the search run, over the right period? | Disabled, skipped, window too short |
| 7 | Is the alert hidden? | Throttle, suppression, exception too broad |

For step 5, three classic errors:

- One event can't have two event IDs. A failure followed by a success needs a **correlation** of two rules.
- In Snort 3, `http_uri` holds the decoded URI. Text in percent-encoded form is found only in `http_raw_uri`.
- To match a server's response, reverse the header of the rule and use `flow:to_client`.

Example: the Sigma rule above works on servers with Sysmon and never fires on workstations that only send the Windows Security log. The converted searches show the difference:

```text
source="WinEventLog:Microsoft-Windows-Sysmon/Operational" EventCode=1
  Image="*\\schtasks.exe" CommandLine="*/create*" CommandLine="*C:\\Users\\*"
  NOT ParentImage="C:\\Program Files\\ExampleDeploy\\agent.exe"

source="WinEventLog:Security" EventCode=4688
  NewProcessName="*\\schtasks.exe" CommandLine="*/create*" CommandLine="*C:\\Users\\*"
  NOT ParentProcessName="C:\\Program Files\\ExampleDeploy\\agent.exe"
```

The field names were mapped correctly, so step 4 is good. The fault is at step 1: in event 4688, the command line is **empty by default**, until the policy "Include command line in process creation events" is enabled. The search is valid and finds nothing. The repair is on the workstations, not in the rule. Logged command lines may contain secrets: protect access to them.

> **Exam trap.** No alert proves nothing by itself. Before concluding "no attack", generate a harmless test event that the rule must catch and follow it through the seven steps.

<!-- section: late-or-noisy | objectives: 2.24.1 -->
## Troubleshooting: late, missed or repeated alerts

A detection runs every 15 minutes over the last 15 minutes of **event time**. It works for headquarters and misses events from a branch. Compare the time of the event with the time of indexing:

```text
index=endpoint earliest=-24h
| eval delay_sec=_indextime-_time
| stats min(delay_sec) avg(delay_sec) max(delay_sec) BY host

host          min(delay_sec)   avg(delay_sec)   max(delay_sec)
WS-014                     2                6               31
WS-022                     1                5               28
BR-LYON-03              1260             1510             1984
```

- **Proves**: events from `BR-LYON-03` become searchable 21 to 33 minutes after they occur. Each one arrives when its 15-minute window has already been searched, so the detection never sees it.
- **Does not prove**: the cause. A slow link or an overloaded forwarder gives a variable delay. A constant 3,600 seconds suggests a time zone error, and a negative delay a timestamp in the future.
- **Next**: search a longer, overlapping window and throttle the duplicates, or search by index time, which can slow the search and change its logic; then repair the forwarder. The window must cover the greatest delay plus the interval between two runs, and the throttle must last longer than the window.

| Symptom | First thing to check |
| --- | --- |
| The same event alerts several times | Overlapping windows without a throttle |
| One alert, then silence, although other hosts are attacked | Throttle grouped on too few fields: group by user **and** host |
| Silence for every host after the first alert | Throttle on a field that the search does not return: it is null everywhere, so all results look identical. After `stats`, only the counted fields and the fields of `BY` remain |
| Gaps when the platform is busy | Runs skipped by the scheduler: in Splunk, continuous scheduling never skips a run, real-time scheduling can |
| Alerts stop after an application upgrade | New log format, fields no longer extracted |

<!-- section: test-release | objectives: 2.15.1, 2.24.1 -->
## Test, release and measure a change

NIST advises treating changes to detection code like any other change to production code:

1. **Reproduce** the problem with saved events: some that must match, some that must not.
2. **Change one thing**, as narrowly as possible.
3. **Test on past data**: count the alerts removed and read a sample of them. If a true positive is among them, the change is too broad.
4. **Run it silently** first. Splunk Enterprise Security, for example, can put a detection in Testing status: its findings go to separate test indexes, away from the analyst queue.
5. **Release a new version** with its reason, so that you can roll back.
6. **Measure** after release: alert volume, share of false positives, and whether the positive test still fires. Review baselines and lists periodically.

> **Exam tip.** "Alerts fell by 90 %" is not a proof of success. The same result comes from a broken log source. Pair it with a test that shows that the rule still detects.

<!-- section: key-points -->
## Key points

- Choose the narrowest lever: better logic, exception, threshold or throttle before suppression, bypass or disabling.
- Classify first: incorrect logic, inaccurate data, benign positive and repeated true positive need different changes.
- An exception combines several conditions, applies to one rule, and has an owner and a review date.
- Suppression hides events; a suppressed drop rule still drops. A trust rule removes inspection.
- `detection_filter` decides whether an event exists; `limit`, `threshold` and `both` decide how many are reported. Tracking by source fails with NAT and with distributed attacks.
- A silent rule: check generation, transport, parsing, field names, logic, schedule, then throttles and exceptions.
- Late data needs an overlapping window or index time. A throttle on a missing field silences everything.
- Test on past data, release as a version, and prove that the rule still detects.
