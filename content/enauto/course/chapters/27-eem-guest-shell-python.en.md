On-box automation runs on the device itself: it reacts in seconds, and it keeps working when the management network is down. IOS XE offers three tools. The **Embedded Event Manager (EEM)** detects events and runs actions, **Guest Shell** is a Linux container on the device, and **on-box Python** reaches IOS from that container through the `cli` module. Topic 2.7 asks you to construct solutions with them, so expect incomplete applets and scripts: find the missing line, or predict what happens. The chapter applies to IOS XE 17.18.x.

<!-- section: applet-structure | objectives: 2.7.1 -->
## An EEM applet, line by line

An applet has a name, an event and actions. This one restores an uplink that somebody shut down, and records the interface state:

```text
event manager environment _uplink GigabitEthernet1/0/1
!
event manager applet UPLINK-GUARD authorization bypass
 event syslog pattern "Interface GigabitEthernet1/0/1, changed state to administratively down" ratelimit 60 maxrun 60
 action 010 cli command "enable"
 action 020 cli command "configure terminal"
 action 030 cli command "interface $_uplink"
 action 040 cli command "no shutdown"
 action 050 cli command "end"
 action 060 wait 10
 action 070 cli command "show interfaces $_uplink | include line protocol"
 action 080 regexp "line protocol is up" "$_cli_result"
 action 090 if $_regexp_result eq "1"
 action 100  syslog priority notifications msg "UPLINK-GUARD: $_uplink restored"
 action 110 else
 action 120  syslog priority errors msg "UPLINK-GUARD: $_uplink still down"
 action 130 end
```

| Element | Rule |
| --- | --- |
| Labels | Sorted as **strings**, not as numbers: `10` runs before `9`. Pad them (`010`, `020`) |
| First CLI action | `enable`: the EEM session starts in user EXEC |
| `$_cli_result` | Output of the **last** CLI command only |
| `$_regexp_result` | `1` if the last `regexp` matched, else `0` |
| `maxrun` | Maximum run time in seconds, default **20**. A policy that exceeds it is stopped |
| `ratelimit` | Limits how often a repeated event triggers the policy, in seconds |
| `authorization bypass` | Skips AAA command authorization. The alternative is `event manager session cli username NAME`, whose user must be authorized for the commands |
| Registration | The applet becomes active when you **exit** applet configuration mode. An applet without an event is not registered |

Some commands ask for a confirmation. Give the expected prompt with `pattern`, then send the answer as the next action:

```text
 action 040 cli command "clear counters GigabitEthernet1/0/1" pattern "confirm"
 action 050 cli command "y"
```

If the pattern never appears, the applet waits until `maxrun` expires. Long output causes the same symptom when the session pauses at `--More--`: send `terminal length 0` first.

> **Exam trap.** An applet that works in the lab and does nothing in production, with "command authorization failed" in the debug output, is an AAA problem. Add `authorization bypass` or a session user; changing the event does not help.

<!-- section: events | objectives: 2.7.1 -->
## Choosing and combining events

| Need | Event line |
| --- | --- |
| React to a log message | `event syslog pattern "..."` |
| Every 5 minutes | `event timer watchdog time 300` |
| At a fixed time | `event timer cron cron-entry "0 2 * * *"` |
| Once, after a delay | `event timer countdown time 60` |
| A tracked object changes state | `event track 10 state down` |
| A user types a command | `event cli pattern "..." sync yes` or `sync no skip yes` |
| Manual start | `event none`, then `event manager run NAME` |

With `event cli`, the command waits for the policy when `sync yes` is set, and it then runs only if the applet sets `_exit_status` to 1. With `sync no`, `skip yes` prevents the command and `skip no` lets it run.

`event none` accepts up to 15 parameters: `event manager run CHECK Vlan10` puts `Vlan10` in `$_none_arg1`, and the count in `$_none_argc`.

An applet holds one event, unless each event has a tag and a `trigger` block correlates them:

```text
event manager applet TWO-SIGNALS
 event tag ospf syslog pattern "OSPF-5-ADJCHG.*to DOWN"
 event tag link track 10 state down
 trigger occurs 1 period 60
  correlate event ospf and event link
 action 010 syslog msg "Link loss and OSPF loss within 60 s"
```

> **Exam trap.** EEM does not filter out the messages written by `action syslog`. A pattern as loose as `"GigabitEthernet1/0/1"` would match the text that UPLINK-GUARD itself logs, and the applet would trigger itself again.

Loops exist too: `action 020 foreach _intf "Gi1/0/1 Gi1/0/2"` runs the actions up to its `end` once per word, and `while` repeats on a condition. Beyond that, move the logic to Python.

