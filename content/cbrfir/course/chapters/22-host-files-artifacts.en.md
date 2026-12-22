At this level you are not asked what a log file is. You are asked which file answers the question on the table: did the program run, who ran it, how does it come back after a reboot, what was deleted? Each artifact records one action, under one condition, for a limited time. This chapter gives the locations on Windows and Linux, what each one proves, and how to choose when you can collect only part of the disk.

<!-- section: question-first | objectives: 2.2.1 -->
## Start from the question

Collecting "everything" is slow, and it hides the useful evidence. Turn the hypothesis into a question, then choose two independent artifacts that can answer it.

| Question | Windows | Linux |
| --- | --- | --- |
| Did this program run? | Prefetch, Amcache, event 4688, Sysmon event 1 | Audit log, journal, shell history |
| Who was logged on? | Security event 4624, user profiles | `wtmp`, `lastlog`, `auth.log` or `secure` |
| How does it start again? | Run keys, services, tasks, Startup folder, WMI | cron, systemd units, shell startup files, `authorized_keys` |
| Where does the file come from? | `Zone.Identifier` stream, browser data, mail | Download logs, shell history, package database |
| What was typed? | PSReadLine history, event 4104 | `~/.bash_history` |
| What was deleted? | MFT entries, USN change journal, Prefetch | Unallocated space, a live `/proc/<pid>/fd` |
| What was in memory? | `Hiberfil.sys`, page file, crash dump | Swap space |

NIST SP 800-86 gives the same families for any system: configuration files, logs, application files, data files, swap files, dump files, hibernation files and temporary files. The rest of the chapter puts names on them.

<!-- section: windows-registry | objectives: 2.2.1 -->
## Windows: the registry on disk

An image doesn't contain "the registry" as one object. It contains [hives](https://learn.microsoft.com/en-us/windows/win32/sysinfo/registry-hives), files that you copy with their transaction logs (`.log`), because recent changes may not be in the main file yet.

| Hive file | Location | What you look for |
| --- | --- | --- |
| `SYSTEM` | `%SystemRoot%\System32\Config` | Services and drivers, computer name, time zone |
| `SOFTWARE` | Same | Machine-wide Run keys, installed programs, task cache |
| `SAM` | Same | Local accounts and groups |
| `SECURITY` | Same | Local security policy |
| `Ntuser.dat` | Root of **each** user profile | That user's Run keys, recent activity, [RDP client history](https://learn.microsoft.com/en-us/troubleshoot/windows-server/remote/remove-entries-from-remote-desktop-connection-computer) (`Software\Microsoft\Terminal Server Client`, on the computer that **started** the connection) |

`HKEY_CURRENT_USER` has no file of its own: it is the `Ntuser.dat` of the user who is logged on. If an examiner exports `HKCU` while logged on with an administrator account, the export shows the administrator's settings, not the victim's.

> **Exam trap.** A user without administrative rights can write to `HKCU` but not normally to `HKLM`. Persistence found only in one `Ntuser.dat` starts when **that user** logs on. A service in `SYSTEM` or a value under the machine's Run key affects the whole host and suggests that the intruder had higher rights.

<!-- section: windows-persistence | objectives: 2.2.1 -->
## Windows: what starts automatically

