# Q-ccna-cyber-1a — questions, CCNA Cybersecurity, domain `concepts` (1.1.1, 1.2.1–1.2.6, 1.3.1)

## Output
- 61 files `content/ccna-cyber/questions/concepts/ccnacyber-1a-*.yaml`, English only, all `status: draft`.
- Per objective: 1.1.1 = 20, 1.2.1 = 4, 1.2.2 = 4, 1.2.3 = 4, 1.2.4 = 3, 1.2.5 = 3, 1.2.6 = 3, 1.3.1 = 20.
- Types: single 45, multi 10, dragdrop 4, ordering 2. Difficulty: 18 easy / 32 medium / 11 hard (29.5 / 52.5 / 18 %).
- 23 questions with a `text` exhibit (Wireshark packet list, flow records, `sha256sum -c`, `uname -r` in containers, Windows events 4672/7036/7040/1102, Apache access log, FIPS 199 SC lines, sandbox reports, sliding-window rule evaluations, a pipeline description).
- Checks: `CERT=ccna-cyber npx tsx factory/validate.ts --prefix ccnacyber-1a-` → 61 files, 0 problem(s); `npm run -s content:validate -- --cert ccna-cyber --prefix ccnacyber-1a-` → 0 problem(s), 0 warning(s); `npx tsx factory/check-cert.ts ccna-cyber` → 0 problems.
- No existing ccna-cyber question was present when the batch started (no stem overlap to check). No CVSS or SP 800-61 content in this batch; nothing depends on the PSI expansion or on ATT&CK.

## Sources fetched (2026-12-08)
- CSRC glossary: confidentiality, integrity, availability, threat intelligence, threat actor.
- FIPS 199 (CSRC page + PDF text): loss definitions, LOW/MODERATE/HIGH definitions, NA only for the confidentiality of an information type, never for a system, high water mark per objective.
- CSRC landing pages: SP 800-145, SP 800-190, SP 800-204C, SP 800-83 Rev. 1.
- RFC 8446 §1 (TLS properties: authentication, confidentiality, integrity).
- Cisco: What Is Threat Hunting?, What is SIEM?, What Is a Security Platform? (SOAR playbooks), EDR explained, What Is a Firewall?, WAF page, What Is cloud security?, What Is a CASB?, What Are Containers?, What Is Virtualization?, Secure Network Analytics At-a-Glance (baseline, agentless), DevSecOps white paper, Secure Malware Analytics Admin Guide 2.20.2 introduction.
- OWASP Threat Modeling Cheat Sheet (four questions, STRIDE table, design phase). CISA TLP page (RED, AMBER+STRICT, AMBER, GREEN, CLEAR).

## Doubts and choices
- **Reference titles**: the titles of the CSRC pages for SP 800-145, SP 800-204C and SP 800-83 Rev. 1 follow the pattern seen on the SP 800-190 page ("NIST SP …, <title> | CSRC"); the fetch only returned the document titles. The DevSecOps white paper title is the one the search engine returned for the HTML page ("Solutions - DevSecOps - … - Cisco"); the fetch gave it without the prefix and suffix.
- **Sliding window anomaly detection** (2 questions): no official page describes the method; the questions use generic rule evaluations computed in a scratch script (population standard deviation) and cite the Secure Network Analytics At-a-Glance page, which only supports "baseline of normal behavior". Worth a reviewer's look.
- **Reverse engineering / malware analysis**: no fetched page defines reverse engineering (CSRC glossary entry returns 404); `ccnacyber-1a-terms-reverse-dga` cites SP 800-83 Rev. 1 (malware handling), a weak match. Static and dynamic analysis cite the Secure Malware Analytics introduction ("static and dynamic analysis techniques").
- **Exhibits not from a named product** (FIM alert, endpoint console timeline, sandbox reports, SIEM alert, detection details) are written as generic scenario text and name no Cisco product, so they invent no product output. Windows event texts (1102, 4672, 7036, 7040), `sha256sum -c`, `file`, `strings`, `uname -r`, `schtasks /create` syntax and the Wireshark FTP Info column were written from established knowledge, not refetched.
- **Ransomware**: the "encryption alone = availability" classic was deliberately avoided, because FIPS 199 defines a loss of integrity as unauthorized *modification or destruction*, which makes a single-answer item arguable. Only the double-extortion leak (confidentiality) is asked. Deletion scenarios were avoided for the same reason.
- **STRIDE Repudiation**: OWASP maps it to "Accounting"; the question asks only for the category, and the explanation cites the OWASP mapping (the course chapter says "Non-repudiation (accountability)").
- **Threat intelligence levels (strategic/operational/tactical/technical)** and the pyramid of pain are not asked: no fetched source. TLP is asked from the CISA page (whose note says it will be updated to TLP 2.0 wording, though the labels shown are already the 2.0 set).
- The hypervisor question cites "What Is Virtualization? - Cisco", which confirms hypervisor and guest OS but does not discuss VM escape (common knowledge, consistent with chapter 11).
