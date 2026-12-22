# QZ-cbrfir-31-alert-logs-correlation: quiz of chapter 31 (objectives 3.1.1, 3.2.1)

10 questions: 6 single, 2 multi (3, 9), 1 dragdrop (7), 1 ordering (8). Difficulty 1, 1, 2, 2, 2, then 3. Objectives: 3.1.1 in 1, 3, 5, 6, 8; 3.2.1 in 2, 4, 7, 9, 10. The correct answer is the longest option in 1 of 6 single questions (question 4, by one character).
Check: `npx tsx factory/check-quiz.ts cbrfir 31-alert-logs-correlation`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 38 questions `cbrfir-3a-log-*` and `cbrfir-3a-cor-*` were read first, then the close questions of the other batches. Nearest pairs, with the difference:

- 04 and `3a-cor-exfil-content`: there, the auditing is active and the host answers; here, it was never configured and only the network can answer.
- 05 and `3a-log-4625-substatus`: here, the code of a locked account and what it does not say about the password.
- 06 and `4b-net-upload-conclusions`: here, a SIEM rule built on a byte count without direction, contradicted by the flow records.
- 07 and `3a-cor-4776-destination`: here, the domain account against the local account, among five events.
- 09 and `2b-log-task-logon-session`: here, the limits of the Logon ID (other computer, restart), not a simple match.
- 10 and `3a-cor-match-phishing-question`, `3b-mit-mailbox-takeover`: here, a decision for each user from contradictory sources (link scanner, phone outside the proxy).

## Doubts

- 06: the Cisco page defines `bytes` in 302014 as "The data transfer of the connection". That the figure covers both directions is a deduction from this wording and from the absence of any direction field. The answer rests on the flow records, which give the direction. The 4 % difference between the totals (headers) is an invented but plausible value.
- 05: that a locked account gives the same code for a right or a wrong password is deduced from the meaning of the code. The question only says that the events do not tell. `Status 0xC0000234` with `SubStatus 0x0` is the layout of the sample event on the Microsoft page.
- 08: the Snort pages read show `[would_drop]` in the alert line and define the action `drop`; they do not show the tag `[drop]` in an `alert_fast` line. The question uses it as the chapter does. The ranking is an invented runbook, given in full in the stem.
- 07 to 10: event tables are condensed by hand, with documented field names. The Logon ID values are invented; an identical value on two computers is improbable but possible.
- 04, 10: SP 800-61 Rev. 2 is withdrawn (April 2025). It is cited, as in the bank, for its text on event correlation and on network flows as a source (section 3.2). The PDF was fetched, then read as text. Rev. 3 was not read for this quiz.
- 10: the three decisions are defined in the stem. They do not come from a published playbook.

## Chapter to complete / correct

All points are in `31-alert-logs-correlation`.

- Section `siem`, sentence "The [`SubStatus`](...) and the number of accounts give the technique:" and the table row "`0xC0000234` | The account is already locked". The sample 4625 event on the Microsoft page has the lock code in **Status** (`0xc0000234`) and `SubStatus` `0x0`. Add that both fields must be read. Source: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625
- Section `syslog`, sentence "**302014**: the same connection, number 48211, ended normally after almost 42 minutes and 1,987,442 bytes." Add that this figure has no direction and that `outbound` does not describe the direction of the data, so flow records are needed to separate an upload from a download. Source: https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/asa-syslog/syslog-messages-302003-to-342008.html
- Section `keys`, table row "Logon ID | Events of **one** Windows computer | Unique only between two restarts of that computer": correct. A source can be added: https://learn.microsoft.com/en-us/windows/win32/secgloss/l-gly (entry "logon identifier").
- Section `by-incident`, sentence "4625 is logged on the computer where the logon was attempted." Add that 4624 is logged on the computer that was accessed, which decides the case of a network logon. Source: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624
- Section `ids-ips`, table row "`[drop]` | Action taken; ...": the page linked there shows only `[would_drop]`. Confirm the tag `[drop]` on a source or present the example as a local layout. Source: https://docs.snort.org/start/alert_logging

No error was found in the mock-exam questions that were read.
