# Q-cism-3b — questions, domain `program` (2026-12-28)

54 standalone `single` questions, English only, `status: draft`: 9 each for 3.2.2, 3.2.3, 3.2.4, 3.2.5, 3.3.1, 3.3.2.
Difficulty: 11 easy, 28 medium, 15 hard. Correct answers: a 14, b 13, c 13, d 14.

## Checks
- `CERT=cism npx tsx factory/validate.ts --prefix cism-3b-`: 54 files, 0 problem.
- `dups.py cism 0.6 40`: no close pair when it was run. The other CISM batches were being written at the same time, so run it again on the complete bank.
- The question folder was empty when I started. When the other batches appeared, I compared their answers with mine and replaced 16 of my questions that tested the same decision.

## Sources
- Extracts read, not whole documents: SP 800-53B, 800-53 Rev. 5 (AC-2, AC-3(10), AC-5, AC-6, AT-3, AU-9, CM-3, PL-8, PS-4, PS-5), 800-207, 800-40 Rev. 4, 800-128, 800-50 Rev. 1, 800-37 Rev. 2, 800-39; NCSC 10 Steps, phishing, vulnerability management, zero trust, secure system administration, culture principle 2.
- The references point to the csrc.nist.gov landing pages; the text was read in the PDF of the same publication.
- isaca.org and the refused hosts of the brief were not opened. One guessed NCSC address (`/guidance/secure-system-administration`) answered 404 and is not used.

## Professional judgement, for the human reviewer
- `transfer-with-handover`, `unused-rights-removal`, `review-frequency-by-risk`: the principle (least privilege, separation of duties, periodic review) is in SP 800-53; the exact solution is our reasoning.
- `observe-before-blocking`: SP 800-207 recommends a reporting-only period for zero trust policies; the question extends this to a control that blocks data transfers.
- `controls-in-conflict`: from the general warning in SP 800-53 PL-8(1) that controls can interfere with each other; the encryption example is ours.
- `attribution-of-results`, `measure-the-taught-step`, `observed-or-declared`, `simulation-same-moment`: measurement reasoning, only partly covered by SP 800-50 Rev. 1.
- `managers-release-staff`: SP 800-50 Rev. 1 asks leaders and managers to support the program; the use of managers' objectives is our reasoning.
- All companies, figures and quotations are invented.

## Doubt about the course
- Chapter 32 advises starting zero trust with "a process where the risk justifies the effort". SP 800-207 (section 7.3.3) says that an organization may prefer to start with a low-risk process. No question depends on this point; the chapter should be reviewed.

## Deviations
- None in count, type or objectives. Medium is slightly above 50 % (28 of 54) and hard slightly below 30 % (15 of 54).
