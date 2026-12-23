Topic 4.2 asks you to **interpret** a basic script and topic 4.3 to **modify** one so that it automates a security operations task. You don't write programs from a blank page. You read 15 to 40 lines, say what they print, find why they fail, or choose the line that adds a filter, a check or an API call without breaking the rest. This chapter gives a reading method, then two complete scripts: one that analyzes a log, one that sends indicators to a firewall and must be made safe before anyone runs it.

<!-- section: reading-method | objectives: 4.2.1 -->
## Reading a script in five passes

1. **Inputs.** What does it read: a file, an argument (`sys.argv`, `argparse`), an environment variable (`os.environ`), an API?
2. **Effects.** What does it change? A `requests.get` only reads; `requests.post`, `requests.delete`, `open(path, "w")` and `os.remove` have consequences. Decide this before you run anything.
3. **Data shape.** Which variable is a list, a dictionary, a string, a number?
4. **Flow.** Follow the loop with the first two or three real records, and note what is **inside** and **outside** it: indentation decides.
5. **Failure.** What happens on an empty file, a missing key, a refused connection, a 401?

The constructs that carry most exam items:

| Construct | Meaning | Watch for |
| --- | --- | --- |
| `alert["host"]` | Value of a dictionary key | `KeyError` if the key is absent |
| `alert.get("host", "unknown")` | Same, with a default value | Without a default, returns `None`. The default doesn't replace a `null` value: `alert.get("host") or "unknown"` covers both cases |
| `alerts[0]`, `alerts[-1]` | First and last items of a list | `IndexError` on an empty list |
| `for a in alerts:` | One pass per item | With a dictionary, gives its **keys**; `.items()` gives key and value |
| `continue` / `break` | Skip to the next item / leave the loop | `break` ignores all the remaining records |
| `return` | Ends the function at once | Inside a loop, the next items are never tested |
| `if x and not y:` | Both conditions must hold | `and` narrows, `or` widens. `and` binds before `or`: add parentheses |
| `all(checks)` | True if every item is true | Also `True` for an **empty** list |
| `def add(x, seen=[]):` | Parameter with a default value | The same list is kept from one call to the next |
| `with open(p) as f:` | Closes the file at the end of the block | Mode `"w"` empties an existing file, `"a"` appends. A second loop over the same `f` reads nothing: the file is already at its end |
| `try:` / `except ValueError:` | Handles one type of error | A bare `except: pass` hides every failure |
| `f"{ip} blocked"` | Text with the variable's value inserted | Without the `f`, prints the braces |
| `(end - start).seconds` | Seconds of a duration, **without its days** | `total_seconds()` gives the whole duration |
| `re.search(r"10.1.1.5", line)` | Searches a pattern in a text | A dot matches any character: write `10\.1\.1\.5` |

Types cause many silent errors. The `csv` module returns every value as a **string**, with no conversion. Comparing `"85" >= 80` stops the script with a `TypeError`, but `"9" > "80"` is accepted and is **true**, because text is compared character by character. Convert with `int()` first.

> **Exam trap.** `if ip in "10.20.0.10"` tests whether a piece of text is contained in another: `10.20.0.1` matches although it is a different host. Compare whole values against a list or a set, or use the `ipaddress` module for networks.

<!-- section: log-script | objectives: 4.2.1 -->
## Worked example: a log triage script

```python
import re
import sys
from collections import Counter

THRESHOLD = 3
FAILED = re.compile(r"Failed password for (?:invalid user )?(\S+) from (\S+) port")

failures = Counter()
users = {}

with open(sys.argv[1], encoding="utf-8") as log:
    for line in log:
        match = FAILED.search(line)
        if not match:
            continue
        user, source = match.groups()
        failures[source] += 1
        users.setdefault(source, set()).add(user)

for source, count in failures.most_common():
    if count >= THRESHOLD:
        print(f"{source} failures={count} users={len(users[source])}")
```

The input, given as the first argument (`python3 triage.py auth.log`):

```text
Dec 14 02:20:31 bastion1 sshd[2211]: Failed password for invalid user admin from 203.0.113.50 port 51122 ssh2
Dec 14 02:20:34 bastion1 sshd[2213]: Failed password for invalid user oracle from 203.0.113.50 port 51140 ssh2
Dec 14 02:20:37 bastion1 sshd[2215]: Failed password for lchen from 203.0.113.50 port 51158 ssh2
Dec 14 02:20:41 bastion1 sshd[2217]: Accepted password for lchen from 203.0.113.50 port 51170 ssh2
Dec 14 07:58:02 bastion1 sshd[2390]: Failed password for tmoreau from 10.20.4.17 port 40222 ssh2
Dec 14 07:58:09 bastion1 sshd[2390]: Accepted password for tmoreau from 10.20.4.17 port 40222 ssh2
```

The output:

```text
203.0.113.50 failures=3 users=3
```

How to get there:

