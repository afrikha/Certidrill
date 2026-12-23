The exam doesn't ask you to write a program. It shows a short script and asks what it prints, which value it reads, or which line is wrong. This chapter reads four small scripts that a wireless team could use: a list of clients, a function that sorts them, a search for repeated failures and a call to the Meraki dashboard. The APIs themselves are in chapter 73, NETCONF in chapter 72.

<!-- section: values-containers | objectives: 7.1.1 -->
## Values, lists and dictionaries

Wireless data almost always arrives as a **list of dictionaries**: one dictionary for each client, access point or SSID.

```python
clients = [
    {"mac": "aa:bb:cc:00:00:01", "ap": "AP1", "band": "5", "rssi": -61, "snr": 31},
    {"mac": "aa:bb:cc:00:00:02", "ap": "AP2", "band": "2.4", "rssi": -58, "snr": 14},
    {"mac": "aa:bb:cc:00:00:03", "ap": "AP1", "band": "5", "rssi": -79, "snr": 13},
    {"mac": "aa:bb:cc:00:00:04", "ap": "AP3", "band": "6", "rssi": -66, "snr": None},
]

print(len(clients))
print(clients[1]["ap"], clients[-1]["band"])
print(type(clients[0]["rssi"]), type(clients[0]["band"]))
print(clients[0].get("ssid"))
```

```text
4
AP2 6
<class 'int'> <class 'str'>
None
```

| Expression | How to read it |
| --- | --- |
| `clients[1]` | The **second** element: the first index is 0 |
| `clients[-1]` | The last element |
| `clients[1]["ap"]` | The list first, then the key `ap` of that dictionary |
| `clients[0:2]` | The first two elements: the end of a slice isn't included |
| `clients[0]["ssid"]` | `KeyError`: this key doesn't exist |
| `clients[0].get("ssid")` | `None`, without an error |

**Square brackets make a list, braces with `key: value` pairs make a dictionary.** After a name, a number between brackets is a position, and a string is a key. Braces with single values make a **set**: `{"AP1", "AP2"} - {"AP2"}` gives `{'AP1'}`, a quick way to find the missing access points.

**Types matter.** Here `rssi` is an integer and `band` is a string. So `clients[3]["band"] == 6` is `False`: the string `"6"` isn't the number 6. Strings are also sorted character by character: `sorted(["36", "100"])` gives `['100', '36']`, and `sorted(["36", "100"], key=int)` gives the numeric order. `None` means "no value". It is not zero.

> **Exam trap.** RSSI values are negative. For Python, `-58 > -79` is `True`: −58 dBm is the stronger signal. A condition such as `rssi < -70` therefore selects the **weak** clients.

<!-- section: functions-conditions | objectives: 7.1.1 -->
## A function that decides

This function gives each client a state. It uses the list `clients` of the previous section.

```python
def classify(client, min_rssi=-70, min_snr=20):
    if client["snr"] is None:
        return "no data"
    if client["rssi"] < min_rssi:
        return "weak signal"
    elif client["snr"] < min_snr:
        return "noise or interference"
    return "ok"


for c in clients:
    print(c["ap"], classify(c))
```

```text
AP1 ok
AP2 noise or interference
AP1 weak signal
AP3 no data
```

- `def` creates the function. Its body runs only when the function is **called**.
- `client` is a required parameter. `min_rssi` and `min_snr` have **default values**, so the call can leave them out. A default value is created only once, with the function: a list as a default value is shared by all the calls. The usual form is `group=None`.
- `return` ends the function at once. The lines after it don't run.
- `if`, `elif` and `else` are tested from top to bottom, and only the first true branch runs.
- **Indentation** defines the blocks. The four spaces are syntax, not decoration.

Look at the third client: its RSSI is −79 and its SNR is 13. Both limits are missed, but the answer is `weak signal`, because the RSSI test comes first. If you exchange the two tests, the answer changes.

The first test also protects the others. Without it, the fourth client would compare `None` with a number, and Python would stop with a `TypeError`.

`classify(c, min_rssi=-60)` changes one limit for this call only. The first client, at −61, then becomes `weak signal`.

> **Exam trap.** `return` and `print()` are different. A function that only prints gives `None` to its caller: `state = show(c)` would store `None`, even if text appears on the screen.

