Topic 1.1 asks you to explain the attacks that hit on-premises, hybrid and cloud environments: malware families, denial of service, man-in-the-middle, data breaches, insecure APIs, compromised credentials, and two newcomers of v2.0, the quantum threat to today's cryptography and AI in the hands of attackers. Topic 1.4 asks which controls stop phishing and social engineering. Exam items describe a symptom or an attack chain and ask what the attack is or which control stops it. Attacks are explained so you can recognize and stop them.

<!-- section: threat-landscape | objectives: 1.1.1 -->
## Threats across on-premises, hybrid and cloud environments

A **threat** is a potential cause of harm; a **vulnerability** is the weakness it uses (chapter 12); **risk** combines likelihood and impact. The same attack takes a different shape in each environment, because the attack surface and the owner of each control change:

| Environment | Typical attack surface | Threats the exam pairs with it |
| --- | --- | --- |
| On-premises | Endpoints, LAN switches, internal servers, remote access VPN | Malware spreading laterally, ARP and DHCP spoofing on the LAN, rogue devices, insider misuse |
| Cloud (IaaS, PaaS, SaaS) | Identities, management consoles, public APIs, storage, keys | Compromised credentials and API keys, misconfigured storage leading to data breaches, insecure APIs, account takeover |
| Hybrid | The links and the trust between both: VPNs, identity federation, synchronized directories, connectors | An attacker who owns one side pivots to the other through a trusted connection or a synchronized identity |

> **Exam tip.** In the cloud, identity is the perimeter: a workload reached without any network exploit points to a stolen credential, a leaked key, a misconfiguration or an insecure API.

<!-- section: malware | objectives: 1.1.1 -->
## Malware: viruses, worms, trojans, rootkits and the rest

Malware is any software written to harm a system or its owner. The exam expects you to tell the families apart by how they spread and how they hide:

| Family | How it behaves | What stops or reveals it |
| --- | --- | --- |
| Virus | Malicious code attached to a host file or document (for example a document with macros); runs when the host runs | Blocking macros from untrusted sources, antimalware scanning of files and attachments |
| Worm | Replicates by itself across the network, usually through an unpatched service, without user action | Patching, segmentation, IPS signatures, blocking the vulnerable port |
| Trojan | Disguised as useful software; the user installs it | Application allow-listing, download and file reputation, least privilege |
| Ransomware | Encrypts or steals data and demands payment | Offline and immutable backups, EDR, segmentation, MFA on remote access |
| Spyware | Runs secretly and reports to a remote operator | EDR, outbound traffic and DNS monitoring |
| Rootkit | Hides programs, files and connections by hooking the operating system; runs at user or kernel level, below the OS (hypervisor, firmware) or at boot (bootkit) | Secure Boot and measured boot, offline or memory-based scanning, reimaging the host |
| Fileless malware | Memory-resident; uses built-in tools instead of dropping files | Behavioral detection and EDR telemetry rather than file signatures |

**Command and control (C2).** Most malware calls home for commands. DNS-layer security, URL filtering and firewall threat intelligence block known C2 destinations even when the file itself was never detected.

> **Exam trap.** A worm needs no user action; a trojan needs the user to run it; a virus needs a host file. And a rootkit is about hiding, not about spreading: once one is suspected at kernel or firmware level, the safe answer is to rebuild the host, not to clean it.

<!-- section: dos-mitm | objectives: 1.1.1 -->
## Denial of service and man-in-the-middle attacks

**DoS and DDoS.** A denial-of-service attack exhausts a resource so that legitimate users are refused. A distributed DoS (DDoS) comes from many sources at once, often a botnet of compromised devices, so blocking one source address does not help. Cisco groups DDoS attacks in three types:

| Type | Resource exhausted | Examples | Mitigation |
| --- | --- | --- | --- |
| Volumetric | Link bandwidth | UDP flood, DNS and NTP amplification | Upstream or cloud scrubbing; the victim's own link is already full |
| Protocol | State tables of servers, firewalls, load balancers | SYN flood, ping of death | Filtering and rate limiting at the edge, connection limits on the firewall |
| Application layer | Server processing (Layer 7) | HTTP flood, Slowloris | Web application firewall, rate limiting per client |

**Reflection and amplification.** Small requests with the victim's address forged as the source go to open DNS or NTP servers, which send much larger replies to the victim. Defenses: filtering spoofed source addresses at the edge, and no open resolvers or NTP servers that answer anyone.

**Man-in-the-middle.** The attacker places a system between two parties to read, change or replay their traffic. The source text of topic 1.1 writes "man-in-the middle"; MITRE ATT&CK names the technique Adversary-in-the-Middle (AitM) and lists name resolution poisoning and SMB relay, ARP cache poisoning, DHCP spoofing and evil twin wireless access points as sub-techniques.

