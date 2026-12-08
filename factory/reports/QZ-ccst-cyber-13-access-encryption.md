# QZ-ccst-cyber-13-access-encryption — report

File: `content/ccst-cyber/quizzes/13-access-encryption.yaml`, 10 questions (en + fr), ids `ccstcyber-qz-13-01` to `-10`.
Check: `npx tsx factory/check-quiz.ts ccst-cyber 13-access-encryption` → 0 problem(s), 0 warning(s), run again after the candidate reread. The cert-wide `content:validate` reports only quizzes still missing for other chapters, none for this file.

## Plan

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 1.3.3 | 1 | single | Which sign-in is MFA (smart card + PIN; PIN, security question and a second password are all "know") |
| 2 | 1.4.1 | 1 | single | Password storage: salted hash (not AES, not RSA, not an unsalted hash) |
| 3 | 1.3.1 | 2 | single | A shared account defeats accounting; individual accounts authenticated centrally |
| 4 | 1.3.2 | 2 | single | Accounting records missing after a firewall change: UDP 1813 (not 1812, TCP 1813 or TCP 49) |
| 5 | 1.3.4 | 2 | single | Credential stuffing: unique passwords plus a password manager (not lockout, complexity or a shorter expiry) |
| 6 | 1.4.4 | 3 | multi (2 of 5), exhibit | Ports that are cleartext: TCP 23 and UDP 69 (TCP 22, 636 and 990 are encrypted) |
| 7 | 1.4.3 | 3 | dragdrop | Protection for each requirement: disks shipped by courier are at rest, site-to-site traffic uses IPsec, the portal uses TLS, processing uses a TEE; the SHA-256 hash is not used |
| 8 | 1.4.2 | 3 | multi (2 of 5), exhibit | TLS 1.1 and 3DES are weak. Traps: ECDSA on a 256-bit curve, RSA 2048 and AES-128-GCM are acceptable |
| 9 | 1.4.1 | 3 | ordering (5 of 7) | Digital signature: hash, sign with the sender's private key, send, recipient hashes, verifies with the sender's public key |
| 10 | 1.3.2 | 3 | single, exhibit | Access-Request, Access-Challenge, Access-Request, Access-Reject: the password was right and the one-time code was rejected |

The 26 mock-exam questions on 1.3.1 to 1.4.4 (all in `questions/principles/ccstcyber-1a-*`) were read first. The quiz avoids their decisions: the accounting-evidence dispute, the payroll denial, the AAA matching, the NAS as RADIUS client, the RADIUS statements, TACACS+ for command authorization, the 802.1X flow ordering, FIDO2 and push fatigue, minimum length, lockout from an SSH log, the NIST practices multi, encrypting with the recipient's key, the self-signed certificate, the hash mismatch, RSA-1024, DES to AES, removing MD5 and RC4, the BitLocker exfiltration, a stolen laptop, card data in use, HTTPS and SFTP, mail ports and SNMPv3.

Settled rules followed: no answer depends on the 8 vs 15 password length (Q5 gives no length), CVSS, SP 800-61, PSI and ATT&CK are not involved, and no smoke or water detector appears.

## Sources fetched (2026-12-08)

RFC 2865 (Access-Challenge and the resubmitted Access-Request with the response in place of User-Password, UDP 1812, the shared secret never sent, User-Password hidden with MD5) and RFC 2866 (UDP 1813, start and stop records, session time). Cisco "Next Generation Cryptography": 3DES Legacy, RSA-2048 and ECDSA/ECDH-256 Acceptable, AES-GCM NGE, TLS 1.2 preferred over 1.0 and 1.1. RFC 8996 (TLS 1.1 MUST NOT be used). Cisco "Harden IOS Devices": SSH instead of Telnet, SCP instead of FTP or TFTP. NIST CSRC glossary pages for accountability, multi-factor authentication, digital signature and TEE. SP 800-111. OWASP Password Storage Cheat Sheet. CISA "Use Strong Passwords".

Also fetched but not cited: SP 800-131A Rev. 2 (the landing page does not mention TDEA), SP 800-67 Rev. 2 (withdrawn 2024-01-01) and FIPS 186-5 (its abstract does not say which key signs).

## Doubts and unverified facts

- **Q8 (3DES):** the explanation says NIST "no longer allows" 3DES for encryption. This comes from the chapter. What I verified is narrower: SP 800-67 Rev. 2 was withdrawn on 2024-01-01, and Cisco classes 3DES as Legacy ("NOT adequately secure" is Cisco's wording for SHA-1; for 3DES Cisco only says "legacy"). The SP 800-131A Rev. 2 landing page does not state the post-2023 disallowance; it is in the PDF, which I did not read. The answer does not depend on the exact NIST wording, because 3DES is the only weak cipher in the exhibit.
- **Q6 (ports):** Telnet 23, TFTP 69, LDAPS 636 and FTPS-implicit 990 come from the chapter and common knowledge. No fetched page states these port numbers: the Harden IOS Devices page covers only the protocol choices.
- **Q7:** the cited TEE glossary page only defines a TEE as "an area or enclave protected by a system processor". The "protected even from host administrators" claim comes from the chapter and is not stated on that page.
- **Q10:** an exhibit table of my own (not a tool's output format). `Reply-Message` is a real RFC 2865 attribute. The explanation for option b says a mismatched secret gives a garbled password. This is inferred from the way RFC 2865 hides passwords, not quoted from it.

## Chapter remarks (not edited)

- The chapter cites TLS 1.3 without an RFC. Elsewhere the pipeline notes that RFC 9846 (July 2026) obsoletes RFC 8446. The mock bank on these objectives still cites "RFC 8446" in two questions (`ccstcyber-1a-*`), which FIX-ccst-cyber-bank should move to RFC 9846, as was done for ccna-cyber.
- Chapter, "Strong and weak algorithms" table: "NIST disallows it for encryption after 2023" (3DES) is not backed by a fetched page here (see Q8 above).