<!-- section: loops-counting | objectives: 7.1.1 -->
## Loops that count and filter

A help desk wants the clients that fail 802.1X several times. The script reads a list of events and counts them.

```python
events = [
    ("aa:bb:cc:00:00:01", "auth"),
    ("aa:bb:cc:00:00:02", "dhcp"),
    ("aa:bb:cc:00:00:01", "auth"),
    ("aa:bb:cc:00:00:03", "auth"),
    ("aa:bb:cc:00:00:01", "auth"),
]

failures = {}
for mac, step in events:
    if step != "auth":
        continue
    failures[mac] = failures.get(mac, 0) + 1

print(failures)
for mac, count in failures.items():
    if count >= 3:
        print(f"{mac} failed {count} times")

on_5ghz = [c["ap"] for c in clients if c["band"] == "5"]
print(on_5ghz)
```

```text
{'aa:bb:cc:00:00:01': 3, 'aa:bb:cc:00:00:03': 1}
aa:bb:cc:00:00:01 failed 3 times
['AP1', 'AP1']
```

To predict such an output, write one line for each turn of the loop:

| Turn | `mac` ends in | `step` | What happens | `failures` after the turn |
| --- | --- | --- | --- | --- |
| 1 | 01 | auth | `get` returns 0, then + 1 | 01: 1 |
| 2 | 02 | dhcp | `continue` | 01: 1 |
| 3 | 01 | auth | 1 + 1 | 01: 2 |
| 4 | 03 | auth | 0 + 1 | 01: 2, 03: 1 |
| 5 | 01 | auth | 2 + 1 | 01: 3, 03: 1 |

- `failures.get(mac, 0)` returns 0 when the key is new. `failures[mac] + 1` would raise a `KeyError` on the first turn.
- `continue` goes to the next turn. `break` would leave the loop, and turns 3 to 5 would never run.
- `.items()` gives the key and the value together. A loop on the dictionary alone gives only the keys.
- An **f-string** (`f"..."`) replaces each part in braces with its value. Without the `f`, the braces are printed as they are.
- The last script line but one is a **list comprehension**: it builds a list with a loop and a condition in one line. It keeps both clients of AP1, so the name appears twice.

<!-- section: rest-script | objectives: 7.1.1 -->
## Reading a script that calls the dashboard

This script asks the Meraki dashboard for the failed connections of the last hour in one network, and counts them by step.

```python
import os

import requests

BASE = "https://api.meraki.com/api/v1"
HEADERS = {"Authorization": f"Bearer {os.environ['MERAKI_DASHBOARD_API_KEY']}"}


def failed_connections(network_id, seconds=3600):
    url = f"{BASE}/networks/{network_id}/wireless/failedConnections"
    resp = requests.get(url, headers=HEADERS, params={"timespan": seconds}, timeout=10)
    resp.raise_for_status()
    return resp.json()


if __name__ == "__main__":
    steps = {"assoc": 0, "auth": 0, "dhcp": 0, "dns": 0}
    for event in failed_connections("N_1234"):
        steps[event["failureStep"]] += 1
    print(steps)
    print("Worst step:", max(steps, key=steps.get))
```

The dashboard returns a list. Here are three of its events, with some fields removed:

```json
[
  {"ssidNumber": 0, "clientMac": "aa:bb:cc:00:00:01", "failureStep": "auth"},
  {"ssidNumber": 0, "clientMac": "aa:bb:cc:00:00:03", "failureStep": "auth"},
  {"ssidNumber": 2, "clientMac": "aa:bb:cc:00:00:02", "failureStep": "dhcp"}
]
```

```text
{'assoc': 0, 'auth': 2, 'dhcp': 1, 'dns': 0}
Worst step: auth
```

| Line | Role |
| --- | --- |
| `import requests` | Loads a library that isn't part of Python: install it first with `pip` |
| `os.environ[...]` | Reads the API key from the environment, so that the key isn't in the file |
| `params={"timespan": seconds}` | Adds `?timespan=3600` to the URL |
| `timeout=10` | Without it, `requests` can wait forever for a silent server |
| `resp.raise_for_status()` | Raises an exception for a 4xx or 5xx code, and does nothing for a success |
| `resp.json()` | Turns the JSON text into Python lists and dictionaries |
| `if __name__ == "__main__":` | Runs the block only when the file is started directly, not when another script imports it |