| Method | Defense |
| --- | --- |
| ARP cache poisoning (forged ARP replies on the LAN) | Dynamic ARP Inspection, which relies on the DHCP snooping binding table (chapter 22) |
| DHCP spoofing (rogue server hands out a malicious gateway or DNS server) | DHCP snooping with only the uplink ports trusted |
| Evil twin (fake access point with a known SSID) | 802.1X with server certificate validation on the client, wireless intrusion detection |
| Interception of cleartext protocols | Encryption: TLS, SSH, IPsec; HSTS for web sites |
| Phishing proxy between the user and a real login page | Phishing-resistant MFA (see the controls section) |

> **Exam trap.** Encryption does not stop a man-in-the-middle by itself: it only works if the endpoints authenticate each other. A client that accepts any certificate lets the attacker terminate TLS and re-encrypt. Certificate validation is the control.

<!-- section: credentials-apis-breaches | objectives: 1.1.1 -->
## Compromised credentials, insecure APIs and data breaches

**Compromised credentials.** A valid login is quieter than any exploit (MITRE ATT&CK: Valid Accounts). Credentials come from phishing, password-stealing malware or brute force, which ATT&CK splits into password guessing, password cracking, password spraying (one or a few common passwords tried against many accounts, to stay under lockout thresholds) and credential stuffing (username and password pairs leaked from one site tried on another). A phishing proxy that relays the login in real time can also capture the authenticated session token, which bypasses MFA methods that can be relayed. Controls: phishing-resistant MFA, checks against breached passwords, lockout and anomaly detection, least privilege.

**Insecure APIs.** APIs expose business logic and data directly. The OWASP Top 10 API Security Risks (2023) gives the vocabulary:

| Risk | What goes wrong |
| --- | --- |
| API1:2023 Broken Object Level Authorization | The API returns an object (an order, an account) by ID without checking that the caller owns it |
| API2:2023 Broken Authentication | Weak or missing authentication of API callers and tokens |
| API3:2023 Broken Object Property Level Authorization | The caller can read or change properties of an object it should not |
| API4:2023 Unrestricted Resource Consumption | No limits on requests, sizes or costs: denial of service or runaway bills |
| API5:2023 Broken Function Level Authorization | A regular user calls an administrative function |
| API7:2023 Server Side Request Forgery | The API fetches a URL supplied by the caller, reaching internal resources |
| API9:2023 Improper Inventory Management | Forgotten old API versions and undocumented endpoints stay exposed |

The list also has API6 Unrestricted Access to Sensitive Business Flows, API8 Security Misconfiguration and API10 Unsafe Consumption of APIs. Controls: authenticate every call, check authorization server-side on every object and function, rate-limit, inventory every API version, keep keys and tokens out of code.

**Data breaches.** A breach is an outcome, not a technique: confidential data reaches someone not authorized to see it, through the attacks above, a misconfiguration (cloud storage readable by anyone) or an insider. Controls: encryption, least privilege, data loss prevention (chapter 43), detection (chapter 64) and exfiltration monitoring (chapter 63).

<!-- section: pqc-ai-threats | objectives: 1.1.1 -->
## Quantum and AI threats

**PQC: the quantum threat.** A cryptanalytically relevant quantum computer running Shor's algorithm would break the public-key algorithms used today for key exchange and signatures (RSA, Diffie-Hellman, ECDH, ECDSA). Cisco's IOS XE documentation states it directly: "A quantum computer can solve Diffie-Hellman (DH) and Elliptic Curve Diffie-Hellman (ECDH) problems in polynomial time." No such computer exists yet, but the threat is already active because of **harvest now, decrypt later**: an adversary records encrypted traffic today and decrypts it once quantum technology matures.

| Point | Fact |
| --- | --- |
| What is threatened | Public-key key establishment and signatures; symmetric algorithms of at least 128 bits (AES) and hash functions are far less affected |
| NIST answer | Post-quantum cryptography (PQC) standards published August 13, 2024: FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), FIPS 205 (SLH-DSA) |
| NIST timeline (NIST IR 8547, October 2026) | Quantum-vulnerable public-key algorithms deprecated after 2030 and disallowed after 2035 |

Signatures are less urgent than encryption: an authentication stays valid if the algorithm was unbroken when it was performed, whereas recorded ciphertext can be decrypted later (chapter 13).

**AI as an attacker's tool.** Cisco Talos reports that generative AI mainly improves existing attacks: convincing, personalized phishing lures at scale, fake websites, fake emails and voice calls; voice cloning makes vishing more credible. Content quality no longer reveals phishing, so controls must verify the sender and the request. AI systems are also a target (topic 1.3, chapter 12).

<!-- section: social-engineering | objectives: 1.4.1 -->
## Phishing and social engineering techniques

Social engineering manipulates people into giving access, data or money. Phishing is its most common form: Talos incident response engagements in Q3 2026 found phishing as the top initial access technique (37 % of engagements).

