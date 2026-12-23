A vulnerability is being exploited and no patch exists. Topic 3.6 asks you to recommend a response to zero-day exploitation: assess the risk, estimate the probability of exploitation, collect and process data in the SIEM, and use that data in AI-based predictive vulnerability management. The exam tests the order of decisions and the meaning of each score. It never asks how an exploit works, and you never need that to protect the asset.

<!-- section: definitions | objectives: 3.6.1 -->
## Zero-day, n-day and what the scores can say

NIST SP 800-40 Rev. 4 describes a **zero-day attack** as the exploitation of a previously unknown vulnerability. When the vulnerability is public, risk usually rises, because more attackers build exploits. An **n-day** is known, and usually has a patch that isn't installed yet.

The usual tools of vulnerability management depend on information that a zero-day doesn't have yet:

| Source | What it states | For a zero-day |
| --- | --- | --- |
| Vulnerability scanner | A known vulnerability was found on this asset | No check exists before the disclosure |
| CVSS | **Severity** of the vulnerability | No score, or a provisional one |
| EPSS (FIRST) | **Probability** (0 to 1) that exploitation activity will be observed in the next **30 days** | None without a published CVE |
| CISA KEV catalog | Exploitation **has been** confirmed | Needs a CVE ID, reliable evidence of active exploitation **and** a clear remediation action |
| IPS signatures, file hashes | A known pattern is present | Missing or incomplete in the first hours |

What remains is your own knowledge: which assets run the product, who can reach them, what they are worth, and what they are doing now.

> **Exam trap.** "No scanner finding", "no EPSS score" or "not in KEV" never proves that an asset is safe from a zero-day. It shows that the source has nothing to say yet.

<!-- section: first-hours | objectives: 3.6.1 -->
## The response, step by step

Situation: a vendor announces that a flaw in its remote access gateway is being exploited. There is no patch; the advisory gives a workaround and some indicators. Your organization has two gateways. A sound order:

1. **Validate and scope.** Is the source trustworthy? Which assets run the affected product, version **and** feature? This rests on the inventory.
2. **Assess exposure and value.** Internet-facing? Which data, accounts and networks lie behind it?
3. **Look for compromise.** Search the indicators and unusual behavior **back in time**, before the date of the announcement.
4. **Preserve evidence** on exposed or suspect systems, volatile data first, before changing them.
5. **Apply emergency mitigation**: disable the feature, restrict access, isolate the asset, add an IPS rule.
6. **Monitor closely** the asset and everything it can reach.
7. **Patch** when the fix is available, after a short test, on an accelerated schedule.
8. **Verify, then remove** the temporary measures, and record the lessons.

Steps 3 to 5 overlap in practice. If exploitation is in progress, containment comes at once.

SP 800-40 Rev. 4 separates four scenarios to plan in advance: **routine patching**, **emergency patching** (a severe or actively exploited vulnerability with a patch), **emergency mitigation** (temporary measures before a patch is available, or when the patch is faulty) and **unpatchable assets** (long-term isolation or other methods). A zero-day begins in the third scenario and moves to the second.

> **Exam trap.** A patch closes the door; it doesn't remove an intruder who is already inside. If the asset was exposed while the flaw was exploited, patching without looking for compromise is an incomplete answer. Guidance from CISA for exploited vulnerabilities also warns that patching can destroy artifacts: collect the evidence first.

<!-- section: evidence-exploitation | objectives: 3.6.1 -->
## Signs of exploitation without a signature

When nothing recognizes the exploit, look at what follows it. Extract of an event from the Security log of a web server that runs a vulnerable application (command line auditing enabled):

```text
EventID            4688
TimeCreated        2026-12-14T01:38:07Z
Computer           WEB07.example.net
SubjectUserName    WEB07$
NewProcessName     C:\Windows\System32\cmd.exe
ParentProcessName  C:\Windows\System32\inetsrv\w3wp.exe
CommandLine        cmd.exe /c whoami
```

- **What it proves**: the IIS worker process (`w3wp.exe`) started a command shell and asked it for the identity of the current account.
- **What it doesn't prove**: which vulnerability was used. A web shell left by an older intrusion gives the same event, and a few applications start shells by design.
- **Next step**: compare with the baseline of this server, read the web log of the same minute, and search for the same parent and child on all servers of this application. If it isn't normal, capture memory and isolate WEB07: this is now an incident, not a vulnerability ticket.

