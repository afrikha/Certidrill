After an attack, the organization needs to know how the attacker got in, what they did and, when possible, who they are, with evidence that still holds up months later. Three models structure the analysis (the Cyber Kill Chain, MITRE ATT&CK and the Diamond Model), tactics, techniques and procedures describe the attacker's behaviour, and forensic rules keep the evidence usable. The exam asks you to place an action in a model, tell a tactic from a technique, name where evidence comes from and protect it with a chain of custody.

<!-- section: cyber-kill-chain | objectives: 5.2.1 -->
## The Cyber Kill Chain

Lockheed Martin's Cyber Kill Chain describes an intrusion as seven steps. The defender's goal is to break the chain as early as possible.

| Phase | What the attacker does | Defender opportunity |
| --- | --- | --- |
| 1. Reconnaissance | Researches targets: staff names and emails, websites, conference lists, exposed systems | Watch for unusual browsing or scanning; limit what is published |
| 2. Weaponization | Couples malware with an exploit into a deliverable payload, such as a malicious document | Cannot be seen directly; analyze malware artefacts |
| 3. Delivery | Sends the weapon: email attachment, malicious link, compromised website, USB drive | Email filtering, web filtering, user training |
| 4. Exploitation | Triggers a vulnerability (software, hardware or human) to run code | Patching, hardening, restricted admin rights |
| 5. Installation | Installs a persistent backdoor or web shell | Endpoint protection, monitoring of new services and autorun keys |
| 6. Command and control (C2) | Opens a channel to control the victim remotely, often over web, DNS or email protocols | Block C2 at proxies and DNS; Lockheed Martin calls it the defender's last best chance |
| 7. Actions on objectives | Steals credentials, moves laterally, exfiltrates or destroys data | Detect exfiltration and lateral movement fast; respond |

> **Exam trap.** Weaponization happens on the **attacker's** side, before anything reaches the victim; delivery is the first moment the victim's defenses can see the weapon. Data exfiltration and encryption by ransomware belong to **actions on objectives**, the last phase.

<!-- section: mitre-attack | objectives: 5.2.1, 5.2.2 -->
## The MITRE ATT&CK matrix

