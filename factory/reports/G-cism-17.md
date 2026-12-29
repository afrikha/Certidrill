# G-cism-17 — second series, domain `incident`, 4.3.3, 4.3.4, 4.3.5, 4.4.1 (2026-12-29)

## Result
- 56 `single` questions, English only, `status: draft`, prefix `cism-x17-`: 14 for each objective. **None missing.**
- Difficulty: 12 easy, 28 medium, 16 hard (3 / 7 / 4 for each objective). Right answers: 14 for each position. The right option is strictly the longest in 3 questions and strictly the shortest in 12. Stems with their question: 70 words at most, tables and lists not counted.
- `validate.ts --prefix cism-x17-` and `content:validate`: 0 problem. `dups.py` 0.6: no pair. At 0.25: the pairs were read, none has the same decision.
- Five questions keep a fixed order of options (`shuffle: false` at the root): intruder-from-one-to-four, four-backups-of-march, twelve-thousand-orders-waiting, fifty-thousand-without-asking, always-two-more-days.

## Replaced because of another question
- An hour without its time zone: same decision as `cism-x18-back-at-six-this-evening`.
- The latest time for a decision, counted back from an opening: same technique and same answer as `cism-x16-water-expected-on-thursday`.
- A second "separate network" question inside the batch.
- Batches x14, x15, x16 and x18 were compared by their answers, as present at that time (x18 wasn't finished). Compare 4.4.1 with x18 again once it is.

## Close subject, other decision (to be read by a person)
- no-order-saves-both-services / `cism-qz-43-06`, `cism-x15-one-team-four-systems`: same technique. Here, no order works, and the point is which owner to ask for more time.
- eight-hours-in-a-month / `cism-x18-four-stops-in-march`: a sum by process; a rule applied to single stops.
- four-backups-of-march / `cism-4c-backup-after-intrusion`: one backup for programs and data; two sources.
- first-week-of-september / `cism-4b-bia-peak-week`: order changed during the incident; analysis corrected before.
- one-attacker-in-two-subsidiaries / `cism-4c-five-small-reports`: threshold of the group; one incident with one lead.
- corrected-version-on-friday / `cism-4c-malicious-update`: side of the supplier; side of the customer.
- one-rebuild-before-monday / `cism-4c-rebuild-or-clean`: opposite facts.
- answers-to-secret-questions, four-keys-kept-by-a-supplier / `cism-4c-attacker-returns`: stolen secrets; other reasoning.

## Results computed with a script
false-orders-for-ten-hours (28,000 / 37,500 / 40,000 / 50,000), one-alert-in-four-is-real, intruder-from-one-to-four, twelve-thousand-orders-waiting (30 h), no-order-saves-both-services, bank-that-cut-the-payment-link, police-key-or-backups (120 h / 100 h), fifty-thousand-without-asking (50,000 on Sunday), eight-hours-in-a-month (8.5 / 7.5 / 7.5), always-two-more-days (4.7 days). All figures are invented.

## Answers that rest on judgement (the references support the principle only)
- sixty-computers-at-a-busy-time: keeping infected computers in use. Two laboratories, a blocked address and a replacement tonight decide. A strict organization could isolate them anyway. **To be checked first.**
- plan-read-by-the-intruder: acting at once and not at another secret hour.
- thirty-phones-from-a-van: lock before erasing; no page opened deals with stolen phones.
- platform-that-deletes-servers: deleting an attacked server. The automatic, verified copy accepted by the investigators decides; it is a fact of the stem, not that of a product.
- invoices-still-read-outside, infected-again-on-monday-at-six, reinstalled-on-an-empty-bench: diagnosis by elimination from the facts of the stem.
- pensions-calculated-twice: SP 800-34 describes concurrent processing, without a duration; that two months are enough follows from the facts of the stem (each rule used, four differences explained).
- stolen-files-on-a-rented-server: waiting for one day. The hosting company that forwards requests, the seizure tomorrow and counsel's agreement decide. The NCSC supports only the principle (the attacker may react, and it may be better to wait).
- answers-to-secret-questions: a block of accounts that also affects honest customers; the company checks them afterwards.
- two-requests-left-unanswered: the tacit permission after ten days is an invented rule; many companies would refuse such a rule.
- customers-erased-last-year: who is "concerned" is stated from the content of the file; a privacy lawyer could reread it.
- engineer-four-hours-away, last-night-of-the-month: our reasoning on suppliers and insiders.
- day-before-a-sale: informing below the threshold because of a contract; no page found that states it.
- one-attacker-in-two-subsidiaries, fourteen-requests-a-day, weaknesses-quoted-in-a-newspaper: the rules of the companies are invented; the choice is ours.

## Rule 12 (options read without the stems)
- Independent reading of the first version: 56 answers out of 56 confirmed with the stem, 68 % found without it (target 65 %).
- Seven questions were then rewritten, with a new stem, new options and a new key: full-internet-line, promise-not-to-publish, answers-to-secret-questions, stolen-files-on-a-rented-server, platform-that-deletes-servers, two-requests-left-unanswered, pensions-calculated-twice. The former good practice is now a wrong option, ruled out by a fact. **They need a new check with and without the stem**; I can't measure the new rate myself.
- Most likely to be guessed: invoices-still-read-outside, next-full-copy-in-two-weeks, new-passwords-for-800-people, three-thousand-archived-machines, is-the-intruder-gone, every-server-is-green, customers-erased-last-year.
- Usual careful answers (isolate, switch off after a memory copy, open an inquiry with human resources and legal counsel, follow the approved order, test the backup, call the general manager) are WRONG options in more than fifteen questions.

## Sources
- Read in extracts, with curl's own identity: SP 800-61 Rev. 3, 800-83 Rev. 1, 800-184, 800-34 Rev. 1, 800-86, 800-53 Rev. 5 (IR-4, PS-4, AC-2), 800-161 Rev. 1 (IR-4), 800-122; IR 8374 Rev. 1 opened, not used. The landing pages were opened; none is shown as withdrawn.
- NCSC pages opened: recovery from disruptive attacks (1 and 2), critical decisions, ransom payment, technical response, response processes, communications, takedown, culture principle 2, board pages.
- SP 800-83, 800-86, 800-122 and 800-34 are old: lasting principles only. The NCSC page on ransom payment is written for the United Kingdom; no legal rule is taken from it.
- No site refused access. isaca.org and the hosts known to refuse weren't opened. No EU deadline or article is used.

## Errors found elsewhere
None.
