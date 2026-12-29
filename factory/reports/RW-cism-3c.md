# RW-cism-3c — rewrite of the 54 questions (2026-12-28)

## What changed
- All 54 questions rewritten: stem facts, four options, explanations. Ids, file names, objectives, type and `status: draft` kept.
- In almost all of them the KEY is no longer the one checked in the first review, because the situation changed. They need a new human check. Some ids describe the former situation (`ai-policy-without-facts`, `serious-exception-in-report`, `subcontracted-storage`, `unlimited-liability-clause`, `move-to-online-hr-service`).
- The usual "wise" sentence is a wrong option in 28 questions: `agreed-audit-refused-twice`, `ai-function-in-next-update`, `bidder-with-disclosed-incident`, `board-wants-ai-ban`, `certificate-covers-head-office`, `clean-report-with-customer-controls`, `contracts-pasted-in-assistant`, `fraud-model-poisoned-feedback`, `late-patches-no-consequence`, `leaver-downloads-design-files`, `mail-assistant-with-payments`, `new-health-data-old-contract`, `ninety-yes-answers`, `nobody-kept-the-logs`, `online-service-stops-suddenly`, `payroll-offer-expires-friday`, `provider-can-move-data`, `reports-collected-not-read`, `search-assistant-reveals-salaries`, `secret-screen-recording`, `serious-exception-in-report`, `shared-hosting-operator`, `supplier-announces-intrusion`, `supplier-in-financial-difficulty`, `supplier-lists-differ`, `supplier-offers-deletion-today`, `unapproved-file-sharing`, `untested-recovery-plan-gap`.

## Checks
- `validate.ts`: 54 files, 0 problem. Key positions a 14, b 14, c 13, d 13. Key strictly longest 14/54, shortest 11/54.
- Difficulty 13 / 25 / 16 (24 / 46 / 30 %). Stems: median 51 words, longest 67, without the question.
- `dups.py cism 0.25`: the pairs with this batch share a subject, not a decision. `suspect-administers-logs` had come too close to `cism-4c-access-and-interview` and was changed.
- Options read without the stems by the author only. No independent measure was made.

## Answers that may still be visible without the stem
- `director-role-in-reporting`, `insider-program-security-alone`, `reporters-hear-nothing`, `shared-technician-account`, `unapproved-file-sharing`, `search-assistant-reveals-salaries`: the right option is close to a well-known principle.

## Second answer still close
- `suspect-administers-logs`: the nightly export, ruled out only because the administrator would notice it.
- `leaver-downloads-design-files`: withdrawing the access, ruled out by the manager's written request and the logs.
- `supplier-in-financial-difficulty`: an agreement with the administrator can be sought as well; the dates decide (ten days, five days, three days).
- `board-wants-ai-ban`: rules for public information; ruled out by a trial without any gain.
- `untested-recovery-plan-gap`: going back to the owner; ruled out because the owner's condition already covers a failed test.
- `payroll-offer-expires-friday`: depends on the authority of the director, stated in the stem.

## Doubts for the human reviewer (judgement, no page states the answer)
- `log-retention-thirty-days`, `unlimited-liability-clause`, `mail-assistant-with-payments`, `supplier-in-financial-difficulty`: reasoning from invented figures.
- `reported-mistake-sanction`: applies an invented policy. The source supports fair treatment of honest mistakes, not this exact rule.
- `provider-can-move-data`, `new-health-data-old-contract`, `supplier-announces-intrusion`: the legal duty is given in the stem; no law or article is named. These three touch personal data and deserve a careful reading.
- `fraud-model-poisoned-feedback`: the AI RMF supports recovery and replacement in general; returning to an earlier version is our reasoning.
- `online-service-stops-suddenly`: SP 800-161 supports access to source code for maintenance, not the case of a bankruptcy.

## Sources
- Opened again and searched, not read whole: SP 800-53 Rev. 5 (AU-9, IA-2(5), PM-12, PS-4, SA-9, SA-9(5), SR-6, SR-8), SP 800-161 Rev. 1, SP 800-144, SP 800-61 Rev. 3, CSF 2.0, AI RMF 1.0, AI 600-1, and the NCSC and OWASP pages already cited by the batch. No refusal met.
- References changed where the point changed, always among pages opened today. isaca.org not opened.
- SP 800-144 dates from 2011: lasting principles only.
