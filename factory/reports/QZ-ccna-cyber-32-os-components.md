# QZ-ccna-cyber-32-os-components — report

File: `content/ccna-cyber/quizzes/32-os-components.yaml`, 10 questions (`ccnacyber-qz-32-01` to `-10`), objective 3.2.1, English only.
Check: `npx tsx factory/check-quiz.ts ccna-cyber 32-os-components` → 0 problem(s), 0 warning(s) (run before and after the reread).

## Plan

| # | Diff. | Type | Decision tested |
|---|---|---|---|
| 1 | 1 | single | Kernel rootkit vs user-mode persistence (objects hidden from trusted tools) |
| 2 | 1 | single | Registry value type REG_EXPAND_SZ |
| 3 | 2 | single | 4625/4624 logon type 3 burst = network password guess (not type 10/2/7/11) |
| 4 | 2 | multi (2 of 5) | fork() + execve() behind an apache2 → /bin/sh child |
| 5 | 2 | single | /proc/<pid>/cmdline vs exe/environ |
| 6 | 3 | dragdrop | Finding → component (SCM, LSA, systemd timer vs cron, /etc/crontab) |
| 7 | 3 | multi (2 of 5) | Reading 4688: Excel → PowerShell; empty command line = policy off by default; creator vs new PID |
| 8 | 3 | ordering (4 of 7) | Rebuild an IIS web-shell process chain from PID/PPID (non-monotonic PIDs, sibling, admin decoys) |
| 9 | 3 | single | Fake bracketed kworker: exe link on disk + www-data; PPID 1 = adoption by init |
| 10 | 3 | multi (3 of 6) | Which changes prove admin/root: new service, UID 0 line in /etc/passwd, root-owned setuid file |

The 37 mock-exam questions of 3.2.1 (`questions/host/ccnacyber-3a-os-*`) were read first; none of their decisions is reused (they cover PID 1, shadow, setuid EUID, octal, sticky bit, cron @reboot, timers, ADS, DLL search order, Run vs RunOnce, NTUSER.DAT, lsass path, svchost count, tokens, 4624 location, hex PID, etc.).

## Sources fetched (all references are among them)

Learn: event-4625, event-4688, registry-value-types, service-security-and-access-rights, service-control-manager, database-of-installed-services, lsa-authentication, run-and-runonce-registry-keys, windows-boot-issues-troubleshooting, standard-user-cannot-run-commnad-via-runonce. man7: fork(2), execve(2), _exit(2), chown(2), passwd(5), crontab(5), cron(8), proc_pid_cmdline(5), proc_pid_exe(5). CSRC: rootkit glossary.

## Doubts and unverified points

- **Chapter's HKLM exam trap not verified on an allowed source.** "A persistence entry in HKLM tells you the attacker already had administrative access" (default ACL of HKLM\Software\...\Run) is not stated on any Learn page I fetched. I therefore kept HKLM Run out of question 10 and used facts I could verify (SC_MANAGER_CREATE_SERVICE for Administrators only; /etc/passwd writable only by the superuser; only a privileged process can chown).
- **Chapter's Windows process tree** (smss → wininit → services/lsass, userinit → explorer): Learn's boot troubleshooting page only confirms that the kernel hands over to Smss.exe. I did not build a question on the full parent chain for that reason.
- Question 9 uses kthreadd (PID 2) as the parent of real kworker threads and a process that sets its displayed name in brackets. Both are standard Linux behaviour; the man pages fetched confirm the reparenting to init (_exit(2)) and the exe link (proc_pid_exe(5)), not kthreadd itself. The answer does not depend on kthreadd: it rests on the exe link to a file, the www-data UID and the start time.
- Question 6: `/etc/systemd/system/*.timer` being read by systemd is from the chapter and general knowledge; no systemd page was fetched for it (the reference is crontab(5) for the system crontab's user field and the Learn services database page).
- Question 7: the Process Command Line field being empty by default and filled only through the "Include command line in process creation events" policy is verified on the 4688 page. The page renders field names as in the exhibit; values are invented but consistent.
- The chapter is correct as far as these questions go; nothing out of date found.