| Technique | Channel and target |
| --- | --- |
| Phishing | Mass email that imitates a trusted brand to steal credentials or deliver malware; Cisco also lists compromised websites, social media, fake ads and QR codes as phishing channels |
| Spear phishing | Targeted email using details about the victim |
| Whaling | Spear phishing aimed at executives |
| Business email compromise (BEC) | Email from a spoofed, look-alike or compromised account asking for a payment or a change of bank details |
| Smishing | Phishing by SMS |
| Vishing | Phishing by phone; Talos reports help desk impersonation calls that convince victims to allow remote access |
| Watering hole | A website that a targeted group is likely to visit is compromised and waits for them |
| Baiting | Malware-loaded media, such as USB sticks left in strategic places, waiting for someone to plug them into a corporate system (Cisco: USB baiting) |

<!-- section: anti-phishing-controls | objectives: 1.4.1 -->
## Controls against phishing and social engineering

**Email authentication** protects your domain from being spoofed and lets receivers check senders:

| Mechanism | What it checks | Published as |
| --- | --- | --- |
| SPF (RFC 7208) | Whether the sending server may send for the domain of the MAIL FROM (and HELO) identity | DNS TXT record starting with `v=spf1`; `-all` fail, `~all` softfail |
| DKIM (RFC 6376) | A signature over headers and body: the signing domain (`d=`) takes responsibility and the signed content is unchanged | Public key in DNS at `selector._domainkey.domain` (`s=` gives the selector) |
| DMARC (RFC 9989, May 2026, obsoletes RFC 7489) | That an SPF or DKIM pass is aligned with the domain of the visible From header; tells receivers what to do on failure and where to send reports | DNS TXT record at `_dmarc.domain` |

```text
_dmarc.example.com  TXT  "v=DMARC1; p=reject; rua=mailto:dmarc-feedback@example.com"
```

`p=none` only monitors, `p=quarantine` marks failing mail as suspicious, `p=reject` asks receivers to refuse it; `rua` receives aggregate reports. RFC 9989 removed the old `pct` tag and added `t=y` for testing. A receiver applies DMARC in the order of RFC 9989 section 5.3: extract the Author Domain from the From header, discover the DMARC Policy Record (DNS tree walk if `_dmarc` has none at that name), take the SPF and DKIM results with the domains they authenticated, check their alignment, then decide pass (any aligned identifier suffices) or fail; a failing message is handled by the receiver's local policy, which may take the published policy into account.

> **Exam trap.** SPF checks the envelope sender, not the From header the user sees; DMARC adds that alignment. None of the three stops a look-alike domain or a genuinely compromised mailbox: those need content analysis, URL checks and user verification.

**Technical controls on the path:**
- **Email security**: Cisco Secure Email Threat Defense uses AI detectors to stop threats before delivery and remediates messages after delivery through APIs, for example in Microsoft 365 (chapter 54).
- **DNS-layer and web security**: blocking known phishing domains when the user clicks (Cisco Secure Access, chapter 42), URL filtering on the firewall (chapter 25).
- **Endpoint protection** that stops the payload if the attachment is opened (chapter 53).

**Identity controls.** CISA ranks MFA methods: **phishing-resistant MFA** (FIDO/WebAuthn, or PKI-based such as smart cards) is "the gold standard"; app-based OTP and mobile push with **number matching** are the next best; push without number matching is vulnerable to push bombing (push fatigue); SMS and voice codes are vulnerable to phishing, SIM swap and SS7 attacks. Talos also recommends requiring help desk verification before self-service MFA enrollment, and blocking legacy authentication that bypasses MFA.

**People and process controls:** awareness training with phishing simulations and an easy report button; out-of-band verification of payment or bank-detail changes through a contact obtained independently (the BEC control); help desk identity checks before any password or MFA reset; a policy that forbids plugging found or unknown media into corporate systems.

> **Exam tip.** Match the control to the attack stage: DMARC stops spoofing of your exact domain; email and DNS security stop delivery and the click; phishing-resistant MFA makes stolen passwords useless; verification procedures stop BEC and vishing, where no malware or link exists at all.

<!-- section: key-points -->
## Key points

- In the cloud, identity and API keys are the main attack surface.
- Virus needs a host file, worm spreads alone, trojan is installed by the user, rootkit hides at user, kernel, hypervisor, firmware or boot level.
- DDoS types: volumetric (bandwidth, scrubbing upstream), protocol (state tables, edge filtering), application (Layer 7, WAF); amplification uses spoofed sources and open DNS or NTP servers.
- Man-in-the-middle: ARP poisoning (DAI), DHCP spoofing (DHCP snooping), evil twin (802.1X with certificate validation); encryption helps only with authentication of the endpoints.
- Credentials: spraying, stuffing, phishing proxies stealing session tokens; APIs: OWASP API Security Top 10 2023.
- Harvest now, decrypt later makes the quantum threat current; NIST FIPS 203, 204, 205 (August 2024); quantum-vulnerable public-key algorithms deprecated after 2030, disallowed after 2035.
- SPF (sending server), DKIM (signature), DMARC (alignment with the visible From, `p=none|quarantine|reject`, RFC 9989); phishing-resistant MFA (FIDO/WebAuthn, PKI) beats number matching, which beats plain push and SMS.
