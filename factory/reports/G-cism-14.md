# G-cism-14 — questions, second series, domain `incident`, 4.1.1 to 4.1.4 (2026-12-29)

## Result
- 55 `single` questions, English only, `status: draft`, prefix `cism-x14-`: 14 / 14 / 13 / 14. **None missing.**
- Difficulty: 11 easy, 28 medium, 16 hard (20 / 51 / 29 %). Right answers: a 13, b 14, c 14, d 14. The right option is strictly the longest in 8 questions, strictly the shortest in 9. Stems: 70 words at most, tables and lists not counted.
- `validate.ts` and `content:validate` with the prefix: 0 problem. `dups.py` 0.6: 0 pair. At 0.25, the pairs shown share words, not the decision. Batches x15 to x18, as present at the end, were compared by meaning from the start of their stems and their answers.
- Three questions keep a fixed order (`shuffle: false` at the root): four-offers-for-an-isolated-plant, one-week-in-four, how-many-files-an-hour.

## Dropped because the bank has the decision
- A shared account that hides the person (`cism-3b-shared-admin-account`), a clause that lets the team act on another party's equipment (`cism-qz-41-07`), one price for alerts whatever the volume (`cism-x08-price-on-the-day-of-an-attack`), a plan that can be read without the network (`cism-4b-plan-only-on-intranet`), two leads who give opposite orders (`cism-x16-two-leads-three-restarts`: replaced by an-order-written-in-the-policy), a payment recalled with a police report (`cism-x18-transfer-of-three-hundred-thousand`: replaced by six-thousand-calls-in-two-days). These two new questions were written after my reading without the stems.

## Same subject as another question, other decision (to be read by a person)
- robots-on-the-wireless-network / `cism-4a-actions-without-approval`: an action leaves the list here, enters it there.
- step-seven-is-wrong / `cism-4a-plan-between-reviews`: opposite answers (correct today, wait for the review).
- thirty-minutes-gained-or-not / `cism-4d-four-months-unnoticed`: both choose an interval to measure.
- warning-to-a-former-employee / `cism-4a-insurer-and-retainer`: a contact to correct, in the other direction.
- sixty-managers-and-one-suspect / `cism-qz-43-09`: rule on recipients here, first action there.
- medium-for-five-weeks / `cism-4a-theft-rated-low`: no progress here, new facts there.
- deleted-on-the-ninetieth-day / `cism-qz-41-10`, `cism-4c-logs-kept-seven-days`: suspend the deletion here; choose a retention period, copy first there.
- one-team-for-four-towns / `cism-4c-dose-server-first`: rule agreed in advance here, priority during the incident there.

## Deduced results (recalculated with a script)
an-order-written-in-the-policy (by hand: the four aims in their order), four-offers (28, 14, 11, 9 h for a limit of 12), one-week-in-four (8 - 6), a-week-day-and-night (3, 9, 2, 1 people), two-hundred-in-each-shop (50,000 a month), which-cases-for-the-executives (cases 2, 4, 6), a-trend-over-five-years (15 h), three-clocks-one-attack (13:50, 14:05, 14:20 UTC), alert-that-needs-no-analyst (96, 4, 100, 45 %).

## Answers that rest on judgement (the reference supports the principle only)
- 4.1.1: powers-that-never-ended, experts-wait-for-a-signature, three-servers-out-of-four-hundred, sales-saved-and-claims-paid, an-order-written-in-the-policy (invented order of priorities), what-the-customer-asks-for, robots-on-the-wireless-network.
- 4.1.2: forty-hours-before-december, lawyers-of-the-supplier, waiting-for-the-suppliers, a-laboratory-abroad, an-engineer-leaves-in-three-weeks. The rules of the law firm and the contracts are invented and stated in the stems.
- 4.1.3: one-case-two-categories, seven-hundred-customers (invented law), seven-levels-three-reactions, a-trend-over-five-years, two-hundred-in-each-shop.
- 4.1.4: one-step-for-a-program, intruder-who-looks-like-staff, fourteen-unknown-programs.

## Second answer still close (what decides)
- a-deputy-who-has-time: the consultant; excluded because incidents come at any hour.
- warning-to-a-former-employee: limit the right to suspend; it needs a negotiation, and the question asks what to correct FIRST.
- how-many-files-an-hour: 100 finds one more theft; the analysts can only read 40 alerts a day.
- three-servers-out-of-four-hundred: a decision by the chief executive; excluded because the chief executive has just given the parties a date.
- alert-that-needs-no-analyst: the new administrator account is never wrong; there is time to check it.
- sixty-managers-and-one-suspect: a shorter list for all cases; it works well for attacks from outside.

## Rule 19 and rule 12
- I read the 55 sets of options without the stems, in random order, and then rewrote wrong options in five questions. By my own estimate, a reader would find 50 to 60 % of the answers: close to the limit, and not an independent measure. An independent test with `nostem.py` is advisable.
- Most likely to be guessed: why-ticket-sales-continued, step-seven-is-wrong, three-servers-out-of-four-hundred, medium-for-five-weeks, a-box-to-unplug, deleted-on-the-ninetieth-day, playbook-for-a-replaced-tool.
- Usual careful answers (review more often, train, second opinion, higher management, longer retention, a new tool, one more exercise) are WRONG options in many questions (not counted).

## Sources
- Read in extracts: SP 800-61 Rev. 3; SP 800-53 Rev. 5 (IR-4, IR-6, IR-7, IR-8, AU-5, AU-8, AU-9, AU-11, SC-26); SP 800-92 (4.2 to 4.5); SP 800-86 by search only; NCSC pages on response processes, response team, logging, and logging and monitoring. The FIRST services framework was opened and isn't cited.
- No site refused access. The first downloads from nvlpubs.nist.gov were cut off by a time limit, and worked on the second request. isaca.org and the hosts known to refuse weren't opened.
- SP 800-92 (2006) isn't marked withdrawn on its page; its Rev. 1 has a page as a draft and isn't cited.

## Unverified facts, errors found elsewhere
- No unverified fact decides an answer.
- No error found in chapter 41 or in the 47 existing questions of these objectives.
