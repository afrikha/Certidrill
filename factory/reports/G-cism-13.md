# G-cism-13 — questions, second series, domain `program`, 3.5.2 to 3.5.4 (2026-12-29)

## Result
- 39 `single` questions, English only, `status: draft`, prefix `cism-x13-`: 13 for each of 3.5.2, 3.5.3 and 3.5.4. None missing.
- Difficulty: 9 easy, 19 medium, 11 hard (23 / 49 / 28 %). Right answers: a 9, b 10, c 10, d 10. The right option is strictly the longest in 5 questions, strictly the shortest in 7. Stems: 70 words at most, tables and lists not counted.
- Six questions keep a fixed order (`shuffle: false` at the root): `cheapest-confirmed-flaw`, `coverage-times-success`, `one-dispute-of-93-days`, `three-files-out-of-25`, `three-reviews-in-a-row`, `four-percent-of-the-it-budget`.
- `validate.ts --prefix cism-x13-`: 0 problem. `dups.py cism 0.6 40`: 0 pair. At 0.25, one pair with this prefix (`average-of-the-closed-flaws` / `cism-3b-clicks-and-reports-fall`): different decisions. Other batches were still being written: compare again at the end.

## Dropped because the bank has the decision
- Move money within the manager's own limit (`cism-x08-change-of-8000`), forecast of cost and date (`cism-x08-money-ahead-of-the-work`, `cism-x08-slow-start-of-four-weeks`), best combination for a budget (`cism-x10-budget-of-65000`), target adapted after a decision (`cism-qz-35-05`).

## Close subjects in the bank (other decisions)
- `tellers-hired-since-june` / `cism-x03-the-booklet-of-january`: the nearest pair. An action that ends too early here, an outdated document there. To be read by a person.
- `average-of-the-closed-flaws` / `cism-2c-average-hides-exposure`: what the average leaves out here, the choice of a maximum there.
- `four-depots-drawn-at-random` / `cism-qz-35-10`, `cism-3b-attribution-of-results`: here the figures are enough to conclude.
- `losses-that-double-before-christmas` / `cism-3d-show-trend`: comparison with the same season here.
- `twelve-initiatives-four-people` / `cism-x07-one-team-four-actions`: number of initiatives in progress here, their order there.
- `three-years-of-history` / `cism-qz-13-02`: both calculations can continue here.
- `state-on-31-december` / `cism-x12-three-months-after-the-report`: one day here, a whole year there.

## Rule 19 and rule 12
- Usual careful answers that are WRONG here: wait for more data (`four-depots-drawn-at-random`, `five-sites-without-an-answer`), refuse or escalate a third delay (`version-postponed-three-times`), repair the cause first (`at-most-160-open-findings`), a level that follows the criticality (`eight-years-of-logs`), a restoration test as the best measure (`what-the-backup-team-decides`), follow the auditors' recommendation (`tool-recommended-by-the-auditors`), mention a past gap (`state-on-31-december`).
- I read the options without the stems myself, knowing the answers: this isn't an independent measure. I estimate that a reader would find a little over half. Most likely to be guessed: `waiting-or-working`, `the-twelfth-depot`, `four-months-without-a-backup`, `six-audits-one-set-of-proof`, `twelve-initiatives-four-people`, `losses-without-a-cause`.

## Second answer still close (what decides)
- `version-postponed-three-times`: replacing the application; excluded because the risk is within the tolerance and a date exists.
- `tool-recommended-by-the-auditors`: list now, tool later; excluded because the trial closed all the accounts and nothing else requires the tool.
- `third-measure-of-the-plan`: keep it in reserve; not offered as an option.
- `risk-accepted-until-december`: present the risk again; excluded because the auditors bring nothing new.
- `four-hundred-hours-for-a-new-law`: the office checks, the lowest risk; they free only 250 hours.

## Answers that rest on judgement (no page states them)
- 3.5.2: `what-the-backup-team-decides` (judge a team on what it controls), `three-years-of-history` (calculate both for a time), `four-depots-drawn-at-random` (no statistical test is shown).
- 3.5.3: `eight-years-of-logs`, `the-twelfth-depot`, `rule-that-purchasing-can-change`, `at-most-160-open-findings`. `risk-accepted-until-december` applies to an internal audit what SP 800-37 says of US federal systems (no plan entry for an accepted deficiency).
- 3.5.4: most of the answers. CSF 2.0 (GV.OV, GV.RR-03) and SP 800-39 support the principles: adjust to results, resources that fit the risk, priorities and trade-offs. They don't describe these cases.
- Contracts, laws, rules, limits and figures are invented and written in the stems.

## Deduced results (recalculated with a script)
`cheapest-confirmed-flaw` 433 / 313 / 660 / 667; `coverage-times-success` 59.4 / 62 / 64 / 58 %; `five-sites-without-an-answer` 32 needed, 33 of 40 = 82.5 %; `one-dispute-of-93-days` median 3, average 12; `three-files-out-of-25` 240; `three-reviews-in-a-row` 31 August; `at-most-160-open-findings` 150 / 200 / 230 / 180; `before-finance-closes-the-budget` 29 September; `twelve-initiatives-four-people` nine months; `thirty-nine-measures-out-of-forty` 97.5 %.

## Sources
- PDF searched, not read whole: SP 800-55 Vol. 1 and 2, SP 800-37 Rev. 2 (tasks A-5, A-6), SP 800-53A Rev. 5 (reuse of results, findings), SP 800-39, CSF 2.0. The csrc.nist.gov pages cited were opened; no "withdrawn" notice was found on them.
- No site refused access. nvlpubs.nist.gov was slow: the download of SP 800-53 Rev. 5 was not finished, and it isn't cited. isaca.org not opened.

## Errors found elsewhere
- None in chapter 35 or in the 34 existing questions of these objectives (their explanations were not read, except one).
