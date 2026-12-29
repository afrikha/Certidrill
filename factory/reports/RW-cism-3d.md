# RW-cism-3d: rewrite of the 36 questions (2026-12-28)

## What changed
- All 36 questions rewritten: stem facts, four options, explanations. Ids, objectives, type and `status: draft` kept.
- Many keys changed because the situation changed, so the earlier check of the keys does not cover them. Some ids now describe the former situation (`reuse-self-assessment`: the earlier assessment is now an internal audit; `certified-not-secure`; `three-lists`; `fragile-plant-system`).
- Usual "wise" sentence as a wrong option (17): `cause-of-low-rate`, `fragile-plant-system`, `incomplete-inventory`, `missed-objective`, `operating-evidence`, `partly-complete`, `protect-measure-data`, `provider-green-objective-red`, `report-frequency`, `retire-control`, `reuse-self-assessment`, `shared-template`, `shift-resources`, `test-before-production`, `test-scope-limit`, `three-lists`, `wrong-figure-reported`.
- References changed: CSF 2.0 replaces SP 800-115 in `partly-complete`; SP 800-53A added to `certified-not-secure`; SP 800-55 Vol. 1 added to `sample-of-servers` (stratified sampling) in place of SP 800-137; second references that no longer helped were removed.

## Checks
- `validate.ts` and `content:validate`: 0 problem. Key positions 9 / 9 / 9 / 9. Key strictly longest in 12 of 36.
- Difficulty 8 / 17 / 11 (easy / medium / hard).
- `dups.py cism 0.25 60`: four questions of the batch appear in a pair; compared by meaning, none has the same decision.
- Options read without the stems by the author only. This is not an independent measure.

## Answers that may still be visible without the stem
- `impact-invoice-fraud`, `quick-fix`, `keep-original-finding`, `collector-conflict`, `detect-drift-quickly`: textbook answers.

## Second answer still close
- `incomplete-inventory`: withdrawing the figure; ruled out because the committee decides tomorrow.
- `shared-template`: finding how the error entered the template; ruled out because attackers use the setting now.
- `operating-evidence`: managers who are watched may be more careful than usual. A review of a sample of approved rights by a third party would also be good evidence; it is not among the options.
- `partly-complete`: some organizations keep an action open until the last case is corrected. The formal exception decides here.
- `proportionate-correction`: depends on the analysis that says each change is enough.

## Doubts for the human reviewer
- The sources support the principles. The "next step" for the manager is our reasoning, above all in `retire-control`, `shift-resources`, `provider-green-objective-red`, `wrong-figure-reported` and `certified-not-secure`.
- `mature-program-measures`: SP 800-55 Vol. 1 uses "efficiency" for timeliness. Many professionals use it for cost.
- `disputed-finding`: SP 800-37 describes the written response for US federal systems; applied here to internal audit.
- All figures are invented.

## Sources
- Opened again and searched, not read whole: NIST SP 800-37 Rev. 2, 800-53A Rev. 5, 800-55 Vol. 1 and 2, 800-115, 800-137, CSF 2.0; NCSC "Penetration testing" and "Risk management for cyber security". isaca.org not opened. No access refused.
