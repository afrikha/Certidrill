Security tools exchange data as text: an API answers in JSON, a scanner exports XML, a report arrives as CSV, a proxy error comes back as an HTML page. Topic 4.4 asks you to **recognize** these formats, and what breaks them. Topic 4.10 asks you to **use** Bash: move around the file system, manage files and work with environment variables. An analyst uses both together, for example to check a collected log and extract the five lines that matter.

<!-- section: four-formats | objectives: 4.4.1 -->
## One alert in four formats

```json
{"alerts": [{"id": 4411, "severity": "high", "host": "ws-042", "user": null, "tags": ["dns", "c2"]}]}
```

```text
id,severity,host,comment
4411,high,ws-042,"DNS beaconing, 60 s interval"
```

```text
<?xml version="1.0" encoding="UTF-8"?>
<alerts>
  <alert id="4411" severity="high">
    <host>ws-042</host>
  </alert>
</alerts>
```

```text
<!DOCTYPE html>
<html>
  <body><table><tr><td>4411</td><td>high</td><td>ws-042</td></tr></table></body>
</html>
```

| Format | Recognize it by | Structure | Typical use in a SOC |
| --- | --- | --- | --- |
| JSON | `{ }` objects, `[ ]` arrays, `"name": value` pairs | Nested, typed values | REST APIs, STIX objects, cloud logs |
| CSV | One record per line, commas, often a header line | Flat table, everything is text | Exports, indicator lists, spreadsheets |
| XML | Tags chosen by the application, one root element, `<?xml ... ?>` | Nested, attributes and elements | Windows event details, scanner reports, older APIs |
| HTML | `<!DOCTYPE html>`, fixed tag names (`html`, `body`, `table`, `a`) | A page to **display** | Web pages, phishing pages, error pages |

YAML, which writes nesting with indentation and `key: value` lines, isn't in the topic's list, but you meet it in Sigma rules, pipelines and Ansible playbooks.

> **Exam trap.** XML and HTML both use angle brackets. In XML the tag names describe the **data** (`<severity>`); in HTML they describe the **page** (`<td>`). A script that expects JSON and receives `<!DOCTYPE html>` has usually reached a login page, a proxy or a wrong URL, not the API.

<!-- section: format-rules | objectives: 4.4.1 -->
## The rules that make a file valid

| Format | Rules to know | Typical error |
| --- | --- | --- |
| JSON (RFC 8259) | Six kinds of value: object, array, string, number, `true`/`false`, `null` (lowercase). Names and strings in **double** quotes. No comment, no trailing comma. UTF-8 between systems. Names should be unique in an object: with a repeated name, programs behave differently | `{'id': 1}` or `{"id": 1,}` is refused |
| CSV (RFC 4180) | Fields that contain a comma, a double quote or a line break go in double quotes; a double quote inside is **doubled**. Same number of fields on each line. Spaces belong to the field | An unquoted comma shifts every following column |
| XML 1.0 | Exactly **one** root element, tags nested correctly and all closed, names case-sensitive, attribute values quoted, `&` and the less-than sign written `&amp;` and `&lt;` | `<Host>` closed by `</host>` |
| HTML | Tag names not case-sensitive, some elements never closed (`br`, `img`, `meta`), some closing tags optional | An XML parser refuses a valid HTML page |

Two XML words to distinguish: a document is **well-formed** when it follows the syntax, and **valid** when it also follows its declared structure (a DTD or a schema). A well-formed report can still miss a field your script needs.

In JSON, `"port": 443` is a number and `"port": "443"` a string; `null`, an empty string and an absent name are three different things. A script that treats them alike reports a missing user as a user called `None`.

Reading an exhibit, follow the path from the outside: in the JSON above, the host is `data["alerts"][0]["host"]`. The brackets of `alerts` announce a **list**, so you need an index or a loop. A log export often has one JSON object **per line**: the whole file isn't one JSON document, so parse it line by line.

RFC 4180 describes common practice and says that no formal specification exists. Expect semicolons as separators, a byte order mark, other line endings, or no header, and look at the first lines before you parse.

> **Exam trap.** Don't split CSV on commas by hand. `line.split(",")` or `cut -d,` breaks on `"DNS beaconing, 60 s interval"`: use a CSV parser when a field can be quoted.

<!-- section: choose-convert | objectives: 4.4.1 -->
## Choosing, converting and parsing safely

