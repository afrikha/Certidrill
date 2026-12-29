# Q-cism-3d — questions, domain program, objectives 3.5.1 to 3.5.4 (2026-12-28)

## Output
- 36 `single` questions, `content/cism/questions/program/cism-3d-*.yaml`, 9 per objective. Difficulty: 7 easy, 18 medium, 11 hard. English only, all `draft`.
- `factory/validate.ts --prefix cism-3d-` and `content:validate`: 0 problem.

## Duplicates
- The other CISM batches were being written at the same time. A first version of 17 questions tested the same decision as a question of 1a, 1b, 2a, 2b, 2c or 3a (hosting provider's consent to a test, budget cut, clean penetration test, averages that hide a critical system, verification before closing, bad news removed from a report...). All 17 were replaced.
- `dups.py cism 0.6`: no pair with a `cism-3d-` question on the last run. To be run again when every CISM batch is finished.
- Close subjects kept, because the decision differs: `cism-3d-evidence-over-time` and `cism-3a-contractor-accounts`; `cism-3d-impact-invoice-fraud` and `cism-1b-indicator-business-impact`; `cism-3d-reuse-self-assessment` and `cism-2a-self-assessments-all-green`.

## Sources
- Opened: NIST SP 800-37 Rev. 2, 800-53A Rev. 5, 800-55 Vol. 1 and 2, 800-115, 800-137, CSF 2.0, IR 8286 Rev. 1 (extracts found by search, not whole documents); NCSC "Penetration testing" and two pages of the Cyber Security Toolkit for Boards. PCAOB AS 1105 was read and is not cited.
- SP 800-115 (2008) and 800-137 (2011) are old. Only lasting principles are used.
- isaca.org not opened. No access refused. One NCSC address that I guessed (engaging with boards) answered 404 and is not used.

## Doubts, for the human reviewer
- The sources support the principle; the application to a manager's "next step" is our reasoning. This is truest for `retire-control`, `three-lists`, `shift-resources`, `wrong-figure-reported`, `provider-green-objective-red`, `speed-without-quality`.
- `sample-of-servers`: random selection plus critical servers follows SP 800-137. A strict statistician would report the two groups separately.
- `disputed-finding`: SP 800-37 describes a written response that does not change the finding. It is written for US federal systems and is applied here to internal audit.
- No figure in the questions comes from a source: all amounts and percentages are invented.
