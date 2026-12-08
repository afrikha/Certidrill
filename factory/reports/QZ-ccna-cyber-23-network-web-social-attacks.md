# QZ-ccna-cyber-23-network-web-social-attacks — report

File: `content/ccna-cyber/quizzes/23-network-web-social-attacks.yaml` (10 questions, English only).
Check: `npx tsx factory/check-quiz.ts ccna-cyber 23-network-web-social-attacks` → 0 problem(s), 0 warning(s) (run twice, before and after the candidate reread).

## Plan

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 2.7.1 | 1 | single | What distinguishes spear phishing from phishing |
| 2 | 2.5.1 | 1 | single | Effect of MAC flooding (unicast flooding once the table is full) |
| 3 | 2.6.1 | 2 | single | Reflected XSS: the flaw to fix is in the page, not the browser |
| 4 | 2.5.1 | 2 | single | Changed SSH host key as an on-path (MITM) clue |
| 5 | 2.7.1 | 2 | single | AI chatbot over SMS is still smishing |
| 6 | 2.6.1 | 3 | dragdrop | SQL injection techniques (time, Boolean, UNION, out-of-band) from observations |
| 7 | 2.5.1 | 3 | ordering | Rogue DHCP + SSL stripping sequence |
| 8 | 2.7.1 | 3 | multi (2) | AI-voice CEO fraud: BEC and vishing vs whaling, smishing, lookalike-domain pass results |
| 9 | 2.6.1 | 3 | dragdrop | Root-cause control per web flaw (SQLi, XSS, CSRF, SSRF, command injection) vs WAF/HTTPS |
| 10 | 2.5.1 | 3 | single | DNS cache poisoning of the internal resolver, eliminated against ARP spoofing, rogue DHCP, hosts file |

The mock bank for 2.5.1/2.6.1/2.7.1 (76 questions) was read first; the quiz avoids its decisions (MAC flooding effect, SSH host key, Boolean and out-of-band SQLi, resolver diagnosis and the combined findings → control matching have no bank equivalent). Q8 reuses two known traps (whaling vs impersonation, lookalike domain passing DMARC) inside a new combined scenario.

## Sources fetched (all references point to these)

Cisco "What Is Phishing?" and "What Is Social Engineering?" pages; Cisco tech note "Unicast Flooding in Switched Campus Networks"; Catalyst 9300 17.12 Port Security guide; man7.org ssh(1); community.owasp.org XSS page; WSTG SQL Injection page (`wstg.owasp.org/latest/11-Injection/02-SQL_Injection`); OWASP Top 10:2025 A05; OWASP CSRF, SSRF and OS Command Injection cheat sheets; MITRE T1557.003, T1566.004, T1684.001; RFC 6797; RFC 5452.

## Doubts and points for the chapter

- **Rogue DHCP row of the chapter** ("Clients accept the first OFFER they receive"): not checked against RFC 2131, which lets a client collect several offers and choose. MITRE T1557.003 presents DHCP exhaustion as an alternative to the AiTM rogue server, not as a required first step. Q7 therefore states that the guest took the rogue lease and includes no starvation step.
- **Out-of-band SQL injection**: the chapter says "DNS, HTTP"; the WSTG page only gives an HTTP example. Q6 uses an HTTP request so the answer does not depend on DNS.
- **SSL stripping**: RFC 6797 does not use the term; it describes the insecure first (bootstrap) request that HSTS cannot protect without a prior visit or preloading. Q7 removes the doubt by saying the bank sends no HSTS header and the bookmark is http://.
- **Tailgating vs piggybacking** (consent distinction in the chapter table): could not be verified (NIST CSRC glossary pages returned 404), so no question depends on it. Sources disagree on this distinction; consider softening the chapter row.
- **Voice cloning**: no fetched source describes AI voice cloning (Cisco, MITRE pages do not). Q8 states in the exhibit that an AI tool generated the voice, and the answer depends only on the channel (vishing = phone call or voice message, Cisco).
- WSTG page `<title>` is "WSTG - Latest | OWASP Web Security Testing Guide" (checked); the old owasp.org WSTG path redirects to the WSTG home page.
