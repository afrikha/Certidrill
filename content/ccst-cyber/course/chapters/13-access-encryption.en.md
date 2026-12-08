Exam topics 1.3 and 1.4 cover how a system decides who gets in and what they may do (AAA, RADIUS, multifactor authentication, password policies) and how data is protected by cryptography (encryption, hashing, certificates and PKI, strong and weak algorithms, data states, encrypted protocols). Questions ask which AAA function or factor a situation shows, which algorithm or protocol to choose, and which protection fits data at rest, in transit or in use.

<!-- section: aaa | objectives: 1.3.1 -->
## Authentication, authorization and accounting (AAA)

**AAA** is the framework that controls access to networks, devices and applications in three separate steps:

| Function | Question it answers | Examples |
| --- | --- | --- |
| **Authentication** | Who are you? Prove it | Password, certificate, fingerprint, one-time code |
| **Authorization** | What are you allowed to do? | Read-only access to a share, a VLAN assigned to the user, the commands an administrator may run |
| **Accounting** | What did you do, and when? | Log of logins and logouts, session duration, commands entered, data transferred |

Authentication always comes first: a system cannot authorize someone it has not identified. Accounting provides the audit trail used for troubleshooting, billing, investigations and **non-repudiation** (the user cannot credibly deny an action that is recorded against an account only they could use).

Authorization follows the principle of **least privilege**: each user gets only the access the job requires, no more and not longer than needed.

> **Exam trap.** Logging in with a valid password is authentication; being refused access to the payroll folder after logging in is authorization; the log line that records the refusal is accounting. Read which of the three the stem describes.

<!-- section: radius | objectives: 1.3.2 -->
## RADIUS

**RADIUS** (Remote Authentication Dial-In User Service, RFC 2865) centralizes AAA: instead of keeping accounts on every switch, access point or VPN gateway, these devices ask a central RADIUS server, which checks the user against its own database or a directory such as Active Directory.

- The device that receives the user's connection is the **network access server (NAS)**, a RADIUS **client**: a switch, a wireless access point or controller, a VPN gateway.
- The NAS sends an **Access-Request**; the server answers **Access-Accept** (with authorization attributes such as a VLAN or a session timeout), **Access-Reject**, or **Access-Challenge** when it needs more information, for example a one-time code.
- RADIUS uses **UDP**: port **1812** for authentication and **1813** for accounting (early deployments used 1645 and 1646).
- The NAS and the server share a **shared secret** that is never sent over the network. Only the **User-Password** attribute is hidden (with MD5 and the shared secret); the other attributes, user name included, travel in cleartext.

With **802.1X** port-based access control, the user's device (supplicant) talks EAP to the switch or access point (authenticator), which relays it to the RADIUS server (authentication server). This is how WPA2 and WPA3 Enterprise authenticate each Wi-Fi user individually.

| Feature | RADIUS | TACACS+ |
| --- | --- | --- |
| Standard | Open standard (RFC 2865, 2866) | Developed by Cisco, documented in RFC 8907 |
| Transport | UDP 1812 and 1813 | TCP 49 |
| Protection | Hides the password only | Encrypts the entire packet body (RFC 8907 calls it obfuscation) |
| AAA functions | Authentication and authorization combined; accounting separate | Authentication, authorization and accounting separate |
| Typical use | Network access for users: Wi-Fi, 802.1X, VPN | Administrator access to network devices, with per-command authorization |

> **Exam tip.** "Users authenticate to the corporate Wi-Fi with their own credentials" points to WPA2 or WPA3 Enterprise with 802.1X and a RADIUS server; "control which commands each administrator can run on the routers" points to TACACS+.

<!-- section: mfa | objectives: 1.3.3 -->
## Multifactor authentication (MFA)

**Multifactor authentication** requires two or more factors of **different** categories:

| Factor | Examples |
| --- | --- |
| Something you **know** | Password, PIN, answer to a security question |
| Something you **have** | Phone with an authenticator app, hardware security key, smart card, one-time code by SMS |
| Something you **are** | Fingerprint, face, iris, voice |

Location (somewhere you are) and behaviour can be used as additional signals, but the three categories above are the factors.

