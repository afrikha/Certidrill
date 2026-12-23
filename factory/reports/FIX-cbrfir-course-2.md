# FIX-cbrfir-course, part 2 — chapters 21 to 26 (2026-12-22)

Six chapters changed (21 to 26). Section markers, objectives and code blocks are unchanged. No quiz, profile or bank file changed, and no bank question becomes wrong.
Three real corrections: the `%NAME%` cell of chapter 24, two unconfirmed statements on Cisco APIs in chapter 25, and the wording on hidden Microsoft entries in chapters 22 and 26. The rest is short additions used by a quiz or a bank question.
Checks: `npx tsx factory/check-cert.ts cbrfir 21 22 23 24 25 26`: 0 problem. `npx tsx factory/check-quiz.ts cbrfir <chapter>`: 0 problem, 0 warning for the quizzes 21 to 26. `content:validate -- --cert cbrfir` reports 2 problems, the quizzes 51 and 52 that do not exist yet.
Length by `wc -w` (tables and code included): 2,237 / 2,212 / 2,278 / 2,197 / 2,033 / 2,289. Chapters 21, 22, 23 and 26 are above the 2,200 of the brief (26 already was); a few sentences were shortened in 23 and 26 to limit it.

Below, LM = https://learn.microsoft.com/en-us, EV = LM/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing, AT = https://attack.mitre.org/techniques, MAN = https://man7.org/linux/man-pages.

## Changes

### 21-fileless-malware
- Sysmon 19 to 21 are written at registration, so an older subscription is in the WMI repository only. LM/sysinternals/downloads/sysmon
- Deleting the binding deactivates the subscription. LM/windows/win32/wmisdk/binding-an-event-filter-with-a-logical-consumer
- 4688 writes process IDs in hexadecimal: convert. EV/event-4688
- New table row: `MSBuild.exe` with a project file, T1127.001. AT/T1127/001/
- `regsvr32.exe` can run a scriptlet from a URL without changing the registry. AT/T1218/010/
- `windows.malware.hollowprocesses`: image base compared with the section address. Read in the plugin source: https://volatility3.readthedocs.io/en/latest/_modules/volatility3/plugins/windows/malware/hollowprocesses.html
- "Most of the techniques above are now under Stealth": confirmed for T1218, unchanged. AT/T1218/

### 22-host-files-artifacts
- Autoruns: hiding Microsoft entries "can also hide" (was "also hides") a signed program started with malicious arguments. LM/sysinternals/downloads/autoruns
- journald: without a `Storage` line the default is set at compile time, `persistent` in the manual page. MAN/man5/journald.conf.5.html
- `~` comes from `/etc/passwd`, and `AuthorizedKeysFile` can set another path. MAN/man5/sshd_config.5.html
- `/etc/passwd`: third field user ID, sixth field home directory. MAN/man5/passwd.5.html
- RDP client history: registry key, on the computer that started the connection. LM/troubleshoot/windows-server/remote/remove-entries-from-remote-desktop-connection-computer
- Event 4697: source link added. EV/event-4697
- Task whose `SD` value was deleted: still runs, not listed by `schtasks /query`. AT/T1053/005/
- `/etc/ld.so.preload`. MAN/man8/ld.so.8.html
- User name before the command in `/etc/crontab` and `/etc/cron.d/`. MAN/man5/crontab.5.html
- Dumps of crashed programs in `CrashDumps` if configured (LM/windows/win32/wer/collecting-user-mode-dumps); a kernel dump leaves out the memory of user programs (LM/troubleshoot/windows-server/performance/memory-dump-file-options)

### 23-process-log-network-iocs
- The hash of an abused system program isn't an indicator. AT/T1218/011/
- Parent PID Spoofing (AT/T1134/004/); command line changed by a Linux process (MAN/man5/proc_pid_cmdline.5.html)
- 5156 shows the PID in decimal. EV/event-5156, XML example (the text of the page says hexadecimal, so the chapter says "here")
- 4624 type 9: `TargetOutboundUserName`. EV/event-4624
- 4697 with a program started by `services.exe`. AT/T1569/002/
- New table row: Sysmon event 10 on `lsass.exe`. AT/T1003/001/
- One sentence on `%%1937` and `%%1938` (EV/event-4688), `MemberSid` (EV/event-4732), 4656 and 4663 (EV/event-4663)
- Google Cloud: System Event logs are always written too. https://docs.cloud.google.com/logging/docs/audit
- `X-Forwarded-For` behind an Application Load Balancer. https://docs.aws.amazon.com/elasticloadbalancing/latest/application/x-forwarded-headers.html
- `invokedBy` in CloudTrail. https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-event-reference-user-identity.html
- Malicious traffic already present in the profile looks normal. SP 800-94, 2.3.2: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf
- Exfiltration in small transfers. AT/T1030/
- New table row: open resolver used for reflection. https://www.rfc-editor.org/rfc/rfc5358 (the innocent explanation in the third column is a deduction)
- Random domains that don't exist: domain generation algorithm. AT/T1568/002/