| Need | Format |
| --- | --- |
| Send an alert with nested objects to a SOAR API | JSON |
| Give 300 blocked addresses to an analyst who uses a spreadsheet | CSV |
| Read the export of a tool that offers only XML | XML, converted to JSON on arrival |
| Publish a dashboard for managers | HTML |

Conversion can lose information. Nested JSON doesn't fit in a flat table: a list of three tags becomes three rows, three columns or one text cell, and you must choose. CSV also loses types, so `007` may become `7` in a spreadsheet and a long identifier may be rounded: Excel keeps 15 significant digits.

`jq` reads JSON on the command line. From a file with two alerts, keep the high ones and write CSV:

```bash
jq -r '.alerts[] | select(.severity == "high") | [.id, .host] | @csv' alerts.json
# 4411,"ws-042"
```

Data from outside is untrusted input. An attacker who controls an XML document can try to make the parser read local files, open network connections or exhaust memory: keep the parser up to date, refuse documents with a `DOCTYPE` if you can, otherwise disable external entities, and limit the size. Open a suspicious HTML attachment as **text**, not in a browser. Log fields such as a user agent or a file name are also chosen by the attacker, so escape them before showing them in an HTML dashboard. In a CSV export, a spreadsheet can run a value that starts with `=`, `+`, `-` or `@` as a formula.

> **Exam tip.** "Which format is this?" is answered by the first characters. "Why does parsing fail?" is answered by the character at the reported position: a single quote, a trailing comma, an unescaped `&`, an unclosed tag.

<!-- section: bash-navigation-files | objectives: 4.10.1 -->
## Bash: navigation and file management

| Command | Effect |
| --- | --- |
| `pwd`, `cd /var/log`, `cd ..`, `cd -`, `cd` | Show the current directory; go to an absolute path, the parent, the previous directory, home |
| `ls -la`, `ls -lt` | List with permissions, owner, size and date, hidden files included; newest first |
| `mkdir -p case-1182/evidence` | Create a directory and its missing parents |
| `cp -p proxy.log evidence/`, `cp -r dir1 dir2` | Copy and **preserve** mode, owner and timestamps; copy a directory. `*` leaves out names that begin with a dot |
| `mv report.txt report-v2.txt` | Move or rename; replaces an existing target without asking (`-i` asks). If the directory `archive` doesn't exist, `mv dns.log archive` **renames** the file |
| `rm file`, `rm -r dir` | Delete, with no recycle bin |
| `chmod 440 proxy.log` | Read-only for owner and group, nothing for others. On a directory, `x` is the right to pass through it |
| `head`, `tail -f`, `less`, `wc -l` | First lines, follow a file that grows, page, count lines |
| `find /var/www -type f -mtime -1` | Files whose content changed in the last 24 hours; `-newermt "2026-12-14 02:00"` gives an exact start |
| `grep -rn "203.0.113.50" .` | Search recursively, with file name and line number |

`>` replaces the content of a file, `>>` appends, `|` sends the output to the next command, `2>` redirects error messages.

A typical collection keeps the original untouched and makes later changes visible:

```bash
mkdir -p ~/case-1182/evidence && cd ~/case-1182
cp -p /mnt/export/flows.csv evidence/
sha256sum evidence/flows.csv > flows.sha256
chmod 440 evidence/flows.csv
sha256sum -c flows.sha256
# evidence/flows.csv: OK
```

`&&` runs `cd` only if `mkdir` succeeds. The next line runs in any case: in a script, start with `set -e` to stop at the first failure. The matching hash proves that the copy hasn't changed **since the hash was computed**; it says nothing about what happened to the file before.

> **Exam trap.** `sort flows.csv > flows.csv` empties the file: the shell opens and truncates the target **before** `sort` reads it. Write to another file, and never work on the only copy of the evidence.

<!-- section: bash-pipelines | objectives: 4.10.1 -->
## Bash: extracting an answer from a file

Which internal host talked most, and how much did it send? The file `flows.csv` has a header and simple fields without quotes, so `cut` and `awk` are safe here:

```text
time,src,dst,bytes_out
2026-12-14T02:20:31Z,10.20.4.17,203.0.113.50,1200
2026-12-14T02:21:02Z,10.20.4.17,203.0.113.50,88000
2026-12-14T02:25:44Z,10.20.4.31,198.51.100.23,640
```

