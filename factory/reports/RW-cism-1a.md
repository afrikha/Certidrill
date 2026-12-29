# RW-cism-1a — rewrite of the governance questions (2026-12-28)

## What changed
- All 54 questions rewritten: stem facts, options, explanations. Ids, file names, objectives, type and `status: draft` kept. References kept.
- Most keys changed because the situation changed. The earlier check of the keys doesn't cover the new questions.
- Usual "wise" sentence as a wrong option (24): `accepted-within-limits`, `anticipated-change`, `cio-reporting-conflict`, `clinic-access-conflict`, `competing-priorities`, `emergency-stop-lock`, `employee-monitoring`, `expert-appetite`, `fine-cheaper`, `first-objectives`, `gap-after-translation`, `new-law-applicability`, `no-agreed-target`, `one-control-set`, `one-target-for-all`, `open-culture`, `owners-unaware`, `separate-cyber-governance`, `shared-platform-risk`, `strategy-without-means`, `structure-choice`, `supplement-baseline`, `two-frameworks`, `whole-catalog`.
- Key positions a/b/c/d: 13 / 14 / 13 / 14. Key strictly longest: 14 of 54. Difficulty 2 / 28 / 24 (before: 11 / 27 / 16), harder than the 20/50/30 mix of the profile.
- `validate.ts`: 0 problem. `dups.py cism 0.25`: the pairs of this batch were read; none has the same decision. The closest are listed below. Other batches were being rewritten at the same time, so run it again at the end.
- No blind review was run: only the author reread the options without the stems.

## Second answer still close
- `new-law-applicability`: comparing the controls now is ruled out only by "the IT teams can't tell whether they meet them".
- `fine-cheaper`: "accepted until 30 June" is close to "to be corrected by 30 June". The difference is that the committee ordered correction.
- `early-results`: a restoration test reduces a risk only if its faults are corrected, so the option says "with corrections".
- `manager-main-duty`: "test the program" is ruled out by the words "independent opinion", given to internal audit.
- `two-frameworks`: letting a certificate expire is defensible only because no customer, tender or obligation asks for it.

## Close subjects in the bank
- `absorb-changes` and `cism-3a-roadmap-first-initiative`: both choose the first initiative. Here a dependency and a deadline decide.
- `notice-chain` and `cism-3c-without-undue-delay-clause`: both concern a supplier's notice period. Here it is a calculation. `cism-4b-rto-from-mtd` uses a similar subtraction on another subject.
- `strategy-list-of-tools`, `zero-risk-statement`, `obligation-factors` share one form (find the missing element), with different subjects.

## Doubts for the human reviewer
- Checked again in the text: CSF 2.0 Tiers (SP 1302), tailoring and added controls (SP 800-53B), external providers (SP 800-37), centralized governance (SP 800-39), appetite (IR 8286 Rev. 1), delegation and ISO/IEC 27001 (NCSC). The other references were kept from the first version and not reopened.
- The sources support the principles. The priority of one action over another (`open-culture`, `gap-after-translation`, `whole-catalog`, `cio-reporting-conflict`) is our judgement.
- `competing-priorities`, `board-decision`, `steering-agenda`: the charter or the limits are invented and stated in the stem. They aren't general rules.
- `emergency-stop-lock`: the badge, the wired button and the visible alarms are invented facts. A safety specialist could check that the case is realistic.
- `right-target-level`, `notice-chain`, `contractual-control`: invented figures, arithmetic checked.
- `conflicting-countries`, `employee-monitoring`: no law or country is named. The conditions come from legal counsel in the stem.
