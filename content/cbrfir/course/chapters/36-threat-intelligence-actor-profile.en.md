Threat intelligence is useful only when it changes a decision. This chapter covers three topics that follow each other in an investigation: interpreting **feeds** to find IOCs and IOAs from internal and external sources (3.9), recommending a **response** based on intelligence artifacts (3.7), and evaluating artifacts to build the **threat actor profile** (3.10). The formats that carry intelligence, STIX and TAXII, are the subject of chapter 53.

<!-- section: artifacts | objectives: 3.7.1, 3.9.1 -->
## Intelligence artifacts and what they are worth

NIST SP 800-150 lists the major types of threat information. Each supports a different action:

| Type | Example | What you do with it |
| --- | --- | --- |
| Indicators | C2 address, domain, URL, file hash, email subject | Search the past, block or alert |
| Tactics, techniques and procedures (TTPs) | "Uses remote access tools after a phishing link" | Hunt, write behavior detections, harden |
| Security alerts | Advisory, vulnerability note, vendor bulletin | Check whether you are affected, patch or mitigate |
| Threat intelligence reports | Description of an actor, targets and campaigns | Compare with your sector and your incident |
| Tool configurations | IPS rule, YARA rule, SIEM search | Test, then deploy |

SP 800-150 says that a good indicator is **timely, relevant, accurate, specific and actionable**. The Pyramid of Pain (David Bianco) adds how much it costs an attacker to change what you detect:

| Level | Cost for the attacker | Consequence for you |
| --- | --- | --- |
| Hash values | Trivial | Excellent for exact searches, useless after one changed byte |
| IP addresses | Easy | Short-lived; may be shared by legitimate sites |
| Domain names | Simple | Better than an address, still replaceable |
| Network and host artifacts | Annoying | A URI pattern, a registry value, a mutex: good hunting material |
| Tools | Challenging | Detect the tool family by YARA or behavior |
| TTPs | Tough | The most durable detections |

> **Exam trap.** "Durable" isn't "first". During an incident, hashes and domains give the scope within minutes, so search them at once. TTP detections protect you from the next version of the same attack.

<!-- section: ioc-ioa | objectives: 3.9.1 -->
## IOC or IOA

An **indicator of compromise** (IOC) is a trace showing that a network or endpoint has been breached. An **indicator of attack** (IOA) signals an attack in progress: behavior that shows an intention, whatever the tool.

| Observation | Class | Reason |
| --- | --- | --- |
| SHA-256 of a known loader found on a disk | IOC | Artifact, exact match |
| DNS answer for a domain of a C2 list, ten days ago | IOC | Artifact, found afterwards |
| `WINWORD.EXE` starts PowerShell, which opens an outbound connection | IOA | Sequence of actions, no known file needed |
| A process that isn't a security tool reads the memory of `lsass.exe` | IOA | Credential theft in progress |
| Shadow copies deleted, then files renamed in mass | IOA | Impact under way |

NIST doesn't use the word IOA: its definition of an indicator covers an attack that is imminent, under way or already successful. The practical test: if the attacker **recompiles** the file and **changes** the server, does the detection still work? If yes, it is an IOA.

One fact can lead to both. The value of a Run key is an IOC; "an Office process creates a Run key" is an IOA.

> **Exam trap.** Unusual behavior isn't an IOA by itself. An administrator who starts PowerShell on ten servers may be doing maintenance. The context (account, source, time, change ticket) decides.

<!-- section: read-feed | objectives: 3.9.1 -->
## Reading an external feed against internal data

**Internal sources** tell what happened to you: firewall, DNS, DHCP and endpoint logs, sandbox reports, tickets, earlier incidents. They are relevant by nature, but blind to what others see. **External sources** (Cisco Talos, vendors, sharing communities, government alerts, open feeds) see more, but don't know your network. An indicator gains value where both meet.

An indicator received in STIX format (invented values):

```json
{
  "type": "indicator",
  "spec_version": "2.1",
  "id": "indicator--3f0c1f5e-6a2b-4c55-9d0e-7b1f2a9c4d10",
  "created": "2026-11-20T09:00:00.000Z",
  "modified": "2026-11-20T09:00:00.000Z",
  "name": "Loader C2 domain",
  "indicator_types": ["malicious-activity"],
  "pattern": "[domain-name:value = 'cdn-sync.example.net']",
  "pattern_type": "stix",
  "valid_from": "2026-11-18T00:00:00Z",
  "valid_until": "2026-12-18T00:00:00Z",
  "confidence": 70
}
```

A firewall connection event of the same period (message 430003, extract):

