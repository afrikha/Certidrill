# RW-cism-2a — rewrite of the risk questions (2026-12-28)

## What changed
- 48 of 48 questions rewritten: stem facts, options, explanations. Ids, objectives, references and `status: draft` kept.
- **Most keys changed**, because the situation changed. The earlier check of the keys does not cover the rewritten questions.
- Usual "wise" sentence as a wrong option, with a more direct action as the answer (23): `before-sharing-indicators`, `competitor-attacked`, `deepfake-headline-rating`, `first-scan-findings`, `fraud-stopped-by-chance`, `hr-survey-service`, `inventory-without-meaning`, `no-appetite-statement`, `orphan-contract-share`, `payroll-scope`, `planned-mfa-counted`, `portal-attacks-stopped`, `purpose-before-scan`, `restricted-bulletin-supplier`, `reuse-for-other-decision`, `same-patches-missing`, `self-assessments-all-green`, `supplier-silent-deadline`, `test-on-hosted-platform`, `three-unused-feeds`, `unknown-source-block-list`, `criteria-moved-late`, `clean-test-result`.
- Answer that depends on facts or a small calculation in the stem (level, amount, role, asset): 13, such as `divisions-common-scales`, `likely-over-what-period`, `tolerance-against-appetite`, `why-pay-for-low-risk`, `every-system-vital`, `laptop-with-bid`, `score-order-challenged`.
- Key positions a/b/c/d: 12 each. Key strictly longest: 5 of 48. Difficulty 8 / 26 / 14 (before: 11 / 23 / 14).
- `validate.ts`: 0 problem. `dups.py` at 0.25: pairs read, no same decision found.
- No blind review was run: only the author reread the options without the stems. Those that may still be guessed more often: `why-record-assumptions`, `clean-test-result`, `same-patches-missing`, `competitor-attacked`.
- Some file names no longer describe the exact case (`board-threat-briefing`, `new-service-no-history`, `no-appetite-statement`, `test-on-hosted-platform`).

## Second answer still close
- `competitor-attacked`: watching the tool until Monday; ruled out by the ten minutes between entry and encryption.
- `supplier-silent-deadline`: deliver on Friday with the gap stated; ruled out by the board's refusal to decide without this point and by the possible extension.
- `why-record-assumptions`: a new report for the 40 risks; ruled out by the five risks that rely on the assumption.
- `clean-test-result`: a test of the whole portal; ruled out by the contract, which accepts the March report for the rest.
- `no-appetite-statement`: report the nine hours as outside the statement; ruled out by the missing limit.

## Doubts for the human reviewer
- No source page was opened for this rewrite: the references are those of the first version, fetched then. They support the principle, not the case.
- `restricted-bulletin-supplier`: the marking is quoted in invented words. It is not a TLP label, whose definition of "clients" is narrower.
- `host-wants-to-classify`: the custodian decides on operations within the owner's rules. The split comes from the invented contract.
- `portal-attacks-stopped`: near `cism-3b-prioritize-audience` (false callers at the service desk), but that one asks who to train.
- `likely-over-what-period`: 1 flood in 25 years is taken as about 4 % a year.
- `planned-mfa-counted`, `deepfake-headline-rating`, `compiled-site-list`: the rule that decides is an invented scale given in the stem.
- Four stems contain a list of facts (`every-system-vital`, `laptop-with-bid`, `score-order-challenged`, `why-pay-for-low-risk`): longer than the usual CISM stem.
