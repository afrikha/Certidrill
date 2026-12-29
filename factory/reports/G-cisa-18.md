# G-cisa-18 — questions, second series, domain `protection`, 5.5.3 to 5.5.5 (2026-12-29)

## Result
- 36 `single` questions, English only, `status: draft`, prefix `cisa-x18-`: 12 for each of 5.5.3, 5.5.4 and 5.5.5. None missing.
- Difficulty: 8 easy, 17 medium, 11 hard (22 / 47 / 31 %). Right answers: 9 in each position. The right option is strictly the longest in 8 questions and strictly the shortest in 5. Stems with their question: 70 words at most, tables and lists not counted.
- `validate.ts` and `content:validate` with the prefix: 0 problem. `dups.py` at 0.6: no pair with this batch. At 0.25, the closest pairs were compared by meaning.
- Four questions keep a fixed order (`shuffle: false`): four-series-and-no-alert, clock-put-back-by-twenty-minutes, four-alerts-closed-as-a-test, three-values-for-each-disk.

## Same subject as another question, other decision (to be read by a person)
- three-values-for-each-disk / 5c-a-value-that-changed-on-one-copy: there, is the original still evidence; here, which fault a second copy repairs.
- clock-put-back-by-twenty-minutes / 5c-a-file-deleted-and-a-connection: a corrected clock and numbered entries here, two time zones there.
- three-sources-from-five-o-clock / 5c-four-sources-about-one-employee: a schedule with durations here, the first source there. Memory comes last here, the reverse of the usual order.
- message-that-lasts-one-minute / 5c-files-erased-one-after-another: photograph here, cut the power there.
- phone-that-can-be-erased-from-afar / qz-55-10: isolate the device here, keep it powered there.
- ten-thousand-lines-in-one-hour / x10-audit-log-full-on-a-sunday: an attacker's purpose here, a rule for a full log there.
- three-days-to-count-the-files / 2b-three-limits-in-one-contract and x06-confirmed-after-three-weeks: content of the first notice here, time limits there.
- four-causes-and-four-actions / 5c-ten-old-flaws-each-quarter: choose the action that treats the cause here, find the cause there.
- one-morning-at-the-door and somebody-else-at-my-desk both use the door system: an anomaly to notice, then a statement to test.
- Dropped because the bank has the decision: old logs in a format that no program reads (4b-plans-readable-for-thirty-years), correction of the flaw before a server returns (5c-attackers-back-in-june, near).

## Deduced results
- Recalculated with a script: four-series-and-no-alert (at most 4 failures in ten minutes in series 1 and 4, 5 in series 3), traces-since-the-first-of-march (1 March to 29 May = 90 days), connection-records-for-thirty-days (2 July, 22 July), three-sources-from-five-o-clock (one order out of six works), fifteen-minutes-after-the-agreement (13 to 17 minutes; 31 from the report).
- Worked out by hand: clock-put-back-by-twenty-minutes (14:30), ten-thousand-lines-in-one-hour (10,400 against 10,000), signed-for-fifty-two-weeks (31 and 21), three-values-for-each-disk.

## Answers that rest on judgement, no page states them (human review)
- closed-at-the-hour-announced: the NCSC asks for alternative communications, and SP 800-53 (IR-9) for a channel not linked to the spill; neither describes attackers who read the team's mail.
- each-closed-door-opens-another: the NCSC speaks of eradication in a single pass, SP 800-184 of understanding the attackers' presence first; "together, now" is our conclusion.
- two-hours-without-the-pharmacy-server: SP 800-86 weighs evidence against interruption; the spare machine is our solution.
- ten-thousand-lines-in-one-hour: SP 800-92 describes the overwriting; the attacker's intention is deduced.
- signed-for-fifty-two-weeks, fifteen-minutes-after-the-agreement, traces-since-the-first-of-march, three-values-for-each-disk: reasoning on the facts; the references support the principle.
- user-name-that-looks-like-a-password: SP 800-92 says that a policy must cover such disclosures; the first step is ours.
- connection-records-for-thirty-days: SP 800-86 says that a provider's records typically require a court order. That a provider sets records aside on request is stated in the stem, not a general rule.
- deputy-on-the-day-of-the-attack: the NCSC recommends deputies; the exercise led by the deputy is our conclusion.
- The points flagged as unsupported in `C-cisa-5.md` for chapter 55 (alterable against short log, first action after finding an intrusion, when to call a specialist, incident figures, order between memory and network connections) aren't used as the deciding point.

## Second answer still close (what decides)
- each-closed-door-opens-another: watching longer is defensible in a targeted attack; the investigation is complete.
- user-name-that-looks-like-a-password: fewer readers is a good measure; the password is already exposed.
- message-that-lasts-one-minute: saving the message would keep it too; the rules forbid writing to the computer.
- phone-that-can-be-erased-from-afar: SP 800-101 gives three methods, each with drawbacks (flight mode, switching off, shielded container). Flight mode isn't offered; the code asked for after a restart rules out switching off.
- copy-of-a-server-in-service: SP 800-86 advises against a full copy of a disk in use, because it can't be validated; the stem says that the server had to stay in service.

## Rule 19
- Usual careful answers (watch longer, a second reviewer, more exercises, longer retention, an alert, a longer report, memory first) are wrong options in about 14 questions. About 14 questions offer names, times, numbers or table lines that mean little without the stem.
- I read the options without the stems myself; this isn't an independent measure. Most likely to be guessed: nine-hundred-failures-on-one-line, two-hours-without-the-log-server, rated-low-from-monday-to-friday, restored-but-still-threatened, copy-of-a-server-in-service.

## Sources
- Read by extracts, with curl's own identity: NIST SP 800-53 Rev. 5 (AU-3, AU-5, AU-6, AU-11, IR-4, IR-6, IR-8, IR-9), 800-61 Rev. 3, 800-86, 800-92, 800-101 Rev. 1, 800-184; RFC 3227; NCSC (logging, incident management); OWASP Logging Cheat Sheet; MITRE ATT&CK T1014.
- SP 800-86 and SP 800-92 (2006), SP 800-101 Rev. 1 (2014) and SP 800-184 (2016) are old; I saw no withdrawal notice on their pages. No question names a hash algorithm.
- No site refused access. isaca.org and the hosts known to refuse were not opened.
- Organizations, dates and figures are invented.

## Errors found elsewhere
- None in the sections of chapter 55 or in the 27 existing questions of these objectives.
