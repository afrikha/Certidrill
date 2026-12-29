# G-cisa-15 — second series, domain `protection`, 5.2.1 to 5.2.4 (2026-12-29)

## Result
- 48 `single` questions, English only, `status: draft`, prefix `cisa-x15-`: 12 for each of 5.2.1, 5.2.2, 5.2.3 and 5.2.4. **None missing.**
- Difficulty: 11 easy, 24 medium, 13 hard (23 / 50 / 27 %). Right answers: 12 in each position. The right option is strictly the longest in 5 questions, strictly the shortest in 8. Stems: 70 words at most, without the final question and the bullet lists.
- `validate.ts` and `content:validate` with the prefix: 0 problem. `dups.py` 0.6: no pair with this batch. At 0.25: the closest pairs were read, and they test another decision.
- No question uses `shuffle: false`.

## Closest existing questions (compared by meaning)
- another-way-to-sign-in / 5c attacks-before-the-security-keys (0.38): there, which attack the keys don't stop; here, a weaker way left open beside them. Also near 5a passwords-older-than-the-sign-in-service (a local password beside single sign-on).
- rights-that-ended-at-six / 5c mail-still-read-on-thursday: both end with closing a session. There, a stolen session after an attack; here, rights read once, when the session opens.
- twenty-six-people-with-full-rights / 5a cancelled-sales-and-the-cashier-role: both end with a narrower role, for a different reason.
- one-hundred-percent-of-the-rights / x06 silence-counts-as-agreement: a tool that decides after thirty days, against a contract clause.
- teams-change-but-titles-do-not / 5a twelve-salaries-that-stopped: both look for cases outside the population tested; here, transfers.
- files-that-one-account-can-open / 4b creator-leaves-on-friday: a file to keep, against a flow to move.
- One idea was dropped before writing: contractors missing from the human resources list (already 2b contractors-who-have-left). It was replaced by four-end-dates.

## Deduced results
- Worked out from the rule in the stem: four-attempts-with-one-password (the two accepted passwords share their first eight characters), sign-in-outside-any-loan, two-calls-without-an-answer (17 minutes; review less than six hours later), one-hundred-percent-of-the-rights (3,100 decided by owners), first-password-for-everyone, four-end-dates, four-approvals-and-four-openings, copy-in-another-folder, two-rival-banks.

## Answers that rest on judgement (human review)
The reference supports the principle, and no page states the answer.
- approvals-by-an-owner-who-retired: the reason why the account stayed open matters too; the word FIRST and the possible abuse decide.
- account-that-nobody-claims: deletion is defensible; the stem says that it can't be undone, while disabling can.
- accounts-opened-by-a-program: a strict reader would want an approval in each person's name; the owners approved the rights of each job.
- new-tasks-on-the-first-of-june: the owners can review 500 people a month, which excludes the full review.
- override-for-six-hundred-people, technicians-who-reset-passwords, nine-hundred-roles-for-six-jobs: priority or design choice.
- one-password-for-two-hundred-customers: IA-5(5) concerns delivery and installation; its extension to a maintenance password is ours.
- maintenance-as-a-reason: the Microsoft page describes a justification and an approval; the quality of the reason is our point.
- four-emergency-accounts-tonight: the Microsoft page concerns one cloud directory; the extension to other systems is ours.
- an-average-of-less-than-a-day: PCAOB AS 1105 is written for audits of financial statements; only the idea of relevance is taken.

## Rule 19
- The usual prudent answers (review more often, a second person, record and read, train, speak to the owner, wait for the next review) are WRONG options in more than half of the questions. In four questions the auditor finds that a situation is acceptable, or keeps the existing measure: two-calls-without-an-answer, accounts-opened-by-a-program, extract-that-cannot-be-saved, four-accounts-used-by-several-people.
- About 15 questions offer names, days or systems that mean little without the stem.
- I read the options without the stems myself; this isn't an independent measure. Most likely to be guessed: four-files-copied-from-a-server, button-that-clerks-cannot-see, screens-missing-from-the-list, administrator-for-twenty-minutes, account-that-nobody-claims, rule-that-waits-for-evidence.

## Unverified or limited facts
- None is used knowingly. SP 800-63B-4 allows a new authenticator to be registered after a password alone when the account has nothing stronger; sixty-people-without-a-telephone therefore cites SP 800-53 (IA-5), and doesn't say that the SP 800-63 series forbids it.
- NIST IR 7316 dates from 2006 and IR 7966 from 2015; their pages show no withdrawal. Principles only.

## Sources
- Read by extracts, with curl's own identity: SP 800-53 Rev. 5 (AC-2, AC-3, AC-5, AC-6, IA-2, IA-4, IA-5, IA-11, PS-4, PS-5), SP 800-63B-4, SP 800-63C-4 (not cited), SP 800-162, IR 7316, IR 7966; OWASP Authorization Cheat Sheet; three Microsoft Learn pages (emergency access, privileged identity management, access reviews); PCAOB AS 1105.
- No site refused access. isaca.org and the hosts known to refuse were not opened. One guessed Microsoft Learn address answered 404.

## Errors found elsewhere
- None in the questions, the quiz and the chapter read for these objectives.

## Incident
- The first downloads landed for a few minutes at the root of the repository (30 files, all from this task) instead of the work directory. They were moved out by name; `git status` shows nothing left there.
