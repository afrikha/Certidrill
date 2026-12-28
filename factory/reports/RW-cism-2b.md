# RW-cism-2b — rewrite of the 45 questions of the batch (2026-12-28)

## What changed
- All 45 questions rewritten: stem with one or two deciding facts, four options, explanations. Same ids, file names, objectives, `status: draft`.
- Each wrong option is a normal professional action; its explanation says when it is right and which fact of the stem rules it out.
- In 21 questions the usual "wise" option is wrong, because the step is done, the owner has decided, a rule already answers, or the facts call for something else: accepted-on-a-false-belief, acquisition-talks, condition-no-longer-met, director-brings-a-fact, harm-without-a-price, license-copies-nobody-uses, login-every-two-minutes, minutes-or-months, model-everything-or-few, new-finance-director, only-a-pilot, outages-you-cannot-prevent, payroll-to-the-cloud, range-across-tolerance, same-scale-different-ratings, security-is-your-job, signed-above-the-limit, signed-without-review, six-assumptions-two-weeks, two-heads-no-owner, updates-end-in-september.
- In these questions, and in compare-with-criteria, equal-averages-unequal-ruin, event-that-cannot-wait, firewall-against-mistakes, hosting-supplier-sold, order-service-comes-first, ranked-but-no-decision, score-is-not-an-amount, supplier-access-was-low, voice-check-bypassed and when-acceptance-fits, the situation or the KEY is no longer the one checked in the first review. They need a new human check.

## Controls
- `validate.ts`: 0 problem. Key positions a 11, b 11, c 11, d 12. Key strictly longest in 8 of 45.
- Difficulty 9 / 23 / 13 (easy / medium / hard).
- `dups.py 0.25`: the pairs that contain a question of the batch share a subject, not the same decision. Other batches were being rewritten at the same time: run it again at the end.
- Options read without the stems by the author only; this is not an independent measure. Keys that may still be guessed: accepted-without-a-reason, first-assessment-no-data, impact-rated-without-business, two-costly-programs, owner-without-authority, signed-without-review.

## Second answer still close
- payroll-to-the-cloud: "assess before the data moves" is excluded by the 30 days in which the contract can be cancelled.
- only-a-pilot: fictitious records are excluded by the failed trial.
- two-heads-no-owner: asking the committee is excluded by the rule that it approved.
- signed-without-review: depends on the factory network being separate from the offices.
- six-assumptions-two-weeks: the largest factor is excluded by its three-month study.
- harm-without-a-price: a rating by clinicians is excluded by the decision due tomorrow and by losses that already justify the response.

## Doubts for the human reviewer (judgement, no page states the answer)
- acquisition-talks and payroll-to-the-cloud: the right to withdraw is a clause of the stem. NIST supports an assessment before a change, not a signature before the assessment.
- range-across-tolerance: that more analysis is worth its price only if it can change the decision is our reasoning.
- minutes-or-months: IR 8286C allows velocity as a criterion; its use to separate equal scores is our reasoning.
- new-finance-director: transposes SP 800-37 (change of authorizing official) to a business risk owner.
- condition-no-longer-met, signed-above-the-limit, security-is-your-job, two-heads-no-owner: the answer applies a rule given in the stem; NIST leaves these rules to each organization.
- rare-loss-too-large: the availability of the insurance is assumed.

## Sources
- Opened again and searched, not read whole: SP 800-30 Rev. 1, 800-37 Rev. 2, 800-39, 800-53 Rev. 5, 800-161 Rev. 1, IR 8286 Rev. 1, 8286A Rev. 1, 8286C Rev. 1, 8286D. isaca.org not opened.
