# C-cbrfir-4 — course report (2026-12-22)

Chapters written (English only): `25-parsing-scripts` (2.5.1), `26-volatility-sysinternals-sift-tcpdump` (2.6.1), `31-alert-logs-correlation` (3.1.1, 3.2.1), `32-attack-vectors-mitigation` (3.3.1). `check-cert`: 0 problems. About 1,740 / 1,980 / 2,090 / 1,915 words.

Chapters 25, 26 and 31 share one invented case (FIN-PC017, 10.20.8.17, 203.0.113.66). Chapter 32 has its own (Brightwater).

## Sources read

- Cisco: Umbrella reporting API (activity, authentication) and S3 export article; Secure Endpoint v1 events (OpenAPI file); Secure Network Analytics authentication and Reporting API v2; pxGrid overview and session query; ASA syslog messages 106023, 302013, 302014; Threat Defense security event messages.
- Microsoft Learn: Get-WinEvent, Select-String, Import-Csv, ConvertFrom-Json, Get-FileHash; Sysinternals tool pages; events 4624, 4625, 4663, 4697, 4768, 4769, 4771, 4776, 5140, 5145.
- Python `re`, `csv`, `ipaddress`; man7.org for grep and uniq; Volatility 3; SANS SIFT page; Plaso; Sleuth Kit man pages; tcpdump and pcap-filter; Snort 3; RFC 3164, RFC 5424.
- NIST SP 800-61 Rev. 2 (§3.2) and Rev. 3, glossary "attack surface"; OWASP Attack Surface Analysis; ATT&CK Initial Access and mitigations; CVSS v4.0.

## What was executed

- Bash pipeline, `denied.py` and the timeline script: run on invented data, the outputs shown are real. The timeline script itself is described, not printed.
- The Secure Endpoint paging script was only compiled: no API was called.
- tcpdump 4.99.4: the exhibit is its real output on a synthetic capture. SYN options were removed and only the time is shown.
- Volatility 3 (2.28.2): options and plugin names checked with `--help`. No image was analyzed; the `windows.cmdline` exhibit is invented in the documented columns.
- **PowerShell was not executed** (no `pwsh` here), nor were the Sysinternals and Plaso commands. They were written from the documentation.

## Doubts

- **Umbrella CSV columns**: the log format pages on securitydocs.cisco.com were empty. No column is given; no question on the column order.
- `re.match` is soft-deprecated since Python 3.15 in favor of `re.prefixmatch`. The chapter teaches the behavior only.
- Volatility: `windows.malfind` still works in 2.28.2 but is marked deprecated; the current name is `windows.malware.malfind`. Accept both in questions.
- tcpdump: the manual documents only `-n`, which already covers addresses and ports. Avoid questions that oppose `-n` and `-nn`.
- Plaso commands come from plaso.readthedocs.io, which `lib/vendors.ts` doesn't accept, so there is no link.
- The SIEM alert (31) and the consolidated timeline (32) are invented summaries, not product layouts; the text says so.
- Syntheses, not quotations: the four verdicts, the table of data by incident type, the expected evidence per vector, "remove, restrict, protect", and the constraint table. A question on them must rest on the facts of its stem.
- SP 800-61 Rev. 3 has no list of vectors: the categories are attributed to Rev. 2. The NIST glossary has no `attack_vector` page (404).
- Not covered: IOS login syslog messages (no sample line found in the guide read).
- Access: no refusal by www.cisco.com. Some WebFetch calls to it were sent in the same message as calls to other sites, never two to www.cisco.com together.
