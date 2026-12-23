On-box automation fails quietly. An applet blocks a command without an error, a job never starts, a container still has last year's Python. For each tool, answer three questions: is the feature enabled, did the trigger happen, and what did the action do? Python errors are in chapter 42.

<!-- section: eem-blocked-command | objectives: 4.1.1 -->
## EEM: the applet fires and the command does not run

**Normal state.** An applet has one event and one or more actions. When the event is a CLI command, NX-OS **holds back** the command and runs the actions. The command itself runs only if one of them is `event-default`.

Worked case. After a change by a colleague, nobody can enter configuration mode on N9K-1: `configure terminal` does not run. The EEM configuration:

```text
N9K-1# show running-config eem
event manager applet CONFIG-LOG
  event cli match "configure terminal"
  action 1.0 syslog priority warnings msg "Configuration session opened"
```

- The log contains "Configuration session opened": the applet matches and its action works.
- It is not RBAC: network-admin users are blocked as well. Only `event-default` is missing.

But you need configuration mode to correct this applet. `terminal event-manager bypass` lets the matched commands run:

```text
N9K-1# terminal event-manager bypass
N9K-1# configure terminal
N9K-1(config)# event manager applet CONFIG-LOG
N9K-1(config-applet)# action 2.0 event-default
```

> **Exam trap.** The same missing line can be the *intention*. An applet that must forbid `write erase` has no `event-default`, and it is correct. Read the requirement before you "repair" it.

<!-- section: eem-no-effect | objectives: 4.1.1 -->
## EEM: nothing happens, or not what you expect

`show event manager history events` tells whether the event occurred. If it did, look at the action.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| `event timer` or `event none` cannot be used | `feature evmed` is absent | These event detectors need it | `feature evmed` |
| A CLI event never matches | The expression has a shortened keyword | Keywords must be fully expanded; only `*` replaces arguments | Write the full command |
| Your actions run, but those of the system policy run too | No `override` in the applet | A user policy runs **in addition** to the system policy | `event manager applet NAME override __policy` |
| After an override, a system policy never reacts | Override without event statement | It replaces **all** the events of the policy | Add the event statement |
| An override does nothing and reports nothing | Event statement without action | Documented behaviour: no action, no failure message | Add the actions, or `action 1.0 policy-default` |
| Two overrides, one works | Same system policy, same event | From 10.4(3)F, only the last policy runs | Merge them |
| The end of a long applet never runs | Action list above 1024 characters | EEM processes no more than that | Second applet, same event |
| An applet with `collect` fails | It is not the first action | It must be the first | Reorder |
| Some events of a burst are not handled | Many triggers in one second | At most 10 triggers per second from one client | Use a count and a period |
| `event-default` has no effect with several events | The events have a `tag` | No default action with tagged events | One applet per event |

Worked case. Ethernet1/7 flaps about three times a minute, and the system policy for flapping links does not react:

```text
N9K-1# show event manager policy-state __ethpm_link_flap
Policy __ethpm_link_flap
  Cfg count : 5
  Cfg time interval : 10.000000 (seconds)
    Hash default, Count 0
```

On this switch, the threshold is five flaps in ten seconds. Three flaps in sixty seconds never reach it: nothing is broken. The fix is an override with its own event **and** an action:

```text
event manager applet SLOW-FLAP override __ethpm_link_flap
  event policy-default count 3 time 60
  action 1.0 syslog priority warnings msg "Slow link flap"
  action 2.0 policy-default
```

Without `policy-default`, the applet would only write the message, and the action of the system policy would be lost.

> **Exam tip.** Actions of one applet share their context: `action 1 cli conf t`, `action 2 cli int et1/1`, `action 3 cli no shut` is a sequence of the [EEM guide](https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-eem.html). Separate `cli()` calls in Python do not (chapter 42).

<!-- section: scheduler | objectives: 4.1.2 -->
## Scheduler: the job did not run, or it ran and failed

**Normal state.** `feature scheduler` is enabled (it is off by default). A **job** holds commands, a **schedule** links jobs to a time, and each run leaves an entry in the log file. So the first question is: is there an entry?

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Never runs, no log entry | The schedule has a job but no `time` | There is **no default timetable** | Add `time daily 01:00`, for example |
| Refused for a user known only on the TACACS+ server | The user is remote | The scheduler needs a stored password, which it checks with the AAA server before the job | `scheduler aaa-authentication password …` |
| The job must be corrected and the lines cannot be removed | | A defined job **cannot be modified** | Delete it, create it again |
| Every second run is missing | The run lasts longer than the interval | No run starts before the previous one ends; the next starts at the next **scheduled time** | Longer interval |
| Runs at an unexpected time | `time daily 55` | A missing part takes the current time; day 1 = Sunday; day 29, 30 or 31 = last day of the month | Write the full time |
| Commands of a feature fail in a job | The feature is disabled | It must be enabled before | Enable it first |
| The log stops in the middle of an output | Log file size: 16 KB by default | The output is truncated | `scheduler logfile size`, up to 1024 KB |
| The switch reloads again and again | `reload` in a job | Boot loop | No interactive or disruptive command in a job |

Worked case. The TFTP server has received no backup since the job was created, two days ago:

```text
N9K-1# show scheduler schedule name daily
Schedule Name       : daily
User Name           : admin
Schedule Type       : Run every day at 1 Hrs 00 Mins
Last Execution Time : Wed Dec 23 01:00:00 2026
Last Completion Time: Wed Dec 23 01:00:01 2026
Execution count     : 2
     Job Name            Last Execution Status
back-cfg                          Failed (1)

N9K-1# show scheduler logfile
Job Name       : back-cfg                   Job Status: Failed (1)
Schedule Name  : daily                      User Name : admin
Completion time: Wed Dec 23 01:00:01 2026
------------------------------- Job Output -------------------------------
`copy running-config bootflash:/N9K-1-cfg`
`copy bootflash:/N9K1-cfg tftp://192.0.2.10/ vrf management`
copy: cannot access file '/bootflash/N9K1-cfg'
```

- The execution count excludes the feature, the timetable and the user: the job did run.
- The error is local. `/bootflash/N9K1-cfg` does not exist, because the first line wrote `N9K-1-cfg`.
- Fix: delete the job and create it again with the right file name, then check the schedule.

Only `show scheduler logfile` shows the *reason* ([scheduler guide](https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-the-scheduler-10x.html)).

> **Exam trap.** A command that works when you type it can fail in a job, because a job cannot answer a question. Use a non-interactive form.

<!-- section: bash | objectives: 4.2.1 -->
## Bash: access, privileges and what disappears

**Normal state.** `feature bash-shell` is enabled, and a user with the **network-admin** or **dev-ops** role opens the shell with `run bash`.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| `run bash` is refused | The feature is disabled in `show feature`, or the user has another role | One of the two conditions is missing | Enable the feature, or change the role |
| A user lands in Bash at login, although the feature is off | `username … shelltype bash` | This account does not need the feature | Normal; `vsh` returns to the NX-OS CLI |
| The session hangs after an attempt to become root | `sudo su -` was typed | Documented: the system hangs | Use `sudo su root` |
| That same shell-type user cannot configure with `vsh -c` | Not root | These users must be root for configuration commands | `sudo bash -c 'vsh -c "…"'` |
| A patch RPM is gone after a reload | Activated with `--nocommit` | Only a **committed** patch survives | Install again with `--commit` |
| Errors in a Cisco Python script that works in the CLI | Started from Bash | The Cisco modules must not be used from Bash | Run it from the NX-OS CLI |

Worked case. NX-API, NETCONF and RESTCONF stopped working **together** on one switch. Three services, so one common cause above them. `show system security consent-token` shows that the **consent token** is active: shell access now needs a challenge from Cisco TAC, and the three interfaces are refused with an error that says so. The `no` form of the command does not remove it. Only `write erase` and a reload do ([Bash guide](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-bash.html)).

<!-- section: guest-shell | objectives: 4.2.1 -->
## Guest shell: state, version, resources and VRF

**Normal state.** `show virtual-service list` shows `guestshell+` as **Activated**. The container has its own files and packages, separate from NX-OS.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| No guest shell on a small switch | 4 GB of RAM | Not enabled automatically | `guestshell enable` |
| Still absent after a reload | It was disabled or destroyed | Both states persist | `guestshell enable` |
| A new memory or disk limit is not applied | `guestshell resize`, no restart | Applied at the next start of the container | `guestshell reboot` |
| No space to install a package | 200 MB of storage by default | Root file system too small | `guestshell resize rootfs`, reboot |
| Names are not resolved | `/etc/resolv.conf` | The file does not match the DNS settings of NX-OS | Correct it |
| An interface cannot be shut from the container | | It can read the network state, not change it | `dohost` sends the command to NX-OS |
| `dohost` is refused | The role of the user, or too many NX-API connections | The command runs with the role of the user (root or admin from 9.3(8)) | Right account, fewer sessions |
| A daemon is stopped after a reload | It was started, never enabled | | `systemctl enable` |
| Files are missing after a supervisor switchover | | No automatic replication | `guestshell sync` beforehand |
| `run guestshell` cannot connect | State Activated | `sshd` stopped in the container | `guestshell reboot` |
| A Python 2 script fails | Guest Shell 4.x | No Python 2 | Port it to Python 3 |
| A route leaked from another VRF is missing | `show ip route` has it | Shared routes are not copied to the container | Use the VRF that owns the route |

Worked case. A script needs Python 3.9. The switch now runs NX-OS 10.6(2), whose default package is Guest Shell 4.x with Python 3.9, and the script still finds Python 3.6:

```text
N9K-1# show guestshell detail
State                 : Activated
  Package information
    Name                : guestshell.ova
    Application
      Name              : GuestShell
      Installed version : 3.0(0.0)
```

The **installed version** is old. An upgrade of NX-OS never upgrades an existing guest shell. `guestshell upgrade` does it, as a destroy followed by an enable: packages, files and resize values are lost. Copy your work to `/bootflash` first, then resize again.

Second case. In the container, `ping 192.0.2.53` gets no answer, and `chvrf management ping 192.0.2.53` does. The second test excludes the server and the route: the first command ran in another VRF, and each VRF is a network namespace. Put `chvrf management` before the program, package installation included ([Guest Shell guide](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-guest-shell.html)).

> **Exam trap.** Of `guestshell reboot`, `upgrade` and `destroy`, only `reboot` keeps your files.

<!-- section: key-points -->
## Key points

- A command matched by `event cli` runs only with `event-default`; `terminal event-manager bypass` gets you out of a blocked configuration mode.
- `feature evmed` for timers and `event none`; `override` to replace a system policy, with an event **and** an action.
- `policy-state` shows the threshold: compare it with the real rate.
- Scheduler: no log entry means no time or no feature; an entry with `Failed (1)` means that the job ran: read its output. Jobs are recreated, never edited.
- Bash: feature and role, `sudo su root`, committed patches. NX-API, NETCONF and RESTCONF down together: consent token.
- Guest shell: state, installed version, resources, then VRF. NX-OS upgrades do not touch it; `guestshell upgrade` erases it.