Behavior detections age well: a service that starts a shell, a gateway that opens connections toward internal servers, a new administrator account, an unusual upload. They need no knowledge of the exploit (IOA, chapter 36).

<!-- section: risk-assessment | objectives: 3.6.1 -->
## Risk assessment

Risk combines **likelihood** and **impact**. For an exploited zero-day, the likelihood is already high for exposed assets, so the assessment sorts assets rather than vulnerabilities:

| Asset with the vulnerable product | Exposure | Value | Decision |
| --- | --- | --- | --- |
| Internet gateway, customer access | Public | High | Workaround within hours; if none exists, restrict or take it offline with the business owner's agreement |
| Internal server, all users can reach it | Internal | High | Restrict to the necessary sources; second wave |
| Laboratory system on an isolated network | None | Low | Monitor; patch in the normal cycle |
| Production controller that can't be restarted | Segment only | High | Unpatchable asset: isolate, allow only the necessary flows, monitor |

SP 800-40 Rev. 4 lists four risk responses: **accept**, **mitigate**, **transfer** and **avoid**. In a zero-day, a workaround or an IPS rule is mitigation; switching the feature or the product off is avoidance, although the same action is also an *emergency mitigation* in the scenarios above. Insurance transfers part of the cost but protects no server. Acceptance needs a decision by the risk owner, not silence.

**Compensating controls** differ in strength:

| Control | Strength |
| --- | --- |
| Disable the vulnerable feature | Strong: the vulnerable code isn't reachable; test the business impact |
| Allow only known source addresses, or access after VPN with MFA | Strong if the flaw can't be reached before authentication |
| IPS rule set to drop, inline ("virtual patch") | Partial: covers known patterns, needs decryption for encrypted traffic |
| Alerts only | Detection, no protection |

> **Exam tip.** An intrusion rule on a passive sensor detects the attempt but blocks nothing. If the stem requires protection until the patch, choose a control that prevents: feature off, access restricted, or an inline rule that drops.

<!-- section: exploitation-prediction | objectives: 3.6.1 -->
## Exploitation prediction: EPSS, KEV and CVSS together

When the CVE is published, prediction becomes possible. **EPSS** is a machine learning model of FIRST that scores every published CVE each day. A response of its API (invented CVE):

```json
{
  "cve": "CVE-2099-10001",
  "epss": "0.084000000",
  "percentile": "0.938000000",
  "date": "2026-12-15"
}
```

The **probability** is 8.4% over the next 30 days; the **percentile** says that the score is at or above 93.8% of all scored vulnerabilities. Both are true at once: most scores are close to zero because most vulnerabilities are never exploited. So 8.4% is a high score, even if it looks small.

