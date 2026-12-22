Two topics meet in this chapter. Topic 3.4 gives you the output of an analytics engine that learned the normal traffic of a network, and asks you to put the events of an attack in order. Topic 3.6 asks which facts are indicators of compromise (IOCs) and which are indicators of attack (IOAs), because they lead to different actions. In both cases the model gives you detections; the story, its gaps and the next decision are your work.

<!-- section: predictive-analysis | objectives: 3.4.1 -->
## What predictive analysis of traffic means

A signature asks "does this traffic match something known to be bad?" Predictive analysis asks "does this traffic match what this device **should** be doing now?" The engine learns from flow records, predicts the expected behavior, measures the difference, then correlates the differences.

Cisco describes five dimensions in the entity model of Secure Cloud Analytics, and they are a good checklist for any product:

| Dimension | Question | Example of deviation |
| --- | --- | --- |
| Forecast | Does the device behave as its past predicts? | Ten times the expected upload |
| Group | Does it behave like similar devices? | One printer of forty talks to the internet |
| Role | Does it behave like its function? | A file server browses the web |
| Rule | Does it break a policy? | Remote desktop from a guest network |
| Consistency | Has it changed critically, in transmission or access? | A quiet workstation contacts 200 hosts |

Two limits decide many questions:

- **History.** A model needs a learning period. In Secure Network Analytics 7.5.0, some alerts need none, others 1, 7 or 36 days. Until then, the absence of an alert doesn't show the absence of the event. A model that learned while the attacker was already present treats the attack as normal.
- **Content.** Flow records say who, when, how long and how much, not what. For encrypted sessions, Cisco's analysis uses the sequence of packet lengths and times and the unencrypted first data packet, without decrypting.

> **Exam trap.** "Predictive" doesn't mean that the engine knows the attacker's next step. It predicts **normal** traffic, or estimates the likelihood that a device is compromised or a server is risky. The next step of the attack is a hypothesis that you check.

<!-- section: forecast-reading | objectives: 3.4.1 -->
## Reading a forecast against reality

The Splunk `predict` command forecasts a time series and adds a lower and an upper limit, by default at 95 percent. Outbound volume of one workstation, in MB per hour (invented values, column names shortened to `lower95` and `upper95`):

```text
index=netflow src_ip=10.30.8.21 direction=outbound
| eval mb=bytes_out/1048576
| timechart span=1h sum(mb) AS out_mb
| predict out_mb

_time              out_mb   prediction(out_mb)   lower95   upper95
2026-12-16 08:00       38                   41        12        70
2026-12-16 09:00       73                   46        17        75
2026-12-16 10:00      965                   52        20        84
2026-12-16 11:00     3140                   49        15        83
2026-12-16 12:00        6                   44        13        75
```

| Row | Interpretation |
| --- | --- |
| 09:00 | Inside the interval, near the limit: nothing to conclude |
| 10:00 and 11:00 | Far above the limit, two hours in a row: a real change of behavior |
| 12:00 | **Below** the lower limit: also a deviation. Did the transfer end, was the device switched off, or did a record source stop? |

- **Proves**: this device sent about 4 GB more than expected between 10:00 and 12:00.
- **Does not prove**: exfiltration. A first cloud backup gives the same curve.
- **Next**: identify the destination and the process, and look at what the device did **before** 10:00.

> **Exam trap.** A 95 percent interval is not an alarm limit for each point. Splunk's documentation says that it is typical for some values to fall outside. One isolated point slightly above the line is weak; several consecutive points, or a large distance, are strong.

<!-- section: pattern-to-stage | objectives: 3.4.1 -->
## From a traffic pattern to a stage of the attack

| Pattern in the traffic | Possible stage (ATT&CK tactic) | Innocent explanation to exclude |
| --- | --- | --- |
| Outside address tests many ports | Reconnaissance | Internet background noise, an authorized test |
| First remote access from a new country | Initial Access | Traveling user, VPN exit |
| Small, regular sessions to a new outside host | Command and Control | Update agent, monitoring, a web page left open |
| Several devices contact one workstation just before it contacts an outside host | Command and Control through an internal relay | Proxy or update server |
| One inside device contacts many inside addresses | Discovery | Vulnerability scanner, inventory tool |
| Many failed connections to one service | Credential Access | Expired password of a service account |
| New SMB or remote desktop sessions between workstations | Lateral Movement | Support team |
| Large download from an unusual inside server | Collection | New backup or migration |
| Similar volume sent outside shortly after | Exfiltration | Planned copy to a partner or cloud |
| Sudden traffic toward one target from many devices | Impact (denial of service) | Software distribution |

