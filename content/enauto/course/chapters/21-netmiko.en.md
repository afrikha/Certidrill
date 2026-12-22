Netmiko is a Python library that drives the **CLI** of network devices over SSH. It logs in, disables paging, detects the prompt, sends commands and returns text. Topic 2.1 asks you to construct a solution that manages and monitors configurations with it. Questions show a script and ask which method or argument is missing, why it raises `ReadTimeout`, what it prints, or why the change is lost after a reload. This chapter uses the Netmiko 4.x behaviour on IOS XE. When the device offers NETCONF or RESTCONF, chapters 22 and 23 cover the model-driven alternative.

<!-- section: connection | objectives: 2.1.1 -->
## Opening a connection

`ConnectHandler` receives the device parameters and returns a connection object. Its `device_type` selects the class that knows the platform:

```python
import os

from netmiko import ConnectHandler

r1 = {
    "device_type": "cisco_xe",
    "host": "192.0.2.11",
    "username": os.environ["NET_USER"],
    "password": os.environ["NET_PASSWORD"],
    "secret": os.environ["NET_ENABLE"],
}

with ConnectHandler(**r1) as conn:
    print(conn.find_prompt())
    conn.enable()
    print(conn.send_command("show ip interface brief"))
```

If the user logs in at privilege level 1, `find_prompt()` returns `R1>`. `enable()` then sends the `secret`, and the prompt becomes `R1#`. The `with` block calls `disconnect()` at the end, even after an exception.

| Argument | Default | Role |
| --- | --- | --- |
| `device_type` | Required | `cisco_xe` or `cisco_ios` for IOS XE (same class), `cisco_nxos`, `cisco_xr`; `_telnet` suffix for Telnet; `autodetect` only with `SSHDetect` |
| `host` (or `ip`) | | Address or name |
| `port` | 22 for SSH | TCP port |
| `secret` | Empty | Enable password, used by `enable()` |
| `use_keys`, `key_file` | `False`, none | SSH key authentication |
| `conn_timeout` | 10 seconds | TCP connection timeout |
| `read_timeout_override` | None | Replaces the `read_timeout` of every read, in show commands and in `send_config_set`, even when the call gives its own value |
| `session_log` | None | File that records the session, for debugging |
| `ssh_strict`, `system_host_keys` | `False`, `False` | Reject unknown host keys; load the user's `known_hosts` |

At login on IOS XE, Netmiko sends `terminal width 511` and `terminal length 0`, so you never handle `--More--`.

When the platform is unknown, `SSHDetect` tests it first:

```python
from netmiko import ConnectHandler, SSHDetect

guesser = SSHDetect(**{**r1, "device_type": "autodetect"})
r1["device_type"] = guesser.autodetect()
conn = ConnectHandler(**r1)
```

> **Exam trap.** An invalid `device_type` such as `iosxe` or `cisco-ios` raises `ValueError` before any connection. And by default Netmiko **accepts unknown host keys**: a requirement to detect an impostor device needs `ssh_strict=True` with `system_host_keys=True`.

<!-- section: show-commands | objectives: 2.1.1 -->
## Reading the state of a device

| Method | Stops reading when | Defaults | Use it for |
| --- | --- | --- | --- |
| `send_command` | It sees the device prompt, or `expect_string` | `read_timeout=10` | Show commands: the normal choice |
| `send_command_timing` | No new data arrives for `last_read` seconds | `last_read=2.0`, `read_timeout=120` | Output with no predictable end |
| `send_multiline` | Each step has its own pattern | | Dialogs with several prompts |

`send_command` returns a string, without the command echo and the prompt (`strip_command` and `strip_prompt` are `True`). A command that needs more than 10 seconds raises **`ReadTimeout`**, and the fix is a longer timer:

```python
config = conn.send_command("show running-config", read_timeout=60)
```

The older arguments `delay_factor` and `max_loops` are deprecated in Netmiko 4.x in favour of `read_timeout`.

Text is hard to test, so Netmiko can parse it. With `use_textfsm=True`, it applies the matching template of the `ntc-templates` package and returns a **list of dictionaries**:

```python
rows = conn.send_command("show ip interface brief", use_textfsm=True)
down = [r["interface"] for r in rows if r["status"] != "up"]
```

```json
[
  {
    "interface": "GigabitEthernet1",
    "ip_address": "192.0.2.11",
    "status": "up",
    "proto": "up"
  },
  {
    "interface": "GigabitEthernet2",
    "ip_address": "unassigned",
    "status": "administratively down",
    "proto": "down"
  }
]
```

`use_genie=True` uses the pyATS/Genie parsers instead, and `use_ttp=True` a TTP template that you supply.

