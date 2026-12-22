# Q-cbrfir-2c — questions, CBRFIR domain `techniques` (2026-12-22)

43 questions, prefix `cbrfir-2c-`: 2.5.1 = 19, 2.6.1 = 24. Types: single 32, multi 7, dragdrop 3, ordering 1. Difficulty: 12 easy, 21 medium, 10 hard. Exhibits in 15. Correct letters of the single questions: 8 of each.

`CERT=cbrfir npx tsx factory/validate.ts --prefix cbrfir-2c-`: 0 problem(s); `content:validate`: 0 warning(s).

## Sources read

- developer.cisco.com (WebFetch, which summarizes): Secure Endpoint API overview and authentication, Umbrella "Get Activity DNS", Secure Network Analytics "Use Case", pxGrid "Query for Session based on IP Address".
- Volatility 3 2.29.0 documentation (manual page, symbol tables, basics, tutorials, page of each plugin used), Sysinternals pages of each tool used, SANS SIFT page, tcpdump(1) and pcap-filter(7).
- Python 3.15 documentation (re, json, csv, collections, datetime), Requests, Microsoft Learn (Get-WinEvent, FilterHashtable, Select-String, Import-Csv, comparison operators), man7.org (grep, uniq, bash).

## What was run

- Run locally with invented data: the grep, uniq and regular expression examples, the `json.load` error, the `else` branch of `bash-unreadable-is-clean` (with a missing file), the tcpdump filters, the port scan and truncated capture exhibits (files made for the purpose). In the second line of the truncated capture, the sequence numbers were edited by hand to follow the first line.
- Not run (tools not available here): PowerShell, Volatility 3, Sysinternals. Those questions rest on the documentation. The result table of `ps-csv-bytes-text` was worked out by hand from the string comparison rule.

## Doubts

- `se-follow-pages`, `umbrella-period-required`, `pxgrid-session-too-late`: field names come from the pages, values are invented and the extracts shortened. The Umbrella page lists the 400 error but not its cause for a missing period; the question rests on `from` and `to` being required.
- `join-epoch-units`: milliseconds are documented for Umbrella. The endpoint value in seconds is given as data in the exhibit, without naming Secure Endpoint, because its event reference page showed no content.
- `sna-poll-flow-job`: the use case page describes the associated flows query; its status and results go through the same flow query endpoints. The page "Reporting API version 2", linked in chapter 25, returned the DevNet home page.
- `vol-dumped-hash`: no page states that the hash differs; it follows from the PE base relocations and the process data that changes. The question asks only for the next step.
- `match-cisco-sources`: the two references cover Umbrella and pxGrid; the roles of the other products follow the profile and chapter 25.
- `sift-super-timeline`: "Plaso/log2timeline (Timeline Generation Tool)" is on the SANS page; the roles of bulk_extractor, ClamAV and RegRipper are general knowledge.
- `vol-match-plugins` and chapter 26: `windows.netscan` may return remains of old connections; the question says "communicate with", not "at the time of capture".

## Chapter to complete / correct

- `25-parsing-scripts`, section `cisco-sources`: "By default a query returns 1,000 records (10,000 at most)" and "criteria of different types are combined with AND, several values of the same type with OR" could not be confirmed here (see above). To check, or to remove. No question uses them.
- `25-parsing-scripts`, section `python`: "`re.match` only tests the **start**" is right. Add "Since Python 3.15 it is also named `re.prefixmatch`, and `match` is soft deprecated." (https://docs.python.org/3/library/re.html; `py-match-start`)
- `25-parsing-scripts`: a file with one JSON object on each line is absent. Add "`json.load` expects one document; for a file with one object on each line, call `json.loads` on each line." (https://docs.python.org/3/library/json.html; `py-json-lines`)
- `26-volatility-sysinternals-sift-tcpdump`, section `volatility-syntax`: add "`--single-swap-locations` adds a page file to the image." (https://volatility3.readthedocs.io/en/latest/vol-cli.html; `vol-add-page-file`)
- Same chapter, section `sysinternals`: add "Autorunsc `-z` scans an offline Windows system" (https://learn.microsoft.com/en-us/sysinternals/downloads/autoruns; `autoruns-offline-system`), "`procdump -mp` excludes the largest private area above 512 MB" (https://learn.microsoft.com/en-us/sysinternals/downloads/procdump; `procdump-large-region`), "`streams -d` deletes the streams" (https://learn.microsoft.com/en-us/sysinternals/downloads/streams; `streams-without-deleting`) and "PsLoggedOn shows your own logon on the remote computer" (https://learn.microsoft.com/en-us/sysinternals/downloads/psloggedon; `psloggedon-own-logon`).
- Same section: "An entry that starts `rundll32.exe` with a malicious DLL is based on a Microsoft file" and is hidden with the signed entries. From memory, recent versions of Autoruns keep Microsoft host programs such as rundll32.exe visible; the page read says nothing on it. To check; no question depends on it.
- Same chapter, section `tcpdump`: add "`-B` enlarges the capture buffer" next to the paragraph on dropped packets, and "with `-G`, `-W` ends the capture after that number of files". (https://www.tcpdump.org/manpages/tcpdump.1.html; `tcpdump-kernel-drops`, `tcpdump-ring-buffer`)