- The regular expression captures two groups: the account name and the source. `(?:invalid user )?` is optional and not captured, so `admin` and `lchen` are both read correctly. A **captured** group in an optional part gives `None` when that part is absent.
- `continue` skips the two `Accepted` lines before anything is counted.
- A `Counter` starts every new key at 0; `most_common()` sorts by descending count.
- `users` holds a **set** per source, so a name tried ten times counts once.
- 10.20.4.17 has one failure, below the threshold: not printed.

What the output proves, and what it doesn't:

- **Proves**: one address failed at least three times, with three different account names.
- **Does not prove**: that the attack failed. The script never looks at successes, and here the fourth line is a logon from the same address. It also has no notion of time: three failures in three seconds or in three weeks look the same.
- **Next**: check successful logons from this source. The script should do it for us, which is a typical "modify the script" item.

> **Exam trap.** "The script reports no compromise" is a wrong reading. A script answers only the question coded in it. Ask what it **ignores**: here, other log formats, rotated files, successes and time. It does read IPv6 sources, because `(\S+)` accepts any text without spaces.

<!-- section: api-script-errors | objectives: 4.2.1 -->
## Reading API calls and their errors

Most security scripts use the `requests` library:

| Call | What to know |
| --- | --- |
| `requests.get(url, params={"severity": "high"})` | Builds the query string `?severity=high` |
| `requests.post(url, json=payload)` | Encodes the dictionary and sets `Content-Type: application/json`; `data=json.dumps(payload)` doesn't set the header |
| `headers={"Authorization": f"Bearer {token}"}` | Adds the credential |
| `timeout=10` | Without it, requests never time out and the script can hang indefinitely |
| `r.raise_for_status()` | Raises `HTTPError` on a 4xx or 5xx code; without it the script continues |
| `r.json()` | Converts the body; its success does **not** mean that the request succeeded, because many APIs describe errors in JSON |
| `verify=False` | Accepts any certificate, which opens the script to a man-in-the-middle attack |

Read an error message from its **last line**, then find your own file and line number above it:

| Last line | Probable cause |
| --- | --- |
| `KeyError: 'FW_TOKEN'` | Environment variable missing, or a field absent from this record |
| `TypeError: 'NoneType' object is not subscriptable` | A `.get()` or a search found nothing, and the next line used the result |
| `JSONDecodeError: Expecting value: line 1 column 1 (char 0)` | The body is empty or isn't JSON, for example an HTML login page or a 204 response |
| `requests.exceptions.ConnectionError` | DNS failure or refused connection: no HTTP answer at all |
| `requests.exceptions.SSLError` | The certificate can't be verified: fix the trust, for example `verify=` with the path of the company's CA file, don't disable the check |
| `requests.exceptions.HTTPError: 401 ...` | `raise_for_status()` did its work: check the credential |

<!-- section: small-modifications | objectives: 4.3.1 -->
## Turning a requirement into a change

Find the smallest change, in the right place. A filter goes **before** the action, inside the loop. A total goes **after** the loop. A setting goes at the top or becomes an argument.

| Requirement | Change |
| --- | --- |
| Ignore the vulnerability scanner | `if source in SCANNERS: continue`, just after `source` is known |
| Alert from 10 failures | `THRESHOLD = 10`; the comparison stays the same |
| Only high and critical alerts | `if a["severity"] not in ("high", "critical"): continue` |
| Feed another tool | `json.dumps(result)` or `csv.DictWriter` instead of `print` with free text |
| Remove the password from the code | `os.environ["API_TOKEN"]`, then **revoke** the exposed secret |
| Read all the results, not only the first page | Loop until the last page (chapter on REST APIs) |
| Survive one bad record | `try` / `except` around **that record**, log it, `continue` |
| Make a failure visible to the scheduler | `sys.exit(1)` in the `except` block: a status other than 0 means failure |
| Compare with a list read from a file | `strip()` and `lower()` on both sides: each line keeps its line break |
| Keep only the last 24 hours | `datetime.now(timezone.utc)`: a time with a zone and a time without one can't be subtracted |
| One output file per day | `open(f"blocked-{date.today()}.csv", "w")` |

Apply this to the triage script. The requirement: "report any successful logon from a source that already reached the threshold". Add the pattern and a list next to the other variables, then test each line at the **start** of the loop, because the existing `continue` would skip the `Accepted` lines:

```python
ACCEPTED = re.compile(r"Accepted \S+ for (\S+) from (\S+) port")
alerts = []

# first lines inside the "for line in log:" loop
        success = ACCEPTED.search(line)
        if success and failures[success.group(2)] >= THRESHOLD:
            alerts.append(success.groups())

# at the end of the script
for user, source in alerts:
    print(f"REVIEW {user} logged on from {source} after repeated failures")
```

```text
203.0.113.50 failures=3 users=3
REVIEW lchen logged on from 203.0.113.50 after repeated failures
```

`tmoreau` isn't reported: one failure then a success is a normal typing mistake. The new line justifies the next step: contact `lchen` through another channel, and apply the compromised account playbook.

> **Exam trap.** The same three lines placed **after** `if not match: continue` never see an `Accepted` line: no error, no alert. When a modified script "runs but reports nothing", check the position before the pattern.

