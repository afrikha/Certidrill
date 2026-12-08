Every investigation has to answer four questions: what was affected, who is behind it, how do we know, and can we prove it later. Attribution links an incident to the assets involved and to a threat actor, using indicators of compromise and of attack; the chain of custody and the type of each piece of evidence decide how much that proof is worth. CCNA Cybersecurity items give a scenario or a set of logs and ask which element of attribution it concerns, whether an artefact is an IOC or an IOA, where a chain of custody breaks, or whether a log is best, corroborative or indirect evidence.

<!-- section: attribution-role | objectives: 3.3.1, 3.3.2 -->
## The role of attribution in an investigation

Attribution is the process of identifying, with evidence, **what** was involved in an incident and **who** carried it out. It works at two levels:

| Level | Question | Typical owner |
| --- | --- | --- |
| Technical attribution | Which host, account and process did this? Which external addresses and domains were used? | SOC analysts (tier 1 and 2), incident responders |
| Actor attribution | Which person or group is behind it, and with what motivation? | Threat intelligence team, law enforcement |

Technical attribution drives the response: it scopes the incident (how many assets), sets the priority (how critical they are) and tells containment what to isolate. Actor attribution helps predict what comes next (the group's usual objectives and techniques), informs reporting and is a precondition for legal action. It is rarely certain, so it is stated with a confidence level.

> **Exam tip.** Attribution answers "who and what", detection answers "is something happening", and containment answers "how do we stop it". A question asking why the analyst identifies the owner and criticality of a host is about attribution of the asset, not about remediation.

<!-- section: assets | objectives: 3.3.1 -->
## Assets

An **asset** is anything of value to the organization that the incident touches: a host, a server, an application, an account, a data set. An alert usually gives only an IP address and a time; the analyst turns them into an asset with an owner and a criticality.

| Source | What it adds |
| --- | --- |
| Asset inventory or CMDB | Hostname, owner, business function, criticality, data classification |
| DHCP logs | Which MAC address and hostname held a dynamic IP address at a given time |
| NAT or PAT translation logs | Which inside address and port used a public address and port at a given time |
| VPN and network access control session logs | Which user and device held an address during a session |
| Directory and authentication logs | Which account was logged on to the host |
| DNS records | Hostname for an address (only as current as the records) |

```text
Alert  2026-12-08T14:02:11Z  src=10.20.4.57  dst=203.0.113.80:443  "Known C2 domain"
DHCP   2026-12-08T13:40:05Z  DHCPACK 10.20.4.57 to 3c:52:82:1a:9e:04 (LAPTOP-FIN-112)
CMDB   LAPTOP-FIN-112  owner=finance  user=mlopez  criticality=high  data=payroll
```

The alert concerns a finance laptop that processes payroll data, so it gets a higher priority than the same alert on a lab machine.

> **Exam trap.** An IP address is not an asset. Dynamic addresses change owner when the lease expires, and a public NAT address hides many inside hosts: the mapping needs the log entry for the **exact time** (and, for PAT, the port). A DNS lookup done today may return a different host than the one involved last week.

<!-- section: threat-actors | objectives: 3.3.2 -->
## Threat actors

A **threat actor** is the person or group responsible for the malicious activity. Actor types differ in motivation and capability:

| Actor | Motivation | Typical capability and behaviour |
| --- | --- | --- |
| Nation-state, advanced persistent threat (APT) | Espionage, sabotage, strategic advantage | High: custom tools, zero-days, long stealthy campaigns |
| Organized cybercrime | Money | Ransomware, banking malware, fraud; often as a service (access brokers, affiliates) |
| Hacktivist | Ideology, publicity | Defacement, DDoS, leaks |
| Insider (malicious or negligent) | Revenge, money, or simple error | Legitimate access; activity looks normal |
| Unskilled or opportunistic attacker (script kiddie) | Curiosity, reputation | Public tools and exploits, noisy scanning |

Evidence used for actor attribution:

- **Tactics, techniques and procedures (TTPs)**: how the actor operates; the most durable clue, because changing habits is costly.
- **Infrastructure**: IP addresses, domains, registration details, certificates, hosting providers reused across campaigns.
- **Capabilities**: malware families, tools, code reuse.
- **Victimology**: which sectors and regions are targeted.
- Operational artefacts: language settings, working hours visible in time stamps.

Each of these can mislead: actors share or buy the same tools, route through compromised third-party servers, and plant **false flags** pointing to another group. Threat intelligence therefore expresses attribution as an assessment with a confidence level, never as a fact from one indicator. The Diamond Model (adversary, infrastructure, capability, victim) formalizes these relationships.

> **Exam trap.** The source IP address of an attack is rarely the attacker: it is often a compromised host, a proxy, a VPN service or a Tor exit node. It identifies infrastructure, not the actor.

<!-- section: ioc-ioa | objectives: 3.3.3, 3.3.4 -->
## Indicators of compromise and indicators of attack

NIST SP 800-150 defines an indicator as a technical artifact or observable that suggests an attack is imminent or underway, or that a compromise may already have occurred.

An **indicator of compromise (IOC)** is a forensic artefact showing that a system **has been** compromised. It is specific, easy to share in threat intelligence feeds and easy to match automatically:

| IOC type | Example |
| --- | --- |
| File hash | SHA-256 of a malware sample |
| IP address, domain, URL | A C2 server, a phishing page |
| File name and path | `C:\Users\Public\svc.exe` |
| Registry key or value | A Run value created by the malware |
| Email artefact | Sender address, subject, attachment name |
| Network artefact | A specific user agent string, a TLS certificate |

An **indicator of attack (IOA)** describes the **behaviour and intent** of an attack in progress, whatever tool is used: a sequence of actions that only makes sense if someone is attacking.

| IOA example | Why it indicates an attack |
| --- | --- |
| A word processor spawns PowerShell with an encoded command | Documents have no reason to start a hidden script |
| A process that is not a security tool opens the memory of `lsass.exe` | Credential dumping |
| Hundreds of files renamed and rewritten in minutes, then shadow copies deleted | Ransomware encryption in progress |
| A new account added to the Administrators group, then the Security log cleared | Persistence and covering tracks |

| | IOC | IOA |
| --- | --- | --- |
| Answers | What was used, and was this host hit? | What is the attacker trying to do now? |
| Timing | Reactive: confirms a compromise, often after the fact | Proactive: detects the attack while it unfolds |
| Durability | Short: a recompiled sample has a new hash, a new server a new address | Long: the technique stays when the tools change |
| Detection | Signature and block-list matching, retrospective searches | Behavioural analytics, endpoint detection and response |

SP 800-61 Rev. 2 uses a related pair: a **precursor** is a sign that an incident may occur in the future (a vulnerability scan of a web server, a threat announced by a group), an **indicator** a sign that an incident may have occurred or is occurring now (an antivirus alert, a burst of failed logons).

> **Exam trap.** A hash, an IP address or a domain is an IOC; a chain of behaviours (parent spawns child, then credential access, then lateral movement) is an IOA. If the attacker recompiles the malware, IOC matching fails but the IOA still fires.

<!-- section: chain-of-custody | objectives: 3.3.5 -->
## Chain of custody

NIST defines the chain of custody as a process that tracks the movement of evidence through its collection, safeguarding and analysis life cycle, documenting each person who handled it, the date and time it was collected or transferred, and the purpose of each transfer. Its goal is to prove that the evidence presented is the evidence collected, unchanged.

```text
Item: E-014  Dell laptop, S/N 7XK2QH3, LAPTOP-FIN-112
Image SHA-256: df7f16dd05a1511f492fd52f8c34329d2bb339a6155feaf593811ab186832181
2026-12-08 15:10  collected by A. Chen (IR)       at Finance, floor 3   sealed bag #4471
2026-12-08 16:05  A. Chen -> evidence locker 2    purpose: storage      signed A. Chen, R. Patel
2026-12-09 09:20  locker 2 -> B. Okafor (forensics) purpose: imaging     hash verified, match
```

Practices that keep the chain intact:

1. Record the item precisely (description, serial number, location, who collected it, when).
2. Compute a cryptographic hash at acquisition and verify it at every transfer and before analysis.
3. Analyze a forensic copy made through a write blocker, never the original.
4. Seal the item in tamper-evident packaging and store it in access-controlled storage with an access log.
5. Record every transfer: from whom, to whom, when, why, with signatures.

> **Exam trap.** A matching hash proves the content has not changed, but not who held the evidence: the custody record is still required. Any period during which nobody can say who held the item, or a transfer without a record, is a **break** in the chain that the other party can use to challenge the evidence.

<!-- section: evidence-types | objectives: 3.4.1, 3.4.2, 3.4.3 -->
## Best, corroborative and indirect evidence

| Type | Definition | Examples |
| --- | --- | --- |
| Best evidence | The original evidence, in its original state, as close as possible to the event | The original disk, the log file on the system that recorded the event, the original email with full headers |
| Corroborative evidence | Evidence from another source that supports a fact already shown by other evidence | A firewall log confirming the connection seen in the endpoint log; a proxy log confirming the download |
| Indirect (circumstantial) evidence | Evidence that does not prove the fact itself, but from which it can be inferred together with other facts | A badge record showing the employee was in the building; an account logon showing the credentials were used, not who typed them |

Best evidence is preferred because each copy, export or transformation adds a question about its accuracy. In practice a forensic image whose hash matches the original is the working substitute, and the original is preserved.

> **Exam tip.** Corroborative evidence is defined by its role, not its source: it **confirms** something another piece of evidence already shows. Indirect evidence needs an **inference** to reach the conclusion.

<!-- section: evidence-from-logs | objectives: 3.4.1, 3.4.2, 3.4.3 -->
## Identifying the evidence type in logs

The same log can be a different type of evidence depending on what it is used to prove. Example: the question is whether laptop LAPTOP-FIN-112 ran a malicious program that contacted a C2 server.

```text
[1] LAPTOP-FIN-112 Security log (original .evtx on the laptop image)
    4688 NewProcessName=C:\Users\Public\svc.exe ParentProcessName=...\WINWORD.EXE 14:01:58
[2] Perimeter firewall log
    14:02:11 Built outbound TCP connection 10.20.4.57:52114 -> 203.0.113.80:443
[3] Building access system
    08:51:30 badge 20113 (mlopez) entry Finance floor 3
```

| Log | Proves | Evidence type for "the laptop ran malware that called the C2 server" |
| --- | --- | --- |
| [1] | The malicious process ran on the laptop | Best evidence: the original record on the system where it happened |
| [2] | A connection from the laptop's address to the C2 address | Corroborative: an independent source confirming what [1] and the alert suggest |
| [3] | The user was in the building that morning | Indirect: only by inference does it connect the user to the laptop at 14:01 |

> **Exam trap.** "The account mlopez logged on" proves that the credentials were used, not that the person mlopez did it: to prove who acted, it is indirect evidence. And a SIEM copy of an event, normalized and parsed, is further from the original than the event on the source system.

<!-- section: key-points -->
## Key points

- Attribution identifies what was affected (assets) and who is responsible (threat actor), with evidence; actor attribution is an assessment with a confidence level.
- Map an alert's IP address to an asset with DHCP, NAT, VPN and authentication logs at the exact time, then the CMDB for owner and criticality.
- Threat actors: nation-state, cybercrime, hacktivist, insider, opportunistic. Source IP addresses usually point to infrastructure, not the actor; beware false flags.
- IOC = artefact of a compromise (hash, IP, domain, registry key), reactive and short-lived. IOA = behaviour of an attack in progress, proactive and tool-independent.
- Chain of custody: who, when, where, why for every handling and transfer, hash verified each time, work on copies; any undocumented gap is a break.
- Best evidence = the original; corroborative = confirms other evidence from another source; indirect = leads to the conclusion only by inference.
