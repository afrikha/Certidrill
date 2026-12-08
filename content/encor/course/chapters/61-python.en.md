Objective 6.1 asks you to **interpret** basic Python: read a short script that talks to a network device or a controller and say what it does, what it prints, or which line is wrong. You are not asked to write large programs, but you must know the data types, how indexing and dictionary access work, how loops and conditions run, what a function returns, and how a script sends a REST request and reads the JSON answer. Every snippet in this chapter was run with Python 3, and the outputs shown are the real ones.

<!-- section: data-types | objectives: 6.1.1 -->
## Variables and data types

Python is dynamically typed: a variable is created by assigning a value, and its type is the type of that value. Indentation is part of the syntax (blocks are indented, conventionally by four spaces), `#` starts a comment, and names are case-sensitive (`Hostname` and `hostname` are two variables).

| Type | Literal | Mutable | Typical network use |
| --- | --- | --- | --- |
| `str` | `"R1"`, `'Gi1/0/1'` | No | Hostnames, interface names, CLI output |
| `int` | `10` | No | VLAN IDs, AS numbers, counters |
| `float` | `12.5` | No | CPU load, percentages |
| `bool` | `True`, `False` (capitalized) | No | Interface enabled, device reachable |
| `list` | `["Gi1/0/1", "Gi1/0/2"]` | Yes | Ordered collections: interfaces, devices |
| `tuple` | `("192.0.2.1", 22)` | No | Fixed groups of values |
| `dict` | `{"hostname": "SW1", "vlans": [10, 20]}` | Yes | Key-value data, the Python form of a JSON object |
| `NoneType` | `None` | No | "No value", returned by functions without `return` |

```python
hostname = "R1"
vlan_id = 10
interfaces = ["Gi1/0/1", "Gi1/0/2", "Gi1/0/3"]
device = {"hostname": "SW1", "model": "C9300-48P", "vlans": [10, 20, 30]}

print(type(vlan_id), type(interfaces), type(device))
print(interfaces[0], interfaces[-1], interfaces[0:2])
print(device["vlans"][1])
print(len(interfaces), len(device))
print(f"{hostname} has {len(interfaces)} ports")
```

```text
<class 'int'> <class 'list'> <class 'dict'>
Gi1/0/1 Gi1/0/3 ['Gi1/0/1', 'Gi1/0/2']
20
3 3
R1 has 3 ports
```

Rules that decide many exam answers:

- **Indexing starts at 0**; `-1` is the last element. A **slice** `[start:stop]` includes `start` and **excludes** `stop`: `interfaces[0:2]` returns two elements.
- `len()` of a dictionary counts its **keys** (3 here), not the items inside nested lists.
- `device["vlans"][1]` reads the key `vlans` (a list), then the element at index 1 of that list: `20`.
- `device["serial"]` raises `KeyError` when the key is missing; `device.get("serial")` returns `None`, and `device.get("serial", "unknown")` returns the default `"unknown"`.
- `+` concatenates strings but adds numbers: `"10" + "20"` is `"1020"`, `10 + 20` is `30`; `"Gi1/0/" + 10` raises `TypeError` (convert with `str(10)`).
- `/` always returns a float (`10 / 4` is `2.5`), `//` is floor division (`2`) and `%` the remainder (`2`).
- An **f-string** (`f"..."`) replaces each `{expression}` with its value.
- Lists and dictionaries are changed in place: `interfaces.append("Gi1/0/4")` adds an element, `device["site"] = "Lyon"` adds or replaces a key.

> **Exam trap.** Python's literals are `True`, `False` and `None`; JSON's are `true`, `false` and `null`. A script that compares a parsed JSON value with `"true"` (a string) or `true` (an undefined name) is wrong: after `json.loads()`, the value is the Python `True`.

<!-- section: control-flow | objectives: 6.1.1 -->
## Conditions and loops

```python
ports = {"Gi1/0/1": "up", "Gi1/0/2": "down", "Gi1/0/3": "up"}

down = []
for name, status in ports.items():
    if status == "down":
        down.append(name)
    elif name.endswith("3"):
        print("Last port:", name)
    else:
        continue
print(down)

for vlan in range(10, 40, 10):
    print("vlan", vlan)
```

