# RW-cism-1b — rewrite of the 54 questions of the batch (2026-12-28)

## What changed
- All 54 questions rewritten: stem with the deciding facts, four options, explanations. Same ids, file names, objectives and difficulties. References unchanged, except the second one of `policy-gap-after-incident` (now SP 800-12) and of `strategy-new-approval` (now SP 800-39), and IR 8286C Rev. 1 added to `indicator-inconsistent-sources`.
- Each wrong option is a normal professional action or a normal choice; its explanation says when it is right and which fact of the stem rules it out.
- In 27 questions the usual "wise" option is wrong, because the step is done, the decision is taken or the facts call for something else: case-benefit-below-promise, case-legal-duty-costs-more, case-uncertain-frequency, department-ignores-transfer-rule, exception-against-contract, exception-renewal-new-threat, exception-shared-network, indicator-business-impact, indicator-inconsistent-sources, indicator-scope-change, indicator-without-action, overdue-treatment-no-answer, policy-approval-authority, policy-conflict-with-privacy, policy-gap-after-incident, procedure-contradicts-standard, procedure-ownership, risk-above-tolerance-owner-first, rule-before-means, same-exception-forty-times, sponsor-director-bypasses-rule, sponsor-meet-leaders-before, sponsor-refused-budget, sponsor-replaced-midway, strategy-budget-cut, strategy-new-approval, weak-algorithm-which-document.
- **The key is no longer the one checked in the first review** in these questions, and also in authority-limit-split-purchase, board-asks-are-we-secure, case-full-life-cost, case-loss-limit-decides, case-patient-safety-benefit, case-success-measures-in-advance, doc-statement-for-policy (now asks for the standard) and doc-type-laptop-encryption (now a procedure). They need a new human check.

## Controls
- `validate.ts`: 0 problem. Key positions a 13, b 13, c 15, d 13. Key strictly longest in 8 of 54. Difficulty 12 / 26 / 16 (22 % easy).
- `dups.py 0.25`: the pairs that contain a question of the batch share a subject, none the same decision.
- Options read without the stems by the author only: not an independent measure. Keys that may still be guessed more often than by chance: board-report-content, case-no-option-to-continue, exception-register-missing-date, handbook-mixes-rules-and-advice, indicator-average-hides-critical, indicator-selection-starting-point, policy-too-technical, sponsor-evidence-of-support.

## Second answer still close
- case-uncertain-frequency: showing the range to the committee is excluded only by the insurer's figures, which arrive before the meeting.
- case-legal-duty-costs-more: "risk removed per unit of money" is excluded by management's decision to spend no more than the law requires.
- sponsor-director-bypasses-rule: a third private talk is excluded by the two meetings and the three methods tried.
- strategy-business-model-change: writing the requirements for the shop is close; the three months available and the absence of any study decide.
- exception-renewal-new-threat: rests on the owner's authority and on the condition set by the owner.

## Doubts for the human reviewer (judgement, no page states the answer)
- Who approves or decides (authority-limit, combined-exposure, exception-shared-network, policy-approval-authority, risk-above-tolerance, strategy-new-approval): the stem states the rule; the sources support only the principle of delegated authority.
- exception-against-contract: general principle about contracts, no legal source opened.
- indicator-inconsistent-sources: dividing by the number of employees is our reasoning; the source supports only comparable measures.
- All figures are invented; the sums were checked.

## Sources
- Downloaded again and searched, not read whole: CSF 2.0, SP 800-12, 800-39, 800-53, 800-55 v1 and v2, 800-100, IR 8286 and 8286C. The NCSC pages kept from the first version were not opened again. isaca.org not opened.
