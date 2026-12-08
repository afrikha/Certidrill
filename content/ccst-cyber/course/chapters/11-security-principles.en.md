Every other topic of the exam rests on a small set of words: vulnerability, threat, exploit, risk, attack vector, hardening, defense in depth and the CIA triad, plus who attacks, why, and the ethical rules that separate a security technician from an attacker. Questions give a short situation and ask which term it illustrates, which CIA property is affected or which kind of attacker is behind it.

<!-- section: core-terms | objectives: 1.1.1 -->
## Vulnerabilities, threats, exploits and risks

| Term | Meaning | Example |
| --- | --- | --- |
| **Vulnerability** | A weakness in a system, an application, a procedure or a control that could be used to cause harm | A web server missing a security patch; a default administrator password |
| **Threat** | Any circumstance, event or actor with the potential to cause harm by using a vulnerability | A ransomware group; a flood; a careless employee |
| **Exploit** | The code, tool or technique that takes advantage of a specific vulnerability | A script that sends a crafted request to the unpatched server |
| **Risk** | The likelihood that a threat uses a vulnerability, combined with the impact if it does | High: the unpatched server is exposed to the internet and stores customer data |

A **zero-day** vulnerability is one that is exploited before the vendor knows about it or has published a fix: there is no patch yet, so only other controls (segmentation, monitoring, least privilege) reduce the risk.

Risk only exists where a threat and a vulnerability meet something of value. An unpatched test laptop that never leaves a locked lab has a vulnerability but little risk; the same laptop used by the finance director on hotel Wi-Fi has a much higher risk.

> **Exam trap.** You can remove or reduce vulnerabilities (patching, configuration) and reduce the impact (backups, encryption), but you rarely control the threat itself. "Eliminate the threat" is almost never the right answer; "reduce the risk" is.

<!-- section: attack-vectors | objectives: 1.1.1 -->
## Attack vectors and the attack surface

An **attack vector** is the path or means an attacker uses to reach a target. The **attack surface** is the sum of all the vectors of a system: every open port, account, application, device and person that could be used.

| Vector | Example |
| --- | --- |
| Email | Phishing message with a malicious link or attachment |
| Web | Compromised website, malicious download, vulnerable web application |
| Remote access | Exposed Remote Desktop or SSH service with a weak password |
| Wireless | Rogue access point, weak Wi-Fi encryption |
| Removable media | Infected USB drive left in the parking lot |
| Supply chain | Malicious update of a trusted software vendor |
| Physical | Access to an unlocked office or an unattended workstation |
| People | Phone call from a fake help desk |

Reducing the attack surface means removing the vectors you don't need: close unused ports, uninstall unused software, disable unused accounts.

<!-- section: hardening | objectives: 1.1.1 -->
## Hardening

**Hardening** reduces the attack surface of a system by removing what is not needed and securing what remains. It applies to operating systems, applications, network devices and IoT devices.

| Hardening step | Why |
| --- | --- |
| Change default passwords and remove default accounts | Default credentials are published in manuals and tried first |
| Remove or disable unneeded services, applications and ports | Each one is a possible entry point |
| Apply security updates and firmware updates | Closes known vulnerabilities |
| Apply least privilege: standard user accounts for daily work | Malware runs with the rights of the user who launched it |
| Replace cleartext protocols (Telnet, HTTP, FTP) with encrypted ones (SSH, HTTPS, SFTP) | Credentials are not readable on the network |
| Enable the host firewall, antivirus and logging | Blocks, detects and records |
| Follow a secure baseline, such as the CIS Benchmarks | A tested, documented configuration that can be checked |

<!-- section: defense-in-depth | objectives: 1.1.1 -->
## Defense in depth

**Defense in depth** layers several independent controls so that the failure of one does not expose the asset: an attacker who gets through one layer meets the next one.

| Layer | Examples of controls |
| --- | --- |
| Policies and people | Security policy, awareness training, background checks |
| Physical | Locked doors, badges, cameras, cable locks |
| Perimeter | Firewall, DMZ, email filtering |
| Network | Segmentation (VLANs), ACLs, IDS/IPS, VPN |
| Endpoint | Antivirus, host firewall, patching, disk encryption |
| Application | Secure coding, input validation, authentication |
| Data | Encryption, access permissions, backups |

Controls are also classified by what they do: **preventive** (stop the event: a firewall rule, MFA), **detective** (discover it: an IDS, log review, a camera), **corrective** (repair after it: restore from backup, reimage a laptop). Defense in depth mixes all three.