```text
Last port: Gi1/0/3
['Gi1/0/2']
vlan 10
vlan 20
vlan 30
```

| Construct | How it runs |
| --- | --- |
| `if` / `elif` / `else` | Tests the conditions in order and runs **only the first** block whose condition is true |
| `for item in a_list:` | Runs once per element, in order |
| `for key in a_dict:` | Iterates over the **keys**; `.items()` gives `(key, value)` pairs, `.values()` the values |
| `range(start, stop, step)` | From `start` up to **but not including** `stop`; `range(3)` is 0, 1, 2 |
| `while condition:` | Repeats while the condition is true; something must change it, or the loop never ends |
| `break` / `continue` | Leave the loop / skip to the next iteration |
| `==`, `!=`, `in`, `and`, `or`, `not` | Comparison, membership (`"Gi" in name`, `10 in vlans`), logical operators |

`=` assigns, `==` compares: `if status = "down":` is a `SyntaxError`. A block belongs to the `if` or the loop **because of its indentation**: a `print()` aligned with the `for` runs once after the loop, the same `print()` indented under the `for` runs at every iteration.

> **Exam tip.** To predict the output of a loop, write a small table with one row per iteration and the value of each variable. Watch for the line that is outside the loop because of its indentation, and for `range()` stopping one step before its second argument.

<!-- section: functions-modules | objectives: 6.1.1 -->
## Functions, modules and exceptions

```python
def build_description(site, role="access"):
    return f"{site}-{role}".upper()

def show(site):
    print(site)

print(build_description("lyon"))
print(build_description("lyon", "core"))
x = show("paris")
print(x)

try:
    vlan = int("ten")
except ValueError as err:
    print("Invalid VLAN:", err)
finally:
    print("done")
```

```text
LYON-ACCESS
LYON-CORE
paris
None
Invalid VLAN: invalid literal for int() with base 10: 'ten'
done
```

- `def` defines a function; nothing runs until it is called. A parameter with a **default value** (`role="access"`) is optional; arguments are matched by position or by name (`role="core"`).
- `return` sends a value back to the caller. A function without `return` returns `None`: `show()` prints `paris`, and `x` is `None`. Printing and returning are different things.
- `try` / `except` catches an exception so the script continues; `finally` runs in every case. Common exceptions in automation scripts: `KeyError` (missing dictionary key), `IndexError` (list index out of range), `TypeError` (wrong type in an operation), `ValueError` (right type, wrong value), and the `requests` exceptions for network failures and HTTP errors.
- **Modules** are reused with `import`: `import json` then `json.loads()`, or `from json import loads` then `loads()`. Third-party packages are installed with `pip` (`pip install requests`). Libraries you will meet in network scripts: `requests` (HTTP/REST), `json` (standard library), `ncclient` (NETCONF), and SSH libraries that send CLI commands.
- A script often ends with `if __name__ == "__main__":`. The block runs when the file is executed directly (`python3 inventory.py`), not when another script imports it.

> **Exam trap.** `import requests` makes the module available as `requests.get(...)`; after `from requests import get`, the call is `get(...)` and the name `requests` is not defined. Read the import lines before judging the calls.

<!-- section: rest-scripts | objectives: 6.1.1 -->
## Reading a script that calls a REST API

The `requests` library sends HTTP requests and returns a `Response` object: `status_code` is the HTTP status, `text` the body as a string, `json()` the body decoded into Python objects, `raise_for_status()` raises an `HTTPError` for a 4xx or 5xx status (and does nothing for success). The `json()` method only decodes: it does not mean the request succeeded, because a server can return a JSON error body with a `500`. Requests verify the server's TLS certificate by default, and **do not time out unless a `timeout` is given**.

This script lists the devices that Cisco Catalyst Center reports as unreachable:

