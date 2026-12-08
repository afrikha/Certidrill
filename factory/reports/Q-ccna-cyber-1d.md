# Q-ccna-cyber-1d — questions 1.10.1 and 1.11.1 (CCNA Cybersecurity, English only)

## Result
- 40 files in `content/ccna-cyber/questions/concepts/`, prefix `ccnacyber-1d-`: 20 × `1.10.1` (`tuple-*`), 20 × `1.11.1` (`det-*`).
- Types: single 29, multi 7 (all "Choose two.", 5 options), dragdrop 3, ordering 1. No scoring NOTE.
- Difficulty: 12 easy / 20 medium / 8 hard. Correct single options: a 6, b 7, c 8, d 8. No correct option is clearly the longest (checked by script; two items differ by 1–4 characters).
- Exhibits (```text in the stem) in 17 questions: firewall and flow records, Cisco Secure Firewall ASA 302013 messages, tcpdump output, an IDS alert, a Snort rule, anomaly alerts, a SIEM correlation rule in pseudocode.
- `CERT=ccna-cyber npx tsx factory/validate.ts --prefix ccnacyber-1d-` → 40 files, 0 problem(s). `npm run -s content:validate -- --cert ccna-cyber --prefix ccnacyber-1d-` → 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-08)
- NIST SP 800-94 (PDF, nvlpubs): §2.2 false positives/negatives, tuning, NTP for sensor clocks; §2.3.1–2.3.3 (signature, anomaly with static/dynamic profiles, training period, maintenance-job false positive, stateful protocol analysis); §2.4 thresholds, blacklists/whitelists; §4.3.2 and §6 (NBA flow data, logged fields, detection accuracy, sensitivity trade-off, flow batch delay). Text extracted locally with pdftotext.
- RFC 3954 (NetFlow v9): flow is unidirectional; field types IPV4_SRC_ADDR, L4_SRC_PORT, PROTOCOL, IN_BYTES…
- pcap-filter(7) (host/port match source or destination by default; `and`/`or`/`not`; `icmp` = `ip proto 1`); tcpdump(1) (TCP line format, flags `[S]`, `[S.]`, `[R]`, `[P]`, `.` = ACK; `-n`).
- Wireshark User's Guide 8.5 Conversations (port columns on TCP/UDP tabs only, Rel Start, Duration).
- Cisco Secure Firewall ASA syslog 302013 (real vs mapped sockets; outbound = initiated from inside).
- Cisco FMC 7.1 Custom Intrusion Rules (rule header parameters, `content`); Snort "Snortology 101" infographic (rule header layout, `$EXTERNAL_NET`/`$HOME_NET`, `msg`, `content`, `flow`, `sid`/`rev`).
- Failed or unused: a Cisco NetFlow white paper URL (redirected to a generic page), a Cisco Snort 3 tech note URL (retired-products page).

## Doubts and choices
1. **Wireshark menu paths** "Statistics > Endpoints" and "Analyze > Follow > TCP Stream" (`tuple-ws-conversations`) were not on the fetched page; they come from the course report C-ccna-cyber-5 (Follow Stream fetched there) and common knowledge. Recent Wireshark versions changed the Conversations window layout; the question only relies on the port columns being on the TCP/UDP tabs, which the fetched page states.
2. **tcpdump output** (`tuple-handshake-flags`): lines are written without TCP options for brevity; real SYN/SYN-ACK packets usually carry options (`options [mss …]`), which tcpdump would print. The flag letters and line layout follow the fetched man page.
3. **Exhibit formats not tied to a product** (firewall tables, key=value line, IDS alert summary, anomaly alerts, NBA notes, SIEM rule in pseudocode) are labelled generically; only the ASA 302013 lines, the tcpdump lines and the Snort rule follow documented formats.
4. **Ephemeral ports, well-known ports (443, 445, 3389, 22, 53) and protocol numbers 6/17** are stated from standard knowledge (IANA registries not fetched; ICMP = 1 is in pcap-filter).
5. **"Fewer false positives" for signatures** (`det-sig-advantages`): SP 800-94 says anomaly detection "often produce[s] many false positives" but does not state outright that signatures produce few; the option says "usually" and is consistent with the course chapter.
6. **Overlap to watch**: `ccnacyber-1a-av-signature-method` (1.2.3) tests legacy antivirus signatures vs behaviour; `det-hash-variant` and `det-stale-feed` test why a signature misses a variant or a new exploit (different objective and decision).
7. No question depends on CVSS, SP 800-61, PSI, the number of ATT&CK tactics or "Defense Evasion". No product names beyond Cisco Secure Firewall ASA, Firepower/Secure Firewall Management Center (reference title only) and Snort.
