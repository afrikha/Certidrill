# G-cism-05 — questions, second series, domain `risk`, 2.2.1 to 2.2.3 (2026-12-29)

## Result
- 42 `single` questions, English only, `status: draft`, prefix `cism-x05-`: 14 per objective. None missing.
- Difficulty: 9 easy, 21 medium, 12 hard (21 / 50 / 29 %), the same mix in each objective. Right answers: a 9, b 11, c 12, d 10. The right option is strictly the longest in 9 questions (21 %) and strictly the shortest in 6.
- `validate.ts --prefix cism-x05-`: 0 problem. `dups.py cism 0.6 40`: 0 pair. `dups.py` at 0.25: the closest pairs were compared by meaning. Only batch x02 of this series was in the bank at that time: compare again at the end, above all with x04, x06 and x07.

## Close subjects in the bank (other decisions)
- `ten-thousand-simulated-years` / `cism-2c-loss-range-for-finance` (choose the figure that covers nine years of ten; here, read a probability and not a forecast) and `cism-qz-22-02` (what a yearly average means).
- `same-team-six-months-later` / `cism-2b-same-scale-different-ratings` (for whom the impact is measured; here, the reasons were not noted).
- `two-weeks-for-one-more-study` / `cism-2b-range-across-tolerance` (treat without more analysis; here, which estimate deserves the analysis).
- `a-small-choice-for-a-library` / `cism-2b-first-assessment-no-data` (levels because there is no data; here, data exists but the choice is too small).
- `six-entries-for-one-fraud` / `cism-2c-shared-provider-aggregate` (sum of units with one provider; here, one risk divided to pass a limit).
- `one-chance-in-a-hundred` / `cism-2b-compare-with-criteria` and `cism-2b-equal-averages-unequal-ruin`.
- `which-controls-to-test-first` / `cism-2a-why-pay-for-low-risk` (effect of one control while another stays).

## Rule 19
- Usual careful answers that are WRONG here, because the stem shows that the step is done or useless: estimate again (`the-limit-is-too-strict`, `sixth-becomes-first`), refine the largest risk (`two-weeks-for-one-more-study`), use the data available (`a-small-choice-for-a-library`), illustrate the levels (`same-team-six-months-later`, `five-times-one`, `security-risks-in-the-annex`), keep a control that works (`sixty-thousand-to-stay-far-below`), begin with the highest risk (`closed-before-the-cure`, `exams-in-two-weeks`).
- About 20 questions offer names, amounts or events that mean little without the stem. This is more than in a usual CISM paper: objectives on estimates and ranking lend themselves to it.
- I read the options without the stems myself; this is not an independent measure. Keys most likely to be guessed: `the-fourth-estimate`, `standby-in-the-same-room`, `after-the-estimates`, `six-entries-for-one-fraud`, `harm-that-cannot-be-undone`.

## Second answer still close (what decides)
- `the-fourth-estimate`: keep 900,000; excluded by the guessed repairs and the two weeks left.
- `sixty-thousand-to-stay-far-below`: keep the control as a precaution; excluded by the worst year, 70,000, still within the tolerance. The decision stays with the risk owner (said in the explanation).
- `closed-before-the-cure`: a temporary measure for the portal could be useful, but it is not offered; the question asks which treatment to start.
- `eleven-risks-in-one-cell`: a finer matrix; excluded because the other cells cause no difficulty.
- `sixty-entries-one-attack`: a list by weakness suits the technical teams; the question is about rating.

## Answers that rest on judgement (no page states them)
- `late-march-or-any-week`: IR 8286 says that timing changes the impact; writing two scenarios is our reasoning.
- `sister-company-letters`, `orders-placed-the-next-day`, `attacks-on-saturday-night`, `laptops-of-the-negotiators`: the principle is usual practice; NIST supports only the use of outside experience and of effective controls.
- `sixty-thousand-to-stay-far-below`: withdrawing a control when the risk stays within the tolerance.
- `the-limit-is-too-strict`: that the authority that set a limit is the one to change it.
- `closed-before-the-cure`, `two-weeks-for-one-more-study`: our reasoning; IR 8286A supports sensitivity analysis, not these cases.
- `eleven-risks-in-one-cell`: IR 8286B only advises caution with heat maps.
- Limits, scales, rules and amounts are invented and written in the stems.

## Deduced results (recalculated with a script)
late-march average 15,385; ninety thefts 180,000; attacks 19 %; sister-company 190,000; orders 38,000; sixty branches 3 a year; insurer 335,000; simulation 1 %, 3 %, 13 %; above-the-most-likely-loss 100,000; administrator's password 220,000; monthly chance 3.0 % (3 months), 11.4 % (12), 21.4 % (24); invoice fraud 210,000; lost customers 86 %. By hand: five-wrong-passwords 90 hours; three-mediums 300,000 to 1.5 million.

## Sources
- Searched in extracts, not read whole: SP 800-30 Rev. 1; IR 8286 Rev. 1, 8286A Rev. 1, 8286B (update 1), 8286C Rev. 1; OWASP Authentication Cheat Sheet. IR 8286D: searched for keywords only. SP 800-39: page opened only, cited for the principle that leadership sets the tolerance.
- isaca.org and the refused hosts were not opened. No site refused access.
- ARO and the formula ALE = SLE x ARO are not named (unverified in C-cism-2); expected yearly losses are given or built from a frequency and a cost.

## Errors found elsewhere
- None in chapter 22 nor in the 35 stems already written on these objectives (their explanations were not read).
