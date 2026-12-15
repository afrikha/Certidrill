# QZ-dccor-41-eem-scheduler-shells — end-of-chapter quiz, DCCOR chapter 41

File: `content/dccor/quizzes/41-eem-scheduler-shells.yaml`, 10 questions `dccor-qz-41-01` to `-10`, English only, all `draft`.
`npx tsx factory/check-quiz.ts dccor 41-eem-scheduler-shells`: 0 problem(s), 0 warning(s), run after writing and again after the candidate reread.

| # | Objective | Difficulty | Type | Decision tested |
|---|---|---|---|---|
| 1 | 4.1.1 | 1 | single | `show event manager system-policy` lists the system policies and shows which ones can be overridden |
| 2 | 4.1.2 | 1 | single | `show scheduler logfile` (job output) compared with `schedule`, `job` and `config` |
| 3 | 4.1.3 | 1 | single | `run bash ps -el` compared with `guestshell run`, `dohost` and `vsh -c` |
| 4 | 4.1.1 | 2 | single | `terminal event-manager bypass` runs commands that blocking applets match, without changing them |
| 5 | 4.1.3 | 2 | single | `system security sudo prompt-password` compared with the consent token |
| 6 | 4.1.2 | 3 | single + config exhibit | a copy to an FTP URI in a job is interactive (Cisco's own example) |
| 7 | 4.1.3 | 3 | ordering | save outside the rootfs, `guestshell upgrade package`, restore, `guestshell sync` (dual supervisor) |
| 8 | 4.1.1 | 3 | dragdrop | action statements: `policy-default`, `counter`, `cli` (eem_archive), `forceshut`; `event-default` and `snmp-trap` are the distractors |
| 9 | 4.1.3 | 3 | single | Guest Shell CPU limit applies only under contention; resize, then reboot |
| 10 | 4.1.1 | 3 | multi (Choose three) + exhibit | `event cli` without `event-default` blocks the command, watchdog compared with countdown timers, an override with an event and no action |

Formats in positions 6–10: ordering, dragdrop, multi. Objectives: 4.1.1 ×4, 4.1.2 ×2, 4.1.3 ×4.

## Sources (fetched 2026-12-15 with curl, and checked again with WebFetch)

- Nexus 9000 NX-OS System Management Configuration Guide 10.6(x): Configuring the Embedded Event Manager; Embedded Event Manager System Events and Configuration Examples; Scheduler.
- Nexus 9000 NX-OS Programmability Guide 10.6(x): Shells and Scripting (m-bash); Guest Shell; Python API (read only, not cited).
- Nexus 9000 NX-OS Fundamentals Configuration Guide 10.6(x), Working with Configuration Files (read for the `copy … scheme://server/…` syntax, not cited).

## Overlap with the mock exam (dccor-4a-*)

All 33 bank questions for 4.1.1–4.1.3 were read first. The quiz avoids the decisions they test (event-default fix, override keyword, fan override scope, tags, evmed events, VSH ordering, job edit, no timetable, overlap timing, remote AAA, log file size, monthly default day, dohost/chvrf, resize then reboot, resize cleared, shelltype, vsh with sudo, dnf patch removal).
Partial overlaps that remain:
- Q10, statement b: A1 blocks the save, which is the same mechanism as `dccor-4a-eem-cli-event-default`. In the quiz it is one statement out of three, and the bank asks for the fix.
- Q9: the reboot after a resize also appears in `dccor-4a-gs-resize-apply`. The quiz decision is to diagnose the CPU limit that applies only under contention.

## Doubts and unverified points

1. Q4 `terminal event-manager bypass`: the guide says it "allow[s] all EEM policies with CLI matches to execute the CLI command". It does not say whether the effect lasts only for the terminal session, so the question does not rely on its scope.
2. Q6: the scheduler guide lists `copy bootflash: file ftp: URI` as an interactive command. That the copy prompts for credentials is inferred and not shown on a fetched page, so the explanation keeps to Cisco's wording ("interactive", jobs run "noninteractively"). The URL `ftp://192.0.2.20/$(SWITCHNAME)-cfg.$(TIMESTAMP)` follows the documented `scheme://server/[url/]filename` form and the TFTP example in the scheduler guide.
3. Q7: the restore step ("reinstall the collector's packages and copy its files back") is a generic description, since Cisco gives no restore procedure. The guide does not say whether `guestshell disable` before `guestshell upgrade package` would make the upgrade fail. The distractor is only described as not needed (Cisco upgrades an installed and running Guest Shell). The OVA file name `gs-new.ova` is a sample value.
4. Q9 relies on the resource table on the Guest Shell page (CPU 1 % by default, 1–20 %) and on the contention paragraph. No answer depends on the memory or storage defaults (the page gives 400 MB / 200 MB in the table but other sizes in its notes; already logged in C-dccor-6).
5. Q10, statement a: that `event cli` does not need `feature evmed` comes from the guide, which puts the evmed note only on `event application`, `event none` and `event timer`. No sentence says that disabling evmed leaves `event cli` working.
6. Seen on the EEM page but missing from chapter 41 (so not tested). For FIX-dccor-course to consider:
   - since 10.4(3)F, `event policy-default disable` stops an overridden system policy;
   - "When a system policy is overridden multiple times with the same event, only the last policy is executed";
   - an action list is limited to 1024 characters.
7. Chapter 41 wording: the Exam tip says "only the scheduler keeps a job log", while EEM also archives the output of `show` commands in `eem_archive_` files (as the chapter's own table says). No quiz answer depends on this, but FIX-dccor-course may want to make the tip more precise (the scheduler keeps a per-run log with status and user).
8. Bank: no error found in the dccor-4a questions read for these objectives.
