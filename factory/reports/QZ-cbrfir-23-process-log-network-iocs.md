# QZ-cbrfir-23 — quiz of chapter `23-process-log-network-iocs` (2026-12-22)

10 questions: 2.3.1 = 3 (q1, q3, q6), 2.3.2 = 4 (q2, q4, q7, q9), 2.3.3 = 3 (q5, q8, q10). Types: 7 single, 1 multi, 1 ordering, 1 dragdrop. Difficulty: 1, 1, 2, 2, 2, then 3. Correct letters of the singles: b, c, d, a, c, d, b. The correct answer is never strictly the longest option (tied in q7). `check-quiz.ts`: 0 problem, 0 warning.

## Sources read

- Microsoft Learn: events 4624, 4688, 4697, 5156, `mstsc`.
- AWS: CloudTrail record contents, `userIdentity` element.
- ATT&CK v20.1: T1021.001, T1030, T1055, T1071.004, T1218.011 (through the summary of WebFetch).
- Cisco Secure Network Analytics 7.5.3, Security Events and Alarm Categories: one WebFetch call; it returned the raw PDF, and the text was read from the copy that WebFetch saved. Same method for NIST SP 800-86 (not cited).
- OWASP Logging Cheat Sheet.

## Doubts

- Exhibits are invented. Windows events are condensed from the documented field names. The gateway log, the container output, the runtime event (q7), the flow tables (q8, q10) and the comparison table (q6) are analyst's extracts, not a product's layout.
- q7 shows a session reference in the application log. OWASP advises against logging session identifiers directly (use a hash); `s-44` is to be read as such a reference.
- The page of event 5156 describes `ProcessID` as hexadecimal, but its own XML example is decimal (4556). q10 uses decimal, like the chapter.
- The page of event 4624 warns that NTLM network logons have no TCP/IP details, so a real type 3 event can have an empty address. q10 shows an address.
- Nearest mock-exam questions: `cbrfir-2b-log-task-logon-session` (one Logon ID on one server; q9 follows a path over four computers), `cbrfir-2a-pr-ioc-from-process` (one host, where the hash is a good indicator; q6 compares two hosts, where the hashes are bad ones), `cbrfir-2b-net-own-baseline` (which comparison; q8 chooses a rule for a transfer split into small connections).

## Chapter to complete / correct

No error found in `23-process-log-network-iocs`. Optional additions:

- Section `host-logs`, sentence "The process and the connection share the PID: 4688 writes it in hexadecimal, and `0x1e38` is 7736.": add "Event 5156 shows it in decimal in the event data." (https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-5156, XML example)
- Section `network-anomalies`, row "Exfiltration | Outbound bytes far above the host's usual level, or to a new destination": add "Data can leave in small parts that stay under a per-connection limit: add up the bytes per host and destination." (https://attack.mitre.org/techniques/T1030/)
- Section `method`, sentence "An **indicator of compromise** is something you can search for on other systems: a hash, a path, a command line, an address, a pattern of behavior.": add "The hash of a legitimate Windows program that was abused, such as rundll32.exe, is not one: search for its command line and for the library it loaded." (https://attack.mitre.org/techniques/T1218/011/)
