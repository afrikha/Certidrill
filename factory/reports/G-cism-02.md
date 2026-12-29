# G-cism-02 — questions, second series, domain `governance`, 1.2.1 to 1.2.4 (2026-12-29)

## Result
- 56 `single` questions, English only, `status: draft`, prefix `cism-x02-`: 14 for each of 1.2.1, 1.2.2, 1.2.3 and 1.2.4. **None missing.**
- Difficulty: 13 easy, 28 medium, 15 hard (23 / 50 / 27 %). Right answers by position: 12 / 15 / 17 / 12. The right option is strictly the longest in 9 questions, strictly the shortest in 9. Stems: 70 words at most, tables and lists not counted.
- `validate.ts` and `content:validate` with the prefix: 0 problem. `dups.py` 0.6: 0 pair. At 0.25, the closest pairs were compared by meaning.
- Eight questions keep a fixed order (`shuffle: false`): ordered values, or options named after the lines of a table or list.

## Dropped because the bank has the decision
- Parameters left open in a baseline, common tailoring for identical sites, compensating control, shared or hybrid control (`cism-3b-*`); highest rating of a system (`cism-2a-mixed-data-system`); measure before the launch (`cism-3b-baseline-before-launch`); example set by leaders (`cism-3b-leaders-set-example`); range that doesn't change the decision (`cism-2b-range-across-tolerance`); level that remains after each option (`cism-2b-ranked-but-no-decision`).

## Same subject as another question, other decision (to be read by a person)
- four-departments-want-the-top-level / `cism-1a-right-target-level`: a missing fact here, a calculation there.
- subsidiary-for-the-next-tier / `cism-1a-tiers-instead-of-risk`: when to move up here, what a Tier says there.
- three-architects-and-a-provider / `cism-qz-12-02`: opposite answers, because the need is opposite.
- two-of-the-twelve-new-controls / `cism-1a-whole-catalog`: here the report and the controls follow two different rules.
- assumption-that-could-reverse-the-choice / `cism-2b-six-assumptions-two-weeks`: threshold of the decision here, time available there.
- law-that-was-withdrawn / `cism-1b-strategy-new-approval`: effect of the law here, authority to decide there.
- network-work-three-months-longer and objective-that-will-be-missed: both read a schedule; margin of a chain, then date of an objective.

## Second answer still close (what decides)
- gap-that-nobody-will-close: keeping the target and showing the gap is also practised; the executives gave up the level for good.
- come-back-if-something-changes: a yearly review date would also be defensible; it isn't offered.
- promise-of-zero-incidents: correcting the sponsor before the board would be needed if the sponsor refused; the text can still be changed.
- list-of-seventy-own-controls: a guide for the auditors would help; 65 of the 70 controls are already in a catalog that they know.
- contract-that-waits-in-purchasing: a third talk is excluded by the two explanations and by the orders of the other directors.
- four-reasons-for-a-change: a temporary exception is possible; the question concerns the removal from the baseline.

## Answers that rest on judgement, without a page that states them
- 1.2.1: priority of an initiative that closes several gaps, decision point, lowering of a target. SP 1301 and SP 800-39 support the comparison, the dependencies and the costs, not these cases.
- 1.2.3: hours that reduce no expense, cost that exists anyway, cost for the group, equal periods, price of waiting. SP 800-39 asks for the costs over the whole period and for the effect on other activities; the rest is our reasoning.
- 1.2.4: role of the sponsor, delegation, committee members. The NCSC pages advise working with executives and avoiding overstatement, not these cases.
- Contracts, powers, laws and figures belong to the invented organizations and are stated in the stems. No law is named.

## Deduced results
Recomputed with a script or by hand:
- network-work-three-months-longer (10 and 9 months, then 10 and 12), objective-that-will-be-missed (30 April, 30 September, 30 November; 31 March, 30 June), second-gap-and-third-gap-together (60,000 + 50,000).
- money-back-in-thirty-months (32, 36, 24, 32 months), price-that-falls-next-year (100,000 lost, 50,000 gained), contract-with-a-separate-platform (150,000), refused-three-times-alone (105,000 for 90,000), three-minutes-for-each-order (2,500 hours, 75,000), offers-above-the-estimate (-10,000 and 45,000), one-purchase-against-two (180,000 and 160,000), old-tool-still-under-contract (three years of saving, 150,000).
- shop-that-opens-in-september (two parts from 1 May end on 31 August).

## Rule 19
- The usual careful answers (assess again, look for a cheaper way, ask for another opinion, wait, add a layer) are wrong options in many questions; I didn't count them.
- I read the options without the stems myself; this isn't an independent measure. Most likely to be guessed: promise-of-zero-incidents, credit-tool-with-three-fears, refused-three-times-alone, ten-projects-five-outcomes, choices-that-cannot-be-made.

## Sources
- Downloaded and searched, read by extracts: CSF 2.0, SP 1301, SP 1302, SP 800-53B (2.4), SP 800-53 Rev. 5 (PL-11, PM-3, PM-4), SP 800-39 (tasks 3-1 to 3-3), SP 800-100 (chapters 2 and 5), IR 8286 Rev. 1, IR 8374 Rev. 1, AI RMF 1.0; three NCSC pages (embedding, governance, engaging with boards). SP 800-55 Vol. 1 and SP 800-30 Rev. 1 were opened, and cited for a general principle only.
- No site refused access. SP 1303 answered 504 once and isn't cited; an address that I guessed for IR 8286B answered 404. isaca.org not opened.
- example-that-was-not-followed: the NIST list of implementation examples was opened; several examples mention automatic tools. The stem names no outcome.

## Errors found elsewhere
- **`shuffle: false` at the wrong level.** In 144 question files (94 of them in `cisa`, 5 in `pmp`, 8 in `spri`, others in 15 certifications), it is written under `body:`. The schema reads it at the top level of the file (`lib/questions/schema.ts`), and `lib/exam/session.ts` uses `q.shuffle`: the setting is therefore ignored without an error, and the options of these questions are shuffled. List: `grep -rl '^  shuffle: false' content`.
- None in chapter 12 or in the 46 existing questions of these objectives.
