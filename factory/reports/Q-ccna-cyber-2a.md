# Q-ccna-cyber-2a — questions 2.1.1 and 2.2.1 (CCNA Cybersecurity, English only)

## Result
- 50 files in `content/ccna-cyber/questions/monitoring/`, prefix `ccnacyber-2a-`: 2.1.1 = 25 (`ccnacyber-2a-as-*`), 2.2.1 = 25 (`ccnacyber-2a-ds-*`).
- Types: single 37, multi 8 ("Choose two."), dragdrop 3, ordering 2. Difficulty: 15 easy, 25 medium, 10 hard (2.1.1: 7/13/5; 2.2.1: 8/12/5).
- Exhibits in 15 questions (tcpdump output, NetFlow collector records, Cisco Secure Firewall ASA syslog, NGFW event, web proxy log, email gateway record with Authentication-Results, netstat output, CVSS v3.1 vector, firewall rule table, scan summaries).
- Checks: `CERT=ccna-cyber npx tsx factory/validate.ts --prefix ccnacyber-2a-` -> 50 files, 0 problem(s); `npm run -s content:validate -- --cert ccna-cyber --prefix ccnacyber-2a-` -> 0 problem(s), 0 warning(s).
- Correct option is the longest in 10 of 45 single/multi items after rebalancing (about chance level).

## Sources fetched (2026-12-08)
- NIST CSRC glossary: attack surface (SP 800-53 Rev. 5), vulnerability.
- OWASP Attack Surface Analysis Cheat Sheet (entry/exit points, high-risk points: internet-facing and anonymous, leftover copies, changes that need review, reduction).
- FIRST CVSS v3.1 specification (Attack Vector values N/A/L/P). Only Attack Vector, a CVSS v3.1 base score of 9.8 and the existence of Environmental metrics are used; no answer depends on a v3.1/v4.0 difference.
- netstat(8) man page (man7.org): -l/-n, Local Address column; the page notes netstat is mostly obsolete (replaced by ss).
- tcpdump(1) man page: options -i -n -c -w -r -s (default 262144) -X -A -e -v, TCP line format, flag letters, name server request format (`id+ A? name. (len)`), pcap readable by other tools.
- RFC 3954 (NetFlow v9): flow, exporter, collector, templates (collector stores data records until templates arrive; periodic template refresh), UDP export without reliability, TCP_FLAGS cumulative, expiry on FIN/RST, inactivity, periodic export of long-lived flows.
- Cisco Secure Firewall ASA syslog guide: 302013/302014 (formats, teardown reasons "SYN Timeout", "TCP FINs"), 305011; 106015 (no-connection deny, explanation only).
- NIST SP 800-41 Rev. 1 (PDF, text extracted locally): packet filtering, stateful inspection and state table, application firewalls, application-proxy gateways, dedicated proxy servers (filter/log, user authentication).
- Cisco NBAR configuration guide (NBAR used by AVC, payload-based classification, dynamic ports, Flexible NetFlow carries NBAR application IDs).
- Cisco "NGFW vs traditional firewall" topic page; Cisco "What Is Email Security?" topic page.
- RFC 8601 (Authentication-Results examples, `spf=` / `dkim=` with `smtp.mailfrom`, `header.d`), RFC 7208 (SPF results pass/fail/softfail/neutral/none).

## Doubts and points for review
1. **Web content filtering and NGFW event formats are generic.** No Cisco Secure Web Appliance access-log or Secure Firewall Management Center event-field page could be fetched (one guessed FMC URL returned 404; not retried, to save the fetch budget). The proxy log (`ds-proxy-block-malware`), the NGFW event (`ds-ngfw-event`) and the email gateway record (`ds-email-spf-fail`, apart from the RFC 8601 Authentication-Results line) are labelled as generic/SIEM-normalized, not vendor formats. The references for web filtering are NIST SP 800-41 Rev. 1 (proxy filtering and logging, user authentication), which covers the concept but not URL categories or reputation explicitly; a Cisco Secure Web Appliance logging page would be a better reference if the orchestrator can supply one.
2. **ASA 106023 not used.** The fetch tool could not reproduce its exact format; deny-by-ACL exhibits were avoided. 106015 lines (`ds-asa-no-connection`) follow the documented template `Deny TCP (no connection) from IP/port to IP/port flags tcp_flags on interface name`, with `flags RST` written from memory of real messages.
3. **NetFlow collector display** (columns, `.AP.SF` flag string, `842.6 M`) imitates a common collector view (nfdump style); it is labelled "Flow records from the collector", not a Cisco format.
4. **Attack surface categories** (network, software, human, physical) in `as-surface-categories` follow course chapter 21; no single authoritative source defines this taxonomy. The software target is worded "input fields of the mobile banking application's API" to keep it apart from the network category.
5. **`0.0.0.0` = all IPv4 addresses** (`as-netstat-listeners`) is standard socket behaviour but not stated on the netstat page fetched.
6. **Storage/retention claim** in `ds-netflow-vs-pcap` (flow data kept much longer than full captures) is common practice stated in course chapter 21, not in RFC 3954.
7. **Overlap with other batches** (no file of theirs edited): the "NetFlow has no payload" idea also appears in `ccnacyber-1c-vis-flow-no-payload`, `ccnacyber-1d-tuple-flow-no-payload` and `ccnacyber-1d-tuple-unidirectional`. In this batch it is never the decision tested with the same answer: `ds-netflow-exfil-volume` asks what flow data *can* answer (volume and duration), `ds-fpc-sql-statement` asks for the source that holds SQL statements, `ds-netflow-vs-pcap` compares the two. A reviewer of the whole bank may still want to thin these out.
8. Nondiscretionary access control, PSI, ATT&CK tactic counts and SP 800-61 are not used in this batch.
