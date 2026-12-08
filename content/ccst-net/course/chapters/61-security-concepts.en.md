A network technician is not a security analyst, but meets security every day: a firewall that blocks an application, a user who cannot sign in, a suspicious email, a certificate warning. The exam checks that you can read simple firewall rules, explain why a port is blocked, and use the basic vocabulary correctly: CIA, AAA, MFA, encryption and certificates, Active Directory, threats and the common attacks.

<!-- section: firewall-rules | objectives: 6.1.1 -->
## How firewall rules filter traffic

A **firewall** sits between networks (or on a host) and decides, packet by packet or connection by connection, whether traffic may pass. It compares each packet with an ordered list of **rules**. A rule matches on some of these fields and gives an action:

- **Source** and **destination** addresses (a host, a subnet, `any`).
- **Protocol** (TCP, UDP, ICMP) and **port** (for example TCP 443 for HTTPS).
- **Direction** or zone: inbound from the internet, outbound from the LAN.
- **Action**: **permit** (allow) or **deny** (block).

Rules are read **from the top**; the **first matching rule** decides and the rest are ignored. Traffic that matches no rule is **denied** (implicit deny, "deny by default").

Example: the firewall of a small office protects a web server at `203.0.113.10`.

| Rule | Action | Protocol | Source | Destination | Port |
| --- | --- | --- | --- | --- | --- |
| 1 | Permit | TCP | any | 203.0.113.10 | 443 |
| 2 | Permit | TCP | 192.168.10.0/24 | 203.0.113.10 | 22 |
| 3 | Deny | any | any | any | any |

- An internet user opens `https://203.0.113.10`: rule 1 permits it.
- An internet user tries SSH to the server: rule 2 does not match (wrong source), rule 3 denies it.
- An administrator on `192.168.10.0/24` uses SSH: rule 2 permits it.
- If rule 3 were moved to the top, it would match everything first and block all traffic.

> **Exam trap.** Order matters. A broad deny placed above a specific permit blocks the permitted traffic; a broad permit placed above a specific deny lets the denied traffic through. Read the rules top-down and stop at the first match.

<!-- section: firewall-types | objectives: 6.1.1 -->
## Firewall types and blocked ports

| Type | Decides on | Typical place |
| --- | --- | --- |
| **Packet filter** (stateless, an ACL) | Each packet alone: addresses, protocol, port | Router interfaces |
| **Stateful firewall** | Packets and the **state of the connection**: replies to traffic sent from inside are allowed automatically, unsolicited inbound traffic is dropped | Internet edge, home routers |
| **Next-generation firewall** | State plus applications, users and threats (intrusion prevention, URL filtering) | Company edge, between zones |
| **Host-based firewall** | Traffic of one computer, wherever it is | Windows Firewall, the macOS firewall |

A firewall **blocks a port** by denying the protocol and port number a service uses. Common ones to recognize when a service "does not work":

| Service | Port |
| --- | --- |
| FTP | TCP 20, 21 |
| SSH, SFTP | TCP 22 |
| Telnet | TCP 23 |
| DNS | UDP 53 (and TCP 53) |
| DHCP | UDP 67, 68 |
| TFTP | UDP 69 |
| HTTP, HTTPS | TCP 80, TCP 443 |
| NTP | UDP 123 |
| RDP | TCP 3389 |

When a firewall drops traffic silently, the client waits until it **times out**; ping and traceroute may also fail while the permitted services keep working (see the chapter on diagnostic commands). Before asking for a rule change, note the source, destination, protocol and port: that is exactly what the firewall administrator needs.

<!-- section: cia | objectives: 6.2.1 -->
## Confidentiality, integrity and availability (CIA)

| Principle | Means | Attack against it | Protection |
| --- | --- | --- | --- |
| **Confidentiality** | Only authorized people can read the data | Eavesdropping, stolen laptop | Encryption, access control |
| **Integrity** | Data is not changed without authorization, and changes are detected | Altered file or message in transit | Hashing, digital signatures, permissions |
| **Availability** | Data and services are usable when needed | Denial of service, ransomware, hardware failure | Redundancy, backups, DoS protection |

<!-- section: aaa | objectives: 6.2.1 -->
## Authentication, authorization and accounting (AAA)

| Step | Question | Example |
| --- | --- | --- |
| **Authentication** | Who are you? | Username and password, certificate, MFA |
| **Authorization** | What are you allowed to do? | Read-only `show` access vs full configuration rights; VLAN assigned to a Wi-Fi user |
| **Accounting** | What did you do, and when? | Log of sign-ins and commands, session duration |

AAA is usually centralized on a server so that accounts are not created device by device: **RADIUS** (UDP 1812 for authentication, 1813 for accounting) is common for network access such as Wi-Fi Enterprise and VPNs; **TACACS+** (TCP 49) is common for administrators' access to network devices.

> **Exam trap.** Authentication proves identity; authorization grants rights after it. A user who signs in successfully but cannot open a folder has an **authorization** problem, not an authentication problem.

<!-- section: mfa-passwords | objectives: 6.2.1 -->
## Multifactor authentication and passwords

**MFA** requires at least two **different kinds** of factor:

