# G-cisa-11 — questions, second series, domain `operations`, 4.3.1 to 4.3.3 (2026-12-29)

## Result
- 39 `single` questions, English only, `status: draft`, prefix `cisa-x11-`: 13 for each of 4.3.1, 4.3.2 and 4.3.3. **None missing.**
- Difficulty: 9 easy, 19 medium, 11 hard (23 / 49 / 28 %). Right answers: 10 / 10 / 10 / 9 by position. The right option is strictly the longest in 8 questions, strictly the shortest in 6. Stems: 70 words at most, tables and lists not counted.
- `validate.ts` and `content:validate` with the prefix: 0 problem. `dups.py` 0.6: 0 pair with this prefix. At 0.25, the closest pairs were compared by meaning.
- Four questions keep a fixed order (`shuffle: false`, ascending values): three-times-the-usual-interval, limit-changed-in-the-ticket-tool, credit-for-the-month-of-may, how-many-late-repairs.

## Dropped because another batch has the decision
- A change installed at the main site but not at the second one (`cisa-4c-nine-changes-out-of-fourteen`), a supplier's new version to try in advance (`cisa-x07-new-version-on-the-first`), a correction to extend to other sites (`cisa-5c-branch-bought-in-july`), priorities chosen by the provider alone (`cisa-x06-urgent-according-to-the-supplier`).

## Same subject as another question, other decision (to be read by a person)
- no-ticket-since-the-automatic-restart / `cisa-4b-interface-that-stopped-on-quiet-nights`: evidence that a correction works; here the source, there the value to test.
- fault-ten-minutes-after-an-installation and orders-in-the-new-format: opposite answers inside the batch; the loss of 4,000 orders decides.
- texts-that-wait-for-the-committee / `cisa-4b-emergency-path-in-forty-percent` and `cisa-qz-43-03`: here a type is approved in advance; there the committee meets more often, or the type loses its advance approval.
- recalculated-from-the-same-entries / `cisa-2a-one-indicator-to-recalculate` and `cisa-4b-clock-that-starts-the-next-day`: here, what remains to be done after a recalculation.
- credit-that-nobody-can-claim / `cisa-qz-43-08`: a flaw in the contract here, a deadline to meet there.
- same-printer-twice-in-a-week / `cisa-qz-43-10`: a measure to add here, a share to recalculate there.
- credit-for-the-month-of-may / `cisa-x06-credit-for-an-eight-hour-stop`: both calculate a credit; here, to find the loss that remains.
- Compared with the batches x01 to x07, x10 and x13 as they stood. x08, x09, x12 and x14 to x18 weren't there: x12 (4.3.4) is the closest neighbour and must be compared.

## Second answer still close (what decides)
- payments-without-the-second-approval: holding the payments is safer; suppliers must be paid each day, and the director is available.
- server-that-nobody-remembers: scrapping it with a copy of the data; its programs run on no other machine, and the quarter hasn't ended.
- change-found-without-a-request: withdrawing it is the usual rule; the former version shows other customers' invoices.
- orders-above-the-contract-volume: a commercial claim remains possible; the contract promises nothing above 1,000 orders.
- three-operators-and-one-wrong-server: a second person for each stop would also be defensible; it isn't offered.
- ten-changes-and-nine-hours: a test of the ten changes together would also help; it isn't offered.
- solution-in-the-analysts-folder: a higher priority would shorten the wait a little; the desk can do the work itself.

## Answers that rest on judgement, without a page that states them
- 4.3.1: the difference between incident and problem management; the Microsoft pages speak of resolution and of root cause analysis, not of "problem management" (already flagged in Q-cisa-4b). Raising the priority when more users are affected: SP 800-61 Rev. 3 (RS.MA-04, security incidents) supports the principle only.
- 4.3.2: second limit for late faults, measure of repairs that last, provisional target. SP 800-35 (2003) and SP 800-55 concern security services and measures; the principle is extended.
- 4.3.3: common calendar, decision after failed tests, new tests after a postponement. SP 800-128 supports the analysis of dependencies, the order of the steps and a repeated analysis, not these cases.
- PCAOB AS 1105 is written for audits of financial statements: the principle only is taken.
- Rules, contracts, credits and powers belong to the invented organizations and are stated in the stems.

## Deduced results
Recomputed with a script:
- three-times-the-usual-interval (10, 14, 12 days; 10 April + 36 = 16 May), limit-changed-in-the-ticket-tool (8 of 10), credit-for-the-month-of-may (25% of 8,000), plan-that-adds-technicians (9 hours; 8.5, 8, 8 and 4), yearly-figure-for-a-monthly-promise (1,196.4 / 12 = 99.7), failure-at-the-opening-of-sales (30 / 43,200 minutes; about 98% on the day), how-many-late-repairs (46 / 48 = 95.8%; 45 / 48 = 93.75%), changes-withdrawn-by-four-teams (10, 20, 10, 7%).
- Also checked by script: what-the-stops-have-in-common, four-works-in-the-same-night. Read by hand: last-line-changed-after-the-test, column-service-screen (order deduced from the stem).

## Rule 19
- The usual careful answers (another month of measurements, a second approval, a return to the former version, the committee, more training, more tests) are wrong options in about 15 questions.
- I read the options without the stems myself; this isn't an independent measure. Most likely to be guessed: two-teams-that-undid-each-other, payments-without-the-second-approval, recalculated-from-the-same-entries, change-found-without-a-request, installed-without-an-error-message.

## Sources
- Read by extracts, with curl's own identity: NIST SP 800-35, 800-53 Rev. 5 (CM-3 to CM-5, IR-5, SA-9), 800-55 Vol. 1, 800-61 Rev. 3, 800-128; PCAOB AS 1105; seven Microsoft Learn pages (rule 17), without a product name in the stems.
- Three addresses on learn.microsoft.com that I had guessed answered 404 and aren't cited. No site refused access. isaca.org and the refused hosts were not opened.

## Errors found elsewhere
- None in chapter 43 or in the 35 existing questions of these objectives.