MFA stops most attacks based on stolen passwords: the attacker also needs the phone, the key or the fingerprint. Not all second factors are equal:

| Method | Weakness |
| --- | --- |
| Code by SMS or voice call | SIM swapping, interception, phishing of the code |
| One-time code from an authenticator app (TOTP) | The user can still type it into a phishing page |
| Push notification | "MFA fatigue": repeated prompts until the user approves; number matching reduces it |
| FIDO2/WebAuthn security key or passkey, smart card | Phishing-resistant: the key is bound to the real site and never typed |

> **Exam trap.** A password plus a PIN, or a password plus a security question, is **not** MFA: both are something you know. A password plus a code sent to the user's phone is MFA.

<!-- section: password-policies | objectives: 1.3.4 -->
## Password policies

A **password policy** sets how passwords are created, stored and protected. Current guidance (NIST SP 800-63B, revision 4) moved away from complexity rules and forced changes, which led users to predictable patterns such as `Summer2026!`:

| Rule (NIST SP 800-63B-4) | Value |
| --- | --- |
| Minimum length, password as the only factor | 15 characters |
| Minimum length, password used with MFA | 8 characters |
| Maximum length the system should accept | At least 64 characters |
| Composition rules (mix of character types) | Must not be required |
| Periodic forced change | Must not be required; force a change when there is evidence of compromise |
| Blocklist | Reject commonly used, expected or compromised passwords, and tell the user why |
| Hints and security questions | Not allowed |
| Password managers and paste | Must be allowed (paste should be) |
| Failed attempts | Rate limiting required |

Many organizations and older exam material still use complexity and expiry rules. For the exam, know the principles that every policy shares:

- **Length** matters more than complexity: a long passphrase resists guessing better than a short complex password.
- Each account has a **unique** password: reuse lets one breach unlock other services (credential stuffing). A **password manager** makes unique, long passwords practical.
- **Account lockout** or delays after failed attempts slow down brute-force and guessing attacks.
- Default passwords are changed at installation; passwords are never shared, written on a sticky note or sent by email.
- Systems store passwords as **salted hashes**, never in cleartext or with reversible encryption (see the hashing section).

<!-- section: encryption-types | objectives: 1.4.1 -->
## Symmetric and asymmetric encryption

**Encryption** turns readable data (plaintext) into unreadable data (ciphertext) with an algorithm and a key; the right key turns it back. It protects confidentiality.

| Type | Keys | Strengths | Weaknesses | Examples |
| --- | --- | --- | --- | --- |
| **Symmetric** | One shared secret key encrypts and decrypts | Fast, suited to large volumes | Sharing the key securely; one key per pair of parties | AES, ChaCha20 (current); DES, 3DES, RC4 (weak) |
| **Asymmetric** (public key) | A key pair: a public key anyone may have and a private key only the owner holds | No shared secret to exchange; enables digital signatures | Much slower; longer keys | RSA, elliptic curve cryptography (ECC), Diffie-Hellman key exchange |

With a key pair:

- Data encrypted with the recipient's **public key** can only be decrypted with the recipient's **private key**: confidentiality.
- Data signed with the sender's **private key** can be verified by anyone with the sender's **public key**: authenticity and integrity (digital signature).

Real protocols are **hybrid**: TLS, for example, uses asymmetric cryptography to authenticate the server and agree on a session key, then symmetric encryption (AES) for the data itself.

> **Exam trap.** To send a confidential message to Alice, you encrypt with **Alice's public key**. To sign a message, you use **your own private key**. A private key is never shared.

<!-- section: hashing | objectives: 1.4.1 -->
## Hashing

A **hash function** turns data of any size into a fixed-size value (hash, digest or fingerprint). It is **one-way**: you cannot get the data back from the hash. The same input always gives the same hash, and the smallest change gives a completely different one:

```text
$ printf 'Transfer 100 EUR' | sha256sum
a7b7ecfb79fe21c80a4f758ed4791ea04476063e86fa5bf0490531d4ff21cc34  -
$ printf 'Transfer 900 EUR' | sha256sum
a5a8df845a58099c9c2dfc1eeb1b5877c0cc4496dcde063e0c0907e981735de3  -
```