| Factor | Examples |
| --- | --- |
| Something you **know** | Password, PIN |
| Something you **have** | Phone with an authenticator app, security key, smart card |
| Something you **are** | Fingerprint, face |

A password plus a security question is still **one** factor (two things you know). MFA stops most attacks that use a stolen password.

Password policies traditionally require **complexity**: a minimum length and a mix of uppercase, lowercase, digits and symbols. Current NIST guidance (SP 800-63B-4) puts **length** first: at least 15 characters when a password is used alone, a check against lists of known compromised passwords, no forced periodic change without evidence of compromise. Long passphrases and a **password manager** beat short complex passwords; never reuse a password, and change every **default password** on new devices.

<!-- section: encryption-certificates | objectives: 6.2.1 -->
## Encryption and certificates

**Encryption** turns readable data into ciphertext that only the holder of the right key can read.

| Kind | Keys | Use |
| --- | --- | --- |
| **Symmetric** | One shared secret key encrypts and decrypts (AES) | Large amounts of data, because it is much faster than asymmetric cryptography (NIST SP 800-175B): Wi-Fi (WPA2/WPA3), VPN tunnels, disk encryption |
| **Asymmetric** (public key) | A key pair: a **public key** anyone may have, a **private key** kept secret (RSA, elliptic curve) | Key exchange and **digital signatures**, for example at the start of an HTTPS or SSH session |
| **Hashing** (not encryption) | No key: a one-way fingerprint (SHA-256) | Integrity checks, password storage |

A digital signature is generated with the signer's **private key** and verified with the matching **public key**, which anyone may hold (FIPS 186-5).

Protect data **in transit** (HTTPS, SSH, VPN, WPA3) and **at rest** (encrypted disks such as BitLocker or FileVault).

A **digital certificate** binds a public key to an identity (a website name, a user, a device). It is issued and signed by a **certificate authority (CA)** and is valid for a limited period. A browser warning means the certificate is **expired**, issued for **another name**, or signed by a CA the computer does **not trust** (for example a self-signed certificate on a device's web page).

<!-- section: identity-stores | objectives: 6.2.1 -->
## Identity stores: Active Directory

An **identity store** is the central database of accounts that authentication checks. **Active Directory Domain Services (AD DS)**, Microsoft's on-premises directory, stores user and computer accounts, groups, printers and other objects. Its **domain controllers** each hold a full copy of the domain's directory and replicate changes to each other. With one username and password, a user signs in to domain computers and reaches authorized resources anywhere on the network, and administrators apply policies centrally (Group Policy).

A network device can use the same accounts: a RADIUS server checks the credentials of a Wi-Fi or VPN user against Active Directory, so disabling the user's account removes their network access too. **Microsoft Entra ID** (formerly Azure AD) is Microsoft's cloud identity service, used for Microsoft 365 and other cloud applications.

<!-- section: threats | objectives: 6.2.1 -->
## Threats, vulnerabilities and common attacks

- A **vulnerability** is a weakness: unpatched software, a default password, an open unused port, a misconfiguration.
- A **threat** is something that could exploit it: an attacker, malware, even a flood or an employee's mistake.
- The **risk** is the likelihood and impact of the threat exploiting the vulnerability. Patching, hardening and training reduce it.

| Attack | What it is | Defense |
| --- | --- | --- |
| **Spam** | Unsolicited bulk email; a carrier for scams and malware | Spam filters |
| **Phishing** | A fake message (email, SMS = smishing, phone call = vishing) that tricks a user into giving credentials or opening a malicious link; **spear phishing** targets one person or team | User training, email filtering, MFA, verifying through another channel |
| **Malware** | Malicious software: **virus** (attaches to files, spreads when they run), **worm** (spreads by itself over the network), **Trojan** (hides inside a program that looks legitimate), **ransomware** (encrypts data and demands payment), **spyware** | Antimalware, patches, least privilege, offline backups |
| **Denial of service (DoS)** | Floods a service or link so legitimate users cannot use it; **DDoS** uses many sources at once, often a **botnet** | Firewall and provider filtering, redundancy |

> **Exam tip.** Match the attack to the CIA principle: phishing and eavesdropping target confidentiality, tampering targets integrity, DoS targets availability, and ransomware hits availability (and often confidentiality, when data is stolen before encryption).

<!-- section: key-points -->
## Key points

- Firewall rules match source, destination, protocol and port, then permit or deny; top-down, first match, implicit deny at the end.
- Stateful firewalls allow replies automatically and drop unsolicited inbound traffic; host firewalls protect one computer.
- CIA: confidentiality (encryption), integrity (hashing, signatures), availability (redundancy, backups).
- AAA: authentication (who), authorization (what), accounting (what was done); RADIUS UDP 1812/1813, TACACS+ TCP 49.
- MFA = two different factor types (know, have, are). Long passphrases, password manager, no default passwords.
- Symmetric (AES, bulk data) vs asymmetric (key pair, key exchange and signatures); hashing is not encryption. Certificates are signed by a CA, expire, and must match the name.
- AD DS: on-premises directory on domain controllers; Microsoft Entra ID: cloud identity.
- Vulnerability = weakness, threat = what exploits it. Spam, phishing, malware types, DoS and DDoS.
