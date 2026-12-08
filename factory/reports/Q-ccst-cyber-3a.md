# Q-ccst-cyber-3a — 52 questions, CCST Cybersecurity, domain `endpoint` (3.1.1–3.2.3), English and French

## Result
- 52 files in `content/ccst-cyber/questions/endpoint/`, prefix `ccstcyber-3a-`.
- Per objective: 3.1.1–3.1.5 five each; 3.2.1, 3.2.2, 3.2.3 nine each.
- Types: single 37, multi 9 (all "Choose two."), dragdrop 4, ordering 2. All or nothing, no NOTE sentence.
- Difficulty: 18 easy / 26 medium / 8 hard (35 / 50 / 15 %). 19 questions have an exhibit.
- Single answers spread over a–d: a 10, b 8, c 8, d 11.
- Checks: `CERT=ccst-cyber npx tsx factory/validate.ts --prefix ccstcyber-3a-` → 52 files, 0 problem(s); `npm run content:validate -- --cert ccst-cyber --prefix ccstcyber-3a-` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-08) and used as references
learn.microsoft.com: netstat; nslookup; icacls; whoami; Troubleshooting DNS clients; Windows Firewall; User Account Control; Windows LAPS overview; event 4732; Tamper protection overview; Use PowerShell cmdlets to configure and run Microsoft Defender Antivirus; Manage how and where Microsoft Defender Antivirus receives updates; PowerShell security features; What is PowerShell?; Get-NetTCPConnection. support.microsoft.com: Windows 10 support has ended on October 14, 2025. support.apple.com: Gatekeeper and runtime protection in macOS. man7.org: ss(8), chmod(1), capabilities(7). tcpdump.org: tcpdump(1), pcap-filter(7). wstg.owasp.org: Privilege Escalation (WSTG latest).
Fetched but not usable: credentials(7) (says nothing about UID 0); csrc.nist.gov glossary "privilege_escalation" (404).

## Facts from knowledge, not found on a fetched page (spot check welcome)
1. Exact Windows output strings: netstat states `LISTENING`, `SYN_SENT` (the Learn page lists `LISTEN`, `SYN_SEND`, `TIMED_WAIT`, which are not what netstat prints; exhibits use the printed form, as chapter 31 does); the `netstat -b` message "The requested operation requires elevation." (Learn only says -b "will fail unless you have sufficient permissions"); nslookup layout (`Server:`/`Address:`, "Non-authoritative answer:", `*** <server> can't find <name>: Non-existent domain` — Learn's error table spells "Nonexistent domain"); `ping` output lines.
2. Meaning of "Non-authoritative answer" (answer from a server that does not host the zone); `nslookup` not reading the hosts file. The fetched DNS-client page only says nslookup does not use the client's DNS cache, so the question `nslookup-local-override` keeps the answer as "hosts file or DNS client cache".
3. Loopback 127.0.0.1 vs 0.0.0.0 listeners; a switch forwards unicast frames only to the destination port, SPAN/tap (no Cisco SPAN page fetched); FileVault, BitLocker, LUKS roles; deleting a Linux file needs write permission on its directory, sticky bit; `id` output format; Ubuntu `sudo` group (the policy is stated in the stem).
4. tcpdump DNS line lengths computed by hand: query for update.example.net = 12 + 20 + 4 = 36 bytes, answer with one A record = 52.
5. Event 4624 named as a logon event in one distractor explanation (linked from the fetched 4732 page); 4625 removed.
6. `tcpdump -p` = don't use promiscuous mode (verified); "promiscuous by default" is only implied by the man page, the explanation says "normally".

## Doubts and decisions
- Course chapter 31 (not my file), nslookup section: "If the same name gives a different address from the company resolver and from a trusted public resolver, suspect DNS poisoning or a modified hosts file." A modified hosts file does not change what nslookup returns from either resolver; the hosts-file case shows as ping/browser vs nslookup disagreeing. Suggest fixing that sentence (EN and FR).
- Windows 10 question: the Microsoft page now says the consumer ESU program extends protection to October 12, 2027. The stem avoids dates and states that the PCs are not enrolled in ESU and that the hardware meets the Windows 11 requirements.
- Share + NTFS combined permissions (taught in chapter 31) not tested: no fetched page on an accepted path covers it; replaced by a Linux directory-write/delete question.
- WSTG reference title: the page title is the generic "WSTG - Latest | OWASP Web Security Testing Guide" (heading "Privilege Escalation"); used as is.
- Overlap with sibling batches checked: `ccstcyber-2a-syn-netstat` (inbound SYN_RECEIVED flood) vs my `netstat-syn-sent-sweep` (outbound SYN_SENT probing); `ccstcyber-1a-hardening-ss-listeners` (hardening from ss output) vs my `netstat-linux-ss` (choosing the ss options).
- No question depends on CVSS/NIST versions, ATT&CK tactic counts or technique IDs.