MITRE ATT&CK is a public knowledge base of adversary behaviour observed in real attacks. It has matrices for Enterprise (Windows, macOS, Linux, cloud, network…), Mobile and ICS (industrial control systems). In a matrix, **columns are tactics** (the attacker's goal, the "why") and **cells are techniques** (how the goal is reached). Each technique has an ID such as T1566, and sub-techniques add a suffix: T1566.001.

The Enterprise matrix currently lists 15 tactics (checked on attack.mitre.org, December 2026):

| ID | Tactic | The adversary is trying to… |
| --- | --- | --- |
| TA0043 | Reconnaissance | gather information to plan future operations |
| TA0042 | Resource Development | establish resources to support operations |
| TA0001 | Initial Access | get into your network |
| TA0002 | Execution | run malicious code or instructions |
| TA0003 | Persistence | maintain their foothold |
| TA0004 | Privilege Escalation | gain higher-level permissions |
| TA0005 | Stealth | hide and conceal their actions, appearing as normal behaviour |
| TA0112 | Defense Impairment | break security mechanisms and tooling |
| TA0006 | Credential Access | steal account names and passwords |
| TA0007 | Discovery | figure out your environment |
| TA0008 | Lateral Movement | move through your environment |
| TA0009 | Collection | gather data of interest to their goal |
| TA0011 | Command and Control | communicate with compromised systems to control them |
| TA0010 | Exfiltration | steal data |
| TA0040 | Impact | manipulate, interrupt or destroy systems and data |

Older training material shows 14 tactics with **Defense Evasion** (TA0005) in place of Stealth and Defense Impairment; recent ATT&CK versions split it in two.

Examples of techniques: Phishing (T1566) under Initial Access, with Spearphishing Attachment (T1566.001) as a sub-technique; PowerShell (T1059.001) under Execution; Brute Force (T1110) under Credential Access; Data Encrypted for Impact (T1486) under Impact. ATT&CK also documents known groups, the software they use, and mitigations for each technique.

<!-- section: diamond-model | objectives: 5.2.1 -->
## The Diamond Model

The Diamond Model of intrusion analysis describes every malicious event with four connected core features:

| Feature | Question | Example |
| --- | --- | --- |
| Adversary | Who is behind the event? | A financially motivated criminal group |
| Capability | What tools and techniques were used? | A credential-stealing malware family |
| Infrastructure | What did the adversary use to deliver and control it? | A phishing domain and a C2 server at 203.0.113.80 |
| Victim | Who or what was targeted? | The payroll staff of a regional hospital |

Each feature connects to the others, which allows **pivoting**: from the C2 address (infrastructure) the analyst finds other victims that contacted it, and from the malware (capability) other infrastructure it used. Meta-features such as the timestamp, the kill chain phase and the result describe each event, and events are linked into activity threads.

| Model | Best used for |
| --- | --- |
| Cyber Kill Chain | Seeing how far an intrusion progressed and where to break it |
| MITRE ATT&CK | Naming and comparing precise attacker behaviours; checking detection coverage |
| Diamond Model | Linking adversary, capability, infrastructure and victim for attribution |

<!-- section: ttp | objectives: 5.2.2 -->
## Tactics, techniques and procedures (TTP)

TTPs describe **how** an attacker behaves, from general to specific:

| Level | Definition | Example |
| --- | --- | --- |
| Tactic | The goal of an action, the highest-level description | Initial Access |
| Technique | A way of reaching that goal | Phishing with a malicious attachment |
| Procedure | The specific, detailed way a given actor carries out the technique | The group sends invoice-themed spreadsheets with macros to accounting staff on Monday mornings, from look-alike supplier domains |

TTPs are valuable for attribution and defense because they are hard for attackers to change: a new IP address or a recompiled malware sample costs them almost nothing, while new working habits cost time and skill. Detection based on behaviour therefore lasts longer than a list of addresses or file hashes.

> **Exam trap.** "Credential Access" or "Lateral Movement" is a **tactic** (the why). "Brute force" or "pass the hash" is a **technique** (the how). A detailed description of one group's exact steps is a **procedure**.

<!-- section: evidence-sources | objectives: 5.2.3 -->
## Sources of evidence (artifacts)

An artifact is any trace that shows what happened.

| Source | Artifacts |
| --- | --- |
| Memory (RAM) | Running processes, network connections, logged-on users, decrypted data, malware that never touched the disk |
| Disk | Files, deleted files, temporary files, browser history, downloads, registry (Windows), scheduled tasks |
| Host logs | Windows event logs, Linux syslog and authentication logs, antivirus logs |
| Network | Packet captures, flows, firewall, proxy, DNS and DHCP logs |
| Servers and cloud services | Email gateway logs, web server logs, cloud audit logs |
| Physical and people | Badge records, CCTV, the devices themselves, witness statements |

**Order of volatility.** Collect the most volatile evidence first. RFC 3227 gives this order for a typical system:

1. Registers, cache
2. Routing table, ARP cache, process table, kernel statistics, memory
3. Temporary file systems
4. Disk
5. Remote logging and monitoring data relevant to the system
6. Physical configuration, network topology
7. Archival media

> **Exam trap.** Turning a computer off destroys the contents of memory, the most volatile evidence. RFC 3227 says not to shut down until evidence collection is complete, and not to trust the programs on the suspect system: collection tools are run from trusted media.

<!-- section: evidence-handling | objectives: 5.2.4 -->
## Evidence handling and chain of custody

NIST SP 800-86 organizes forensics in four phases: **collection, examination, analysis, reporting**. To keep evidence usable, including in court:

1. Decide early whether evidence may be needed for legal or disciplinary action; if unsure, preserve it.
2. Document the scene: photograph the setup, note what is on the screen and what is connected.
3. Collect in order of volatility, keeping a log of every step and tool used.
4. Make a forensic copy (image) of storage through a **write blocker**, which prevents any write to the original media.
5. Compute a cryptographic **hash** (for example SHA-256) of the original and of the copy; matching values prove the copy is identical.
6. Examine and analyze only the **copy**; store the original sealed in a secure, access-controlled location.

The **chain of custody** proves that the evidence presented is the evidence collected, unchanged. NIST SP 800-61 Rev. 2 lists what the evidence log should contain:

| Record | Example |
| --- | --- |
| Identifying information | Location, serial number, model number, hostname, MAC and IP addresses |
| Each person who collected or handled it | Name, title, phone number |
| Each handling | Time and date, including time zone |
| Storage | Every location where the evidence was stored |

Every transfer from one person to another is recorded on a chain of custody form signed by both parties.

> **Exam trap.** A matching hash proves the **content** did not change, but not **who** had the evidence. A gap in the custody record (an unlogged transfer, a drive left on a desk overnight) lets the other side challenge the evidence even if the hash still matches.

<!-- section: key-points -->
## Key points

- Cyber Kill Chain: reconnaissance, weaponization, delivery, exploitation, installation, command and control, actions on objectives. Break it as early as possible.
- MITRE ATT&CK: columns are tactics (why), cells are techniques (how), with IDs like T1566 and T1566.001; the Enterprise matrix now has 15 tactics, Stealth and Defense Impairment replacing Defense Evasion.
- Diamond Model: adversary, capability, infrastructure, victim; pivot from one to the others.
- TTP: tactic = goal, technique = method, procedure = one actor's specific implementation; hardest for attackers to change.
- Artifacts come from memory, disk, logs, network, cloud services and the physical world; collect the most volatile first (RFC 3227).
- Forensics: collection, examination, analysis, reporting. Image with a write blocker, hash original and copy, work on the copy, and log every handling in the chain of custody.
