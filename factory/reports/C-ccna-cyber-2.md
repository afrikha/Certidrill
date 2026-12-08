# C-ccna-cyber-2 — course chapters 14, 15, 21, 22 (CCNA Cybersecurity, English only)

## Result
- Written: `content/ccna-cyber/course/chapters/14-defense-access-control.en.md`, `15-visibility-detection.en.md`, `21-attack-surface-data-sources.en.md`, `22-visibility-data-types.en.md` (the `chapters/` folder did not exist; created).
- Objectives covered in section markers: 1.5.1, 1.6.1 (ch. 14); 1.8.1, 1.9.1, 1.10.1, 1.11.1 (ch. 15); 2.1.1, 2.2.1 (ch. 21); 2.3.1, 2.4.1–2.4.6 (ch. 22).
- `npx tsx factory/check-cert.ts ccna-cyber <4 chapters>`: referential OK, 0 course problems for these chapters. `content:validate --course --chapters`: 0 problem(s).
- Prose length (markup stripped): about 1,930 / 2,030 / 1,870 / 2,180 words.
- No CVSS or SP 800-61 version-dependent content in these chapters (ch. 21 cites the CVSS v3.1 attack vector values only in passing).

## Sources fetched (2026-12-08)
- NIST CSRC glossary: defense in depth, attack surface, non-discretionary access control, attribute-based access control.
- RFC 8907 (TACACS+: TCP 49, AAA separation, body obfuscation, "does not include a security mechanism that would meet modern-day requirements"), RFC 2865 (RADIUS: UDP 1812, User-Password hidden, authentication + authorization combined).
- tcpdump manual (tcpdump.org): options -i/-n/-c/-w/-r/-s (default snaplen 262144)/-X/-A/-e/-v, TCP line format, flag letters.
- RFC 3954 (NetFlow v9: flow definition, templates, UDP export); Cisco "NetFlow Version 9 Flow-Record Format" (field types, no payload field).
- NIST SP 800-94 §2.3 (signature-based, anomaly-based, stateful protocol analysis; quotes used in ch. 15).
- Cisco Secure Firewall ASA syslog messages 302013/302014 (format of the ch. 21 exhibit).

## Doubts and points for review
1. **Nondiscretionary access control.** NIST's glossary files the term under MAC (SP 800-44 definition), while exam-prep material usually presents it as centrally administered, role-based control. The chapter states both and steers items toward "central authority, not owner; RBAC is its typical form". Question writers should avoid items where the answer depends on choosing between these two readings.
2. **Not fetched (kept, high confidence, worth a check):** Cisco AVC uses NBAR2 for application identification and exports via NetFlow/IPFIX (four Cisco URLs returned 404, budget kept); Secure Firewall Threat Defense / Management Center event families (connection, intrusion, file and malware, security intelligence); product names Cisco Secure Web Appliance and Cisco Secure Email Gateway; RADIUS accounting port 1813 / RFC 2866; RFC 7239 `Forwarded` header; TLS 1.3 encrypting the server certificate (RFC 8446); IOS ACL log messages being rate-limited/summarized; Snort fast-alert line layout and the "A Network Trojan was detected" classification text; ASA teardown reason string "TCP FINs".
3. Tor: kept generic (circuit of relays, entry/exit, published relay list, bridges); no hop count stated, torproject.org is not an accepted host.
4. The six NSM data types (2.4) have no single authoritative definition on an accepted host; definitions follow common network security monitoring usage (session vs transaction vs metadata boundaries). Question writers should test clear-cut cases (content -> FPC; per-conversation summary -> session; request/response -> transaction; aggregates/baselines -> statistical; context/attributes -> metadata; rule hit -> alert).
5. Exhibits that are not vendor formats (flow summaries, proxy log line, transaction lines) are labelled generically; only the ASA syslog lines and tcpdump lines follow documented formats.