Regularity is a clue, not a proof: Cisco's guide for the beaconing event says that the behavior **can** be caused by malware, "but that is not always the case". Direction, first contact, volume and the owner of the destination decide.

<!-- section: order-events | objectives: 3.4.1 -->
## Putting the events in order

The analyst receives five detections, in the order in which the engine produced them. The names are observation types of Secure Network Analytics; the table is a simplified arrangement with invented values.

```text
Detected  Device       Observation                Started  Details
09:40     10.30.8.21   Heartbeat                  09:12    198.51.100.61:443, period 300 s
09:52     10.30.8.21   IP Scanner                 09:47    range 10.30.1.0/24, port 3389
10:01     10.30.8.21   Multiple Access Failures   09:55    10.30.1.15:3389, 46 failed attempts
11:02     10.30.1.15   Heartbeat                  10:31    198.51.100.61:443, period 300 s
11:47     10.30.8.21   Potential Data Forwarding  10:18    source 10.30.1.15, download 4.1 GB
                                                  10:51    sink 203.0.113.140, upload 4.0 GB
```

Sort by **start**, not by detection. The data forwarding was reported last because the engine had to see both halves, but the download began at 10:18, before the first heartbeat of the server.

| Time (UTC) | Event | Stage |
| --- | --- | --- |
| Before 09:12 | **Not visible** | Initial Access, Execution |
| 09:12 | Workstation starts regular sessions to an outside host | Command and Control |
| 09:47 | It scans the server network for remote desktop | Discovery |
| 09:55 | 46 failed attempts on one server | Credential Access |
| 09:55 to 10:18 | **Inferred**: access to the server obtained | Lateral Movement |
| 10:18 | 4.1 GB copied from the server to the workstation | Collection |
| 10:31 | The server contacts the **same** outside host | Command and Control on a second device |
| 10:51 | 4.0 GB leave for a different address | Exfiltration |

- **Proves**: two devices contact the same new address with the same period, and similar volumes entered and left the workstation in sequence.
- **Does not prove**: which files, with which account, or how the workstation was compromised.
- **Next**: isolate **both** devices, block both outside addresses, read the server's logon events between 09:55 and 10:18, and look at the workstation's process and email history before 09:12.

> **Exam trap.** The first alert is not the start of the attack. The first visible event here is already command and control, so something ran on the workstation earlier. An answer that calls 09:12 "initial access" is wrong.

<!-- section: sequence-rules | objectives: 3.4.1 -->
## Rules for a defensible sequence

1. **One clock.** Convert to UTC and correct the offset of each source before you compare: if a clock is fast, subtract its advance.
2. **Start, end, detection** are three different times. Flow records are exported after or during the session, so a long session can appear late. Start = recorded end minus duration.
3. **Order is not cause.** Two events in sequence need a link: same device, account, destination, file size. A smaller upload doesn't exclude exfiltration: data can be compressed first.
4. **Name the gaps.** Write "not visible" or "inferred", never a fact that no source shows.
5. **Test a second story.** Would an administrator's migration explain all five events? It would explain the copy, not 46 failures and an unknown destination.
6. **Use the sequence to look ahead.** The stage reached tells you where to look and what to protect now:

| Last stage seen | Priority |
| --- | --- |
| Discovery | Isolate the source; watch the scanned servers for new logons |
| Credential Access or Lateral Movement | Protect the accounts used, search the same source on every server |
| Collection, no upload yet | **Block outbound traffic at once**: the data is still inside |
| Exfiltration | Stop the transfer, establish what left, start notification checks |

AI tools can propose the narrative. In Cisco XDR, for example, detections are correlated by shared observables, overlapping timelines and related attack patterns, and an attack graph shows the progression. Check a generated story like a colleague's: each step needs its event, and a grouping by a shared address can join two unrelated cases that use the same proxy or cloud service.

> **Exam tip.** Ordering questions often include one event with a late **detection** time. Read the column headings before you sort.

<!-- section: ioc-ioa | objectives: 3.6.1 -->
## IOC and IOA

Cisco's definition: IOCs are clues that a network or endpoint **has been** breached, evaluated afterwards to understand what happened; IOAs signal an attack **while it is happening**. NIST SP 800-150 uses a single word, indicator, for artifacts that suggest that an attack is imminent or underway, or that a compromise may have already occurred. The border isn't strict: the same Cisco page also lists "behavioral" IOCs, such as repeated failed logins.

