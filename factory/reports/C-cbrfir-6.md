# C-cbrfir-6 — report (2026-12-22)

Chapters written (EN only): `37-cisco-security-solutions` (3.8.1, 3.11.1), `41-antiforensic-techniques` (4.1.1), `42-web-server-logs` (4.2.1), `43-netflow-wireshark` (4.3.1). `check-cert`: 0 problems for these chapters. At most 2,200 words each by `wc -w`.

## Pages read

- **37**: Secure Network Analytics data sheet (datasheet-c78-739398) and "Security Events and Alarm Categories 7.5.2" (PDF); Management Center device configuration guide 10.0, Security Intelligence and Threat Intelligence Director; Umbrella end-of-life notice; Umbrella DNS User Guide on `securitydocs.cisco.com` (DNS log formats, Investigate pages); Secure Endpoint User Guide (PDF).
- **41**: NIST SP 800-86; RFC 3227; NIST IR 8006 (jurisdiction entries only); ATT&CK pages on proxies, guardrails, sandbox evasion, timestomping, data destruction, disk wipe, recovery inhibition; Sysmon page; event 1102; Volatility 3 `mftscan` source page.
- **42**: Apache 2.4 log files, `mod_log_config`, `mod_log_forensic`, `mod_remoteip`, security tips; NGINX log, core, realip and upstream modules; RFC 9110 (401, 403, 404, 500, 502, 503); ATT&CK Web Shell.
- **43**: RFC 3954; Flexible NetFlow guide 17.x; Catalyst 3850 Flexible NetFlow command reference; "Identifying the Effectiveness of Security Mitigations" on `sec.cloudapps.cisco.com` (table layout); Wireshark filter manual page, field references, User's Guide; `tshark` manual page.

`www.cisco.com`: one page per message, no refusal. One old command reference address answered 404. WebFetch gives summaries of long pages, and the ends of some were not read.

## Do not write questions on these

- Column order or exact spacing of `show flow monitor ... cache format table`: it depends on the record. The exhibit combines the columns of two Cisco examples.
- Whether ISE or another product contains automatically after a Secure Network Analytics alarm: the data sheet read does not describe it. The chapter only says that another product must act.
- An NGINX **error** log line: no page read shows its layout, so the chapter gives only its default level.
- "Impossible travel": the sign-in extract of chapter 41 is a simplified table, not the output of a product.

## Doubts

- My deductions, not sentences of the sources: the "blind to" column of 37; the reading of round seconds in 41; the choice between isolating and powering off during a wipe (no source found that settles it, the chapter says to weigh and record); the readings of status codes and sizes in 42; mean packet size and flag combinations in 43 (from the flag bits and header sizes).
- Security Intelligence, Threat Intelligence Director and retrospective events agree with the SNCF chapters 23, 41 and 42.
- The index points of 37 (32,000 and 4,000) are defaults of version 7.5.2: do not ask for the numbers.
- Umbrella: the end of sale is stated once, in 37.
- `references` in `course.yaml` are still empty for the four chapters (file not in this task).
