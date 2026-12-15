On-box automation runs on the switch itself: the Embedded Event Manager reacts to events, the scheduler runs jobs at set times, and the Bash Shell and Guest Shell open the Linux system under NX-OS to scripts and tools. DCCOR objective 4.1 asks you to implement them (4.1.a EEM, 4.1.b Scheduler, 4.1.c Bash Shell and Guest Shell). The chapter follows the Nexus 9000 NX-OS System Management Configuration Guide and Programmability Guide, Release 10.6(x); NX-OS syntax differs from IOS XE on points that exams test.

<!-- section: eem-model | objectives: 4.1.1 -->
## How EEM works on NX-OS

The **Embedded Event Manager (EEM)** monitors events on the device and runs actions to recover, troubleshoot or notify. A **policy** pairs an **event statement** (what to look for, with filters such as a count within a period) with one or more **action statements**.

- You configure policies on the supervisor; EEM pushes each one to the right module and keeps event logs on the supervisor. Configuring EEM requires the **network-admin** role; NX-OS supports up to 500 policies.
- NX-OS ships **system policies** whose names start with two underscores (`__ethpm_link_flap`, `__pfm_tempev_major`…); `show event manager system-policy` lists them. A **user policy** for the same event runs its actions **after** the system policy actions.
- An **override policy** (`event manager applet NAME override __system-policy`) replaces the event or the actions of a system policy. Always include an event statement: an override without one overrides every event of the system policy, and an override with an event but no action triggers nothing and reports no failure. When a system policy is overridden several times with the same event, only the last policy runs.
- Policies are written in the CLI (**applets**) or in a **VSH script** copied to `bootflash://eem/user_script_policies` and activated with `event manager policy NAME`.
- **Environment variables** (`event manager environment NAME "value"`, name up to 29 characters, value up to 39) hold common values such as a server address; actions use them as `$NAME`.

> **Exam trap.** On NX-OS, an applet that matches a command with `event cli` **prevents that command from running** unless the applet contains `action … event-default`. On IOS XE the equivalent behavior comes from `sync yes` and `_exit_status`; NX-OS uses the `event-default` action (or `terminal event-manager bypass`, which lets every matched command run).

<!-- section: eem-events-actions | objectives: 4.1.1 -->
## Event and action statements

| Event statement | Triggers when | Notes |
| --- | --- | --- |
| `event cli match "REGEX"` | A command matching the POSIX regular expression is entered | Keywords must be expanded in the expression; only `*` replaces arguments |
| `event syslog [occurs N] [period S] pattern "REGEX"` | A syslog message matches, N times within S seconds if given | Up to 10 searchable strings |
| `event timer {absolute time T name X \| countdown time T name X \| watchdog time T name X \| cron cronentry "…"}` | Absolute time, one-shot countdown, repeating watchdog, cron entry | Requires `feature evmed` |
| `event none` | Only when the policy is run manually | Requires `feature evmed` |
| `event track N state {up \| down \| any}` | Tracked object N changes to the state | Objects 1–500 |
| `event snmp oid OID get-type {exact \| next} entry-op OP entry-val V … polling-interval S` | A polled OID crosses a threshold | Resets at once, or after an exit threshold |
| `event counter name C entry-val V entry-op OP` | A named EEM counter crosses a threshold | Counters are updated by actions |
| `event module status {online \| offline \| any} module {all \| N}`, `event oir`, `event temperature`, `event fanbad`, `event memory` | Hardware and resource events | |
| `event policy-default count N [time S]` | The event of the system policy being overridden | Override policies only |

| Action statement | Effect |
| --- | --- |
| `action 1.0 cli show interface ethernet 1/1` | Runs CLI commands; outputs are archived in `logflash:` files whose names start with `eem_archive_` |
| `action 1.0 syslog [priority LEVEL] msg "TEXT"` | Generates a syslog message (up to 80 characters) |
| `action 1.0 snmp-trap strdata "TEXT"` | Sends an SNMP notification |
| `action 1.0 event-default` | Lets the matched event (for example the matched command) perform its default action |
| `action 1.0 policy-default` | Runs the default action of the overridden system policy |
| `action 1.0 counter name C value V op {inc \| dec \| set \| nop}` | Updates an EEM counter |
| `action 1.0 reload [module N]`, `forceshut`, `overbudgetshut` | Reloads or shuts down the device or modules |

Action labels have the form `number1.number2`, where `number2` is 0 to 9. Several events in one policy need a **`tag`** on each event and a correlation statement such as `tag one or two happens 1 in 120` (operators `and`, `or`, `andnot`; up to four events, of types cli, counter, module, module-failure, oir, snmp and syslog; no default action with tagged events).