| Use | How |
| --- | --- |
| File integrity | Compare the hash of a downloaded file with the one published by the vendor (`sha256sum` on Linux, `shasum -a 256` on macOS, `Get-FileHash` in PowerShell) |
| Password storage | Store a hash of the password with a random **salt**, so that two identical passwords give different hashes and precomputed tables (rainbow tables) are useless |
| Digital signatures | The hash of a document is signed with the private key |
| Message authentication (HMAC) | A hash combined with a secret key proves integrity and origin |
| Evidence | The hash of a disk image proves it has not changed since it was collected |

| Algorithm | Digest size | Status |
| --- | --- | --- |
| MD5 | 128 bits | Broken (collisions): not for security |
| SHA-1 | 160 bits | Broken (collisions): disallowed by NIST for digital signature generation |
| SHA-256, SHA-384, SHA-512 (SHA-2) | 256, 384, 512 bits | Current |
| SHA-3 | 224 to 512 bits | Current |

> **Exam trap.** Hashing is not encryption: there is no key to "decrypt" a hash. A question that asks how to **verify** that a file was not modified wants a hash; a question that asks how to **hide** its content wants encryption.

<!-- section: certificates-pki | objectives: 1.4.1 -->
## Certificates and public key infrastructure (PKI)

A public key alone does not say who owns it. A **digital certificate** (X.509 format) binds a public key to an identity (a website name, a person, a device) and is signed by a **certificate authority (CA)** that vouches for it. Main fields: subject and subject alternative names, issuer, validity period (not before, not after), public key, serial number, signature algorithm and key usage.

The **PKI** is everything needed to issue, trust and revoke certificates:

| Element | Role |
| --- | --- |
| Root CA | Top of the hierarchy; its self-signed certificate is preinstalled in the trust store of operating systems and browsers |
| Intermediate (issuing) CA | Signed by the root CA; issues certificates to servers and users, so that the root key stays offline |
| Registration authority (RA) | Checks the identity of the requester before the CA issues |
| Certificate signing request (CSR) | Request created with the requester's key pair; contains the public key, never the private key |
| Certificate revocation list (CRL) and OCSP | Tell whether a certificate was revoked before its expiry, for example because its private key was stolen |

When a browser connects with HTTPS, it checks the **chain of trust** (server certificate, intermediate CA, trusted root), that the name matches the site, that the certificate is within its validity period and that it is not revoked. Any failure produces a warning. A **self-signed** certificate is not trusted by other systems because no CA vouches for it: acceptable for a lab, not for a public service.

<!-- section: strong-weak | objectives: 1.4.2 -->
## Strong and weak algorithms

The strength of encryption depends on the algorithm, the **key length** and the implementation. An algorithm becomes weak when attacks or computing power make it breakable.

| Weak or deprecated | Why | Use instead |
| --- | --- | --- |
| DES | 56-bit key, easily brute-forced | AES with 128- or 256-bit keys |
| 3DES (Triple DES) | Small 64-bit block; NIST disallows it for encryption after 2023 | AES |
| RC4 | Biased keystream; prohibited in TLS | AES-GCM, ChaCha20-Poly1305 |
| MD5, SHA-1 | Practical collisions | SHA-256 or SHA-3 |
| RSA keys shorter than 2048 bits | Below NIST's minimum security strength (112 bits) | RSA 2048 bits or more, or ECC (for example a 256-bit curve) |
| SSL 2.0 and 3.0, TLS 1.0 and 1.1 | Deprecated protocol versions | TLS 1.2 or TLS 1.3 |
| WEP, WPA with TKIP | Broken Wi-Fi encryption | WPA3, or WPA2 with AES (CCMP) |

ECC gives the same strength as RSA with much shorter keys, which suits phones and IoT devices. A strong algorithm is still useless if the key is weak, reused or poorly protected: **key management** (generation, storage, rotation, revocation) is part of the strength.

<!-- section: data-states | objectives: 1.4.3 -->
## States of data and appropriate encryption

