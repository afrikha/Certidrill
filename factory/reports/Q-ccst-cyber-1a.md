# Q-ccst-cyber-1a — questions, CCST Cybersecurity, domain `principles` (English and French)

## Output
- 52 files in `content/ccst-cyber/questions/principles/`, prefix `ccstcyber-1a-`, all `status: draft`.
- Per objective: 1.1.1 = 13, 1.2.1 = 13, 1.3.1 = 4, 1.3.2 = 4, 1.3.3 = 3, 1.3.4 = 3, 1.4.1 = 3, 1.4.2 = 3, 1.4.3 = 3, 1.4.4 = 3.
- Types: single 37, multi 9 ("(Choose two.)" / « (Choisissez deux réponses.) »), dragdrop 4, ordering 2. No scoring NOTE (all or nothing).
- Difficulty: 17 easy / 27 medium / 8 hard (33 / 52 / 15 %).
- Exhibits in 16 questions (about a third).
- Check: `CERT=ccst-cyber npx tsx factory/validate.ts --prefix ccstcyber-1a-` → 52 files, 0 problem(s); `npm run -s content:validate -- --cert ccst-cyber --prefix ccstcyber-1a-` → 0 problem(s), 0 warning(s).
- No question depends on CVSS or NIST SP 800-61, on the PSI expansion, the number of ATT&CK tactics, "Defense Evasion" or an ATT&CK technique ID.

## Overlap check
When I started, `content/ccst-cyber/questions/` held no questions. Before finishing I compared my stems with the `network/` (2a) and `endpoint/` (3a) batches that other agents wrote in the meantime. Two of my questions tested the same decisions as 2.1.1 questions, so I reworked them:
- `ccstcyber-2a-syn-netstat` already asks the candidate to identify a SYN flood from socket output. `ccstcyber-1a-ddos-syn-recv` now asks why blocking one source address fails: DDoS from a botnet.
- `ccstcyber-2a-telnet-hijack` already tests replacing Telnet with SSH. I replaced my Telnet question with `ccstcyber-1a-mail-client-implicit-tls`: IMAPS 993 and submission 465, from RFC 8314.
- A few questions are close to other batches but test a different decision:
  - the hotel certificate warning (MITM action) and `2a-arp-cache` (identify ARP spoofing);
  - the SFTP/HTTPS multi and `2a-m-https-hsts`;
  - the BitLocker data-state questions and `3a-os-win10-end-of-support` / `3a-dd-os-security-controls`.

## Sources fetched (2026-12-08)
- CSRC glossary:
  - vulnerability, threat, risk, defense-in-depth, Hardening;
  - advanced persistent threat, man-in-the-middle attack (MitM);
  - public key infrastructure (PKI), Trusted Execution Environment.
  - (exploit and data_in_use return 404.)
- CSRC publication pages:
  - FIPS 199 (abstract only; it does not define C/I/A);
  - FIPS 180-4 (abstract: digests detect changes);
  - SP 800-111 (storage encryption, full disk encryption).
- nvlpubs PDFs (WebFetch could not read them; I extracted the text locally with `pdftotext`):
  - SP 800-63B-4 §3.1.1.2: 15 characters single-factor, 8 with MFA, accept at least 64, no composition rules, no periodic change (change on evidence of compromise), no hints, no KBA when choosing, blocklist with reason, rate limiting, password managers and autofill SHALL be allowed, paste SHOULD, salted hashes;
  - SP 800-83r1 §2.1: definitions of virus, worm and Trojan.
- CISA pages:
  - Avoiding Social Engineering and Phishing Attacks;
  - Understanding Denial-of-Service Attacks;
  - Ransomware 101 (it does not cover paying, isolating or backups);
  - Heightened DDoS Threat Posed by Mirai and Other Botnets (62 default credentials, change defaults, update, disable UPnP);
  - Defining Insider Threats (unintentional: negligent or accidental; malicious; collusive; third party);
  - More than a Password (MFA factors, FIDO/WebAuthn as the only widely available phishing-resistant MFA, number matching);
  - Use Strong Passwords (16 characters minimum, passphrase, password manager; I used it in no question because its composition advice differs from NIST);
  - The Coordinated Vulnerability Disclosure (CVD) Program.
