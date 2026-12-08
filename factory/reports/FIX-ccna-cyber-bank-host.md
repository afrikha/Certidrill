# FIX-ccna-cyber-bank-host — report

Scope: `content/ccna-cyber/questions/host/` (221 files, batches Q-ccna-cyber-3a to 3d). I changed 38 files:
- 29 got only complete reference titles;
- 9 had content changes: 3 rewrites of near-duplicates, 3 option or explanation fixes, and 3 reference changes. Three of the nine also had a title completed.

Ids, objectives, types, difficulty and `status: draft` are unchanged. No file was created or deleted.

Checks:
- `npm run -s content:validate -- --cert ccna-cyber` gives 1104 files, 0 problem(s), 0 warning(s).
- With `--prefix ccnacyber-3` it gives 221 files, 0 problem(s), 0 warning(s).
- `CERT=ccna-cyber npx tsx factory/validate.ts --prefix ccnacyber-3` gives 0 problem(s).

Settled points were checked across the domain:
- No CVSS content.
- SP 800-61 items name Rev. 2 in the stem or explanation, and none depends on a difference between Rev. 2 and Rev. 3.
- Nothing depends on the PSI expansion, the number of ATT&CK tactics, "Defense Evasion" or a technique ID.
- `3d-sys-tactic-match` uses six tactic names, and all six are on the current Enterprise tactics page.

## Sources

Fetched 2026-12-08:
- **NIST PDFs:** SP 800-41r1, 800-61r2, 800-83r1, 800-86, 800-92, 800-94 and 800-150. I extracted their text and searched it.
- **HTML pages:** every page cited in the domain (Microsoft Learn, man7, MITRE ATT&CK, CSRC, OWASP, rfc-editor). I read their `<title>` and the passages each question relies on.
- **New pages:**
  - RFC 4343;
  - Microsoft Learn `about_PowerShell_exe` and `about_Logging_Windows`, both now on accepted paths.
- **Not refetched:** the Cisco pages (ASA syslog 101001–199027 and 302003–342008, Secure Malware Analytics guide, What Is SIEM?, What Is a Security Platform?). They answer 403 to scripted requests, so their titles were kept as the batch agents recorded them. Those titles already follow the bank's full-title form.

## Changed files

All paths are `content/ccna-cyber/questions/host/<id>.yaml`.