> **Exam trap.** Adding a second firewall of the same kind in front of the first is not defense in depth if both fail the same way. The principle is several **different** layers: technical, physical and administrative.

<!-- section: cia-triad | objectives: 1.1.1 -->
## Confidentiality, integrity and availability

The **CIA triad** names the three properties security protects. Exam questions describe an incident and ask which property was affected.

| Property | Meaning | Attacks against it | Controls that protect it |
| --- | --- | --- | --- |
| **Confidentiality** | Only authorized people can read the information | Data theft, eavesdropping, shoulder surfing, a lost unencrypted laptop | Encryption, access control, MFA, data classification |
| **Integrity** | Information is accurate and changed only by authorized people and processes | Altering a bank transfer in transit, defacing a website, tampering with logs | Hashing, digital signatures, permissions, version control, audit logs |
| **Availability** | Systems and data are accessible to authorized users when needed | Denial of service, ransomware, hardware failure, power outage | Redundancy, backups, UPS, DDoS protection, patching |

Ransomware is the classic case where several properties are hit at once: the encryption of files affects **availability**, and the theft of data before encryption (to threaten its publication) affects **confidentiality**.

> **Exam tip.** Hashing protects integrity, not confidentiality: a hash proves that data has not changed but does not hide it. Encryption protects confidentiality.

<!-- section: attackers | objectives: 1.1.1 -->
## Types of attackers and reasons for attacks

| Attacker | Typical motivation | Skill and resources |
| --- | --- | --- |
| Script kiddie | Curiosity, notoriety, fun | Low: uses tools and exploits written by others |
| Hacktivist | Political or social cause | Variable: defacements, DDoS, leaks of embarrassing data |
| Organized cybercriminals | Money: ransomware, fraud, sale of stolen data | High; often buy tools and access from other criminals |
| State-sponsored attacker | Espionage, sabotage, geopolitical advantage | Very high: long, stealthy campaigns (advanced persistent threats) |
| Insider | Revenge, money, or simple negligence | Has legitimate access, which bypasses perimeter controls |
| Cyberterrorist | Fear, disruption of critical infrastructure | Variable |

Hackers are also described by their **authorization**, not their skill: a **white hat** (ethical hacker, penetration tester) works with written permission; a **black hat** works without permission for personal gain or harm; a **gray hat** works without permission but without malicious intent, for example probing a site and then telling the owner. Without permission, it is still illegal.

The main **reasons for attacks**: financial gain, espionage (industrial or political), ideology or protest, revenge, notoriety or thrill, disruption or sabotage, and warfare between states.

<!-- section: code-of-ethics | objectives: 1.1.1 -->
## Code of ethics

A security technician has access to systems, passwords and personal data. A **code of ethics** sets the rules for using that access. Professional bodies publish their own; for example, the ISC2 Code of Ethics has four canons: protect society, the common good and the infrastructure; act honorably, honestly, justly, responsibly and legally; provide diligent and competent service to principals; advance and protect the profession.

| Principle | In practice |
| --- | --- |
| Act only with authorization | Never scan, test or access a system without written permission that defines the scope |
| Respect confidentiality and privacy | Read only the data the task requires; don't disclose what you see |
| Act legally | Laws on unauthorized access apply to good intentions too (for example the US Computer Fraud and Abuse Act, or article 323-1 of the French Penal Code) |
| Be honest | Report your own mistakes and real findings; don't hide an incident |
| Do no harm | Avoid actions that disrupt production or destroy evidence |
| Disclose responsibly | Report a vulnerability you discover to the owner or vendor, and give them time to fix it before any publication |

> **Exam trap.** "The technician found a coworker's password on a sticky note and used it to check whether the account was compromised" is unethical even with good intentions. The right action is to report it and have the password changed.

<!-- section: key-points -->
## Key points

- Vulnerability = weakness; threat = potential danger; exploit = the means of using the weakness; risk = likelihood × impact.
- Attack vector = the path in; hardening shrinks the attack surface by removing what is not needed.
- Defense in depth = several different, independent layers: preventive, detective and corrective controls.
- Confidentiality (who can read), integrity (who can change), availability (accessible when needed): identify which one an incident hits.
- White hat, gray hat and black hat differ by permission and intent; insiders already have access.
- Ethics: written authorization, confidentiality, legality, honesty, responsible disclosure.
