# DR-cism-governance — duplicates by meaning and references (2026-12-28)

108 questions read. 12 rewritten (the maximum). `validate.ts --prefix cism-`: 600 files, 0 problem. `dups.py cism 0.45 40`: 0 pair. At 0.25, one pair contains a rewritten question (`fine-cheaper` / `cism-3c-provider-can-move-data`): same subject (data kept in the country), other decision.

## Duplicates found and rewritten
Id, file, objective, type, difficulty and `status: draft` kept. **The stems, keys and explanations are new and need a human check.** As before, some ids no longer describe the content.

| Rewritten | Same decision as | It now tests |
| --- | --- | --- |
| cism-1a-clinic-access-conflict (1.1.1) | expert-appetite, first-objectives: write what has been decided or confirmed | One objective that meets three stakeholders' expectations |
| cism-1a-fine-cheaper (1.1.2) | accepted-within-limits: record the decision of the entitled level | Meaning of a contract clause: legal counsel interprets it |
| cism-1a-gap-after-translation (1.1.2) | whole-catalog, sponsor-refused-budget: carry out the approved controls | Which new activity brings new obligations |
| cism-1a-expert-appetite (1.1.3) | accepted-within-limits: a disagreement does not reopen a valid decision | The board needs an impartial review of what management reports |
| cism-1a-manager-main-duty (1.1.4) | manager-accountable-for-all: which of four duties goes to the security manager | What internal audit can accept and stay independent |
| cism-1a-early-results (1.2.1) | absorb-changes: the highest risk that can be treated now | Several gaps with one origin: treat the origin first |
| cism-1b-case-legal-duty-costs-more (1.2.3) | case-loss-limit-decides, case-full-life-cost: requirement met, then lowest full cost | Money already spent does not separate the options |
| cism-1b-case-strongest-justification (1.2.3) | case-patient-safety-benefit: use the measure of the competing requests | A trial answers a doubt about feasibility |
| cism-1b-sponsor-director-bypasses-rule (1.2.4) | cio-reporting-conflict: talks exhausted, go to the higher level | Which change contradicts an assumption of the strategy |
| cism-1b-procedure-contradicts-standard (1.3.1) | weak-algorithm-which-document (correct the procedure), emergency-stop-lock (the reason for the exception is gone) | A local rule may add to a group standard, not require less |
| cism-1b-policy-gap-after-incident (1.3.2) | weak-algorithm-which-document: the policy is right, the procedure is wrong | Communicating a change to the people it affects |
| cism-1b-exception-shared-network (1.3.2) | shared-platform-risk: once isolated, the risk belongs to the unit alone | The compensating measure of an exception disappears |

## Close pairs left in place (limit of 12 reached, or another decision)
- To rewrite first if a new pass is made: `board-decision` / `risk-above-tolerance-owner-first` (above the limit, so the next level decides); `competing-priorities` / `authority-limit-split-purchase` (the rule names a substitute decider).
- `acceptance-limits` / `zero-risk-statement`: leadership must set limits, but one concerns delegation and the other appetite.
- `right-target-level` / `two-frameworks`: no spending beyond what an obligation or a benefit justifies.
- `traceable-objectives` / the new `sponsor-director-bypasses-rule`: both ask which of four items conflicts with the stem; the reason differs.

## Decisions used too often
- **"The decision is taken or the analysis is done: act"**: about 20 questions before, about 15 now. Clearest ones left: accepted-within-limits, first-objectives, open-culture, emergency-stop-lock, whole-catalog, sponsor-refused-budget, strategy-new-approval, policy-conflict-with-privacy, exception-renewal-new-threat, department-ignores-transfer-rule, employee-monitoring, supplement-baseline, indicator-without-action. Still too many: a candidate can learn the pattern.
- **"Read the delegation rule and name the decider"**: about 8 (board-decision, competing-priorities, two-data-owners, policy-approval-authority, authority-limit-split-purchase, combined-exposure-same-supplier, risk-above-tolerance-owner-first, overdue-treatment-no-answer).
- **"What is missing from the document?"** (three elements present, the fourth is the key): about 9, among them obligation-factors, strategy-list-of-tools, case-no-option-to-continue, case-success-measures-in-advance, exception-register-missing-date, board-report-content, separate-cyber-governance, and the new case-strongest-justification.

## References
Changed outside the rewritten questions:
- cism-1a-one-control-set: SP 1301 replaced by SP 800-53 Rev. 5 (reuse of assessment results and evidence).
- cism-1a-owners-unaware: board toolkit Principle B replaced by NCSC "Cyber security governance" (information that decision makers need).
- cism-1b-sponsor-best-profile: SP 800-53 replaced by NCSC culture Principle 5 (influence of leaders on their area).
- cism-1b-same-exception-forty-times: SP 800-100 (no text on exceptions) replaced by SP 800-12 Rev. 1 (case-by-case exceptions, by whom and on what basis).
- cism-1b-exception-against-contract: SP 800-100 removed for the same reason; CSF 2.0 (contractual requirements) remains.

The 12 rewritten questions have references chosen for their new point. Titles: one title for each address in the domain, no site name at the end. The " | " that remain in NCSC titles separate the collection from the page, as on the site. The `program` and `risk` domains use shorter titles for two of the same addresses (`board-toolkit/.../risk-management-for-cyber-security`, `10-steps/risk-management`), and `incident` for `principle-5`: to be aligned by whoever may edit them.

Method: the NIST documents and the 11 NCSC pages used in the domain were downloaded; the NCSC pages were read, the NIST documents searched by keyword, not read whole. The other references were judged from title, address and these searches. No site refused access. isaca.org not opened.

## Contradiction between a source and a key
- `cism-1b-board-asks-are-we-secure`: the key compares the level of the main risks before the work and today. The NCSC page that it cites ("Risk management for cyber security") says not to make the reduction of risk levels the measure of success, because risk figures are easily misread alone. The key still answers the director's question better than the other options; it was not changed. A human should decide.

## Judgement, no page states the answer
- case-legal-duty-costs-more: SP 800-39 asks for the costs over the period in which a course of action is followed; that past spending does not count is our reasoning.
- exception-shared-network: SP 800-39 covers changes that affect a risk response; the duty to decide again before the date is our reasoning.
- early-results: the sources ask for prioritized gaps and assigned roles; treating the common origin first is our reasoning.
- No blind review of the new options was run: only the author reread them without the stems.
