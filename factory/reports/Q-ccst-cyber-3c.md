# Q-ccst-cyber-3c — CCST Cybersecurity questions, domain `endpoint` (3.5.1–3.6.3), English and French

## Result
- 52 files in `content/ccst-cyber/questions/endpoint/`, prefix `ccstcyber-3c-`, all `status: draft`.
- Per objective: 3.5.1 5, 3.5.2 5, 3.5.3 5, 3.5.4 5, 3.5.5 5, 3.6.1 9, 3.6.2 9, 3.6.3 9.
- Types: single 37, multi 9, dragdrop 4, ordering 2. Difficulty: 18 easy / 26 medium / 8 hard (35 / 50 / 15 %).
- Exhibits in 15 questions (29 %): Event Viewer entries (4625, 4740, Defender 1117/1119/2001), SIEM and VPN extracts, a syslog line in RFC 5424 format, Cisco IOS message and `logging` configuration, backup list.
- Correct answers of the single-answer questions: a 10, b 9, c 10, d 8. No scoring NOTE (all or nothing).
- Checks: `CERT=ccst-cyber npx tsx factory/validate.ts --prefix ccstcyber-3c-` → 0 problem(s); `npm run content:validate -- --cert ccst-cyber --prefix ccstcyber-3c-` → 0 problem(s), 0 warning(s).

## Sources fetched on 2026-12-08 (all used as references)
- learn.microsoft.com: Microsoft Defender Antivirus event IDs and error codes (1000–1002, 1116–1119, 2000/2001, 5001, 5007; Action values Clean/Quarantine/Remove/Allow/No action/Block; "Allow, No action and None don't remediate"; log path; 1116 fields and Detection Origin values); Microsoft Defender Offline (rootkit/MBR, ~15 min, restarts, `Start-MpWDOScan`, suspend BitLocker first, WinRE required, results in Protection history); Run and customize on-demand scans (quick scan recommended, real-time protection wording, Intune Quick Scan/Full Scan device actions, `MpCmdRun -Scan -ScanType 1`); About regular quick and full scans (scan type table, daily scan quick only, weekly quick or full, update check 15 min before scheduled scans, full scan uses definitions installed at start, quick scans include mounted removable drives, local time zone, event 1002 on battery); Restore quarantined files (Protection history, "if you're certain"); Review the results of scans (`Get-MpThreatDetection` vs `Get-MpThreat`); events 4625 (logon types, status codes 0xC000006A/0xC0000064/0xC000006D), 4740 (Caller Computer Name, Subject normally SYSTEM), 1102, 4720, 4732; Event Types (Win32); `auditpol get`.
- rfc-editor.org: RFC 5424 (severity and facility tables, PRI = facility × 8 + severity, TLS transport mandatory, UDP only in managed networks), RFC 5426 (UDP port 514, no loss detection, no confidentiality, no strong sender authentication).
- cisco.com: Catalyst 9300 IOS XE 17.12 "Configuring System Message Logs" (message format, `logging host`, `logging trap` level, server default Informational and facility local7, `%SYS-5-CONFIG_I` example).
- man7.org: journalctl(1) (`-u`, `-p` threshold and ranges, `-b` with offset, `-f`, `-k`, `-r`, `-n`).
- nvlpubs.nist.gov: SP 800-83 Rev. 1 (containment by disabling connectivity, rebuild criteria, known good backups, reinfection of unpatched hosts, disinfect vs quarantine) and SP 800-92 (baselines, protecting logs on a central infrastructure, clock synchronization). Both PDFs were read as text from the fetched files.

## Not verified on a fetched page (high confidence, kept)
1. Event Viewer UI names: Save All Events As, Create Custom View, Attach a Task To this Log, Clear Log, Forwarded Events, the Setup log's content (update installations). The French UI labels (« Enregistrer tous les événements sous », « Créer une vue personnalisée », « Joindre une tâche à ce journal », « Effacer le journal », « Filtrer le journal actuel », « Événements transférés », « Historique de protection », « Protection contre les virus et menaces ») follow chapter 33 and were not checked on fr-fr pages (same doubt as C-ccst-cyber-3 item 6); English names are added in parentheses where the option names a command.
2. Distractor commands and logs: `gpresult /scope computer /r`, `net accounts`, `wevtutil gl Security`, `Get-MpComputerStatus` (sibling report), `Update-MpSignature` (sibling report), the TaskScheduler Operational log, Intune Sync device action.
3. `Start-MpScan -ScanType FullScan / QuickScan`: the fetched pages show `Start-MpScan` and link to its reference (path `/powershell/module/defender/`, not an accepted reference path for Cisco), the values come from chapter 33.
4. Cisco message `%SYS-5-CONFIG_I: Configured from console by netadmin on vty0 (192.168.10.25)`: the format and mnemonic are on the fetched page; the "by user on vtyN (address)" wording is the usual IOS text, not quoted from the page.
5. "Change passwords from a clean device" (rem-passwords-clean-device) is general practice; SP 800-83 is the reference but does not state it in these words.
6. Exhibits use fictitious Defender threat names (`Trojan:Win32/ExampleLoader.A`, `ExampleAgent.C`, `TrojanDownloader:Win32/ExampleDl.B`) following Microsoft's naming pattern, and a made-up security intelligence version number (1.421.112.0).

## Decisions
- Quick vs full scan after a detection: Microsoft now recommends a quick scan in most cases when a threat is detected on a device; chapter 33 says "Full scan: after a detection, to make sure nothing else remains". No question makes either a correct answer; `scan-start-mpscan` states the requirement explicitly (examine every file). The course table could be aligned with Microsoft's wording.
- Syslog over TLS port 6514 (RFC 5425) not fetched, so not used in any question; RFC 5424's TLS recommendation is used without a port number.
- NIST: the dragdrop on containment / eradication / recovery cites SP 800-83 Rev. 1; it does not depend on any difference between SP 800-61 Rev. 2 and Rev. 3. French phase name « récupération » follows chapter 53.
- Logon type 10 question asks what the field indicates (RemoteInteractive); the explanation does not claim every failed RDP attempt is logged as type 10 (with Network Level Authentication they can appear as type 3).
- No question depends on PSI, the number of ATT&CK tactics, "Defense Evasion" or a technique ID; no Linux log file paths (`auth.log`, `secure`) are used, since no accepted host documents them.
