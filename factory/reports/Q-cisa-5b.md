# Q-cisa-5b — questions, domain `protection`, 5.2.4 to 5.4.2 (2026-12-28)

## Result
- 56 `single` questions, English only, `status: draft`: 8 for each of 5.2.4, 5.3.1, 5.3.2, 5.3.3, 5.3.4, 5.4.1 and 5.4.2.
- Difficulty: 12 easy, 28 medium, 16 hard. Right answers: 14 in each position. The right option is strictly the longest in 12 questions. Average stem with its question: 61 words, 76 at most (four-ways-to-show-a-route); easy questions: 54.
- `validate.ts` and `content:validate` with the prefix: 0 problem. `dups.py` at 0.6: 0 pair among 600 questions. At 0.25: the pairs with this batch were read one by one: same subject, another decision. The stems of cisa-5a (5.2.x) and of the 44 questions of cisa-5c present at the end were also compared by meaning; one question was replaced because cisa-5c already tests a list of approved outgoing addresses.
- Three questions keep a fixed order (`shuffle: false`): four-rules-from-the-top, containers-that-share-a-system, nine-hundred-certificates-in-four-weeks.

## Rule 19
- The usual auditor's answers (more evidence, larger sample, talk to someone first, report it, assess the risk, more review) are WRONG options in 19 questions of 56: envelope-sealed-again, turbine-watched-day-and-night, password-on-a-public-website, six-names-and-a-group, from-a-machine-to-the-offices, nine-hundred-alerts-a-day, access-point-in-a-meeting-room, filter-that-follows-the-laptop, twelve-people-on-the-old-access, twenty-lost-phones, three-hundred-pcs-with-one-setting, list-that-nobody-reads, accounts-opened-with-a-bank-card, option-for-each-database, one-secret-key-per-session, signature-of-a-former-key, seven-days-for-a-replacement, engineer-who-never-saw-the-key, one-account-for-servers-and-mail.
- In several questions the well-known good practice is a wrong option, because a fact excludes it: seven-days-for-a-replacement (shared address), engineer-who-never-saw-the-key (replace the key), protection-stopped-on-tuesday (continuous checks), system-tool-started-by-a-document (list of programs), attack-to-stop-within-a-minute (copy of the traffic), phone-returned-by-an-employee (work area only), reading-of-a-meter (digital signature), image-corrected-on-monday (correct the image), three-programs-refuse (no check of revocation).
- About 22 questions offer names, places, rules or numbers that mean little without the stem.
- I read the options without the stems, then rewrote about 25 questions. This is not an independent measure: the two blind tests are still to be run. Keys most likely to be guessed: envelope-sealed-again, six-names-and-a-group, eight-days-before-the-patch, access-point-in-a-meeting-room, three-hundred-pcs-with-one-setting, list-that-nobody-reads, option-for-each-database, order-denied-by-a-bank, signature-of-a-former-key.

## Second answer still close (what decides)
- password-on-a-public-website: the search for misuse is needed too; the options that delay the change lose.
- who-reads-the-commands: the internal auditor has the knowledge; a weekly review would be a control of management.
- closed-from-january-to-december: nightly checks leave gaps of a day; no other source covers the year.
- list-that-nobody-reads: a look at the past year's sign-ins is useful too; the question asks for the recommendation that corrects the cause.
- three-hundred-pcs-with-one-setting: both corrections are needed; the word FIRST and the twenty new PCs a day decide.
- filter-that-follows-the-laptop: the company's standard decides, not the public checklist.
- twenty-lost-phones: the control is defined in the stem as the erasure, not the order or the protection of the data.
- traffic-recorded-today: rests on the assumption in the stem (2036).
- engineer-who-never-saw-the-key: a very cautious company would replace the key anyway; SP 1800-16 accepts to keep it when access was limited and logged.

## Professional judgement, no page states the answer (human review)
- 5.2.4: vault, sealed envelope, review of the log by a former administrator, abstention of the internal auditor. SP 800-53 supports accountability, change of shared secrets and separation of duties, not these exact cases.
- 5.3.1: direction of a test, path through several devices, priority between protection and service. SP 800-53 (AC-4, SC-7) supports the principles.
- 5.3.2: search for an intrusion after a late patch: SP 800-40 Rev. 4 says that an exploited flaw calls for incident response, not that the auditor must verify it.
- 5.3.4: tests of the customer's share after a clean report. The division of tasks comes from a Microsoft Learn page (rule 17); no product is named in the stem.
- 5.4.2: choice of the copy to destroy, arithmetic of the replacements.

## Sources
- Read by extracts, with curl's own identity: NIST SP 800-53 Rev. 5, 800-40 Rev. 4, 800-41 Rev. 1, 800-46 Rev. 2, 800-57 Part 1 Rev. 5, 800-94, 800-111, 800-124 Rev. 2, 800-125, 800-144, 800-153, 800-175B Rev. 1, 800-190, 800-207, SP 1800-16; RFC 5280; OWASP (Secrets Management, Cryptographic Storage); NCSC (quantum-safe cryptography); Microsoft Learn (shared responsibility). PCAOB AS 1105 (written for audits of financial statements: principle only). SP 800-53A is cited once for the principle of testing; its text was downloaded, not read in detail.
- Opened and not cited: SP 800-213, SP 800-63B-4, OWASP Key Management, NIST IR 8547 (a draft: not used as a source).
- SP 800-94 (2007), 800-111 (2007), 800-41 (2009), 800-125 and 800-144 (2011), 800-153 (2012) are old; their pages show no withdrawal: principles only.
- isaca.org and the refused hosts were not opened. No site refused access. Two guessed NIST addresses answered 404.
- Organizations, amounts and dates are invented; sums and dates checked.

## Deviations
- None on counts or types.
