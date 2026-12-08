Exam topic 1.2 lists the threats a security technician meets every week: malware and ransomware, denial of service and botnets, social engineering, physical attacks, man-in-the-middle attacks, weak IoT devices, insiders and advanced persistent threats. Questions describe a symptom or a message and ask which threat it is, which CIA property it hits, or which control would have stopped it.

<!-- section: malware | objectives: 1.2.1 -->
## Malware

**Malware** (malicious software) is any program written to harm a system or its user. The exam expects you to tell the types apart by how they spread and what they do:

| Type | How it works | Clue in the question |
| --- | --- | --- |
| Virus | Attaches to a legitimate file or program and runs when it is opened; needs a user action to spread | "infected document", "spread when the file was shared" |
| Worm | Copies itself across the network by exploiting a vulnerability, without user action | "spread to every unpatched computer of the subnet in minutes" |
| Trojan horse | Hides inside a program that looks useful | "free game", "cracked software", "fake update" |
| Remote access trojan (RAT) | Trojan that gives the attacker remote control | "the attacker controls the desktop remotely" |
| Spyware | Secretly collects information about the user | "browsing history sent to a third party" |
| Keylogger | Records keystrokes, software or a small hardware device | "passwords captured as they were typed" |
| Adware | Displays unwanted advertising | "pop-ups everywhere" |
| Rootkit | Hides deep in the system, often with administrator or kernel privileges, to hide itself and other malware | "antivirus sees nothing, the system tools lie" |
| Logic bomb | Code that triggers on a condition or date | "files deleted the day the developer's account was disabled" |
| Fileless malware | Runs in memory using built-in tools such as PowerShell, leaving few files on disk | "no file found, suspicious PowerShell command lines" |

Malware reaches its victims through email attachments and links, malicious downloads, infected removable media, unpatched services exposed to the network and compromised websites.

<!-- section: ransomware | objectives: 1.2.1 -->
## Ransomware

**Ransomware** encrypts the victim's files (or locks the whole system) and demands a payment, usually in cryptocurrency, for the decryption key. Most groups now also **steal data before encrypting it** and threaten to publish it (double extortion), so restoring from backups does not remove the whole threat.

| Phase | What the technician does |
| --- | --- |
| Prevention | Offline or immutable backups that are tested; patching; MFA on remote access; least privilege; email filtering; user training |
| Detection | Many files renamed with a new extension, a ransom note in every folder, sudden high disk activity, antivirus alerts |
| First response | Disconnect the affected device from the network (cable and Wi-Fi) to stop the spread, leave it powered on, and report immediately to the security team |
| Recovery | Remove the malware or reimage the device, restore data from clean backups, change credentials |

Paying is a management decision, never the technician's, and it does not guarantee that the data will be decrypted or deleted; it also funds further attacks. CISA advises consulting federal law enforcement, which may know of an available decryptor.

> **Exam trap.** Turning the infected computer off can destroy evidence held in memory; the first step expected is **isolating it from the network** and reporting, not shutting it down or wiping it.

<!-- section: dos-botnets | objectives: 1.2.1 -->
## Denial of service and botnets

A **denial of service (DoS)** attack makes a system or network unavailable to its legitimate users: it attacks **availability**. A **distributed denial of service (DDoS)** attack sends the traffic from thousands of devices at once, which makes it much harder to block by source address.

| Kind | Target | Example |
| --- | --- | --- |
| Volumetric | The bandwidth of the link | Floods of UDP or ICMP packets |
| Protocol | The resources of servers, firewalls and load balancers | SYN flood: many half-open TCP connections fill the server's connection table |
| Application layer | A specific service | Thousands of HTTP requests for an expensive search page |
| Amplification (reflection) | The victim, through third-party servers | Small spoofed requests to open DNS or NTP servers produce large replies sent to the victim |

