During an incident, nobody reads two million log lines. You write twenty lines of script that keep the forty that matter, and you must be able to defend the result: which file was read, which lines were ignored, which clock was used. This chapter covers the three languages of the objective, then the Cisco sources whose data they collect and join.

<!-- section: choose | objectives: 2.5.1 -->
## Choose the tool from the format of the data

| Data | First choice | Reason |
| --- | --- | --- |
| Text log, one event per line, on Linux | Bash with `grep`, `awk`, `sort`, `uniq` | A count in one line, no program to write |
| Compressed rotated logs (`.gz`) | `zgrep`, or `gzip.open` in Python | No need to decompress the evidence |
| Windows event log (`.evtx`) | PowerShell, `Get-WinEvent` | Binary format: `grep` can't read its fields |
| CSV | `Import-Csv` or the Python `csv` module | A quoted field may contain a comma, which breaks `cut -d,` |
| JSON from an API | Python, `ConvertFrom-Json` or `jq` | The structure is nested; a line-based search loses the links between fields |
| Several sources to join | Python | Dictionaries, dates and addresses are real types |

Four rules apply before the first line of code:

- **Work on a copy** whose hash matches the original, and never write in the evidence folder.
- **Count what you couldn't parse.** A script that silently skips lines produces a false "nothing found".
- **Convert every time to UTC**, and note the time zone of each source.
- **Keep secrets out of the script**: API keys come from environment variables or a vault. Keep TLS verification on, and set a timeout on each request.

<!-- section: bash | objectives: 2.5.1 -->
## Bash: a pipeline that filters, extracts and counts

Question: which addresses failed to log on to the SSH server `jump01`, and how often?

```bash
grep -hE 'Failed password' auth.log |
  grep -oE 'from [0-9.]+' |
  awk '{print $2}' | sort | uniq -c | sort -rn
```

```text
      4 203.0.113.45
      1 198.51.100.7
```

Read it stage by stage: `-E` enables extended regular expressions, `-h` removes the file name, `-o` prints only the matching part, `awk` keeps the second field, `uniq -c` counts and `sort -rn` puts the largest number first.

| `grep` option | Effect | Use |
| --- | --- | --- |
| `-F` | Fixed string, no regular expression | An IP address or a path: the dot is no longer "any character" |
| `-f FILE` | Reads the patterns from a file | A list of indicators |
| `-w` | Whole words only | `10.0.0.1` no longer matches `10.0.0.15` |
| `-c` | Counts matching **lines**, not matches | Quick volume check |
| `-v` | Keeps the lines that don't match | Remove known noise |

