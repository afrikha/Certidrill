A script that runs inside the switch sees the switch the way an operator does: it types commands, reads their output and is limited by the same role. This makes on-box Python the right tool for a local check or a short repetitive change, and the language of the POAP scripts of chapter 32. This chapter covers the `cli` module and its three functions, how to turn structured output into decisions, where scripts live and how they start, the VRF that sockets use, and what a non-administrator may do. It follows the Python API chapter of the Cisco Nexus 9000 Series NX-OS Programmability Guide, Release 10.6(x).

<!-- section: interpreter | objectives: 3.3.2 -->
## The interpreter and its modules

Three places can run Python on a Nexus 9000, and they are not equivalent:

| Where | How to start it | What it is for |
| --- | --- | --- |
| NX-OS CLI (VSH) | `python3` | The `cli` functions and the Cisco modules: the subject of this chapter |
| Bash shell | `run bash`, then Python | Linux tasks. The guide says not to import the Cisco Python modules there |
| Guest Shell | `guestshell`, then Python | An isolated Linux container for third-party packages |

Use `python3` for new scripts. Python 2.7 is end of support, and old examples that use `print x` without parentheses or `import urllib2` fail under Python 3.

Three modules matter:

| Import | Gives |
| --- | --- |
| `from cli import *` | `cli()`, `clid()`, `clip()` |
| `from nxos import *` | `py_syslog(priority, message)`, used by Cisco's own example to write a syslog message |
| `import cisco` | Objects for switch features: `cisco.interface`, `cisco.vlan`, `cisco.vrf`, `cisco.acl`, `cisco.bgp`, `cisco.ospf`... |

`help(cisco)` lists the package contents, and `help(cisco.interface)` the properties of one module.

> **Exam trap.** The functions are not built in. A script that calls `cli("show version")` without `from cli import *` stops with a `NameError`, whatever the role of the user.

<!-- section: cli-functions | objectives: 3.3.2 -->
## cli, clid and clip

The three functions run the same commands. What differs is what comes back.

| Function | Returns | Use it to |
| --- | --- | --- |
| `cli("command")` | The raw text, as a string with its control characters | Send configuration, search in text |
| `clid("command")` | A string that contains **JSON**, for commands that support XML output; an exception for the others | Read values |
| `clip("command")` | Nothing: the output goes directly to stdout | Show the result to a person |

```text
N9K-1# python3
>>> from cli import *
>>> import json
>>> brief = json.loads(clid('show interface brief'))
>>> for row in brief['TABLE_interface']['ROW_interface']:
...     if row['state'] == 'up':
...         print(row['interface'])
...
mgmt0
loopback1
```

Two mistakes come from the return values:

- `clid()` returns a **string**, not a dictionary. `clid('show version')['host_name']` fails; `json.loads(clid('show version'))['host_name']` works.
- `clip()` returns nothing, so `text = clip('show clock')` prints the clock and leaves `None` in `text`.

> **Exam tip.** Match the need to the letter: **d** for data, **p** for print, no suffix for the plain string.

<!-- section: state-between-calls | objectives: 3.3.2 -->
## Commands do not share a mode between calls

Each call is independent: the configuration mode reached by one call is gone at the next. The guide's own counterexample is this pair, whose second line fails:

```python
cli("conf t")
cli("interface eth4/1")
```

Put the whole sequence in one call and separate the commands with ` ; ` (a space on each side). A script usually builds the list first and joins it:

```python
#!/isan/bin/python3
from cli import *

commands = ["configure terminal"]
for number in range(101, 104):
    commands += [
        "interface loopback %d" % number,
        "description built by loopbacks.py",
        "ip address 10.0.0.%d/32" % number,
    ]
cli(" ; ".join(commands))
```

The string sent to the switch begins `configure terminal ; interface loopback 101 ; description built by loopbacks.py ; ip address 10.0.0.101/32 ; interface loopback 102`. One `configure terminal` is enough, because everything stays in the same call.

The change goes to the running configuration, as with typed commands. Add `cli("copy running-config startup-config")` if it must survive a reload.

<!-- section: structured-output | objectives: 3.3.2 -->
## Turning structured output into a decision

NX-OS structured output names repeated data `TABLE_<name>`, which contains `ROW_<name>`. Three properties break scripts that worked in the lab:

| Property | Consequence | Defence |
| --- | --- | --- |
| Several rows form a list, but a single row can come back as a plain object | `for row in ...` then walks through the **keys** of the object, not the rows | Convert a dictionary to a one-element list |
| Standard JSON output carries numbers as strings (`"mask_len": "8"`) | `"9"` is greater than `"10"` | Convert with `int()` before comparing or subtracting |
| A key can be absent | `KeyError` | `dict.get()` with a default |

This script checks the interfaces named on its command line, prints and logs those that are not up, and returns a status that a caller can test:

```python
#!/isan/bin/python3
"""Usage: port_check.py INTERFACE [INTERFACE ...]"""
import json
import sys
from cli import *
from nxos import *


def rows(data, table):
    found = data.get("TABLE_" + table, {}).get("ROW_" + table, [])
    return found if isinstance(found, list) else [found]


wanted = sys.argv[1:]
if not wanted:
    print(__doc__)
    sys.exit(2)

brief = json.loads(clid("show interface brief"))
state = {row["interface"]: row["state"] for row in rows(brief, "interface")}

down = [name for name in wanted if state.get(name) != "up"]
for name in down:
    message = "%s is %s" % (name, state.get(name, "not found"))
    print(message)
    py_syslog(1, message)
sys.exit(1 if down else 0)
```

With Ethernet1/1 up, Ethernet1/2 down and no Ethernet1/9 in the output, the arguments `Ethernet1/1 Ethernet1/2 Ethernet1/9` print:

```text
Ethernet1/2 is down
Ethernet1/9 is not found
```

The names must be written as the output writes them: `eth1/1` would be reported as not found.

Interface counters show both kinds of nesting. Cisco's `deltaCounters.py` example reads `clid('show interface ' + ifName + ' counters')`, then `TABLE_rx_counters`, `ROW_rx_counters`: index 0 holds `eth_inucast`, and index 1 holds `eth_inmcast` and `eth_inbcast`. Before writing a parser, print the keys of the real output on the target release.

When a command has no structured form, `clid()` raises an exception. Either catch it and fall back to `cli()` with text parsing, or choose another command.

<!-- section: storage-execution | objectives: 3.3.2 -->
## Storing and starting scripts

A script that is not typed interactively must be stored in **bootflash** or **volatile**. Bootflash survives a reload.

| Start | Path | Notes |
| --- | --- | --- |
| `python bootflash:scripts/port_check.py mgmt0` | Written in full | Up to **32** arguments, read from `sys.argv` |
| `source port_check.py mgmt0` | Relative to **`bootflash:scripts`** | Can also follow a pipe |

```text
N9K-1# python bootflash:scripts/deltaCounters.py mgmt0 1 5
N9K-1# show running-config | source sys/cgrep policy-map
```

The first line passes three arguments: the interface, the delay and the count. A script in a subdirectory of `bootflash:scripts` is started with this subdirectory in its name, as in `source sys/cgrep`. In the second line, `source` receives the output of the `show` command, and the script `sys/cgrep` filters it with `policy-map` as argument.

`sys.argv[0]` is the script name, so the first argument is `sys.argv[1]`. Arguments are strings: the example converts the delay with `float()` and the count with `int()`.

A script can also start without an operator. The NX-OS scheduler runs a job at given times:

```text
N9K-1(config)# feature scheduler
N9K-1(config)# scheduler job name portcheck
N9K-1(config-job)# python bootflash:///scripts/port_check.py mgmt0
N9K-1(config-job)# exit
N9K-1(config)# scheduler schedule name every4min
N9K-1(config-schedule)# job name portcheck
N9K-1(config-schedule)# time start now repeat 0:0:4
```

The repeat value reads days:hours:minutes, so this job runs every four minutes. The arguments of the script are part of the `python` line of the job. `show scheduler schedule` gives the last execution status of each job. An unattended script has nobody to read `print()`: write to syslog, as `port_check.py` does.

> **Exam trap.** `source` has a default directory, `bootflash:scripts`; the `python` command examples give the location. A script copied to `bootflash:` itself is not in the default directory of `source`.

<!-- section: vrf-context | objectives: 3.3.2 -->
## VRF context of sockets

A Python library that opens a connection (`urllib.request`, `socket`) uses the VRF of the script's context. If the server is reachable only through mgmt0, select the management VRF first:

```python
from urllib.request import urlopen
from cisco.vrf import *

set_global_vrf('management')
page = urlopen('http://192.0.2.50:8000/welcome.html')
print(page.read().decode())
```

`set_global_vrf()` applies to the sockets opened **after** the call. Placed after `urlopen()`, it does not repair the connection that already failed.

NX-OS commands do not need it. A command sent through `cli()` takes its own keyword, for example a `copy` command that ends with `vrf management`.

| Symptom | Cause | Correction |
| --- | --- | --- |
| `ping 192.0.2.50 vrf management` works, the script times out | Sockets opened in another VRF | `set_global_vrf('management')` before the connection |
| A `copy` sent with `cli()` cannot reach the server | No VRF in the command | Add `vrf management` to the command |

<!-- section: privileges | objectives: 3.3.2 -->
## Privileges

Python takes the identity of the logged-in user and passes it to every subprocess. A script therefore never gives its user more rights than the CLI does.

| User | Category | Effect |
| --- | --- | --- |
| Role `network-admin` or `dev-ops` | Privileged | Can start shell commands with `os.system()` and write files such as `/tmp/test` |
| Python granted through a custom role | Non-privileged | Limited access to the file system, the Guest Shell and Bash commands |

The guide shows both sides. For the privileged user, `os.system('whoami')` prints `admin`. For the user `pyuser`, who has the roles `network-operator` and `python-role`, the same lines are refused:

```text
>>> os.system('whoami')
system(whoami): rejected!
-1
>>> f=open('/tmp/test','w')
PermissionError: [Errno 13] Permission denied: '/tmp/test'
>>> cli('show clock')
'11:18:47.482 AM UTC Sun May 08 2011\n'
>>> cli('configure terminal ; vrf context myvrf2')
errors.cmd_exec_error: '% Permission denied for the role\n\nCmd exec error.\n'
```

Read the four results separately. The first two are limits of the **environment** given to non-privileged users. The last two are ordinary **RBAC**: the role allows `show clock` and refuses the configuration command. Neither is a syntax error, and changing the code does not help: change the role or the user.

> **Exam trap.** A script that works for `admin` and raises `cmd_exec_error` for an operator is not broken. The commands inside `cli()` are authorized for the user who runs the script, not for the user who wrote it.

<!-- section: key-points -->
## Key points

- Use `python3` in the NX-OS CLI; do not import the Cisco modules from Bash.
- `cli()` returns raw text, `clid()` a JSON string to pass to `json.loads()`, `clip()` prints and returns nothing. `clid()` raises an exception when a command has no structured output.
- Calls do not share a mode: chain the commands of one change with ` ; ` in a single call.
- Handle a single `ROW_` object, numbers stored as strings and missing keys.
- Scripts live in bootflash or volatile, take up to 32 arguments, and `source` searches `bootflash:scripts`.
- `set_global_vrf()` comes before the connection. RBAC applies to every command, and only `network-admin` and `dev-ops` users are privileged.