A **botnet** is a network of compromised devices (**bots** or zombies) controlled remotely by an attacker through a **command and control (C2)** server. Botnets are used for DDoS attacks, spam, credential stuffing and the distribution of other malware. Signs that a device belongs to a botnet: regular outbound connections to an unknown address, high outbound traffic, slow performance.

<!-- section: social-engineering | objectives: 1.2.1 -->
## Social engineering

**Social engineering** manipulates people into giving information or access. It exploits trust, urgency, fear, authority and curiosity rather than a technical flaw.

| Attack | Channel and target | Example |
| --- | --- | --- |
| Phishing | Email sent to many people | "Your mailbox is full, sign in here to keep your messages" |
| Spear phishing | Email aimed at a specific person or group, using personal details | A message to the accountant naming her manager and a real supplier |
| Whaling | Spear phishing aimed at executives | Fake legal summons sent to the CEO |
| Vishing | Voice call | "This is the help desk, I need your password to fix your account" |
| Smishing | SMS or messaging app | "Your parcel is held, pay the customs fee at this link" |
| Pretexting | An invented scenario that justifies the request | Caller pretends to be an auditor who needs the employee list |
| Baiting | Something tempting left to be found | A USB drive labelled "Salaries 2026" in the parking lot |
| Quid pro quo | A service offered in exchange for information | "Free upgrade, just give me your login" |
| Tailgating | Physical: following an authorized person through a secured door | Someone carrying boxes asks an employee to hold the badge door |
| Shoulder surfing | Watching someone type or read | Reading a PIN over a shoulder in a café |
| Dumpster diving | Searching the trash | Unshredded printouts with account numbers |

Some sources call it **piggybacking** when the employee knowingly lets the person in and tailgating when it happens without their knowledge; the defense is the same: everyone badges in, and access control vestibules (mantraps) where the risk is high.

```text
From: IT Service Desk <support@helpdesk-example.example>
Subject: URGENT: your password expires in 2 hours

Dear user,
Your password expires today. To avoid losing access to your email,
confirm your credentials here: https://example.com.account-verify.example/login
```

Warning signs in this message, for a company whose domain is `example.com`: the sender's domain is not the company's, the link's real domain is `account-verify.example` (`example.com` in front of it is only a subdomain), the urgency and the threat, the generic greeting, and a link that asks for credentials.

> **Exam tip.** The defense against social engineering is mostly procedural: security awareness training, verifying any unusual request through a **separate channel** (call back on the number in the directory, not the one given), never giving a password to anyone, and reporting suspicious messages to the security team.

<!-- section: physical-attacks | objectives: 1.2.1 -->
## Physical attacks

Physical access defeats many technical controls. Typical physical attacks:

| Attack | Control |
| --- | --- |
| Theft of a laptop, phone or disk | Full-disk encryption, cable locks, remote wipe through device management |
| Access to an unlocked, unattended workstation | Screen lock with a short timeout; locking the session (Windows key + L) when leaving |
| Malicious USB device plugged into a computer | Block or control removable media; never plug in found devices |
| Hardware keylogger between keyboard and computer | Inspect equipment; restrict physical access |
| Card skimmer on a reader | Inspect readers; contactless payment |
| Entry into server rooms and wiring closets | Locked doors, badge readers, visitor logs and escorts, cameras |

<!-- section: man-in-the-middle | objectives: 1.2.1 -->
## Man in the middle

In a **man-in-the-middle (MITM)** attack, also called an on-path attack, the attacker places himself between two parties that believe they talk directly to each other. He can read the traffic (confidentiality) and change it (integrity).

| Technique | How the attacker gets in the path |
| --- | --- |
| ARP spoofing (ARP poisoning) | Sends forged ARP replies on the local network so that traffic for the gateway comes to him |
| Rogue access point or evil twin | A Wi-Fi access point with the same name (SSID) as a legitimate one |
| DNS spoofing | Returns a false address for a legitimate name |
| Session hijacking | Steals the session cookie of an authenticated user |