<!-- section: safe-action-script | objectives: 4.3.1 -->
## Worked example: making a blocking script safe

A colleague hands you this script. It works, and it must not go into production:

```python
with open("indicators.csv", newline="") as f:
    for row in csv.DictReader(f):
        requests.post(API, headers=HEADERS, json={"address": row["address"]})
        print("blocked", row["address"])
```

It prints `blocked` even when the API answers 401 or 500, sends whatever the file contains, can block an internal server, never expires a block, and can hang. The modified loop, for an invented firewall API that answers 409 when the address is already listed:

```python
NEVER_BLOCK = [ipaddress.ip_network(n) for n in
               ("10.0.0.0/8", "192.0.2.0/28", "2001:db8:20::/48")]
MIN_CONFIDENCE = 80

parser = argparse.ArgumentParser()
parser.add_argument("--apply", action="store_true", help="send the changes")
args = parser.parse_args()

with open("indicators.csv", newline="") as f:
    for row in csv.DictReader(f):
        try:
            address = ipaddress.ip_address(row["address"])
            confidence = int(row["confidence"])
        except (TypeError, ValueError):
            print("invalid ", row)
            continue
        if any(address in net for net in NEVER_BLOCK):
            print("skipped ", address, "protected range")
            continue
        if confidence < MIN_CONFIDENCE:
            print("skipped ", address, "low confidence")
            continue
        if not args.apply:
            print("would block", address)
            continue
        r = requests.post(API, headers=HEADERS, timeout=(3.05, 15),
                          json={"address": str(address), "expires_in_hours": 72})
        if r.status_code == 409:
            print("present ", address)
            continue
        r.raise_for_status()
        print("blocked ", address)
```

The first run, without `--apply`, changes nothing:

```text
would block 198.51.100.23
would block 203.0.113.50
skipped  10.20.0.10 protected range
skipped  2001:db8:20::15 protected range
invalid  {'address': '198.51.100.0/33', 'confidence': '95'}
invalid  {'address': '203.0.113.90', 'confidence': ''}
skipped  192.0.2.77 low confidence
```

| Protection | Line that provides it |
| --- | --- |
| Input validation | `ipaddress.ip_address()` raises `ValueError` on anything that isn't one address, and `int()` on an empty or non-numeric confidence. The row is reported and the loop goes on |
| Allow list | `NEVER_BLOCK`: internal ranges and your own public services, in IPv4 **and** IPv6. An IPv6 address is never in an IPv4 network |
| Quality filter | `confidence`, converted to a number, then compared with `MIN_CONFIDENCE` |
| Dry run by default | A person must add `--apply`, after reading the list |
| Idempotence | 409 is treated as "already done", so a second run is harmless |
| Limited duration | `expires_in_hours`: addresses are reassigned, indicators age |
| Honest log | `blocked` is printed only after `raise_for_status()` |

Note the order: the checks cost nothing and come first, the call that changes something comes last. The test of `--apply` is just before this call: placed higher, the dry run would list addresses that the real run skips. `raise_for_status()` stops the whole run on a 401, which is what you want: every later call would fail too.

> **Exam trap.** `is_private` doesn't mean "one of my addresses". It is true for every range that the IANA registries list as not globally reachable, and false for your own public addresses. Protect your assets with an explicit list.

> **Exam tip.** When several changes are possible, prefer the one that limits damage: validate, then filter, then ask for approval, then act, then record. An answer that adds speed (threads, no timeout, `except: pass`) to a disruptive action is a distractor.

<!-- section: test-and-release | objectives: 4.3.1 -->
## Checking a modified script before release

1. **Test with known data**: a small file with one normal record, one that must match, one malformed, and an empty file. Compare with the result you worked out by hand.
2. **Compare before and after** on the same input: only the intended lines should differ.
3. **Run it in dry-run mode** on production data and have the list reviewed.
4. **Limit its rights**: a reporting script gets a read-only credential, a blocking script a role that can edit only the blocklist.
5. **Version and review** it like any other change, with the way to undo it.
6. **Record** who ran it, when, on what, with which result.

> **Exam trap.** A script that stops halfway has already acted on the first records. Before running it again, ask whether each action is idempotent. Blocking an address twice is harmless; opening a ticket twice creates a duplicate, so search for an existing one first.

<!-- section: key-points -->
## Key points

- Read inputs, effects, data shape, flow, then failure cases; know what a script changes before you run it.
- `d["k"]` fails on a missing key, `d.get("k")` returns `None`; CSV values are strings; `in` between two strings tests a substring.
- A script answers only the question coded in it: look for what it ignores.
- `json=` sets the content type, `timeout=` avoids hanging, `raise_for_status()` stops on 4xx and 5xx, and `r.json()` working doesn't prove success.
- Put a filter before the action and inside the loop; a `continue` above your new lines can hide them.
- A blocking script needs validation, an allow list, a dry run, an expiry, idempotent handling and an honest log.
- Test with known data, compare before and after, use least privilege, version the change.