```bash
tail -n +2 flows.csv | cut -d, -f2 | sort | uniq -c | sort -rn
#       2 10.20.4.17
#       1 10.20.4.31

awk -F, 'NR > 1 { total[$2] += $4 } END { for (ip in total) print ip, total[ip] }' flows.csv
# 10.20.4.31 640
# 10.20.4.17 89200
```

Read a pipeline from left to right: skip the header, keep the second field, group equal lines, count them, sort by number. `uniq` only merges **adjacent** lines, which is why `sort` comes first. To count **different** hosts per destination, make the pairs unique with `sort -u`, then keep the destination and sort again. In `awk`, `$2` is the second field and `$NF` the last one. The first command counts records and the second adds bytes: many small records and one large transfer are different findings.

Every command returns an exit status: 0 for success, anything else for failure, readable in `$?`. A pipeline returns the status of its **last** command, unless `set -o pipefail` is active. So `grep` can find nothing, or fail, while `grep ... | sort` still returns 0, and `set -e` doesn't see the failure. Before a script replaces a file, use `pipefail`, or test the new file: `[ -s new.txt ]` is true only if it exists and isn't empty.

<!-- section: bash-environment | objectives: 4.10.1 -->
## Bash: environment variables

```bash
API=https://soar.example.com       # shell variable: no spaces around =
bash -c 'echo "child: [$API]"'     # child: []
export API                         # child processes started from now on inherit it
bash -c 'echo "child: [$API]"'     # child: [https://soar.example.com]
LOG_LEVEL=debug ./collect.sh       # set for this single command
printenv API                       # show one variable; env shows all of them
unset API                          # remove it
```

| Variable | Content |
| --- | --- |
| `PATH` | Directories searched for commands, in order, separated by colons |
| `HOME`, `PWD`, `OLDPWD` | Home directory, current directory, previous directory (`cd -`) |
| `USER`, `SHELL` | Account name, login shell |
| `HISTFILE` | File where the command history is saved |

- Double quotes expand variables (`"$HOME"`), single quotes keep the text as it is (`'$HOME'`). Quote variables that contain paths: a space would otherwise split them.
- A child receives a **copy**: a script can't change the environment of the shell that started it. To load variables into the current shell, use `source settings.sh`. On Linux, `/proc/<PID>/environ` shows the environment that a process received at its start.
- A variable set at the prompt disappears with the session. To keep it, add the `export` line to a startup file such as `~/.bashrc`.
- An undefined variable expands to nothing. In a script, `set -u` turns that into an error, and `${CASE_DIR:?not set}` stops with your message.

> **Exam trap.** `rm -rf "$CASE_DIR/tmp"` with `CASE_DIR` undefined becomes `rm -rf /tmp`. The defense is `set -u` or `${CASE_DIR:?not set}`, not only the quotes.

Environment variables are better than source code for an API token, but they aren't a vault: every child process inherits them, and a program that prints its environment in a debug log discloses them. Type `read -rs API_TOKEN; export API_TOKEN` rather than writing the secret on the command line, where it stays in the history. In production, use a secrets manager and short-lived tokens.

When you investigate a host, the same facts become clues: an unusual directory at the start of `PATH`, a changed startup file or an unexpected `HISTFILE` value deserve a question. Compare them with the baseline; alone, they prove only that somebody changed a setting.

> **Exam trap.** A script that works when you type it but fails from a scheduler such as cron often depends on your environment. The scheduled job has a shorter `PATH` and none of your exported variables: use absolute paths and define what the script needs.

<!-- section: key-points -->
## Key points

- JSON: braces, brackets, typed values, double quotes, no trailing comma. CSV: flat, text only, quotes around commas. XML: one root, everything closed, case-sensitive. HTML: a page to display.
- HTML received instead of JSON means a login page, a proxy or a wrong URL.
- Well-formed = correct syntax; valid = also follows the declared structure.
- Parsers, not `split(",")`; outside data is untrusted, XML entities included.
- `cp -p` keeps timestamps, `sha256sum -c` checks integrity since the hash, `>` replaces and `>>` appends.
- `sort | uniq -c | sort -rn` counts and ranks; a pipeline returns the status of its last command unless `pipefail` is set.
- `export` makes a variable visible to child processes; without it, only the current shell has it. Undefined variables are empty unless `set -u` is on.
- Tokens: not in code, not in the history; environment variables at least, a secrets manager in production.
