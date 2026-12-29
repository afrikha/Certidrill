# RW-cism-3b — rewrite of the 54 questions (2026-12-28)

## What changed
- All 54 questions rewritten: stem facts, four options, explanations. Ids, objectives, type and `status: draft` kept. References kept; SP 800-37 Rev. 2 added to `baseline-starting-point`.
- Many keys changed because the situation changed. The previous check of the keys does not cover them. Some ids now describe the former situation, not the new answer (`allow-time-for-change`, `training-before-access`, `transfer-with-handover`, `zero-trust-first-step`).
- Usual "wise" sentence as a wrong option (20): `allow-time-for-change`, `attribution-of-results`, `awareness-plan-first`, `clicks-and-reports-fall`, `common-tailoring-clinics`, `configuration-drift-cause`, `controls-in-conflict`, `emergency-patch-canary`, `mandatory-and-useful`, `observe-before-blocking`, `parameter-value-choice`, `phish-difficulty`, `proportionate-sites`, `single-setting-deviation`, `tailoring-without-reasons`, `training-before-access`, `transfer-with-handover`, `unowned-service-account`, `unsupported-asset-review`, `unused-rights-removal`.
- Difficulty 5 / 27 / 22 (before: 11 / 28 / 15): harder than the 20/50/30 of the profile.

## Checks
- `validate.ts`: 54 files, 0 problem. Key positions a 14, b 13, c 13, d 14. Key strictly longest 15/54, shortest 11/54.
- `dups.py cism 0.25 80`: pairs with other batches compared by meaning. `patch-priority-context` had become too close to `cism-2a-score-order-challenged` and was changed. The closest pair left is `measure-the-taught-step` / `cism-4d-caller-check-training-done` (0.39): both check callers' verification, one by choosing a measure, the other before closing an action.
- No blind review was run: only the author reread the options without the stems.

## Answers that may still be visible without the stem
- `managers-release-staff`, `recertification-quality`, `independent-layers`, `simulation-same-moment`, `shared-admin-account`: the right option states a well-known principle or combines two good ones.

## Second answer still close
- `common-control-weakness`: separate logging for the critical systems; ruled out because the owners decide and are not informed yet.
- `leaver-accounts-first`: searching the logs; ruled out by the one-year retention while the access is open.
- `patch-fails-trial`: filtering the twenty servers; ruled out only by "no filter or setting stops the attack".
- `temporary-privilege`: privileges for the engineer on call; ruled out by the rule "only while they are used".
- `simulation-same-moment`: different messages on the same day; ruled out because the chat announces the test.

## Doubts for the human reviewer
- `phish-difficulty`: the use of an untrained group to judge difficulty is measurement reasoning, not taken from SP 800-50 Rev. 1.
- `patch-fails-trial`, `unsupported-asset-review`: "avoid" as a risk response is in SP 800-40 Rev. 4 (read again); the business figures are ours.
- `zero-trust-first-step`: order of steps read again in SP 800-207, section 7.3 (policies, then candidate solutions, then deployment).
- `compensating-same-risk`, `leaders-set-example`, `managers-release-staff`, `mandatory-and-useful`: professional judgement on invented situations. The other references were not opened again.
