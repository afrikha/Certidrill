# Q-cbrfir-2a — questions, CBRFIR domain `techniques` (2026-12-22)

49 questions, prefix `cbrfir-2a-`: 2.1.1 = 17 (`fl-`), 2.2.1 = 19 (`loc-`), 2.3.1 = 13 (`pr-`). Types: single 36, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 25 medium, 12 hard. Exhibits in 22. Correct letters of the single questions: 9 of each. `factory/validate.ts` and `content:validate`: 0 problem.

## Sources read

- MITRE ATT&CK technique pages (v20.1): technique names only in the questions, no ID, no "Defense Evasion".
- Microsoft Learn: fileless threats, AMSI, about_Logging, Sysmon, registry hives, Run and RunOnce, Eventlog key, services database, USN records, hibernation, memory dump options, BitLocker recovery, Defender investigation package, events 4624, 4688, 4689, 4697.
- Volatility 3 2.29.0: malfind, hollowprocesses, psxview, amcache, linux.bash (plugin pages, and the source pages of the same site for the column names and the text of the notes).
- man7.org: proc_pid_exe, proc_pid_fd, proc_pid_cmdline, memfd_create, journald.conf, journalctl, utmp, sshd, crontab, ld.so, bash.
- NIST SP 800-86, RFC 3227, Cisco Secure Endpoint User Guide (docs.amp.cisco.com). No page of www.cisco.com was needed.

## Doubts

- `loc-amcache-hash`: the reference page of the Volatility 3 plugin does not explain the SHA-1 value in words; the `SHA1` column is in the source page of the plugin. No accepted Microsoft page describes Amcache as an artifact. The stem says "most likely".
- `loc-prefetch-deleted`: the Defender page supports the use for deleted applications.
- `fl-malfind-priority`: that browsers and script engines have legitimate executable memory is general knowledge, not on a cited page.
- `fl-hollowed-svchost`: the text of the note is copied from the plugin source; the addresses are invented. The explanation asks for a confirmation in memory.
- `loc-hidden-task`: the values under `TaskCache\Tree` (`Id`, `Index`, `SD`) are general knowledge except `SD` and `Index`, which ATT&CK names. The console output is replaced by an analyst's summary.
- `loc-usn-rename`, `pr-parent-spoofing`, `pr-office-child`, `pr-table-first-look`: the exhibits are analyst's summaries, not the output of a named tool.
- `pr-hidden-process` uses `psxview` for a process analysis decision; batch 2c (2.6.1) may use the same plugin for its purpose: check for near-duplicates in review.

## Chapter to complete / correct

The questions were compared with chapters 21, 22 and 23 as they stood on 2026-12-22: no contradiction found. These points are tested and missing in the chapters (proposed sentences):

- `21-fileless-malware`, section `attack-map`: after the row of `mshta.exe`, add "`MSBuild.exe` started with a project file outside a development context: Trusted Developer Utilities Proxy Execution. The XML project file can contain C# or Visual Basic code, so collect it." (https://attack.mitre.org/techniques/T1127/001/; `fl-msbuild-project`)
- `21-fileless-malware`, section `attack-map`: add "`regsvr32.exe` can execute a scriptlet from a URL without registering it, so an unchanged registry does not show that it failed." (https://attack.mitre.org/techniques/T1218/010/; `fl-regsvr32-no-trace`)
- `21-fileless-malware`, section `memory-injection`: add "The Volatility 3 plugin `windows.malware.hollowprocesses` reports a process whose image base does not match the section created from its file." (https://volatility3.readthedocs.io/en/latest/volatility3.plugins.windows.malware.hollowprocesses.html; `fl-hollowed-svchost`)
- `22-host-files-artifacts`, section `windows-persistence`, row "Scheduled task", "Two stores: a task that is only in one of them deserves attention": add "A task whose `SD` value was deleted from the registry still runs, but `schtasks /query` and the console no longer show it." (https://attack.mitre.org/techniques/T1053/005/; `loc-hidden-task`)
- `22-host-files-artifacts`, section `linux-persistence`, "any setting that preloads a library with `LD_PRELOAD`": add "The file `/etc/ld.so.preload` does the same for every program of the system, without the environment variable." (https://man7.org/linux/man-pages/man8/ld.so.8.html; `loc-preload-file`)
- `22-host-files-artifacts`, section `linux-persistence`: add "Jobs in `/etc/crontab` and `/etc/cron.d/` have a user name before the command; jobs in a user's table do not." (https://man7.org/linux/man-pages/man5/crontab.5.html; `loc-cron-fragment`)
- `22-host-files-artifacts`, section `windows-persistence`, row "Run and RunOnce" (not tested, useful): "`RunOnce` in `HKLM` only executes when a member of the Administrators group logs on." (https://learn.microsoft.com/en-us/windows/win32/setupapi/run-and-runonce-registry-keys)
- `23-process-log-network-iocs`, section `process-context`: add "A program can declare another process as its parent (Parent PID Spoofing): compare the recorded parent with the process that made the creation call." (https://attack.mitre.org/techniques/T1134/004/; `pr-parent-spoofing`)
- `23-process-log-network-iocs`, section `process-context`: add "On Linux, a process can change the command line that `ps` shows; `/proc/<pid>/exe` gives the program." (https://man7.org/linux/man-pages/man5/proc_pid_cmdline.5.html; `pr-linux-false-name`)
- `23-process-log-network-iocs`, section `host-logs`: add "In event 4688, `%%1937` is an elevated token, `%%1938` a limited one, and S-1-16-12288 means high integrity." (https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4688; `pr-elevated-token`)
- `23-process-log-network-iocs`, section `host-logs`: add "A network logon, then 4697 and a program started by `services.exe`, is remote execution through a service." (https://attack.mitre.org/techniques/T1569/002/; `pr-remote-service`)
- `23-process-log-network-iocs`: Sysmon event 10 on `lsass.exe` and the exposure of credentials are absent. (https://attack.mitre.org/techniques/T1003/001/; `pr-lsass-access`)
