# Q-ccna-cyber-1c — questions 1.7.1, 1.8.1, 1.9.1 (CCNA Cybersecurity, English only)

## Result
- 60 files in `content/ccna-cyber/questions/concepts/`, prefix `ccnacyber-1c-`: 20 per objective (`cvss-*` 1.7.1, `vis-*` 1.8.1, `dl-*` 1.9.1).
- Types: single 44, multi 10, dragdrop 4, ordering 2. Difficulty: 18 easy / 30 medium / 12 hard. 19 questions with a `text` exhibit (vectors, flow summaries, logs, tcpdump lines, topology).
- Single answer positions: a 8, b 12, c 13, d 11. Option lengths rebalanced after a length check (no correct option more than about 20 % longer than the longest distractor, except a few short-text cases).
- `CERT=ccna-cyber npx tsx factory/validate.ts --prefix ccnacyber-1c-` → 0 problem(s); `npm run -s content:validate -- --cert ccna-cyber --prefix ccnacyber-1c-` → 0 problem(s), 0 warning(s).
- Settled points applied: every CVSS stem names v3.1; no CVSS 4.0 or SP 800-61 content; no PSI, no ATT&CK tactic count, no "Defense Evasion".

## Sources fetched (2026-12-08)
- FIRST: CVSS v3.1 Specification Document (metric values and examples, Scope and security authority, Temporal and Environmental values, Not Defined defaults, CR/IR/AR weights, severity scale, vector string rules); CVSS v3.1 User Guide (severity not risk; document parsers AV:L regardless of delivery; browser code AV:N; Adjacent extended to MPLS/VPN; MAV:A for components on a network unreachable from the internet; Scope examples VM escape, sandbox, XSS).
- NIST SP 800-94 (PDF, text extracted): encrypted traffic limit and host-based agents, NBA flow batch delay (every 1–30 min) vs own packet capture, SPAN limits under load and taps, NTP clock sync, local + central log storage, NAT mapping to identify the host, flow data fields.
- NIST SP 800-190 (PDF): opaque encrypted overlay networks, dynamic container addresses, app-aware tools.
- NIST SP 800-144 (PDF): visibility in public cloud, consumer monitoring generally not part of service arrangements.
- MITRE ATT&CK pages T1048, T1048.003, T1030, T1029, T1071.004, T1567.002 (descriptions and detection analytics). RFC 792 (echo data field returned in reply).
- CVSS scores in stems and explanations (9.8, 8.8, 9.4, 9.6, 5.3, 6.5/6.1, 6.1) computed with the v3.1 formulas in a scratch script; 9.8/8.8/6.1 match the course chapter.

## Doubts and points for review
1. References to NIST PDFs use the document title as page title ("Guide to Intrusion Detection and Prevention Systems (IDPS)", "Application Container Security Guide", "Guidelines on Security and Privacy in Public Cloud Computing"); MITRE titles are the visible page headings (WebFetch could not show the raw `<title>`).
2. Several 1.8.1 and 1.9.1 points come from common practice and the course chapter rather than a fetched page: east-west VM traffic invisible to physical taps and fixed by virtual-switch flow export (`vis-east-west-vm`, `vis-gap-source-match`), asymmetric routing (`vis-asymmetric-routing`), DHCP lease attribution, SaaS audit logs via API, ICMP used as an exfiltration channel (T1048.003 lists HTTP, FTP, DNS, not ICMP; RFC 792 only supports the arbitrary data field), removable media and printing missed by edge profiles.
3. Exhibits that are not documented vendor formats are labelled "(simplified)". The tcpdump ICMP lines follow tcpdump's usual `ICMP echo request, id N, seq N, length N` layout (not checked on tcpdump.org this time).
4. `dl-personal-cloud` uses `personal-drive.example.net` and `dl-email-attachments` uses `mail.example.org` (RFC 2606 reserved names) to keep the personal services apart from the company's `example.com`; BRIEF-CISCO rule 4 names only `example.com`.
5. Overlap with other objectives kept small but present: encryption and NAT appear in 1.8.1 items (`vis-encrypted-host-agent`, `vis-attribution-order`), which are also 2.3.1 topics; they are framed as detection-visibility gaps and data sources.
6. The two dragdrop items on 1.7.1 and 1.8.1 summarize decisions also tested alone (AV values, data sources for gaps) with different scenarios; reviewers may judge them redundant with `cvss-av-*` and `vis-*` singles.