| State | Where the data is | Risks | Appropriate protection |
| --- | --- | --- | --- |
| **At rest** | Stored: disks, USB drives, databases, backups, cloud storage | Theft or loss of a device, stolen backup, unauthorized access to storage | Full-disk encryption (BitLocker on Windows, FileVault on macOS, LUKS on Linux), encrypted databases and backups, file permissions |
| **In transit** | Moving over a network: LAN, Wi-Fi, internet | Eavesdropping, man in the middle, tampering | TLS (HTTPS), SSH, IPsec or TLS VPNs, WPA2 or WPA3 |
| **In use** | Being processed in memory (RAM) and CPU by an application | Memory scraping by malware, a compromised host or administrator | Confidential computing (hardware trusted execution environments), access control, endpoint protection, least privilege |

Data in use is the hardest state to protect because it must be decrypted to be processed. Data often changes state: a file read from an encrypted disk is in use in memory, then in transit when emailed.

> **Exam trap.** Full-disk encryption protects a **stolen powered-off laptop**; it does nothing for data sent over the network or for malware running in the logged-in session. Match the protection to the state named in the question.

<!-- section: encrypted-protocols | objectives: 1.4.4 -->
## Protocols that use encryption

| Need | Cleartext protocol (port) | Encrypted protocol (port) |
| --- | --- | --- |
| Web | HTTP (TCP 80) | HTTPS: HTTP over TLS (TCP 443) |
| Remote command line | Telnet (TCP 23) | SSH (TCP 22) |
| File transfer | FTP (TCP 21), TFTP (UDP 69) | SFTP and SCP over SSH (TCP 22); FTPS: FTP over TLS (TCP 990 implicit, or 21 with explicit TLS) |
| Sending email | SMTP (TCP 25) | SMTP submission with STARTTLS (TCP 587), or implicit TLS (TCP 465) |
| Reading email | IMAP (TCP 143), POP3 (TCP 110) | IMAPS (TCP 993), POP3S (TCP 995) |
| Directory | LDAP (TCP 389) | LDAPS (TCP 636) |
| Device monitoring | SNMPv1 and v2c (UDP 161), community string in cleartext | SNMPv3 with authentication and privacy (encryption) |
| Name resolution | DNS (UDP and TCP 53) | DNS over TLS (TCP 853), DNS over HTTPS (TCP 443) |
| Site-to-site and remote-access VPN | — | IPsec: IKE (UDP 500, 4500 through NAT) and ESP (IP protocol 50), which encrypts; TLS-based VPNs (TCP 443) |
| Remote desktop | — | RDP (TCP 3389), protected with TLS |
| Wireless | Open network | WPA2 or WPA3 |

**TLS** (Transport Layer Security) is the successor of SSL and protects HTTPS, SMTP, IMAP, LDAP, FTPS and many VPNs; TLS 1.3 is the current version. In IPsec, the **ESP** protocol encrypts and authenticates the packets, while **AH** authenticates them without encrypting.

> **Exam tip.** When a question asks how to secure a cleartext protocol, the answer is its encrypted replacement in the same row: Telnet → SSH, HTTP → HTTPS, FTP → SFTP or FTPS, SNMPv2c → SNMPv3.

<!-- section: key-points -->
## Key points

- Authentication (who you are), authorization (what you may do), accounting (what you did); authentication comes first.
- RADIUS: open standard, UDP 1812 and 1813, hides only the password, combines authentication and authorization; TACACS+: TCP 49, encrypts the whole body, separates the three functions, for device administration.
- MFA needs factors from different categories: know, have, are; FIDO2 keys and passkeys resist phishing.
- NIST SP 800-63B-4: length (15 alone, 8 with MFA), blocklists, no forced periodic changes, no composition rules, no hints.
- Symmetric = one shared key, fast (AES); asymmetric = key pair (RSA, ECC); encrypt with the recipient's public key, sign with your private key.
- Hashing is one-way and proves integrity; salt password hashes; MD5 and SHA-1 are weak, SHA-256 is current.
- A certificate binds a public key to an identity, signed by a CA; trust follows the chain up to a trusted root; CRL and OCSP report revocation.
- At rest: disk encryption; in transit: TLS, SSH, VPN; in use: confidential computing.