| Situation | Reading | Decision |
| --- | --- | --- |
| In KEV, EPSS 0.02 | Not a contradiction: KEV is a record of the past, EPSS a forecast | KEV takes precedence: treat as exploited, above all if the entry is recent (this signal [weakens with time](https://www.first.org/epss/using-epss.html)) |
| CVSS 9.8, EPSS 0.003, not in KEV | Severe, exploitation unlikely for now | Planned patch; watch for a change |
| CVSS 6.5, EPSS 0.62, internet-facing | Moderate severity, exploitation probable | Before the previous one |
| EPSS 0.90, product not installed | No risk for you | No action |

Four errors to avoid:

- **EPSS isn't a risk score.** It ignores your assets, your controls and the impact. FIRST names three local checks: **presence**, **reachability** and **consequence**.
- **Don't multiply EPSS by CVSS.** One is a probability, the other an ordinal ranking; the product means nothing.
- **An observed exploitation doesn't raise tomorrow's score.** Exploitation data trains the model, but isn't an input of the daily score. Direct evidence always beats the score.
- **There is no official threshold.** Each organization chooses one from its remediation capacity and risk tolerance. [Three measures](https://www.first.org/epss/how-it-works.html) help: **coverage** (share of the exploited vulnerabilities that you selected), **efficiency** (share of your selection that was exploited) and **effort** (share of all vulnerabilities that you must treat). A lower threshold raises coverage and effort, and usually lowers efficiency.

Probabilities do add up: for 100 vulnerabilities at 0.05, expect about 5 with exploitation activity in 30 days.

The **KEV** entry adds practical fields: date added, due date, required action, known use in ransomware campaigns, and now whether forensic triage is required. The due dates bind US federal civilian agencies, under a CISA directive (BOD 26-04) that replaced BOD 22-01 in June 2026; other organizations use the catalog as a priority signal.

> **Exam trap.** CVSS answers "how severe?", EPSS "how probable in the next 30 days?", KEV "already exploited?". When a stem gives all three, begin with confirmed exploitation on an exposed asset, and end with the severity score.

<!-- section: siem-data | objectives: 3.6.1 -->
## SIEM data for predictive vulnerability management

Predictive vulnerability management estimates **which** weaknesses will probably be used against **this** organization, so that scarce maintenance windows go there first. The SIEM is a natural place for it, because it already receives the events. The pipeline:

| Stage | What happens | If it goes wrong |
| --- | --- | --- |
| Collect | Scanner results, asset inventory, firewall and IPS events, endpoint and authentication logs, threat intelligence | A missing asset or log source is invisible: no prediction, no alert |
| Normalize | Common field names and UTC time. The Vulnerabilities data model of Splunk has `cve`, `cvss`, `severity`, `signature` and `dest` | The same host under three names counts as three |
| Enrich | Asset priority and business unit, exposure, EPSS, KEV | Every server looks equally important |
| Score | A model or rules combine the signals | Bias from incomplete or outdated training data |
| Act | Ticket, emergency mitigation, new detection | A list nobody works on |
| Feed back | Was it exploited, was the priority right? Adjust | The model drifts away from reality |

After normalization and enrichment, a record can look like this:

```text
dest=web07.example.net  dest_priority=critical  dest_bunit=sales  cve=CVE-2099-10001
cvss=8.1  severity=high  signature="Example gateway authentication flaw"
vendor_product="Example Scanner"
```

This record proves that the scanner reported the flaw on an asset that the inventory calls critical. It doesn't prove that the flaw is reachable or exploited. Join it with firewall data (is WEB07 reachable from the internet?), IPS and endpoint events (attempts, unusual processes) and the current EPSS and KEV data.

**What AI adds**: it weighs many weak signals, updates the ranking when they change, and finds hosts that deviate from their baseline. User and entity behavior analytics is the part that helps before a CVE exists, because it doesn't need to know the vulnerability.

**What AI doesn't do**:

- It can't predict a vulnerability that nobody has described; at best, it shows which assets are exposed and which behave strangely.
- It learns from **observed** exploitation. What no sensor saw is missing from the labels.
- A score is a priority, not a verdict. An analyst checks the reasons, especially before an action that interrupts a service.
- It doesn't know that an activity is benign unless you tell it: exclude your own vulnerability scan, and check an anomaly in the raw logs.
- Results depend on data quality: correct the inventory before you change the model. A host that suddenly sends nothing isn't a safe host.

> **Exam trap.** If the prediction ignores a group of servers, look first at **collection** (are they scanned, do their logs arrive, are they in the inventory?), not at the algorithm.

<!-- section: choose | objectives: 3.6.1 -->
## Choosing the response

| Situation | Best recommendation |
| --- | --- |
| Exploited in the wild, no patch, workaround published, internet-facing asset | Search for compromise and apply the workaround now; plan the patch |
| No patch, no workaround, critical exposed asset | Restrict or remove exposure; monitor; decide with the business owner |
| Patch just released, signs of exploitation on the asset | Preserve evidence, isolate, investigate; then patch or rebuild |
| Patch just released, no signs after a real search | Emergency patching, then verification |
| Patch breaks the application in test | Keep the emergency mitigation, with an end date, and work with the vendor |
| End-of-life product, no patch ever | Unpatchable asset: isolate now, replace |
| 400 critical findings, capacity for 40 this month | KEV and exposed assets first, then EPSS with asset value |

<!-- section: key-points -->
## Key points

- A zero-day has no patch, often no CVE, no signature, no EPSS score and no KEV entry: inventory, exposure and behavior guide the response.
- Order: validate and scope, assess exposure, look for compromise back in time, preserve evidence, mitigate, monitor, patch, verify and remove the workaround. Contain at once if exploitation is in progress.
- Patching doesn't remove an attacker who is already inside.
- SP 800-40 Rev. 4: routine patching, emergency patching, emergency mitigation, unpatchable assets; accept, mitigate, transfer, avoid.
- EPSS: probability of observed exploitation activity in the next 30 days. The percentile is a rank. It isn't a risk score and isn't multiplied by CVSS.
- KEV: confirmed exploitation, takes precedence over a low EPSS score.
- SIEM pipeline: collect, normalize, enrich, score, act, feed back. Missing data can't be predicted.
- AI ranks and finds deviations; people validate and decide.