- Cisco pages:
  - "Examine how the RADIUS Works": UDP, NAS = client, shared secret never sent, Access-Request/Accept/Reject/Challenge, authentication and authorization coupled;
  - "Compare TACACS + and RADIUS": TCP vs UDP, RADIUS encrypts only the password, TACACS+ encrypts the body, separates AAA, per-command authorization;
  - "Configure SSH on Routers": used in no remaining question;
  - "Next Generation Cryptography": DES, RC4, MD5 and RSA-1024 avoid; 3DES and SHA-1 legacy; RSA-2048/3072 acceptable; AES-GCM and SHA-384 next generation.
- RFCs:
  - RFC 8446 (TLS 1.3 properties);
  - RFC 5280 (certificate fields, CRL revocation on key compromise);
  - RFC 3414 (USM authentication and privacy);
  - RFC 8314 (993 / 995 / 465, implicit TLS preferred).
- Not usable:
  - OWASP IoT project page: the Top 10 list was not in the fetched text, so no question uses OWASP numbering.
- Exhibits produced locally:
  - `ss -tln` / `ss -tan` column layout checked on this machine;
  - SHA-256 digests computed with `sha256sum`;
  - both certificate exhibits generated with OpenSSL 3.0.13: a self-signed certificate with a SAN, and a 1024-bit key signed by a test CA.

## Doubts
1. **Password length (`ccstcyber-1a-password-min-length`).** The exam topics date from 2023, when SP 800-63B (Rev. 3) set 8 characters. The question names SP 800-63B-4 explicitly and its answer is 15, as the course teaches. A candidate trained on older material may expect 8: the reviewer should confirm that we keep this version-specific item.
2. **References that are only loosely related.** These questions have no fetched page from an accepted host that covers the exact point:
   - `attacker-hacktivist`: CSRC "threat";
   - `attacker-gray-hat` and `ethics-assessment-scope`: the CISA CVD page;
   - the four 1.3.1 AAA questions: the Cisco TACACS+/RADIUS comparison;
   - `asym-encrypt-recipient-key`: CSRC "PKI".

   The ISC2 Code of Ethics (`isc2.org`) is not an accepted host.
3. **Facts from established knowledge, not refetched:**
   - a hidden SSID is visible to anyone who captures Wi-Fi traffic;
   - TLS 1.0 and 1.1 are deprecated (RFC 8996);
   - MD5 and SHA-1 signatures are weak (in an explanation);
   - pharming defined as redirection through DNS poisoning (in a distractor explanation);
   - POP3S uses port 995 (RFC 8314, fetched), and webmail runs on 443.
4. **Ransom payment.** CISA's Ransomware 101 page does not address payment, so the ordering explanation only says that payment does not guarantee decryption and funds further attacks. It names no agency's advice.
5. **RADIUS ports.** RFC 2865 assigns UDP 1812. The Cisco page says accounting "usually" uses 1646, while the course says 1813 (and 1646 for early deployments). No question asks for the accounting port.
6. **Format of exhibits.** I made these exhibits for Certidrill, and none claims to be a real product's format: the incident ticket, the vendor advisory, the antivirus console, the firewall log, the application audit log, the authenticator app history and the mail account settings. The `sshd` "Failed password for … ssh2" line follows the standard OpenSSH syslog format, from knowledge.
7. **French terms.** "Comptabilisation" (accounting), « clé d'accès (passkey) », « environnement d'exécution de confiance » and « TLS implicite » follow the course chapter or common usage; the shared glossary has no security terms. "Choisissez deux réponses." follows the AWS French multi format.