```text
430003  FirstPacketSecond: 2026-11-26T13:02:10Z, AccessControlRuleAction: Allow
SrcIP: 10.20.7.44, DstIP: 203.0.113.60, DstPort: 443, Protocol: tcp
InitiatorBytes: 48211, ResponderBytes: 1904422
```

- **What they prove together**: nothing yet. The feed names a domain, the firewall an address. A DNS record showing that 10.20.7.44 received 203.0.113.60 for `cdn-sync.example.net` just before 13:02:10 joins the two.
- **What remains unproven after that**: that the loader runs on the host. Someone may have clicked a link, or a security tool may have tested the domain. About 1.9 MB received can be a download.
- **Next step**: endpoint data of 10.20.7.44 for the process that opened the connection, then the same DNS search on all hosts since November 18, or earlier.

**Evaluate before you use.** SP 800-150 lists activities to consume indicators, usually in this order: validation, decryption, decompression, content extraction, **prioritization** and **categorization** (handling rules). Four checks matter to the analyst:

| Check | Question |
| --- | --- |
| Source | Does its history justify trust? The Admiralty scale rates the source from A to F and the information from 1 to 6, separately. A is reliable, B usually, C fairly, D not usually reliable, E unreliable; 1 is confirmed, 2 probably true, 3 possibly true, 4 doubtful, 5 improbable. F and 6 mean "can't be judged", not "bad" ([FIRST](https://www.first.org/global/sigs/cti/curriculum/source-evaluation)) |
| Age | Is it still valid? After `valid_until`, don't block on it, but it still helps to read logs of its period. A host that keeps asking after this date may still run the malware, even if the domain is now harmless |
| Relevance | Do we use this platform, are we in this sector? |
| Sharing | TLP:RED stays with the recipients; TLP:AMBER, organization and its clients, need to know (AMBER+STRICT, organization only); TLP:GREEN, community; TLP:CLEAR, no limit |

> **Exam trap.** The same indicator in five feeds isn't five confirmations if all copy the same report. Independent observation, above all in your own logs, raises confidence; repetition doesn't.

<!-- section: response | objectives: 3.7.1 -->
## Recommending a response from an artifact

The response depends on three things: the confidence in the artifact, an internal match, and the cost of an error.

| Artifact | Internal match | Recommendation |
| --- | --- | --- |
| Hash, high confidence | None | Add it to the endpoint block list; keep a retrospective search |
| Hash, high confidence | File present, never executed | Quarantine the file, find how it arrived |
| Hash, high confidence | File executed on two hosts | Incident: isolate both, preserve memory, scope |
| Domain used only by the attacker | None | Block at the DNS layer, alert on requests |
| Address of a shared hosting or content delivery platform | Hundreds of connections | Don't block the address: use the domain or URL, and alert |
| Low-confidence address from an open list | One connection | Alert and enrich; no automatic block |
| Report on TTPs of a group that targets your sector | Not applicable | Hunt for the techniques, check detection coverage, harden |
| Advisory on an exploited vulnerability | Product in use | Emergency patch or mitigation (chapter 35) |
| Credentials of your users in a leak | Accounts active | Reset, revoke sessions, check past sign-ins |

SP 800-150 makes the same point about trust: an indicator from a trusted source may be used at once, one from an untrusted source may need independent validation, and an organization for which availability is vital may choose to monitor where another would block.

Two reflexes for exam items:

- **Search before you block, or at the same time.** A block hides later attempts, but doesn't tell who was already hit.
- **Don't warn the attacker.** Don't visit the URL from the company network, and don't upload a confidential or targeted file to a public scanning service: use your sandbox.

> **Exam tip.** With a confirmed match on a host, the answer is about the **host** (isolate, investigate). Without a match, it is about **controls** (block, detect, hunt).

<!-- section: actor-profile | objectives: 3.10.1 -->
## Building the threat actor profile

A profile answers: who could do this, why, with which means, and what will come next? STIX 2.1 gives a clear vocabulary for a threat actor:

| Dimension | Values (selection) | Evidence |
| --- | --- | --- |
| Type | `crime-syndicate`, `nation-state`, `activist`, `insider-disgruntled`, `competitor`, `unknown` | Objective, target, knowledge of the organization |
| Primary motivation | `personal-gain`, `organizational-gain`, `ideology`, `revenge`, `notoriety` | Ransom note, stolen data type, public claim |
| Sophistication | `minimal` (known scripts), `intermediate` (existing toolkits), `advanced` (own tools), `expert`, `innovator` (discovers zero-days), `strategic` (influences supply chains) | Tools, errors, operational security |
| Resource level | `individual`, `club`, `team`, `organization`, `government` | Duration, infrastructure, parallel operations |

STIX keeps sophistication and resource level **separate**: a brilliant individual may have few resources, and a low-skilled actor may have the money of a crime ring that buys tools.

Now read the artifacts of a case:

```text
Entry       Phishing link sent to 14 accounts-payable employees; fake sign-in page
Access      Valid credentials, then a commercial remote access tool
Discovery   Searches on file servers for "insurance", "payroll", "contract"
Data        180 GB archived, uploaded to a cloud storage service
Impact      Files encrypted, shadow copies deleted, ransom note with a payment deadline
Tools       Public or purchased; no exploit of an unknown vulnerability
Hours       Activity between 07:00 and 16:00 UTC, Monday to Friday
```

| Conclusion | Confidence | Why |
| --- | --- | --- |
| Motivation: financial gain | High | Double extortion: theft, encryption, demand for payment |
| Type: organized crime | Moderate | Several stages and a payment process; an affiliate with bought tools is also possible |
| Sophistication: intermediate | Moderate | Known techniques, existing tools, no zero-day |
| Region of the actor | Low | Working hours fit several regions and can be imitated |
| Named group | Not established | No artifact is specific to one group |

In ATT&CK names, the case contains Phishing: Spearphishing Link, Valid Accounts, Remote Access Tools, Exfiltration to Cloud Storage, Data Encrypted for Impact and Inhibit System Recovery. Many ransomware groups share this list, so it guides the **defense** well and the **attribution** badly.

What the profile changes: expect publication of the stolen data (involve legal and communication), search for the remote access tool on all hosts, protect backups and require phishing-resistant MFA. An espionage profile would lead elsewhere: quiet persistence, a longer log search, and coordinated eradication on all hosts at once.

> **Exam trap.** Judge the actor by the objective before the tool. A zero-day suggests skill or money, but criminals buy them too; a public tool doesn't prove a beginner, because skilled groups use common tools to blend in. A ransom demand can also [divert attention](https://attack.mitre.org/techniques/T1657/) from another goal: be careful if the note gives no means of payment after a long, targeted theft.

<!-- section: attribution-limits | objectives: 3.10.1 -->
## Weighing the evidence of attribution

| Artifact | Weight | Reason |
| --- | --- | --- |
| Source IP address | Very low | Proxy, rented or compromised server |
| Language or time zone in a file | Low | Easy to falsify |
| Public tool | Low | Used by everyone |
| Private code shared with an earlier campaign | Medium | May be copied, sold or leaked |
| Reused infrastructure, same registration details, same period | Medium to high | Better if the overlap is exclusive |
| Several independent elements that agree (TTPs, infrastructure, victims, objective) | Highest | Harder to imitate together |

**False flags** are real. After the Olympic Destroyer attack of 2018, Cisco Talos showed that the samples contained elements pointing to several different groups, and warned against attribution based on malware samples alone.

**Intrusions are also divided between actors.** One group obtains the access and sells it, another deploys the ransomware. In 2025, Talos proposed a **relationship layer** for the Diamond Model (adversary, capability, infrastructure, victim), with links such as "purchased from" or "handover from". Without it, the tools of the seller are wrongly attributed to the buyer. Write one profile per actor: before the handover, the seller; after it, the buyer. Talos also separates sellers who work [for money from those who work for a state](https://blog.talosintelligence.com/redefining-initial-access-brokers/). In a timeline, a long silence followed by new tools and new infrastructure suggests such a handover.

Group names need care too. ATT&CK defines groups as activity clusters tracked by a common name, and warns that the definitions of different organizations may overlap only partially. In STIX, an **intrusion set** groups campaigns and resources that seem to belong to one organization, even if the threat actor is unknown.

State the conclusion with its uncertainty. FIRST recommends separating the **probability** of the statement ("likely") from the **confidence** in the evidence (high, moderate, low): "It is likely that a financially motivated affiliate was responsible. We have moderate confidence in this conclusion."

> **Exam trap.** If the artifacts don't distinguish between two groups, the right answer is a profile (motivation, capability, behavior) without a name. The response to the incident rarely needs the name.

<!-- section: key-points -->
## Key points

- Indicators, TTPs, alerts, reports and tool configurations support different actions. Hashes and addresses are quick and short-lived; TTPs are durable.
- IOC: trace of a compromise. IOA: behavior of an attack in progress, valid even if files and servers change.
- An external indicator needs an internal match; DNS data often joins a domain to a connection.
- Check source, age, relevance and sharing marking. F and 6 on the Admiralty scale mean "can't be judged".
- Match on a host: isolate and investigate. No match: block, detect, hunt. Shared address or low confidence: alert rather than block.
- Actor profile: type, motivation, sophistication and resources, each with evidence and confidence.
- One IP address, language string or public tool doesn't identify an actor. Beware of false flags and of access sold between groups.
- Express probability and confidence separately; a profile without a name is a valid result.