<!-- section: guest-shell | objectives: 2.7.1 -->
## Enabling Guest Shell

Guest Shell is a CentOS-based Linux container managed by **IOx**. It is not enabled by default, and only privilege-15 users reach it. In 17.18.1 it is based on CentOS 9 with **Python 3.9**. The order: IOx, network, container.

```text
SW1(config)# iox
SW1(config)# app-hosting appid guestshell
SW1(config-app-hosting)# app-vnic management guest-interface 0
SW1(config-app-hosting)# end
SW1# guestshell enable
SW1# guestshell run python3 --version
```

| Network option | Where | Configuration |
| --- | --- | --- |
| Management interface | Switches with a management port | `app-vnic management guest-interface 0` |
| VirtualPortGroup | **Routing** platforms | `interface VirtualPortGroup0` with an address, `app-vnic gateway1 virtualportgroup 0 guest-interface 0`, then `guest-ipaddress`; NAT if the subnet is not routed |
| AppGigabitEthernet | Catalyst 9200, 9300 and 9400 (the 9200L has no Guest Shell) | Port in trunk mode, `app-vnic AppGigabitEthernet trunk`, then the VLAN and `guest-ipaddress` |

A script that uses only the `cli` module and local files needs no container network. A script that calls an API or a file server does: configure `app-default-gateway` and `name-server0` under `app-hosting appid guestshell`.

On a router, with a VirtualPortGroup:

```text
interface VirtualPortGroup0
 ip address 192.168.35.1 255.255.255.0
 ip nat inside
!
app-hosting appid guestshell
 app-vnic gateway1 virtualportgroup 0 guest-interface 0
  guest-ipaddress 192.168.35.2 netmask 255.255.255.0
 app-default-gateway 192.168.35.1 guest-interface 0
 name-server0 192.0.2.53
```

| Command | Effect |
| --- | --- |
| `guestshell run bash` | Opens a shell |
| `guestshell run python3 /bootflash/guest-share/x.py` | Runs a script |
| `guestshell disable` | Stops the container and **keeps** its files; the state survives a reload |
| `guestshell destroy` | **Deletes** the container, its packages and its files |

`show iox-service` checks the IOx services, `show app-hosting list` must show `guestshell` in state `RUNNING`. Keep scripts and results in `/bootflash/guest-share`: IOS and the container both see that folder. In a high-availability system it is synchronized to the other member only while it stays at or below 50 MB.

> **Exam trap.** `guestshell enable` that fails on a device where nothing else was configured: the missing line is `iox` in global configuration.

<!-- section: cli-module | objectives: 2.7.1 -->
## The Python cli module

| Function | Runs | Returns |
| --- | --- | --- |
| `execute("show ...")` | One EXEC command | The output as a string |
| `executep("show ...")` | One EXEC command | Nothing: it **prints** |
| `configure([...])` | Configuration lines, already in configuration mode | A list of results, one per line |
| `configurep([...])` | The same | Nothing: it prints success or failure per line |
| `cli("cmd1 ; cmd2")` | EXEC commands; `configure terminal` must be included to configure | The output as a string |
| `clip("cmd1 ; cmd2")` | The same | Nothing: it prints |

`execute` and `configure` raise an exception (`CLISyntaxError`) for a syntax error. Otherwise, `configure` returns one result object per line, with `success`, `command`, `line`, `output` and `notes`: check `success` instead of assuming that every line was accepted.

This script finds access ports that are error-disabled, writes a report, and re-enables them if asked:

```python
#!/usr/bin/env python3
"""Recover error-disabled ports. Usage: recover.py [--fix]"""
import sys
from datetime import datetime, timezone

from cli import configure, execute

REPORT = "/bootflash/guest-share/errdisable.txt"


def errdisabled_ports():
    output = execute("show interfaces status err-disabled")
    return [line.split()[0] for line in output.splitlines()
            if line.startswith(("Gi", "Te", "Tw"))]


def recover(port):
    results = configure([f"interface {port}", "shutdown", "no shutdown"])
    return all(result.success for result in results)


def main():
    fix = "--fix" in sys.argv[1:]
    lines = []
    for port in errdisabled_ports():
        state = "found"
        if fix:
            state = "recovered" if recover(port) else "FAILED"
        lines.append(f"{datetime.now(timezone.utc).isoformat()} {port} {state}")
    with open(REPORT, "a", encoding="utf-8") as report:
        report.writelines(line + "\n" for line in lines)
    print(f"{len(lines)} port(s) processed")


if __name__ == "__main__":
    main()
```

