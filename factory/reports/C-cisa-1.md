# C-cisa-1 — course chapters 00, 11, 12, 13 (CISA), 2026-12-28

English only (addendum of the task), status draft. `check-cert.ts` and `content:validate`: 0 problem in the four chapters. `dups.py`: the bank is empty, so there was no stem to read or compare. isaca.org was not opened; no question or preparation site was opened.

## Sources read (in extracts, with curl's own identity; no site refused access)
- PCAOB: AS 1000, 1101, 1105, 1201, 1210, 1215, 1305, 2101, 2105, 2110, 2201, 2301, 2305, 2310, 2315, 2605. The short address `.../details/AS2605` answers 404; the working one is `.../details/as-2605-consideration-of-the-internal-audit-function_1528` (taken from the site's index).
- NIST: SP 800-53A Rev. 5, SP 800-53 Rev. 5 (AC-5, CA-2, CA-5, CA-7), SP 800-37 Rev. 2 (tasks A-4, A-5, R-3), SP 800-86, SP 500-153, IR 8286 Rev. 1 (terms on risk only).

## References proposed for course.yaml (not edited: not named in the task)
- 11: AS 2605 (address above); AS 1210; SP 800-53 Rev. 5 https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final ; SP 800-86 https://csrc.nist.gov/pubs/sp/800/86/final
- 12: AS 1101; AS 2201; SP 500-153 https://csrc.nist.gov/pubs/sp/500/153/final
- 13: AS 1105; AS 2315; AS 1215; SP 800-53A Rev. 5 https://csrc.nist.gov/pubs/sp/800/53/a/r5/final ; SP 800-37 Rev. 2 https://csrc.nist.gov/pubs/sp/800/37/r2/final

## Unverified facts
- Exam format, score, weights and outline date (chapter 00) come from the profile and the blueprint, not from the vendor's page: a person must confirm them. So must the rumoured 2027 outline.
- The table of current references in chapter 00 (SP 800-61 Rev. 3, 800-88 Rev. 2, 800-63-4, CSF 2.0, OWASP 2025) repeats the profile; these pages were not reopened.

## General practice, without a page that supports each detail (human review; question writers need a source or must drop the point)
- 11: content and approval of a charter, engagement letter, split between functional and administrative reporting, order of steps when access is refused, familiarity and advocacy threats, types of engagement, control self-assessment and its limits. AS 2605 mentions the charter and the signs of objectivity only.
- 12: multi-year plan, approval of the plan by the audit committee, scoring example (ours), "corrective" as a control type, engagement criteria. Compensating controls: AS 2201 supports the precision requirement, SP 800-53A the notion of comparable protection.
- 13: five elements of a finding, closing meeting, follow-up statuses, escalation of an excessive risk acceptance to the audit committee, integrated test facility, embedded audit module, continuous auditing versus continuous monitoring, the words "attribute" and "variables" sampling. Test data, simulation and audit software are in SP 500-153 (1988).

## Doubts
- The PCAOB texts concern financial statements; AS 1210 excludes specialists in information technology from its scope. Chapter 11 takes the sequence (assess, agree, evaluate) as a principle and chapter 00 states the limit.
- Sampling example (5 %, 60 items, two deviations): from AS 2315; the standard says that the auditor "may conclude", so no question should present it as a fixed rule.
- Exam traps and "FIRST" answers are our reasoning, never presented as the vendor's position.

## Deviations
- Chapter 13 has about 2,500 words, above the 2,200 of the brief, because it covers five objectives. Chapters 11 and 12 have about 2,100.
