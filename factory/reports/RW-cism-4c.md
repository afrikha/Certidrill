# RW-cism-4c — rewrite of the 45 questions of the batch (2026-12-28)

## What changed
- All 45 questions rewritten: stem with the deciding facts, four options, explanations. Ids, file names, objectives and `status: draft` kept.
- In most questions the SITUATION and the KEY are new: the step that used to be the answer is often already done in the stem. The first check of the keys no longer covers them; they need a new human check. The id sometimes describes the old case (`observe-while-encrypting`, `custody-gap`, `customer-reports-attack`, `two-criteria-open`).
- The usual "wise" sentence is a wrong option in 25 questions: access-and-interview, administrator-account-held, alarms-stay-on, blocked-messages, claims-manager-confirms, customer-reports-attack, directory-before-orders, dose-server-first, five-days-of-experts, five-small-reports, isolated-but-deleting, malicious-update, malware-deleted-next, no-logs-no-proof, observe-while-encrypting, open-case-folder, patient-attacker, ransom-decision-facts, rebuild-or-clean, stop-payments-saturday, supplier-with-remote-access, test-data-after-all, two-criteria-open, unusual-sign-ins, watch-after-return.

## Controls
- `validate.ts --prefix cism-4c-`: 0 problem. Key positions a 11, b 12, c 11, d 11. Key strictly longest in about a third of the questions.
- Difficulty 10 / 23 / 12 (easy / medium / hard). Before: 9 / 23 / 13. Stems are 50 to 70 words, easy ones included.
- `dups.py 0.25`: the pairs that contain a question of the batch share a subject, none the same decision.
- Options read without the stems by the author only: this is not an independent measure. Keys that may still be guessed: attacker-returns, open-case-folder, cause-still-debated, custody-for-every-case, spreading-to-backups, test-data-after-all (the only option that keeps the rating).

## Second answer still close
- rebuild-or-clean: a cautious hospital could still rebuild. Ordinary rights, complete records and a second team decide; SP 800-83 Rev. 1 gives these criteria.
- malicious-update: a bank could rebuild the servers anyway. The code never ran, according to an independent firm.
- isolated-but-deleting: copying the files during the deletion would save a part of them; the deletion is twice as fast.
- restart-loses-memory: the password might be found in the memory copy. The direct copy of the open files is certain.
- lost-encrypted-laptop: the finder "can" read the files, which doesn't mean that they will.
- customer-reports-attack: a thorough examination of the mail server could be defended without the domain and the records in the stem.

## Doubts for the human reviewer (judgement, no page states the answer)
- alarms-stay-on, authorized-night-action, clerk-computer, salaries-wrong-recipient, supplier-with-remote-access: the principle has a source, the choice for the case is our reasoning.
- access-and-interview: SP 800-53 PS-4 says that access may be disabled before the person is told; the early removal follows from legal counsel's condition in the stem.
- public-folder-of-patients: no page opened mentions search engines; the source supports stopping the damage first.
- restart-loses-memory: SP 800-86 says that files often can't be decrypted without the password; that the area is locked by a restart is a fact of the stem.
- observe-while-encrypting: SP 800-61 Rev. 3 mentions the redirection of an attacker and its danger; the three-day limit is ours.
- Neighbors by subject: authorized-night-action and 4a-production-stop-decision (who decides on a stop), logs-kept-seven-days and 4a-first-log-sources (which source first). Decisions differ.

## Sources
- Opened again and searched, not read whole: SP 800-61 Rev. 3, 800-83 Rev. 1, 800-86, 800-115, 800-122, 800-184, 800-34 Rev. 1, 800-53 Rev. 5, 800-161 Rev. 1, IR 8374 Rev. 1; NCSC pages on processes, technical response, disruptive attacks (immediate activities, recovery, critical decisions), ransom payment, takedown.
- New references: SP 800-83 Rev. 1, SP 800-115 and the NCSC pages on takedown and recovery. SP 800-83, 800-86, 800-115, 800-122 and 800-34 are old: lasting principles only.
- isaca.org was not opened. No access was refused.