Three applets that cover the classic cases:

```text
N9K-1(config)# event manager applet BLOCK-WRITE-ERASE
N9K-1(config-applet)# event cli match "write erase"
N9K-1(config-applet)# action 1.0 syslog priority warnings msg "write erase blocked by EEM"
N9K-1(config-applet)# exit
N9K-1(config)# event manager applet CONFIG-TRAP
N9K-1(config-applet)# event cli match "configure terminal"
N9K-1(config-applet)# action 1.0 snmp-trap strdata "Configuration change"
N9K-1(config-applet)# action 2.0 event-default
N9K-1(config-applet)# exit
N9K-1(config)# event manager applet AUTH-FAIL
N9K-1(config-applet)# event syslog occurs 6 period 60 pattern "authentication failed"
N9K-1(config-applet)# action 1.0 cli show users
N9K-1(config-applet)# action 2.0 syslog priority warnings msg "Repeated login failures"
```

The first applet blocks the command (no `event-default`); the second lets it run and sends a trap; the third collects data after six matching messages within 60 seconds. Overriding a system policy to only log link flaps:

```text
N9K-1(config)# event manager applet ethport override __ethpm_link_flap
N9K-1(config-applet)# event policy-default count 2 time 1000
N9K-1(config-applet)# action 1.0 syslog priority warnings msg "Link is flapping."
```

An applet can also start an on-box Python script with `action 1.0 cli python bootflash:scripts/collect.py`. Verify with `show running-config eem`, `show event manager policy-state NAME` (thresholds and counts) and `show event manager history events`.

> **Exam trap.** `event timer` and `event none` do nothing until `feature evmed` is enabled. And the `override` keyword is mandatory to replace a system policy: a plain applet with the same event only adds actions after the system policy's own actions.

<!-- section: scheduler | objectives: 4.1.2 -->
## The NX-OS scheduler

The **scheduler** runs **jobs** (a list of commands) according to **schedules** (one-time or periodic: daily, weekly, monthly, or a delta interval). Typical jobs: configuration backups, QoS policy changes at given hours, data collection.

| Item | Rule |
| --- | --- |
| Feature | `feature scheduler`, disabled by default; network-admin role required |
| Log file | Holds job output; 16 KB by default (`scheduler logfile size`, 16–1024 KB); longer output is truncated |
| Job | `scheduler job name NAME`, then the commands, separated by ` ; `. A job **cannot be edited**: delete it (`no scheduler job name NAME`) and recreate it |
| Schedule | `scheduler schedule name NAME`, then `job name JOB` (several jobs allowed) and a `time` command |
| Time | `time daily HH:MM`, `time weekly [dow:]HH:MM`, `time monthly [dm:]HH:MM` (29, 30 or 31 means the last day of the month), `time start {now \| delta-time} repeat INTERVAL` |
| No timetable | Without a `time` command the job never starts: there is no default timetable |
| Overlap | The next occurrence does not start before the previous one completes |
| Remote users | AAA credentials are not kept long enough for a later job: configure `scheduler aaa-authentication password …` (or `username NAME password …`) |
| Restrictions | No interactive or disruptive commands (`write erase`, `reload`, a `copy` that prompts); a scheduled reload puts the switch in a boot loop |

```text
N9K-1(config)# feature scheduler
N9K-1(config)# scheduler job name backup-cfg
N9K-1(config-job)# copy running-config tftp://192.0.2.10/$(SWITCHNAME)-cfg.$(TIMESTAMP) vrf management
N9K-1(config-job)# exit
N9K-1(config)# scheduler schedule name daily
N9K-1(config-schedule)# job name backup-cfg
N9K-1(config-schedule)# time daily 01:00
```

`$(SWITCHNAME)` and `$(TIMESTAMP)` give each backup a unique name. `show scheduler schedule` shows the type, last execution and execution count; `show scheduler logfile` shows each job's status and output. A job can also run a script: `python bootflash:///scripts/test.py` in the job, with `time start now repeat 0:0:4` to run it every four minutes.

> **Exam tip.** EEM reacts to **events**, the scheduler to **time**. EEM's `event timer cron` can also act on time, but only the scheduler keeps a per-run log with the job status and user (EEM only archives the output of the `show` commands its actions run) and authenticates the job owner.

<!-- section: bash-shell | objectives: 4.1.3 -->
## Bash Shell

Nexus 9000 switches give access to **Bash**, the shell of the Linux system that runs NX-OS. Bash manages the system itself: processes, files, feature RPMs and patch RPMs with `dnf`, kernel networking.

