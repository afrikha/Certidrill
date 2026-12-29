# Q-cisa-5c — questions, domain `protection`, 5.4.3 to 5.5.5 (2026-12-28)

## Result
- 44 `single` questions, English only, `status: draft`: 8 for 5.4.3 and 5.5.1, 7 for each of 5.5.2 to 5.5.5.
- Difficulty: 9 easy, 23 medium, 12 hard. Right answers: a 11, b 11, c 10, d 12. The right option is strictly the longest in 10 questions and strictly the shortest in 3. Average stem with its question: 60 words.
- `factory/validate.ts --prefix cisa-5c-` and `content:validate`: 0 problem. `dups.py` at 0.6: 0 pair in the bank. At 0.25: the pairs of the first draft with this prefix were read. I also compared by meaning with the stems of 5a and 5b present at that time; two questions were replaced because 5b already had the decision (approved destinations for outgoing connections; one rule that hides the real alerts).
- Two questions keep a fixed order (`shuffle: false`): time-to-discover-and-to-investigate, programs-from-a-clean-backup.

## Rule 19
- The usual auditor's answers (more tests, ask management, report, assess the risk, hold a meeting) are wrong options in 15 questions: a-value-that-changed-on-one-copy, attackers-back-in-june, branch-bought-in-july, correction-due-in-three-weeks, disks-from-the-training-room, files-erased-one-after-another, flight-lists-of-ten-years, forty-incidents-and-then-eighteen, mail-still-read-on-thursday, nine-hundred-drawings-in-two-evenings, renamed-files-at-ten-past-two, ten-old-flaws-each-quarter, thirty-days-instead-of-180, version-number-that-did-not-change, written-warning-for-an-employee.
- About 20 questions offer names, days or numbers that mean little without the stem.
- I read the options without the stems myself. This is not an independent measure. Keys most likely to be guessed: renamed-files, nine-hundred-drawings, copy-of-the-visible-files, attackers-back-in-june, diagnosis-in-the-error-log, correction-due-in-three-weeks, attackers-watched-for-two-days, three-thousand-servers.

## Second answer still close (what decides)
- files-erased-one-after-another: the usual advice (RFC 3227) is not to switch off. The case depends on files that are disappearing, and the specialist arrives too late. SP 800-86 lists the removal of power among the containment options and says that it can also damage open files.
- renamed-files: letting analysts disconnect a server is a sound measure; the delay came from the doubt before the call.
- systems-for-tonight-s-test: the rule in the stem (written consent of the owner of the servers) decides.
- written-warning-for-an-employee: counsel's written opinion and the settled outcome decide.
- mail-still-read-on-thursday: the review of other accounts is a good second step.
- thirty-days-instead-of-180: depends on the verified fact that nobody uses the printer messages.

## Professional judgement, no page states the answer (human review)
- drives-that-never-reached-the-list: SP 800-88 says that certificates show little without tracking from arrival; the comparison with purchases is ours.
- forty-incidents-and-then-eighteen: the recount is arithmetic; SP 800-61 supports only the regular evaluation of the response.
- attackers-watched-for-two-days: SP 800-61 warns of the danger of the delay and asks for legal advice; the condition for stopping is our conclusion.
- ten-old-flaws-each-quarter, account-given-to-the-testers, false-event-written-on-the-log-server: reasoning on the facts; the references support the principle.
- four-changes-of-bank-details: the NCSC recommends a second type of communication; that the sender must not have supplied it is our conclusion.

## Sources
- Read by extracts, with curl's own identity: SP 800-40 Rev. 4 (not cited), 800-53 Rev. 5, 800-61 Rev. 3, 800-86, 800-88 Rev. 2, 800-92, 800-115; RFC 3227; NCSC phishing guidance; OWASP cheat sheets (SQL injection, virtual patching, IDOR, CSRF, logging); MITRE ATT&CK T1110.003, T1110.004, T1499.003, T1539; FIRST CVSS 4.0 user guide and EPSS.
- isaca.org and the refused hosts were not opened. No site refused access.
- SP 800-86 (2006) recommends SHA-1: no question names a hash algorithm. No question depends on the order between memory and network connections.
- Organizations, dates and figures are invented; sums and dates checked.

## Deviations
- None on counts or types.
