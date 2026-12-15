# Q-scor-1a — questions, SCOR (350-701 v2.0), domain `concepts`, English only

Date: 2026-12-15. 45 standalone questions in `content/scor/questions/concepts/scor-1a-*.yaml`, all `status: draft`, `{ en }` only.

| Objective | Count | Types |
| --- | --- | --- |
| 1.1.1 (threats) | 23 | 17 single, 3 multi, 2 dragdrop, 1 ordering |
| 1.2.1 (vulnerabilities, OWASP, CVE/CVSS) | 22 | 15 single, 5 multi, 1 dragdrop, 1 ordering |

Total 32 single, 8 multi, 3 dragdrop, 2 ordering (task asked about 33 single). Difficulty 11 easy / 23 medium / 11 hard. 13 questions carry an exhibit (IOS XE configuration, Python and C snippets, HTTP requests, CVSS vectors, a findings table). Correct single answers spread over a/b/c/d (6/9/9/8).

Checks: `CERT=scor npx tsx factory/validate.ts --prefix scor-1a-` → 45 files, 0 problem(s); `npm run -s content:validate -- --cert scor --prefix scor-1a-` → 0 problem(s), 0 warning(s). No other scor question existed in `content/scor/questions/` when I finished, so no stem comparison was possible with scor-1b/1c/1d. Overlap risks: phishing and MFA appear only as attack identification (1.4 controls are scor-1b's); PQC appears only as a threat (harvest now, decrypt later, Shor-vulnerable algorithms), not as FIPS 203/204/205 mechanics (1.5 is scor-1c's).

## Sources fetched (2026-12-15)

Cisco: What Is Malware?, What Is a DDoS Attack?, Security Vulnerability Policy, Next Generation Cryptography, Harden IOS Devices (13608), Catalyst 9300 IOS XE 17.15 "Configuring Dynamic ARP Inspection"; Talos "Cybercriminal abuse of large language models" (June 2025). MITRE ATT&CK T1014, T1110 (.001-.004), T1530, T1539, T1552.001, T1557 (.002, .004), T1078.004. OWASP: Top 10:2025 index, A01, A03, A04, A05, A07; cheat sheets SQL injection, XSS, CSRF, SSRF, Secrets Management; community pages Path Traversal, Buffer Overflow, Types of XSS; API Security Top 10 2023 API1 and API7. FIRST CVSS v4.0 and v3.1 specifications, EPSS; CISA KEV catalog, #StopRansomware Guide, UDP-Based Amplification Attacks; NIST IR 8547 (final, October 2026, page and PDF), CSRC glossary "zero-day attack"; Requests "Advanced Usage"; Microsoft Learn /GS.

## Doubts and choices

1. **OWASP API Security references** use `https://owasp.org/API-Security/editions/2023/en/...` (accepted host). The URL redirects to `api-security.owasp.org`, which is not in the cisco entry of `lib/vendors.ts` (same point as C-scor-1 doubt 8). Titles are those of the final page. If redirects are unwelcome, add `api-security.owasp.org` to the cisco hosts and switch the two URLs (scor-1a-bola-invoice-api, scor-1a-ssrf-metadata).
2. **`transport input telnet`** could not be confirmed on a fetched Cisco page (the IOS XE terminal services command reference URLs answered 404; the hardening tech note shows only `transport input ssh`). No question shows it; the SNMP exhibit uses only `snmp-server community READONLY RO` (seen on the tech note) and `snmp-server host 10.20.0.10 version 2c READONLY` (standard syntax, not seen on a page fetched today).
3. **SNMPv3 levels**: the hardening tech note names them noAuth / auth / priv and says only priv encrypts; the question uses "auth" and "priv security level" wording, not `authPriv`.
4. **`ip arp inspection trust` / `vlan`**: commands and the "all interfaces untrusted by default" behavior come from the 9300 17.15 DAI page. The exhibit uses `interface gigabitethernet1/0/48` (Cisco's example writes `gigabitethernet 1/0/1`, with a space).
5. **Fileless malware detection** (behavioral/EDR answer) is reasoned from Cisco's "memory-resident" definition; no fetched page states the detection method explicitly.
6. **Evil twin control**: WIPS, as MITRE T1557.004 lists it. 802.1X with server certificate validation (taught in chapter 11) was not used as an answer, because no fetched page states it.
7. **Cisco PSIRT ordering question** uses the four phases of the policy page's process graphic (Awareness, Active Management, Software Fixes, Customer Notification) paraphrased; the labels come from a graphic, as read by WebFetch.
8. **CVSS v4.0 Exploit Maturity**: the question says E:U "can only stay the same or decrease" the score (Not Defined counts as Attacked, the worst case); no numerical score is stated anywhere, to avoid depending on the v4.0 lookup tables.
9. **SSRF question**: both correct answers are allow-list approaches (identifier instead of URL, exact-match allow-list); blocking internal ranges and disabling redirects, which OWASP also recommends, were kept out of the options so that exactly two answers are right.
10. **Talos AI statement** relies on the June 2025 post ("force multiplier"); the Q3 2026 phishing figure of chapter 11 is not used.
11. Exhibits use ```` ```text ```` for Python and C code, as the brief asks; no `show` output was written.