Defenses: end-to-end encryption with certificate validation (HTTPS, SSH, VPN on public Wi-Fi), never clicking through certificate warnings, WPA2 or WPA3 Enterprise with server certificate checks, and switch features such as Dynamic ARP Inspection.

> **Exam trap.** A browser warning that the certificate of a well-known site is invalid, on a hotel or café Wi-Fi, is a classic sign of a MITM attempt. The answer is not "accept the certificate"; it is to disconnect, or to use a VPN and report it.

<!-- section: iot-vulnerabilities | objectives: 1.2.1 -->
## IoT vulnerabilities

**Internet of Things (IoT)** devices (cameras, printers, smart TVs, thermostats, badge readers, medical devices) are often less protected than computers. The OWASP IoT Top 10 lists their usual weaknesses, among them weak, guessable or hardcoded passwords, insecure network services and the lack of a secure update mechanism.

| Weakness | Control |
| --- | --- |
| Default or hardcoded passwords | Change them at installation; reject devices whose password cannot be changed |
| No updates, or updates rarely applied | Choose vendors that publish firmware updates; include IoT in patching |
| Cleartext services (Telnet, HTTP) and unneeded open ports | Disable them; use the encrypted management option |
| Insecure default settings, no management | Inventory every device; harden its configuration |
| Flat network shared with computers | Put IoT devices in their own segment (VLAN) with firewall rules limiting what they can reach |

Compromised IoT devices are a favourite resource for botnets: the Mirai botnet (2016) spread by logging in to cameras and routers with factory default credentials and used them for very large DDoS attacks.

<!-- section: insider-threats | objectives: 1.2.1 -->
## Insider threats

An **insider threat** comes from someone with legitimate access: an employee, a contractor or a partner. It can be **malicious** (data theft before leaving, sabotage after a dispute) or **unintentional** (an employee who falls for phishing, sends a file to the wrong recipient or loses a laptop). An outsider who has stolen an employee's credentials behaves like an insider.

| Control | Why |
| --- | --- |
| Least privilege and need to know | Limits what one person can reach |
| Separation of duties | No single person can complete a sensitive action alone |
| Prompt offboarding | Accounts disabled the day the person leaves |
| Monitoring and logging, data loss prevention (DLP) | Detects unusual downloads or transfers |
| Awareness training | Reduces mistakes |

<!-- section: apt | objectives: 1.2.1 -->
## Advanced persistent threat (APT)

An **advanced persistent threat (APT)** is a well-funded, highly skilled adversary, often state-sponsored, that pursues a specific target over a long period:

- **Advanced**: custom malware, zero-day exploits, several vectors (technical, physical, social).
- **Persistent**: stays in the network for months, sets up several ways back in, and adapts to the defenses.
- **Threat**: a capable, motivated and organized adversary with a goal, usually espionage or sabotage.

An APT moves slowly and quietly to avoid detection: spear phishing for the first access, then theft of credentials, lateral movement and gradual exfiltration of data. Defending against it relies on defense in depth, monitoring for unusual behaviour and threat intelligence rather than on any single product.

<!-- section: key-points -->
## Key points

- Virus needs a user action; worm spreads by itself; trojan hides inside a useful-looking program; rootkit hides itself.
- Ransomware: isolate from the network and report first; restore from tested offline backups; paying guarantees nothing.
- DoS and DDoS attack availability; a botnet is a network of bots controlled through a C2 server.
- Phishing (many), spear phishing (targeted), whaling (executives), vishing (voice), smishing (SMS); tailgating is physical.
- MITM reads and changes traffic: encryption with certificate validation defeats it.
- IoT: change default passwords, update firmware, isolate in a separate segment.
- Insiders already have access: least privilege, separation of duties, offboarding, monitoring.
- APT: skilled, funded, stealthy, long-term, often state-sponsored.
