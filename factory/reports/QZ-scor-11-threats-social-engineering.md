# QZ-scor-11-threats-social-engineering — report

Quiz `content/scor/quizzes/11-threats-social-engineering.yaml`: 10 questions (1.1.1 ×5, 1.4.1 ×5; 6 single, 2 dragdrop, 1 ordering, 2 multi). `npx tsx factory/check-quiz.ts scor 11-threats-social-engineering`: 0 problem(s), 0 warning(s), before and after the candidate reread.

## Avoiding the mock exam
The 45 mock-exam questions on 1.1.1 and 1.4.1 already cover most single decisions of the chapter (SYN flood, slow HTTP, amplification, ARP/DAI, evil twin, AitM cookie, spraying, BOLA, SSRF, HNDL with forward secrecy, PQC-vulnerable algorithms, SPF/DKIM/DMARC details, np=reject, t=y, BEC callback, push fatigue, help desk MFA reset...). The quiz tests other decisions: where to mitigate a volumetric flood (upstream scrubbing), USB baiting, bootkit vs Secure Boot, legacy authentication bypassing MFA, DHCP spoofing vs DHCP snooping trust, OWASP API3/4/5/6/9, the DMARC Mail Receiver steps (RFC 9989 §5.3), which cryptography uses HNDL threatens (key establishment vs signatures vs AES), and a combined DMARC scope item (p/sp/np, look-alike domain, compromised mailbox). Q6 (control per attack stage) and Q10 reuse ideas that the mock tests separately (BEC verification, FIDO, np, look-alike), but as a combination.

## Sources fetched
Cisco DDoS and social engineering pages, Cisco DHCP snooping tech note 217055, Cisco SASE/SSE architecture guide, Secure Email Threat Defense "Move and Reclassify Messages", MITRE T1542.003 and T1557.004, Talos IR trends Q3 2026, CISA phishing-resistant MFA fact sheet (PDF text extracted), NIST IR 8547 final (October 2026, PDF text extracted), RFC 6376, RFC 9989, OWASP API Security Top 10 2023 (list, API3, API4, API5, API6, API9).

## Doubts and notes
- The OWASP references use owasp.org URLs that redirect to api-security.owasp.org (not in lib/vendors.ts), as already logged for Q-scor-1a; the validator accepts them.
- Q6: Secure Email Threat Defense can move delivered messages only in Read/Write remediation mode and only for Exchange Online mailboxes; the stem states Exchange Online but not the mode (the chapter does not teach the modes).
- Q8 follows the order in which RFC 9989 §5.3 lists the Mail Receiver actions; in practice SPF is often evaluated during the SMTP session before the From header is read (the RFC says the result is then reused). The stem asks for the RFC's order and the explanation says so.
- Chapter 11: the table lists "Quishing", but the Cisco phishing page mentions QR codes only as a channel and the Cisco social engineering page does not define pretexting or tailgating; no answer depends on them. The chapter's NIST IR 8547 dates (deprecated after 2030, disallowed after 2035, October 2026 final) are confirmed by the final report.
- No contradictory or retired fact from factory/cisco4-pipeline.md is used (no Trust Monitor, no RADIUS ports, no DHCP snooping defaults beyond "access ports untrusted by default", which tech note 217055 states).