> **Exam trap.** If no template matches the command, `use_textfsm=True` silently returns the raw **string**. The loop above then fails with `TypeError: string indices must be integers`. Test `isinstance(rows, list)`, or pass `raise_parsing_error=True` to get an exception from Netmiko itself.

<!-- section: configuration | objectives: 2.1.1 -->
## Sending configuration

`send_config_set` takes a list of commands. It enters configuration mode, sends them one by one, leaves configuration mode and returns the whole dialog:

```python
commands = [
    "interface GigabitEthernet2",
    "description Uplink to R2",
    "ip address 10.1.12.1 255.255.255.0",
    "no shutdown",
]
print(conn.send_config_set(commands))
conn.save_config()
```

```text
configure terminal
R1(config)#interface GigabitEthernet2
R1(config-if)#description Uplink to R2
R1(config-if)#ip address 10.1.12.1 255.255.255.0
R1(config-if)#no shutdown
R1(config-if)#end
R1#
```

Don't put `configure terminal` or `end` in the list: Netmiko adds both. The list gives the order, so a subcommand must follow its parent.

| Method or argument | Role |
| --- | --- |
| `send_config_from_file("r1.cfg")` | Same thing, with the lines of a text file |
| `error_pattern=...` | Regular expression; a match raises `ConfigInvalidException` |
| `read_timeout=...` | More time for slow commands (15 seconds if not set) |
| `exit_config_mode=False` | Stay in configuration mode after the last command |
| `enter_config_mode=False` | Don't send `configure terminal` |
| `save_config()` | Sends `write mem` on IOS XE |
| `commit()` | For platforms with a commit, such as IOS XR; **`AttributeError` on IOS XE** |

> **Exam trap.** `send_config_set` changes only the running configuration. If a script works and the change disappears after a reload, `save_config()` is missing. `commit()` isn't the answer on IOS XE.

<!-- section: config-errors | objectives: 2.1.1 -->
## Detecting a rejected command

By default, Netmiko doesn't look for errors. If a line contains a typing error, IOS XE prints `% Invalid input detected`, and the script goes on as if nothing had happened. `error_pattern` changes that:

```python
from netmiko import ConfigInvalidException

IOS_ERRORS = r"% (Invalid|Incomplete|Ambiguous)"

try:
    conn.send_config_set(commands, error_pattern=IOS_ERRORS)
except ConfigInvalidException as exc:
    print(f"Rejected: {exc}")
    conn.exit_config_mode()
else:
    conn.save_config()
```

The exception stops the script at the bad line. What was sent **before** it is already in the running configuration, because the CLI has no transaction and Netmiko has no rollback. The session is also still in configuration mode, which is why the handler calls `exit_config_mode()`. Two answers follow for design questions:

- To check before saving, call `save_config()` only after verification. A reload then restores the previous configuration.
- For an all-or-nothing change or an automatic rollback, use NETCONF with the candidate datastore, not Netmiko.

<!-- section: interactive | objectives: 2.1.1 -->
## Commands that ask a question

`send_command` waits for the prompt. A command such as `clear logging` asks for a confirmation instead, so the prompt never comes and the call ends in `ReadTimeout`. Tell Netmiko what to wait for:

```python
conn.send_command("clear logging", expect_string=r"confirm")
conn.send_command("\n", expect_string=r"#")
```

`expect_string` is a regular expression, so escape special characters: `r"\[confirm\]"`, not `"[confirm]"`, which matches any single letter of the word. `send_multiline` expresses the same dialog in one call, as pairs of command and expected text:

```python
conn.send_multiline([["clear logging", r"confirm"], ["\n", r"#"]])
```

| Symptom | Cause | Fix |
| --- | --- | --- |
| `ReadTimeout`, and the log ends with a question | Interactive command | `expect_string`, then send the answer |
| `ReadTimeout`, and the output is still arriving | Slow or long command | Higher `read_timeout` |
| `ReadTimeout` after a command that changes the prompt | Netmiko waits for the old prompt | `expect_string` with the new prompt |
| `% Invalid input` on a show command that exists | Not in privileged mode | `secret`, then `enable()` |

> **Exam tip.** `ReadTimeout` always means "pattern not detected in time". Decide first whether the pattern was wrong or the time was short. Raising `read_timeout` on a command that waits for a confirmation only makes the script fail later.

<!-- section: complete-solution | objectives: 2.1.1 -->
## A complete solution: check, change, verify, save

This script makes sure that every router has the two approved NTP servers. It reads the configuration first and sends only the missing lines, so running it twice changes nothing the second time:

```python
import os
from concurrent.futures import ThreadPoolExecutor

from netmiko import (
    ConfigInvalidException,
    ConnectHandler,
    NetmikoAuthenticationException,
    NetmikoTimeoutException,
    ReadTimeout,
)

HOSTS = ["192.0.2.11", "192.0.2.12"]
WANTED = ["ntp server 198.51.100.10", "ntp server 198.51.100.11"]
SHOW = "show running-config | include ^ntp server"


def missing_lines(conn):
    present = conn.send_command(SHOW, read_timeout=60).splitlines()
    present = [line.strip() for line in present]
    return [line for line in WANTED if line not in present]


def enforce_ntp(host):
    device = {
        "device_type": "cisco_xe",
        "host": host,
        "username": os.environ["NET_USER"],
        "password": os.environ["NET_PASSWORD"],
        "secret": os.environ["NET_ENABLE"],
    }
    try:
        with ConnectHandler(**device) as conn:
            conn.enable()
            todo = missing_lines(conn)
            if not todo:
                return host, "compliant"
            conn.send_config_set(todo, error_pattern=r"% (Invalid|Incomplete|Ambiguous)")
            if missing_lines(conn):
                return host, "verification failed, not saved"
            conn.save_config()
            return host, "changed and saved"
    except NetmikoAuthenticationException:
        return host, "authentication failed"
    except NetmikoTimeoutException:
        return host, "unreachable"
    except ConfigInvalidException as exc:
        return host, f"rejected: {exc}"
    except ReadTimeout:
        return host, "no answer in time"
    except ValueError:
        return host, "enable failed"


with ThreadPoolExecutor(max_workers=10) as pool:
    for host, result in pool.map(enforce_ntp, HOSTS):
        print(f"{host}: {result}")
```

| Exception | Raised when |
| --- | --- |
| `NetmikoAuthenticationException` | Wrong username, password or key |
| `NetmikoTimeoutException` | The SSH connection fails: address, port, firewall, name resolution, or a host key refused by `ssh_strict` |
| `ReadTimeout` | Connected, but the expected pattern didn't arrive |
| `ConfigInvalidException` | `error_pattern` matched |
| `ValueError` | Unsupported `device_type`, or `enable()` failed |

The design choices are what the exam asks about:

- **Idempotence is your job.** Netmiko sends what you give it. Ansible resource modules compare states for you; here the script compares.
- **One connection per thread.** SSH spends most of its time waiting, so threads shorten a run over many devices. Don't share one connection between threads.
- **One failing device must not stop the others**, hence the exceptions caught inside the function.

<!-- section: monitoring | objectives: 2.1.1 -->
## Backing up and detecting drift

Monitoring a configuration means comparing it with a reference. Save the running configuration, then compare it at each run with the standard `difflib` module:

```python
import difflib
from pathlib import Path

golden = Path("golden/r1.cfg").read_text(encoding="utf-8").splitlines()
current = conn.send_command("show running-config", read_timeout=60).splitlines()
for line in difflib.unified_diff(golden, current, "golden", "running", lineterm=""):
    print(line)
```

Lines that start with `+` exist only on the device; lines that start with `-` are missing from it. Some lines change without any drift, such as the "Last configuration change" comment, so filter them out first.

To copy a file, such as a configuration or a small image, `file_transfer` uses SCP. The SCP server must be enabled on the device (`ip scp server enable`). It compares MD5 hashes, and returns `file_exists`, `file_transferred` and `file_verified`:

```python
from netmiko import file_transfer

result = file_transfer(conn, source_file="acl.cfg", dest_file="acl.cfg", file_system="flash:")
```

By default, it doesn't overwrite a different file with the same name: it raises `ValueError` unless `overwrite_file=True`.

> **Exam trap.** Netmiko and NETCONF both use SSH, but not the same service. Netmiko needs the CLI on port 22 and works without `netconf-yang`. It returns text, not YANG data. A script that must read a leaf by its XPath, or edit the candidate datastore, needs `ncclient`.

<!-- section: key-points -->
## Key points

- `ConnectHandler(**device)` with a valid `device_type` (`cisco_xe` or `cisco_ios`); `secret` plus `enable()` for privileged mode; `with` closes the session.
- `send_command`: one EXEC command, waits for the prompt, `read_timeout` of 10 seconds. `send_command_timing`: waits for silence.
- `expect_string` (a regular expression) for commands that ask a question; higher `read_timeout` for slow ones.
- `send_config_set` enters and leaves configuration mode; it returns the dialog and ignores errors unless you give `error_pattern`.
- `save_config()` writes the startup configuration; `commit()` doesn't exist on IOS XE.
- `use_textfsm=True` gives a list of dictionaries, or the raw string if no template matches.
- No rollback and no idempotence: read first, send the difference, verify, then save.