```text
N9K-1(config)# feature bash-shell
N9K-1(config)# exit
N9K-1# run bash
bash-4.2$ whoami
admin
bash-4.2$ sudo su root
bash-4.2# exit
bash-4.2$ exit
N9K-1# run bash ps -el
```

- Bash is reachable for users with the **network-admin** or **dev-ops** role, after `feature bash-shell`. `run bash COMMAND` runs one command and returns to NX-OS.
- `username NAME shelltype bash` puts the user directly in Bash at login, **without** `feature bash-shell`.
- Admin users escalate to root with `sudo su root` (no password by default; `system security sudo prompt-password` requires one). From Bash, `vsh -c "COMMANDS"` sends NX-OS commands, for example `sudo vsh -c "configure terminal ; interface eth1/2 ; shutdown"`.
- Bash does not log out on idle (set `TMOUT`). From 10.3(2)F, `system security consent-token shell-access` makes shell access depend on a TAC challenge, and only a write erase and reload removes it.
- To use the Cisco Python modules, do not run Python from Bash: use Python from the NX-OS CLI (next chapter).

<!-- section: guest-shell | objectives: 4.1.3 -->
## Guest Shell

The **Guest Shell** is a **decoupled Linux container (LXC)** where you install and run your own applications without touching the host. From it, a network-admin reaches the switch's network interfaces, bootflash, volatile storage and CLI, and NX-API REST; it can install Python packages and 32-bit or 64-bit Linux applications. Guest Shell 4.x is based on Rocky Linux 9 with Python 3.9; from NX-OS 10.5(1) it is the default package.

```text
N9K-1# guestshell
[admin@guestshell ~]$ dohost "show vrf"
[admin@guestshell ~]$ chvrf management ping 192.0.2.10
[admin@guestshell ~]$ exit
N9K-1# guestshell resize rootfs 550
N9K-1# guestshell reboot
```

| Command | Purpose |
| --- | --- |
| `guestshell` or `run guestshell` | Opens a shell in the container (no username or password; it uses SSH to localhost) |
| `guestshell run COMMAND` | Runs one Linux command in the container and returns to NX-OS |
| `dohost "CMD" ["CMD2"]` | Inside the container: runs NX-OS commands on the host (chain with ` ; `), with the privileges of the user's role |
| `chvrf VRF COMMAND` | Inside the container: runs a Linux command in the network namespace of a VRF |
| `guestshell resize {cpu \| memory \| rootfs} VALUE` | Changes the resource limits; applies at the next `guestshell reboot` or enable; cleared by `guestshell destroy` |
| `guestshell disable` / `enable` | Stops and restarts the container (it stays disabled across reloads) |
| `guestshell destroy` | Uninstalls the container and returns its resources |
| `guestshell upgrade` | Replaces the root file system (a destroy followed by an enable): save your work outside it first |
| `guestshell sync` | Copies the Guest Shell to the standby supervisor |

The Guest Shell is installed and enabled automatically on a new switch with enough resources (not on systems with 4 GB of RAM), and appears in `show virtual-service list` as **guestshell+**. Its CPU limit (1 % by default) applies only when there is contention. Inside the container, network state can be **monitored but not changed**: change it from NX-OS or the host Bash.

| Requirement | Bash Shell | Guest Shell |
| --- | --- | --- |
| Install RPMs or patches of NX-OS itself | Yes (`dnf`) | No |
| Run third-party applications isolated from NX-OS | No | Yes (LXC) |
| Needs a feature command | `feature bash-shell` | No (enabled by default) |
| Change interface or routing state | Yes (root) | No, read only (use `dohost` to send NX-OS commands) |

> **Exam trap.** Bash is the host; the Guest Shell is a container on the host. A question about installing a Python package or an agent "without affecting NX-OS" points to the Guest Shell; a question about RPMs of NX-OS features points to Bash.

<!-- section: key-points -->
## Key points

- EEM: system policies start with `__`; user policies run after them; `override` replaces them.
- `event cli` blocks the matched command unless the applet has `action … event-default`; `event timer` and `event none` need `feature evmed`; multiple events need tags.
- Scheduler: `feature scheduler`, jobs cannot be edited, no default timetable, no interactive or disruptive commands, 16 KB log by default, `scheduler aaa-authentication` for remote users.
- Bash: `feature bash-shell`, roles network-admin or dev-ops, `run bash`, `sudo su root`, `vsh -c`. Guest Shell: LXC enabled by default, `guestshell`, `dohost`, `chvrf`, `guestshell resize` then `guestshell reboot`.