> **Exam trap.** `executep()` and `clip()` print and return nothing useful. `output = executep("show version")` followed by `output.splitlines()` fails, because `output` is `None`. Parse the result of `execute()` or `cli()`.

> **Exam trap.** `configure(["configure terminal", "interface Loopback0"])` is wrong: `configure()` already works in configuration mode. `cli("interface Loopback0")` is wrong the other way round: it starts in EXEC mode.

Call `python3` explicitly: Python 2 scripts (`print "text"`) stop with a syntax error.

<!-- section: eem-python | objectives: 2.7.1 -->
## Connecting EEM and Python

**Method 1: an applet starts a script.** EEM detects the event, and the script does the work with the `cli` module:

```text
event manager applet ERRDISABLE-RECOVERY authorization bypass
 event syslog pattern "PM-4-ERR_DISABLE" ratelimit 300 maxrun 200
 action 010 cli command "enable"
 action 020 cli command "guestshell run python3 /bootflash/guest-share/recover.py --fix"
 action 030 syslog msg "Recovery script: $_cli_result"
```

`enable` is still the first CLI action, and `maxrun` is raised because the script can exceed the default 20 seconds.

**Method 2: a Python policy.** The script itself is registered as an EEM policy. The event is declared in the first line, and the script imports the **`eem`** module:

```text
::cisco::eem::event_register_syslog pattern "PM-4-ERR_DISABLE" maxrun 200
import eem
from cli import execute

output = execute("show interfaces status err-disabled")
with open("/bootflash/guest-share/errdisable.txt", "a") as report:
    report.write(output)
eem.action_syslog("Error-disabled ports recorded", "6", "PYEEM")
```

```text
SW1# mkdir flash:/user_library
SW1(config)# event manager directory user policy flash:/user_library
SW1(config)# event manager policy errdisable.py
```

The file must be in the directory before registration, and its `.py` extension marks it as a Python policy.

| | Applet calls a script | Python policy |
| --- | --- | --- |
| Event defined in | The running configuration | First line of the file |
| Script module | `cli` | `eem`, and `cli` if needed |
| Manual test of the script | Yes, with `guestshell run python3 ...` | No: `eem` works only in a registered policy |
| After a change to the script | Nothing to do | Register the policy again |
| Guest Shell enabled | Required | Required |

> **Exam trap.** `import eem` in a script started with `guestshell run python3` does not work. The `eem` module belongs to registered policies; a standalone script uses `cli`.

<!-- section: verification-choice | objectives: 2.7.1 -->
## Verifying, troubleshooting and choosing

| Check | Command |
| --- | --- |
| Is the policy registered, and with which event? | `show event manager policy registered` |
| Did it run, and how did it end? | `show event manager history events` |
| Is it running now? | `show event manager policy active` |
| What does each CLI action send and receive? | `debug event manager action cli` |
| Stop all policies during maintenance | `event manager scheduler suspend` |

| Symptom | Probable cause |
| --- | --- |
| Not in the registered list | You are still in applet mode, or the event line is missing |
| Registered, never triggered | The pattern does not match the real message; copy it from `show logging` |
| Actions in a strange order | Labels sorted as strings |
| Stops in the middle | `maxrun` exceeded, unanswered prompt, or paged output |
| Script works by hand, not from EEM | AAA authorization, or `maxrun` too short |
| Script reaches no server | No container network, gateway or DNS |

| Requirement | Best tool |
| --- | --- |
| A few commands on a syslog message, a timer or a tracked object | EEM applet |
| Parsing, conditions on data, files, calls to a REST API | Python in Guest Shell |
| The same logic started by an event | EEM with Python |
| The same change on 200 devices | Off-box: Ansible, ncclient or a controller |

> **Exam tip.** Read the constraint in the question. "Must react when the management link is lost" means on-box. "Must be managed centrally from version control" means off-box.

<!-- section: key-points -->
## Key points

- Applet: labels sort as strings, `enable` first, `maxrun` 20 s by default, `authorization bypass` or a session user with AAA, active after you leave applet mode.
- `$_cli_result` holds the last command only; use `pattern` for prompts.
- One event per applet, or `event tag` with `trigger` and `correlate`.
- Guest Shell: `iox`, network, `guestshell enable`. `disable` keeps files, `destroy` deletes them.
- VirtualPortGroup on routers; management or AppGigabitEthernet on switches.
- `execute` and `cli` return text, `executep` and `clip` print; `configure` needs no `configure terminal` and returns results.
- Applet plus script: `cli` module. Registered Python policy: `::cisco::eem::event_register_...` first line, `eem` module, `event manager policy NAME.py`.