JSON and Python write three values differently. `resp.json()` converts them:

| JSON | Python |
| --- | --- |
| `true`, `false` | `True`, `False` |
| `null` | `None` |
| object `{ }`, array `[ ]` | `dict`, `list` |

> **Exam trap.** `resp.json()` doesn't prove that the request worked. An error answer can also contain valid JSON, such as `{"errors": [...]}`. Check the status code first, with `raise_for_status()` or `resp.status_code`.

**Libraries.** The `import` lines tell you which system the script talks to:

| Library | Used for |
| --- | --- |
| `json`, `os`, `time` | Parts of Python: JSON text, environment variables, pauses |
| `requests` | Any REST API: dashboard, Catalyst Center, RESTCONF |
| `meraki` | The official dashboard library; it handles retries and pages for you |
| `ncclient` | NETCONF sessions to a controller |

The form of the import changes the calls. After `import requests`, you write `requests.get(...)`. After `from requests import get`, you write `get(...)`, and the name `requests` doesn't exist. With the `meraki` library, a call has three parts: client, scope, operation.

```python
import meraki

dashboard = meraki.DashboardAPI()
ssids = dashboard.wireless.getNetworkWirelessSsids("N_1234")
print([s["name"] for s in ssids if s["enabled"]])
```

There is no key in this script, and that isn't a fault: the library reads the variable `MERAKI_DASHBOARD_API_KEY` itself. The output is the list of the names of the enabled SSIDs.

<!-- section: find-the-fault | objectives: 7.1.1 -->
## Finding the wrong line

The last line of a Python error message gives the type of the exception. The lines above it show where it happened.

| Exception | Usual cause | Wireless example |
| --- | --- | --- |
| `KeyError` | The key isn't in the dictionary | `event["failurestep"]` instead of `failureStep`: keys are case-sensitive |
| `IndexError` | Position after the end of the list | `clients[4]` in a list of four clients |
| `TypeError` | Operation on the wrong type | `None < 20`, or `"Channel " + 36` |
| `ValueError` | Right type, impossible value | `int("auto")` for a channel number, or `int("-79.0")` for an RSSI: `float()` accepts the decimal point |
| `NameError` | Name never defined, or a missing `import` | `true` instead of `True` |
| `IndentationError` | A block isn't indented correctly | No indented line after `for ...:` |

`try` and `except` let the script continue after an expected error:

```python
channels = {"AP1": "36", "AP2": "auto", "AP3": "149"}

for name, value in channels.items():
    try:
        number = int(value)
    except ValueError:
        print(name, "has no fixed channel")
        continue
    print(name, number + 4)
```

```text
AP1 40
AP2 has no fixed channel
AP3 153
```

`int()` is necessary: the channels are strings. With `value + 4`, Python would raise a `TypeError`. The `except` line names one exception only, so any other error would still stop the script, which is what you want during a test.

A method for an exam exhibit:

1. Read the **imports** and the names of the functions.
2. Find the lines that really run: those outside the functions, and those under `__main__`.
3. Identify the **type** of each value: list, dictionary, string or number.
4. Follow the loop turn by turn, and note the indentation of each `print()`.
5. Only then read the options.

> **Exam tip.** Many questions depend on the place of one `print()`. Inside the loop, it runs at each turn. At the level of `for`, it runs once, after the last turn.

<!-- section: key-points -->
## Key points

- API data is usually a list of dictionaries: position first, then key.
- Indexes start at 0, and a slice doesn't include its end.
- `d["key"]` raises `KeyError` when the key is missing; `d.get("key", default)` doesn't.
- RSSI is negative: `rssi < -70` selects weak clients.
- `return` ends the function; the first true branch of `if` and `elif` is the only one that runs.
- `continue` skips one turn, `break` leaves the loop.
- `"6"` and `6` are different values, and `None` is not 0.
- `raise_for_status()` checks the HTTP result; `json()` only decodes the body.
- Keep API keys in environment variables, and give each request a `timeout`.