### Content changes
- `ccnacyber-3a-hfw-disabled-profiles`: the correct option "helpdesk2 had administrator rights" rested on an unverified fact. It now reads "the Windows Defender Firewall service (MpsSvc) kept running". Microsoft documents disabling the profiles as the supported method, which leaves the service running. Option b is now "only the active profile was turned off" (the command lists all three profiles). The explanation was adjusted and its title completed. Source: https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/configure-with-command-line
- `ccnacyber-3a-os-win-svchost-count`: option b no longer depends on Windows 11 behaviour, which the cited page does not mention. It now reads "Windows normally runs many instances". The explanation states the documented rule (Windows 10 1703 or later, client desktop, more than 3.5 GB of RAM) and both typical counts: 67–74 separated, 17–21 grouped. Title completed. Source: https://learn.microsoft.com/en-us/windows/application-management/svchost-service-refactoring
- `ccnacyber-3a-os-win-lsass-path`: the System32 path of lsass.exe was unsourced. The 4624 reference was replaced by the Sysmon page, which shows `c:\windows\system32\lsass.exe`. The svchost title was completed. Source: https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon
- `ccnacyber-3b-ioc-feed-match`: the deciding fact (DNS names are case insensitive) is now cited. RFC 4343 replaces the SP 800-86 reference, and the explanation names it. Source: https://www.rfc-editor.org/rfc/rfc4343
- `ccnacyber-3b-ioc-sysmon-share`: **rewritten.** It repeated the decision of `3b-ioc-which-are-iocs` and `3b-ioc-share-pii`: share the hash and the domain, not the user account. It now asks which data sources to search back to the campaign start with indicators received from an ISAC. The answers are Sysmon process creation events, which record image hashes, and Sysmon DNS query events. The explanation rests on SP 800-150: indicators are used as search keys to find already-compromised systems. Sources: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf, https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon
- `ccnacyber-3b-be-which-two`: **rewritten.** It repeated the decision of `3b-be-original-drive` (original disk vs the analyst's summary and screenshots). It now asks which system's original records prove two cloud storage events, link creation and an external download. Distractors: browser history (an original record of a different fact), a screenshot and a ticket. Source: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `ccnacyber-3c-corr-network-sources`: **rewritten.** It repeated the decision of `3c-corr-edr-proxy`: a network device log corroborates a connection that the endpoint recorded. It now corroborates a proxy-logged upload to a cloud file-sharing tenant. The answers are the service's own audit record and the access switch's flow record. Source: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- `ccnacyber-3c-log-ps-encoded-read`: two facts are now cited on the pages that state them: `-EncodedCommand` takes Base64 of UTF-16LE text, and script block logging writes event 4104. The references were replaced (previously the security-features and 4688 pages). Sources: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_powershell_exe?view=powershell-5.1, https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_logging_windows?view=powershell-5.1
- `ccnacyber-3d-sys-dga-nxdomain`: distractor c gave a count ("215 names") that did not match the exhibit: 3 listed, 212 similar and 1 resolved. It now says "every name that the sample queried". Source: https://attack.mitre.org/techniques/T1568/002/

### Reference titles only (page title completed with " | Microsoft Learn", or in the bank's "RFC NNNN: Title" form)
- `ccnacyber-3a-av-behavior-runtime`, `ccnacyber-3a-av-false-positive`: https://learn.microsoft.com/en-us/defender-endpoint/behavior-monitor
- `ccnacyber-3a-av-cloud-blocked`: https://learn.microsoft.com/en-us/defender-endpoint/cloud-protection-microsoft-defender-antivirus
- `ccnacyber-3a-av-tamper-protection`: https://learn.microsoft.com/en-us/defender-endpoint/tamper-protection-overview
- `ccnacyber-3a-hfw-app-based`, `ccnacyber-3a-hfw-default-inbound`, `ccnacyber-3a-hfw-profiles-match`: https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/
- `ccnacyber-3a-hfw-log-size`, `ccnacyber-3a-hfw-logging-off`: https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/configure-logging
- `ccnacyber-3a-os-win-4624-where`, `ccnacyber-3a-os-win-elevated-token`, `ccnacyber-3a-os-win-pid-hex`: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624
- `ccnacyber-3a-os-win-access-token`, `ccnacyber-3a-os-win-token-contents`: https://learn.microsoft.com/en-us/windows/win32/secauthz/access-tokens
- `ccnacyber-3a-os-win-ads`: https://learn.microsoft.com/en-us/windows/win32/fileio/file-streams
- `ccnacyber-3a-os-win-autostart`: https://learn.microsoft.com/en-us/sysinternals/downloads/autoruns, https://learn.microsoft.com/en-us/windows/win32/services/service-control-manager
- `ccnacyber-3a-os-win-dll-search`: https://learn.microsoft.com/en-us/windows/win32/dlls/dynamic-link-library-search-order
- `ccnacyber-3a-os-win-evtx-folder`, `ccnacyber-3a-os-win-system-log`: https://learn.microsoft.com/en-us/windows/win32/eventlog/eventlog-key
- `ccnacyber-3a-os-win-injected-thread`, `ccnacyber-3a-os-win-process-has`, `ccnacyber-3a-os-win-thread`: https://learn.microsoft.com/en-us/windows/win32/procthread/about-processes-and-threads
- `ccnacyber-3a-os-win-keys-match`: https://learn.microsoft.com/en-us/windows/win32/sysinfo/predefined-keys
- `ccnacyber-3a-os-win-localsystem`: https://learn.microsoft.com/en-us/windows/win32/services/localsystem-account
- `ccnacyber-3a-os-win-ntuser-hive`: https://learn.microsoft.com/en-us/windows/win32/sysinfo/registry-hives
- `ccnacyber-3a-os-win-run-machine`, `ccnacyber-3a-os-win-runonce-gone`: https://learn.microsoft.com/en-us/windows/win32/setupapi/run-and-runonce-registry-keys
- `ccnacyber-3a-os-win-scm`: https://learn.microsoft.com/en-us/windows/win32/services/service-control-manager
- `ccnacyber-3c-log-email-auth-results`: "RFC 8601: Message Header Field for Indicating Message Authentication Status". The `.html` page has no `<title>`, so the bank's RFC form is used. Source: https://www.rfc-editor.org/rfc/rfc8601.html

## Batch report doubts settled on fetched pages (no change needed)
- **3a, Windows facts:**
  - Windows Firewall defaults, profiles, log path, 4,096 KB default, 20,480 KB recommended, 32,767 KB maximum, and no logging until enabled.
  - Event 4624: generated on the computer accessed; hexadecimal Process ID; `ProcessId 0x44c` with svchost; Elevated Token = administrator privileges; logon type 8.
  - Run and RunOnce (value deleted before the command runs), safe DLL search mode, LocalSystem (no password, HKLM\SECURITY, computer credentials), registry keys and hives, default `winevt\logs` folder, file streams.
  - Defender exclusions guidance; tamper protection: protected settings and registry changes blocked.
- **3a, Linux and IDS facts:** shadow `!` lock and "other means", proc_pid_exe " (deleted)", crontab `@reboot` and the owner's identity, systemd timers.
- **3a, NIST facts:**
  - SP 800-94: agent placement, 15–60-minute batches, keyloggers, promiscuous mode, the shell-invocation block, change-management tuning, techniques that cannot prevent.
  - SP 800-41: same subnet, application-based control, P2P, administrator-level privileges.
  - SP 800-83: on-access scanning, central management, separate hosts for multiple products.
- **3b:**
  - SP 800-61 Rev. 2 precursor and indicator examples (scanner, threat, audit configuration change, traffic deviation) and custody form fields with time zone.
  - SP 800-150 indicator examples and the PII guidance.
  - ATT&CK LSASS 0x1F0FFF.
  - `coc-time-zone`: UK and US DST ended 25 Oct and 1 Nov 2026, so London is UTC+0 and New York UTC−5 on 18 Nov. Checked by calendar.
- **3c:**
  - 4625 Sub Status codes (0xC0000064, 0xC000006A, 0xC0000072), logon types 10 and 11, 4688 `%%1938` and the command-line policy, 4698 root-folder warning, 4740 Caller Computer Name.
  - Sysmon event IDs 2, 3, 7, 9, 11, 13 and 23 and their descriptions.
  - SP 800-86 correlation and "more confidence in original data sources".
- **3d, Microsoft and ATT&CK:** `sc.exe create` start types; authrootstl.cab from ctldl.windowsupdate.com; the six tactic names on the current Enterprise tactics page.
- **3d, values recomputed in Python:** Base64 `V0tTLTExMg==` → `WKS-112`; `xn--exmple-4nf` → "exаmple" with a Cyrillic а (U+0430); hash lengths 40/64/32; hex label "Invoice batch 2026-12;"; `-enc` prefix → `IEX (New-Object Net.WebClient)`.
- **Exhibit arithmetic rechecked:** PRI 38 = 4×8+6 and 86 = 10×8+6; 0x44c = 1100 and 0x464 = 1124; timeline time zones (UTC+1 and UTC−5); firewall UTC+01:00 matching; iptables rule order; ASA connection IDs and byte counts.

## Near-duplicates
- Rewritten, as listed above:
  - `3b-ioc-sysmon-share` (vs `3b-ioc-which-are-iocs`, `3b-ioc-share-pii`);
  - `3b-be-which-two` (vs `3b-be-original-drive`);
  - `3c-corr-network-sources` (vs `3c-corr-edr-proxy`).
- Kept, because each pair tests a different decision or has opposite answers that are right for their stems:
  - `3d-url-dns-layer` (block the host name) vs `3d-url-compromised-site` (block the full URL);
  - `3d-hash-dropped-payload` (payload hash for the EDR) vs `3d-hash-zip-gateway` (archive hash for the gateway);
  - `3d-hash-variants-same-c2` (shared Run value and domain) vs `3d-hash-polymorphic-runs` (payload hash differs between runs);
  - `3b-be-source-vs-siem` (single) vs `3b-be-rank-records` (ordering with image and summary);
  - `3c-log-4688-creator` vs `3c-log-sysmon-parent` (different log types and fields);
  - `3b-ioa-detection-approach` vs `3b-ioa-timeline-pick` (rule choice vs exhibit reading).
- Same theme, different objectives (kept; a reviewer may want them in different exam forms):
  - `3a-os-lin-syslog-pri` (3.2.1, facility 4) vs `3c-log-syslog-pri` (3.5.1, facility 10). The two are consistent with each other.
  - `3b-ioa-shadow-delete` (3.3.4) vs `3d-sys-recovery-inhibit` (3.6.3).
  - `3b-be-badge-fact` (3.4.1) vs `3c-ind-badge-server-room` (3.4.3).

## Not confirmed / left as is
- **Cisco pages, not refetched** (403 to scripted requests; the WebFetch budget was kept for the other agents):
  - ASA 106023, 302013 and 302014 message layouts and the teardown reasons "TCP FINs" and "Reset-O", which the 3c agent reported as confirmed;
  - the Cisco page titles.
- **Tamper protection:** the overview page now notes that the tamper protection setting in management experiences is renamed "controlled configuration". The page title and the feature are still "Tamper protection", so `3a-av-tamper-protection` keeps it as the answer. Recheck if Microsoft renames the feature itself.
- **Not deciding, left from knowledge:**
  - Event message texts: 4663 "An attempt was made to access an object.", 4634, 4672 and 4720 texts, and "Creating Scriptblock text (1 of 1):".
  - Log line formats: sshd and sudo lines; `pam_unix ... session opened for user root by (uid=0)` (newer versions print `root(uid=0)`); Sysmon `QueryResults ::ffff:` notation.
  - Linux layouts: `iptables -S` output with `-m tcp`; `ps -ef` showing `/usr/lib/systemd/systemd` as PID 1; Debian `/etc/shadow` mode 640 root:shadow (`3a-os-lin-perm-review`, distractor b).
  - Paths and behaviours: the NTUSER.DAT path (the hives page only says each user profile has its own hive file); `Invoke-WebRequest -OutFile` semantics (utility module page not on an accepted path).
- **No definition on an accepted host:**
  - IOA, best, corroborative and indirect evidence. Questions follow chapter 33 and cite SP 800-86 or 800-150 for the practices. Every 3.4.x stem states the fact to prove and rules out the competing type.
  - Generic exhibits (EDR, SIEM, SOAR, sandbox, proxy, DNS and database logs) name no product, so no answer depends on a vendor field.