```python
import os
import requests

BASE = "https://catalyst-center.example.com"
USER = os.environ["CC_USER"]
PASSWORD = os.environ["CC_PASSWORD"]


def get_token():
    url = f"{BASE}/dna/system/api/v1/auth/token"
    resp = requests.post(url, auth=(USER, PASSWORD), timeout=10)
    resp.raise_for_status()
    return resp.json()["Token"]


def get_devices(token):
    url = f"{BASE}/dna/intent/api/v1/network-device"
    headers = {"X-Auth-Token": token, "Accept": "application/json"}
    resp = requests.get(url, headers=headers, timeout=10)
    resp.raise_for_status()
    return resp.json()["response"]


if __name__ == "__main__":
    token = get_token()
    for dev in get_devices(token):
        if dev["reachabilityStatus"] != "Reachable":
            print(f"{dev['hostname']} ({dev['managementIpAddress']}) is unreachable")
```

Line by line:

1. Credentials come from **environment variables** (`os.environ`), not from the code.
2. `auth=(USER, PASSWORD)` makes `requests` send HTTP Basic authentication (`Authorization: Basic` + Base64 of `user:password`), which the token API expects.
3. The token is read from the `Token` key of the JSON body and sent in the `X-Auth-Token` header of the next request.
4. The device list is in the `response` key, a **list of dictionaries** (the response also has a `version` key). The loop reads three keys of each device.

With this body returned by the device list call (shortened):

```json
{
  "response": [
    {"hostname": "SW1", "managementIpAddress": "10.10.1.11", "softwareVersion": "17.15.3", "reachabilityStatus": "Reachable"},
    {"hostname": "SW2", "managementIpAddress": "10.10.1.12", "softwareVersion": "17.12.4", "reachabilityStatus": "Unreachable"},
    {"hostname": "R1", "managementIpAddress": "10.10.1.1", "softwareVersion": "17.15.3", "reachabilityStatus": "Reachable"}
  ],
  "version": "1.0"
}
```

the script prints:

```text
SW2 (10.10.1.12) is unreachable
```

Other expressions on the same data, with their values:

| Expression | Value |
| --- | --- |
| `data = resp.json()` then `type(data)` | `dict` |
| `type(data["response"])` | `list` |
| `len(data["response"])` | `3` |
| `data["response"][2]["hostname"]` | `'R1'` |
| `[d["hostname"] for d in data["response"] if d["softwareVersion"] != "17.15.3"]` | `['SW2']` |
| `data["hostname"]` | `KeyError`: `hostname` is inside each element of `response`, not at the top level |

The last but one line is a **list comprehension**: `[expression for item in list if condition]` builds a new list in one line, equivalent to a `for` loop with `append()`.

> **Exam trap.** The top level of the JSON body is a dictionary; the devices are in a list under `response`. `data[0]` raises `KeyError` (a dictionary has no index 0) and `data["response"]["hostname"]` raises `TypeError` (a list is indexed by integers). The correct path is `data["response"][0]["hostname"]`.

> **Exam tip.** When the question asks why a script fails with `401`, look at the authentication lines (header name, token key, Basic credentials); with `KeyError`, look at the dictionary path; with a hang, look for a missing `timeout`.

<!-- section: key-points -->
## Key points

- Types: `str`, `int`, `float`, `bool` (`True`/`False`), `list`, `tuple`, `dict`, `None`; lists and dicts are mutable.
- Index from 0, `-1` is last; slices exclude the stop index; `range(a, b)` stops before `b`.
- `dict["key"]` raises `KeyError` if missing; `dict.get("key", default)` does not.
- Iterating a dict gives its keys; use `.items()` for key-value pairs.
- Indentation defines blocks; `=` assigns, `==` compares.
- A function without `return` returns `None`; printing is not returning.
- `try`/`except` handles errors; `if __name__ == "__main__":` runs only when the file is executed directly.
- `requests`: `status_code`, `json()`, `raise_for_status()`; `auth=(user, password)` sends Basic authentication; `timeout` has no default.
- Catalyst Center scripts: token from `Token`, sent in `X-Auth-Token`; devices in the `response` list.