| Mechanism | Where it is stored | Detail that changes the conclusion |
| --- | --- | --- |
| [Run and RunOnce](https://learn.microsoft.com/en-us/windows/win32/setupapi/run-and-runonce-registry-keys) | `Software\Microsoft\Windows\CurrentVersion\Run` and `RunOnce`, in `HKLM` and `HKCU` | A `RunOnce` value is deleted **before** its command runs, by default: an empty key proves nothing |
| Startup folder | `%APPDATA%\Microsoft\Windows\Start Menu\Programs\StartUp`, and the common one under `%ALLUSERSPROFILE%` | A shortcut is enough |
| Service | `HKLM\SYSTEM\CurrentControlSet\Services` | [Event 4697](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4697) logs the installation, not a later change of path |
| Scheduled task | `%SystemRoot%\System32\Tasks` and the `Schedule\TaskCache` key in `SOFTWARE` | Two stores: a task that is only in one of them deserves attention. A task whose `SD` value was deleted from the registry [still runs](https://attack.mitre.org/techniques/T1053/005/), but `schtasks /query` no longer shows it |
| WMI subscription | `%SystemRoot%\System32\Wbem\Repository` | Invisible in the registry and in the task list (chapter 21) |

[Autoruns](https://learn.microsoft.com/en-us/sysinternals/downloads/autoruns) and its command-line version Autorunsc read most of these places at once, can hide signed Microsoft entries and can examine an offline system. Hiding those entries speeds up the review, but it can also hide a signed Microsoft program that is started with malicious arguments. Review the **full command line**, not only the publisher.

<!-- section: windows-execution | objectives: 2.2.1 -->
## Windows: traces of execution and origin

| Artifact | Location | Proves | Does not prove |
| --- | --- | --- | --- |
| Prefetch | `%SystemRoot%\Prefetch`, `.pf` files | The program started on this host, even if it was deleted since | Which user started it, or with what result |
| Amcache | `Amcache.hve`, a separate hive | The executable was known to this system, with its path and SHA-1 | On its own, that it ran at a given time |
| Event logs | `%SystemRoot%\System32\winevt\Logs`, `.evtx` | What the audit policy recorded | That nothing else happened |
| PowerShell history | `%APPDATA%\Microsoft\Windows\PowerShell\PSReadLine\ConsoleHost_history.txt` | Lines typed in the console by that user | Scripts, and lines filtered as sensitive |
| `Zone.Identifier` | Alternate data stream of the file | The file was marked as coming from another zone, such as the internet | That it was opened |
| Hibernation and dump files | `Hiberfil.sys` at the root of the system drive, `%SystemRoot%\Memory.dmp`, `%SystemRoot%\Minidump`; `%LOCALAPPDATA%\CrashDumps` if [dumps of crashed programs](https://learn.microsoft.com/en-us/windows/win32/wer/collecting-user-mode-dumps) are configured | Part of the memory at an earlier time | The state at the time of the alert. A kernel dump leaves out the memory of user programs |

Microsoft Defender for Endpoint includes the [Prefetch folder in its investigation package](https://learn.microsoft.com/en-us/defender-endpoint/respond-machine-alerts) for exactly this reason: it can show applications that are gone from the disk. Its absence is weaker evidence, since the feature can be disabled and old entries are replaced.

Event log files can be moved. The `File` value under `HKLM\SYSTEM\CurrentControlSet\Services\EventLog\<log name>` gives the real path, so an "empty" default folder calls for a look at this value before you conclude that the logs were deleted.

A question often gives you two artifacts that seem to disagree:

```text
Host ACC-PC031, disk image, times in UTC
Prefetch      INVSYNC.EXE-3A91C0D2.pf          created  2026-11-19 13:07:22
Amcache       c:\users\hkaya\downloads\invsync.exe   SHA-1 5f0c1e...[truncated]
Security log  event 4688, NewProcessName *invsync.exe     no result
File system   C:\Users\hkaya\Downloads\invsync.exe        not found
```

**What it proves.** `invsync.exe` ran on this host around 13:07, probably from the user's Downloads folder, and it isn't there now. **What it doesn't prove.** That the logs were tampered with: process creation auditing is not enabled everywhere, so check the audit policy first. Nor that `hkaya` started it: the folder suggests it, a logon session confirms it. **Next step.** Search the SHA-1 on other hosts and in threat intelligence, look for the deleted file in unallocated space, and find the logon that was active at 13:07.

<!-- section: ntfs-times | objectives: 2.2.1 -->
## NTFS: what the file system remembers

The **master file table** has at least one entry for every file. When a file is deleted, its entry is marked free and may be reused: until then, its name, times and size can be read. The **USN change journal** records that a file changed and the reason (created, renamed, deleted), not the content. Together they often give the story of a file that is gone.

Three facts about [file times](https://learn.microsoft.com/en-us/windows/win32/sysinfo/file-times) prevent wrong timelines:

- NTFS stores times in **UTC**, FAT in **local time**. A file copied from a USB stick can seem to move by several hours.
- The last access time can be late by up to an hour, so it doesn't prove the minute of a consultation.
- A program can set file times without changing the content. A creation date older than the operating system is a question to investigate, not a fact (chapter 13).

<!-- section: linux-locations | objectives: 2.2.1 -->
## Linux: accounts, logs and history

| Item | Location | What to remember |
| --- | --- | --- |
| Accounts | `/etc/passwd`, `/etc/shadow` | A second account with user ID 0 (third field) has root's rights; the sixth field is the home directory. Password hashes are in `shadow`, readable by root |
| Remote access keys | `~/.ssh/authorized_keys` | An added key gives access that survives a password change. `~` is the home directory of `/etc/passwd`, not always under `/home`, and `AuthorizedKeysFile` in `sshd_config` can set another path |
| Authentication | `/var/log/auth.log` or `/var/log/secure` | The name depends on the distribution |
| Sessions | `/var/log/wtmp`, `/var/run/utmp`, `/var/log/lastlog` | Past sessions, current sessions, last logon of each user. Binary files: read a copy with `last -f` |
| Journal | `/var/log/journal` or `/run/log/journal` | The second is **volatile**: it is lost at reboot |
| Shell history | `~/.bash_history` | Written when the shell exits; time stamps only if `HISTTIMEFORMAT` was set |
| Temporary files | `/tmp`, `/var/tmp`, `/dev/shm` | `/dev/shm` is in memory: copy it before power-off |

The journal is the decision point. With `Storage=auto` in the [journald configuration](https://man7.org/linux/man-pages/man5/journald.conf.5.html), systemd writes to disk only if `/var/log/journal` exists; with `volatile`, never. Without a `Storage` line, the default set at compile time applies, `persistent` in the manual page: don't assume `auto`. Check the setting and the directory **before** you accept a reboot. On your station, `journalctl` reads the copied directory:

```bash
# Read the collected journal, not the analyst's own one
journalctl -D /cases/web04/var/log/journal --list-boots
journalctl -D /cases/web04/var/log/journal --verify
journalctl -D /cases/web04/var/log/journal --since "2026-11-21 02:00" --until "2026-11-21 03:00"
```

> **Exam trap.** Without `-D` or `--file`, the command answers with the logs of the **analysis workstation**. The same mistake exists with `last` without `-f`.

<!-- section: linux-persistence | objectives: 2.2.1 -->
## Linux: persistence and a live process

Look at the system crontab `/etc/crontab`, the directory `/etc/cron.d/` (in both, a user name [comes before the command](https://man7.org/linux/man-pages/man5/crontab.5.html)), the users' tables in `/var/spool/cron/`, the units in `/etc/systemd/system/`, the shell startup files of each user, and any setting that preloads a library: `LD_PRELOAD`, or [`/etc/ld.so.preload`](https://man7.org/linux/man-pages/man8/ld.so.8.html), which applies to every program without the variable. Here is a comparison with the reference image of a web server:

```text
Host web04, compared with the reference image
added    /etc/cron.d/pkg-refresh        root      644   2026-11-21 02:14 UTC
         */10 * * * * www-data /var/tmp/.cache/refresh.sh
added    /home/deploy/.ssh/authorized_keys   (1 new key, comment "ops@build7")
changed  /var/log/journal               directory missing
```

**What it proves.** A job runs a script from a temporary folder every ten minutes as `www-data`. The file in `/etc/cron.d/` belongs to root, so **someone with root rights** created it: the intruder isn't limited to the web account. **What it doesn't prove.** That the key is malicious; ask the owner of the `deploy` account and check when it was first used. **Next step.** If the host is still running, copy `/run/log/journal`, `/dev/shm` and the script before anything else, because the journal may now exist only in memory.

A deleted program that still runs can be copied from `/proc/<pid>/exe`, and its open files are listed in `/proc/<pid>/fd`. Both disappear with the process. In a container, `docker container diff` lists the files added, changed or deleted since it started; export them before the container is replaced (chapter 17).

<!-- section: choosing-collection | objectives: 2.2.1 -->
## Full image or targeted collection?

| Situation | Recommend | Reason |
| --- | --- | --- |
| Legal action is likely, or deleted files matter | Full bit stream image | Keeps unallocated space and every file time |
| Two hundred hosts to triage today | Targeted collection of logs, hives, Prefetch, tasks | Answers the first question quickly; image only the hosts that match |
| Encrypted disk, host running and unlocked | Memory and a live logical copy **before** shutdown | After shutdown, the content needs the recovery key |
| System suspected of hiding files | Offline image, read on another machine | A compromised system can lie to its own tools |

Targeted collection isn't a poor image: it is a choice that you document, with the list of paths, the tool and the hash of each file.

> **Exam tip.** When two answers are both true artifacts, choose the one that answers **the exact verb** in the stem: "executed" points to Prefetch or process creation, "downloaded" to `Zone.Identifier` or the browser, "persists" to Run keys, services, tasks or cron, "logged on" to 4624 or `wtmp`.

<!-- section: key-points -->
## Key points

- Choose the artifact from the question, and confirm with a second, independent one.
- Hives: `SAM`, `SECURITY`, `SOFTWARE`, `SYSTEM` in `System32\Config`, plus one `Ntuser.dat` per user. Copy the transaction logs too.
- Prefetch supports "it ran"; Amcache gives path and SHA-1; `Zone.Identifier` gives the origin, not the opening.
- `RunOnce` values are deleted before they run by default; tasks exist as files and in the registry.
- MFT and USN journal tell the story of deleted files; NTFS times are in UTC and can be changed.
- Linux: `/run/log/journal` and `/dev/shm` are lost at reboot, and `.bash_history` is written when the shell exits.
- An empty source has several explanations: check the policy, the path and the retention before you say "tampering".
