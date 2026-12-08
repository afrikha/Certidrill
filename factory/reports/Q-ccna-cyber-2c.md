# Q-ccna-cyber-2c: questions, CCNA Cybersecurity, domain monitoring (2.5.1, 2.6.1)

## Result

- 50 files in `content/ccna-cyber/questions/monitoring/`, prefix `ccnacyber-2c-`, English only, all `status: draft`.
- 2.5.1 (network attacks): 25 questions. 2.6.1 (web application attacks): 25 questions.
- Types: single 37, multi 8 (all "Choose two.", 5 options), dragdrop 3, ordering 2. No NOTE sentence.
- Difficulty: 15 easy (30 %), 25 medium (50 %), 10 hard (20 %).
- 15 questions have an exhibit: `arp -a`, `ipconfig /all`, tcpdump, flow records, IDS and SIEM extracts, web server and application logs, a short JavaScript extract and a Python extract.
- `CERT=ccna-cyber npx tsx factory/validate.ts --prefix ccnacyber-2c-`: 50 files, 0 problem(s).
- `npm run -s content:validate -- --cert ccna-cyber --prefix ccnacyber-2c-`: 0 problem(s), 0 warning(s).
- No question uses CVSS, NIST SP 800-61, PSI, ATT&CK tactic counts or the name "Defense Evasion". MITRE ATT&CK pages are cited only as descriptions of DHCP spoofing and evil twin.
- Overlap check: the existing 1a questions (SYN flood → CIA availability, SQLi log → CIA confidentiality, WAF for SQLi over HTTPS), the 1b traversal-log question and the 2a/2b/2d batches test other decisions. The 2c questions on SYN floods and SQL injection ask about RST backscatter, mitigations, techniques and fixes.

## Sources fetched (all are used as references)

RFC 4987, RFC 2827, RFC 5452, RFC 6797, RFC 6265, RFC 3986, RFC 8446 (rfc-editor.org); CISA "UDP-Based Amplification Attacks" and "Understanding Denial-of-Service Attacks"; Cisco "What Is a DDoS Attack?"; Catalyst 9300 IOS XE 17.12 security guide chapters "Configuring Dynamic ARP Inspection" and "Port Security"; MITRE ATT&CK T1557.003 (DHCP Spoofing) and T1557.004 (Evil Twin); NIST CSRC glossary "replay attack" and "replay resistance"; OWASP cheat sheets (SQL Injection Prevention, Cross Site Scripting Prevention, DOM based XSS Prevention, Cross-Site Request Forgery Prevention, OS Command Injection Defense, Server Side Request Forgery Prevention); OWASP Top 10:2025 A05 Injection (top10.owasp.org); tcpdump(1) man page (TCP output format).

## Hosts to add to `lib/vendors.ts` (cisco entry)

- `community.owasp.org`: the OWASP community pages (`owasp.org/www-community/attacks/...`, for example SQL_Injection, xss and Types_of_Cross-Site_Scripting) now return a 308 redirect to this host. I used "Types of XSS" there to check the stored, reflected and DOM-based definitions, but I could not cite it.
- `wstg.owasp.org`: the Web Security Testing Guide now redirects there. The SQL injection testing page returned 404 at the redirected path.
- `sec.cloudapps.cisco.com`: Cisco's "Understanding SQL Injection" page (`www.cisco.com/c/en/us/about/security-center/sql-injection.html` redirects there through tools.cisco.com). I used it to check time-based blind injection with MySQL `sleep()`, the `--` comment that bypasses a password check, and the risk of showing SQL errors. Because the host is not accepted, `ccnacyber-2c-sqli-time-delay`, `-sqli-comment-login` and `-sqli-error-quote` cite the OWASP SQL Injection Prevention cheat sheet and the Top 10 A05 page. Those pages support the questions only partly: the cheat sheet mentions blind techniques without describing them. Once the host is accepted, replace or add the reference.

## Doubts and things left out

- **Exact reference titles not confirmed.** For the Port Security chapter, the fetch gave a short title ("Port Security [Cisco Catalyst 9300 Series Switches] - Cisco"). I wrote the long form used by the Dynamic ARP Inspection chapter of the same guide ("Security Configuration Guide, Cisco IOS XE Dublin 17.12.x (Catalyst 9300 Switches) - Port Security [...] - Cisco"). For the CISA DoS page, the fetch gave "Understanding Denial-of-Service Attacks" and I added " | CISA" to match the other CISA page. Please check both titles.
- **Output formats not checked on a fetched page:**
  - The tcpdump DHCP line (`BOOTP/DHCP, Request from <mac>, length 300`), Windows `arp -a` and Windows `ipconfig /all` follow the current tools as I know them.
  - The tcpdump TCP format is checked against the tcpdump man page. The `length 0` field and the `Flags [R]` line follow current tcpdump output, but the man page has no example of them.
  - The flow, IDS, SIEM and application logs are generic formats and do not name a product.
- **Left out, could not verify:**
  - VLAN hopping (double tagging, DTP switch spoofing): the Cisco VLAN security white paper URL now redirects to the Catalyst 9600 product page.
  - MAC flooding (that a switch with a full MAC table floods unicast frames): no fetched page says this. MAC flooding appears only as the port-security match in a drag-and-drop and as distractors.
  - Boolean-based blind and out-of-band SQL injection: no accepted source. Chapter 23 of the course teaches them.
  - Directory traversal: there is no accepted OWASP page, and `ccnacyber-1b-exploit-log-attempt` already covers it. Here it appears only as a distractor.
- **SameSite in `ccnacyber-2c-csrf-two-defenses`:** I count SameSite as a correct answer ("help protect"). OWASP calls it defense in depth that does not replace a token, and the explanation says so.
- **`ccnacyber-2c-sqli-time-delay`:** assumes MySQL does not evaluate `SLEEP(5)` after a constant false condition (`1=2`), which gives the 38 ms line. Real behavior can depend on the query plan. The question asks only for the technique, which that line does not change.