So `grep -wFf indicators.txt proxy.log` searches for every indicator of a list. In a script, test the [exit status](https://man7.org/linux/man-pages/man1/grep.1.html): 0 means a match, 1 no match, 2 an error. An unreadable file (2) isn't a clean file (1).

**What the count proves**: the server recorded four failures from 203.0.113.45. **What it doesn't prove**: that the attack failed. **Next step**: search the same address with `Accepted`, then follow the session.

> **Exam trap.** [`uniq`](https://man7.org/linux/man-pages/man1/uniq.1.html) merges only **adjacent** identical lines. Without `sort` before it, the same address appears several times with small counts, and the main source can be missed. `uniq -d` prints only the repeated lines, `uniq -u` only those that appear once.

<!-- section: python | objectives: 2.5.1 -->
## Python: named fields and lines you couldn't read

This script reads Cisco ASA denied-packet messages (106023) and counts them by source and destination port.

```python
import re
import sys
from collections import Counter

DENY = re.compile(
    r"%ASA-\d-106023: Deny (?P<proto>\S+) "
    r"src [^:\s]+:(?P<src>[\d.]+)/(?P<sport>\d+) "
    r"dst [^:\s]+:(?P<dst>[\d.]+)/(?P<dport>\d+)"
)
hits, unparsed = Counter(), 0
with open(sys.argv[1], encoding="utf-8", errors="replace") as log:
    for line in log:
        if "-106023:" not in line:
            continue
        m = DENY.search(line)
        if m is None:
            unparsed += 1
            continue
        hits[(m["src"], int(m["dport"]))] += 1

for (src, dport), count in hits.most_common(10):
    print(f"{count:6} {src:15} {dport}")
print(f"unparsed 106023 lines: {unparsed}")
```

```text
     2 203.0.113.45    3389
     1 203.0.113.45    445
unparsed 106023 lines: 1
```

The last line is the most useful one: one message was a denied ICMP packet, which has a type and a code instead of ports. A line with a user name after the port wouldn't match either, so read the unparsed lines, don't only count them. Without this counter, the report would claim that all denials were TCP or UDP.

Points that a question can test:

- The file is read **line by line**: memory use stays small, even with a 20 GB log.
- [`re.search`](https://docs.python.org/3/library/re.html) finds the pattern anywhere in the line; `re.match` (also named `re.prefixmatch` since Python 3.15) only tests the **start**. With `re.match`, this script would find nothing, because each line starts with a date.
- `int()` converts the port. As strings, `"3389" < "445"` is true, and a sort or a threshold gives a wrong result.
- `errors="replace"` prevents one invalid byte from stopping the script in the middle of the file.
- `json.load` expects **one** document. For a file with one object per line, call `json.loads` on each line.
- `csv.DictReader` takes the first row as field names. If the export has no header, pass `fieldnames`; otherwise the first event disappears from the data.

<!-- section: powershell | objectives: 2.5.1 -->
## PowerShell: objects instead of text

`Get-WinEvent` reads a live log or an exported `.evtx` file. This example groups failed logons (event 4625) by source address:

```powershell
$filter = @{
    Path      = 'D:\case-2417\work\FS01-Security.evtx'
    ID        = 4625
    StartTime = [datetime]'2026-12-14T02:00:00Z'
}
Get-WinEvent -FilterHashtable $filter | ForEach-Object {
    $data = @{}
    foreach ($d in ([xml]$_.ToXml()).Event.EventData.Data) {
        $data[$d.Name] = $d.'#text'
    }
    [pscustomobject]@{
        TimeUtc   = $_.TimeCreated.ToUniversalTime()
        User      = $data['TargetUserName']
        Source    = $data['IpAddress']
        SubStatus = $data['SubStatus']
    }
} | Group-Object Source | Sort-Object Count -Descending
```

[`-FilterHashtable`](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.diagnostics/get-winevent) filters **while** the events are being retrieved. `Get-WinEvent ... | Where-Object` first retrieves every event, then filters: same result, much slower. The fields are read by **name** in the XML, not by position: the source address isn't at the same place in 4624 and in 4625.

| Cmdlet | Role | Trap |
| --- | --- | --- |
| `Select-String` | Searches text files with a regular expression | Not case-sensitive by default; only the first match of each line without `-AllMatches`; `-SimpleMatch` for a fixed string |
| `Import-Csv` | One object per row | All values are strings: convert with `[int]` before comparing |
| `ConvertFrom-Json` | JSON to objects | Read the file with `Get-Content -Raw` to pass it as one string |
| `Get-FileHash` | Hash of a file | SHA-256 by default |

> **Exam trap.** `Get-WinEvent` works only on Windows and returns the **newest** events first. To build a timeline, sort by `TimeCreated` or use `-Oldest`.

<!-- section: cisco-sources | objectives: 2.5.1 -->
## Collecting data from the Cisco sources

Each product answers a different question, so the script starts from the field you already have.

| Source | You have | You get | Access |
| --- | --- | --- | --- |
| **Cisco Umbrella** | Domain, internal IP or identity | DNS requests: domain, verdict, identity, time | OAuth 2.0 token, then `GET https://api.umbrella.com/reports/v2/activity/dns` with `from`, `to` and `limit` |
| **Cisco Secure Endpoint** | SHA-256, computer or event type | Events: file, path, parent process, user | API client ID and key, then `GET https://api.amp.cisco.com/v1/events` |
| **Cisco Secure Network Analytics** | Addresses, ports, period | Flows: bytes, packets, ports, start and end | Session cookie, then a flow **query job** |
| **pxGrid** (Cisco ISE) | IP address | User, MAC address, switch and port | Certificate or account approved on ISE, then a REST query |

Their behavior differs on the points where scripts fail:

- **Umbrella**: the [activity endpoint](https://developer.cisco.com/docs/cloud-security/umbrella-api-api-reference-reports-reporting-api-activity-get-activity-dns/) is made for targeted searches. For all the logs of a month, use the [export to an S3 bucket](https://www.cisco.com/c/en/us/support/docs/security/umbrella/224937-guide-to-centralized-umbrella-log.html): compressed CSV files, uploaded every ten minutes. A bucket managed by Cisco keeps them 30 days at most. Read the column order in the documentation of your log format version; don't guess it.
- **Secure Endpoint**: one page contains at most 500 events. Follow `metadata.links.next` until it is missing, and on HTTP 429 wait for the number of seconds given in [`X-RateLimit-Reset`](https://developer.cisco.com/docs/secure-endpoint/overview/).
- **Secure Network Analytics**: the [flow search](https://developer.cisco.com/docs/stealthwatch/enterprise/reporting-api-version-2/) is asynchronous. The script sends the query, polls its status until `COMPLETED`, then reads the results. A query can carry a [maximum number of records](https://developer.cisco.com/docs/stealthwatch/enterprise/use-case/): narrow the period rather than trusting a full page.
- **pxGrid**: it is an exchange of **context**, not a log store. The client is approved by an ISE administrator, finds the service (`com.cisco.ise.session`), obtains an access secret, then calls [`getSessionByIpAddress`](https://developer.cisco.com/docs/pxgrid/query-for-session-based-on-ip-address/). It can also subscribe to changes.

Paging correctly, with the third-party `requests` library:

```python
import os
import requests

url = "https://api.amp.cisco.com/v1/events"
params = {"event_type[]": 1090519054, "limit": 500}
auth = (os.environ["AMP_CLIENT_ID"], os.environ["AMP_API_KEY"])
events = []
while url:
    r = requests.get(url, params=params, auth=auth, timeout=30)
    r.raise_for_status()
    body = r.json()
    events.extend(body["data"])
    url = body["metadata"]["links"].get("next")
    params = None
print(len(events), "of", body["metadata"]["results"]["total"])
```

`raise_for_status()` stops on an HTTP error instead of treating it as an empty answer. Printing the received count next to the announced total shows an incomplete collection.

<!-- section: join | objectives: 2.5.1 -->
## Joining the sources into one timeline

No single source tells the whole story. You join them on a common field, **with the time**, because an address changes owner.

| Join | Field | Precaution |
| --- | --- | --- |
| Umbrella and Secure Endpoint | Internal IP address | The address seen by Umbrella may be that of a NAT device |
| Flow and user | IP address, through pxGrid | The session must cover the time of the flow (DHCP) |
| Endpoint and other endpoints | SHA-256 | Compare in lowercase: `Get-FileHash` writes uppercase |
| Domain and flow | Address resolved at that time | One address may host thousands of domains |

Result of a script that reads three saved JSON answers for 10.20.8.17, converts the times and sorts the rows:

```text
2026-12-14T01:52:10Z pxgrid    STARTED nadia.roy GigabitEthernet1/0/17
2026-12-14T02:15:00Z endpoint  Threat Detected: invoice.exe
2026-12-14T02:15:08Z umbrella  allowed updates.example.net
2026-12-14T02:17:02Z umbrella  blocked cdn.example.org
```

The conversion matters: Secure Endpoint gives the `timestamp` in **seconds**, Umbrella in **milliseconds**, pxGrid as ISO 8601 text. In Python, `datetime.fromtimestamp` without `tz` returns the **local** time of the workstation.

- **Proves**: the workstation behind this switch port, in a session opened by `nadia.roy`, detected a malicious file, then requested two domains. The first request was allowed.
- **Doesn't prove**: that this user opened the file, or that `invoice.exe` made the requests. The order in time is not a cause.
- **Next step**: search the allowed domain in Umbrella for all identities, query the flows to its address, and look for the process that made the request on the workstation.

> **Exam tip.** In a "what is wrong with this script" question, check in this order: the regular expression (anchor, unescaped dot), the type (string or number), the time (unit and zone), the paging, then the error handling.

<!-- section: key-points -->
## Key points

- Choose from the format: Bash for text lines, PowerShell for `.evtx`, Python for nested JSON and joins.
- Sort before `uniq -c`; use `grep -F` for addresses; exit status 1 means no match, 2 an error.
- `re.search` looks anywhere, `re.match` at the start only; convert ports and sizes to integers; count unparsed lines.
- `Get-WinEvent -FilterHashtable` filters at the source and returns the newest events first; `Import-Csv` returns strings.
- Umbrella gives domains and verdicts, Secure Endpoint files and processes, Secure Network Analytics flows, pxGrid the user and device behind an IP address.
- Follow the pages to the end, handle HTTP errors and 429, and poll asynchronous flow queries until they are complete.
- Join on a field **and** a time, all converted to UTC.
