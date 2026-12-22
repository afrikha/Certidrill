# Q-cbrfir-4a — questions, CBRFIR domain `processes` (2026-12-22)

42 questions, prefix `cbrfir-4a-`: 4.1.1 = 21 (`af-`), 4.2.1 = 21 (`wl-`). Types: single 31, multi 7, dragdrop 3, ordering 1. Difficulty: 10 easy, 22 medium, 10 hard. Exhibits in 27 (web log questions need them). Correct letters of the single questions: 7 a, 8 b, 9 c, 7 d. The correct option is the only longest one in 9 of 31.

Check: `CERT=cbrfir npx tsx factory/validate.ts --prefix cbrfir-4a-` → `42 files, 0 problem(s)`.

## Sources read

- MITRE ATT&CK v20.1 pages of the techniques cited; NIST SP 800-86 (text of the PDF: sections 4.2, 4.3 and 6.4.4); RFC 3227.
- Microsoft Learn: events 1102, 4616, 4624, 4688; Sysmon. man7.org: inode(7), awk(1p), also touch(1) and stat(1), not cited.
- Apache 2.4: log files, `mod_log_config`, `mod_log_forensic`, `mod_logio`, `mod_remoteip`, security tips, core. NGINX: log, core, upstream, proxy and realip modules.
- OWASP: Log Injection, Path Traversal, Logging Cheat Sheet, Top 10:2025 A01. RFC 9110 (status codes).
- Except for the Microsoft pages and SP 800-86, WebFetch gives summaries with short quotations. No page of `www.cisco.com` was needed. No site refused access.

## Choices and doubts

- `af-hinder-clock-change`: the documentation of event 4616 defines PreviousTime and NewTime, but does not say whether SystemTime follows the old or the new clock. In its example, SystemTime is close to both. The exhibit uses the new clock; the answer depends only on PreviousTime, NewTime and the order of the records.
- `af-hinder-linux-ctime`: the reading "a write would also update Modify" and "a copy can keep the modification time" is a deduction from inode(7).
- `af-destroy-structure-wipe`: the partition layout (sectors 0 to 33, volume at sector 2048) and the NTFS and FILE signatures are general knowledge, not taken from a page read here. The answer depends on the readable records.
- `af-evade-fast-clock`, `af-geo-language-check`: the traces are simplified and titled so; they do not imitate a product report. `af-geo-gateway-exit`, `wl-rare-script` and `wl-spray-or-stuffing` show analyst summaries.
- `af-obf-archive-password`: the 7-Zip command line shows an invented password; the 7-Zip documentation is not an accepted host and was not read.
- `wl-spray-or-stuffing`: an access log cannot separate the two techniques; the question tests this limit.
- `wl-upstream-list`: the 502 recorded for a server that failed is consistent with the module page, which gives 502 when no server can be selected; the stem does not depend on the cause of the failure.
- No question on isolating or powering off during an active wipe, on an NGINX error log line, or on short-term and long-term containment.
- Near neighbors, with another decision: 1a `anti-audit-policy-gap` and `af-evade-silent-sensor`; 1a `anti-sysmon-filetime` and `af-hinder-installer-times`; 1a `anti-environmental-keying` and one line of `af-match-sandbox-checks`; 1a `rca-normalize-timezones` and `wl-order-timezones`.

## Chapter to complete / correct

No contradiction found with chapters 41 and 42. These points are tested and missing or incomplete there (proposed sentences):

- `41-antiforensic-techniques`, section `hindering-forensics`: add "Event 4616 records each change of the system time, with the previous and the new time: use it to correct the events recorded in between, and follow the record IDs, not the times." (https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4616; `af-hinder-clock-change`)
- `41-antiforensic-techniques`, section `hindering-forensics`: add "On Linux, a program can set the modification time, but the change time (ctime) records when the inode last changed." (https://man7.org/linux/man-pages/man7/inode.7.html; `af-hinder-linux-ctime`)
- `41-antiforensic-techniques`, section `obfuscation-evasion`: "A longer analysis can defeat a sleep" should add "unless the sandbox shortens pauses: a sample that compares the clock before and after the pause notices it." (https://attack.mitre.org/techniques/T1497/003/; `af-evade-fast-clock`)
- `41-antiforensic-techniques`, section `obfuscation-evasion`: in the row on password-protected archives, add "or the process creation event, if command lines are recorded". (https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4688; `af-obf-archive-password`)
- `41-antiforensic-techniques`, section `geo-location`: add "A forged source address is unlikely when a connection was established; UDP and ICMP are easy to forge." (https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf, section 6.4.4; `af-geo-spoof-reliability`)
- `42-web-server-logs`, section `error-forensic-logs`: add "With `$proxy_add_x_forwarded_for`, NGINX appends the address that connected to it: the last value comes from the proxy, the earlier ones from the client." (https://nginx.org/en/docs/http/ngx_http_proxy_module.html; `wl-forwarded-chain`)
- `42-web-server-logs`, section `log-formats`: add "Logging can be conditional: with `if=` on the status, successful requests may be absent. Read the configuration before you conclude from an absence." (https://nginx.org/en/docs/http/ngx_http_log_module.html; `wl-filtered-log`)
- `42-web-server-logs`, section `error-forensic-logs`: add "An application that logs user input without a filter can be made to write false lines with a line break; compare it with the access log." (https://community.owasp.org/attacks/Log_Injection; `wl-forged-line`)
- `42-web-server-logs`, section `attack-patterns`: the table has no row for consecutive identifiers read by one client (insecure direct object reference). (https://top10.owasp.org/2025/A01_2025-Broken_Access_Control; `wl-id-enumeration`)