### 24-code-snippets
- Corrected: "Nothing else uses `%NAME%` in this way" was false (the JScript example of the chapter contains `"%TEMP%"`). Checked on the chapter itself.
- `LOAD_FAST` and `RETURN_VALUE` are Python bytecode, not assembly. https://docs.python.org/3/library/dis.html
- HTML smuggling. AT/T1027/006/
- Startup folder in the persistence row. AT/T1547/001/
- A `[switch]` parameter is false when absent. LM/powershell/module/microsoft.powershell.core/about/about_functions_advanced_parameters

### 25-parsing-scripts
- Removed: "By default a query returns 1,000 records (10,000 at most)" for Secure Network Analytics. No page read gives these numbers. The use case page shows only an optional `maxRecords`. https://developer.cisco.com/docs/stealthwatch/enterprise/use-case/
- Removed: the AND / OR rule for Secure Endpoint filters, not confirmed.
- `X-RateLimit-Reset` gives the seconds to wait on HTTP 429. https://developer.cisco.com/docs/secure-endpoint/overview/
- Umbrella: a bucket managed by Cisco keeps the logs 7, 14 or 30 days. https://www.cisco.com/c/en/us/support/docs/security/umbrella/224937-guide-to-centralized-umbrella-log.html
- 106023 can contain a user name after the port. https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/asa-syslog/syslog-messages-101001-to-199021.html
- `re.prefixmatch` (https://docs.python.org/3/library/re.html), one JSON object per line (https://docs.python.org/3/library/json.html), `fromtimestamp` without `tz` (https://docs.python.org/3/library/datetime.html)
- Source address at different positions in 4624 and 4625. EV/event-4624 and EV/event-4625, XML examples
- `uniq -d` and `uniq -u`. MAN/man1/uniq.1.html
- `Get-FileHash` writes uppercase. LM/powershell/module/microsoft.powershell.utility/get-filehash, example output
- Confirmed, unchanged: `Get-WinEvent` (order, `-Oldest`, `-FilterHashtable`), `Select-String`, `Import-Csv`, `ConvertFrom-Json` with `Get-Content -Raw`. Same LM module pages.

### 26-volatility-sysinternals-sift-tcpdump
- Hidden Microsoft entries "can hide" abuse of signed programs; "is based on a Microsoft file" removed. LM/sysinternals/downloads/autoruns
- Autorunsc: only logon entries without `-a`, `-z` for an offline system. Same page
- Sigcheck `-a`: entropy in bits per byte. LM/sysinternals/downloads/sigcheck
- `listdlls -d` and `handle -c`. LM/sysinternals/downloads/listdlls and LM/sysinternals/downloads/handle
- ProcDump `-mp`. LM/sysinternals/downloads/procdump
- Streams `-d`; PsLoggedOn shows your own logon. LM/sysinternals/downloads/streams and LM/sysinternals/downloads/psloggedon
- `--single-swap-locations`. https://volatility3.readthedocs.io/en/latest/vol-cli.html
- tcpdump: relative sequence numbers, last number not included, `-B`, `-W` with `-G`. https://www.tcpdump.org/manpages/tcpdump.1.html
- Plaso commands confirmed, unchanged. https://plaso.readthedocs.io/en/latest/sources/user/Using-log2timeline.html and Using-psort.html (host not accepted by `lib/vendors.ts`, so not linked)

## Not confirmed / left as is
- Secure Endpoint filters: `v1-api-reference-event/` and `event/` on developer.cisco.com return only their title to WebFetch.
- Chapter 25 still links https://developer.cisco.com/docs/stealthwatch/enterprise/reporting-api-version-2/ for the flow search. The page returns only its title to WebFetch, so the session cookie is not confirmed here. The use case page confirms the `COMPLETED` status, for the flows of an alarm.
- Chapter 22, event 4697: the registry value `ImagePath` is not named on the page, so the chapter doesn't name it.
- Whether the Autoruns filter hides a `rundll32.exe` entry with a malicious DLL: not stated on the page, hence "can hide".
- Chapter 22: that a `RunOnce` value in `HKLM` needs an administrator logon was left out; no question depends on it.
- Chapter 26: Sysmon as an optional Windows feature is not on the Sysmon page read, so nothing was added.
- The commands of chapters 25 and 26 were checked on the documentation, not run on Windows or on a SIFT station.
- Security event pages: their canonical address is now under `/previous-versions/windows/security/threat-protection/auditing/`. The older addresses used in the chapters still open.