| | IOC | IOA |
| --- | --- | --- |
| Answers | Was this known thing here? | Is somebody doing this now? |
| Form | Artifact: hash, address, domain, file path, registry value, mutex | Behavior or sequence that shows intent |
| Depends on | Knowledge of an earlier attack | Knowledge of normal behavior and of techniques |
| Strong against | Known malware, search in past logs | New tools, legitimate programs that are misused |
| Weak when | The attacker changes the value | Administrators do the same thing |
| Lifetime | Short for addresses, longer for file and host artifacts | Long: a method changes less often than an address |
| Typical use | Block, search hosts and archives, share | Real-time rule, correlation, hunting |

> **Exam trap.** The difference is not "network against endpoint", nor "low against high severity". Ask whether the item is a **value** left by a known attack or an **action** that reveals the attack in progress.

<!-- section: classify | objectives: 3.6.1 -->
## Determining known IOCs and IOAs

| Item in the exhibit | Classification | First action |
| --- | --- | --- |
| SHA-256 listed in a threat report | IOC | Block it, search all hosts. A match in a mail quarantine or on an analysis machine isn't a compromise |
| Query for a domain of a known command server | IOC | Find the process and the date of the first query |
| Mutex or autorun value of a documented malware family | IOC | Search all hosts |
| Local administrator account that the attacker created | IOC | Disable it, search for its use elsewhere |
| A document reader starts a script interpreter that downloads a file | IOA | Isolate the host, read the command line |
| Many failed logons, then a success from the same source | IOA | Protect the account, check what followed |
| Repeated MFA requests, then an approval | IOA | End the session, reset the password |
| A workstation scans the server network, then opens remote sessions | IOA | Isolate the source |
| The security agent is stopped, then the event log is cleared | IOA | Isolate; use the logs already forwarded |
| Hundreds of files renamed per minute on a share | IOA | Cut the session at once |
| One failed logon, one port scan from the internet | Neither alone | Keep as context |

The same event can give both. In the previous exhibit, the **pattern** (new regular sessions, then a scan, then failures on a server) is an IOA: it was usable at 09:55, with no knowledge of this attacker, 56 minutes before the upload. The **values** 198.51.100.61 and 203.0.113.140 are IOCs once the case is confirmed: load them into the tools and search the last months of logs.

That gives a cycle: the IOA detects, the investigation extracts IOCs, the IOCs find the other victims, and the lesson learned becomes a new IOA rule.

```text
IOC search   dest_ip IN (198.51.100.61, 203.0.113.140), last 90 days
Result       10.30.8.21, 10.30.1.15, 10.30.8.77 (first contact 2026-12-09 14:20)
```

A third device had contacted the server a week earlier. The start of the incident moves to 9 December at the latest, and the workstation of the first alert is perhaps not the first victim. Restore only from a backup older than the earliest evidence, and check it for indicators first.

A legitimate tool used by the attacker is a special case: don't block its hash, write a rule on the unusual host or account.

> **Exam trap.** No IOC match means "not **known**", not "clean", and the search covers only the period that the logs still contain. Conversely, one match on an address shared by many sites is not a confirmed compromise. Check the context, the date and the process. Reports often write indicators in a **defanged** form: `[.]` for a dot, `hxxp` for `http`. Restore the real value before you search, or the logs return nothing.

> **Exam tip.** Requirement "detect an attacker who uses new tools": IOA, behavior. Requirement "find out whether the malware of the sector alert was here last month": IOC, search in archives.

<!-- section: key-points -->
## Key points

- Predictive analysis compares traffic with expected behavior: forecast, group, role, rule, consistency. It needs history and doesn't read content.
- A forecast interval is probabilistic: look at the distance and at consecutive points, above and below.
- A traffic pattern suggests a stage; exclude the innocent explanation with destination, direction, first contact and process.
- Sort by start time in UTC, not by detection time. Mark what is inferred and what is not visible.
- The first alert is rarely the start. Command and control means that something already ran.
- The stage reached sets the priority: data collected but not yet sent means block outbound traffic now.
- IOC: artifact of a known compromise, good for blocking and searching the past. IOA: behavior that reveals an attack in progress, good against unknown tools.
- IOAs detect, investigations extract IOCs, IOCs find the other victims.
