# QZ-cism-43-triage-containment-recovery (2026-12-28)

- 10 `single` questions, English only, `status: draft`, difficulty 1,1,2,2,2,3,3,3,3,3. Objectives: 4.3.1 (04, 07), 4.3.2 (01, 10), 4.3.3 (02, 08), 4.3.4 (03, 06), 4.3.5 (05, 09). Keys a b c b d c a d c b. `check-quiz.ts`: 0 problem, 0 warning.
- No question on "the condition is met, so act" or on "read the delegation and name the decider".

## Deciding fact of each question
| Q | Decision | Fact that decides |
| --- | --- | --- |
| 01 | New working copy after an alteration | The original still matches the recorded hash value |
| 02 | Narrowest containment that works | The addresses change; the stolen key is no longer used by the partner |
| 03 | What to correct before a second rebuild | The image is older than the supplier's correction |
| 04 | Reject the explanation given for an event | The deletion came three hours before the disk failure |
| 05 | Fact missing for a ransom decision | Backups intact, six days possible, full restoration never tried |
| 06 | Order of restoration under three limits | Durations and limits: one order respects all three |
| 07 | Check of a published sample | Only the loyalty numbers are not in last year's stolen file |
| 08 | Save data before isolating | The software erases the disk when it loses its connection |
| 09 | Keep an insider case confidential | The suspect reads the usual mailbox; the director is cleared |
| 10 | Direction of the investigation | With corrected clocks, the sign-in precedes the attachment |

## Checks
- Compared by TF-IDF and by meaning with the bank and the other CISM quizzes. Close subjects, other decisions: 01 / `cism-4c-custody-gap`; 02 / `cism-4c-administrator-account-held`; 03 / `cism-4c-attacker-returns`, `cism-4c-two-criteria-open`; 05 / `cism-4c-ransom-decision-facts` (there, management has already decided); 06 / `cism-4c-directory-before-orders`; 08 / `cism-4c-isolated-but-deleting`; 09 / `cism-4d-process-owner-suspected`.
- 06: the six possible orders were calculated; only the key respects the three limits.
- Options reread without the stems by the author only: not an independent measure. Most likely to be guessed: 01 and 05.
- Stems: 59 to 79 words; the six questions 05 to 10 slightly exceed 70.

## Judgement, for the human reviewer
- 08: the 20-minute delay is accepted because the software has done nothing but wait. SP 800-83 Rev. 1 describes the erasure on loss of contact; the order "copy, then isolate" is our reasoning. It is the opposite of the chapter's general rule, on purpose.
- 09: using another channel than the plan's is our reasoning; the sources support only the involvement of human resources and legal counsel (report C-cism-4 already lists the insider case as professional judgement).
- 07: a match makes the origin very probable, not certain. The explanation says so.
- 05: the six-day limit is given by the stem; the NCSC page supports the review of alternatives, not this case.
- All organizations and figures are invented.

## Sources
- csrc.nist.gov pages of SP 800-34 Rev. 1, 800-61 Rev. 3, 800-83 Rev. 1, 800-86, 800-184 opened (curl, own identity): final, none marked withdrawn. Their PDF files were searched, not read whole. SP 800-86 (2006), 800-34 (2010) and 800-83 (2013) are old: lasting principles only.
- NCSC ransom payment guidance opened (reviewed May 2024). NCSC pages on malicious insiders and business payment fraud opened, not cited.
- One NCSC address that I guessed (`/guidance/business-email-compromise-defending-your-organisation`) answered 403 with a "Page not found" title; not tried again.
- isaca.org not opened.

No error found in the chapter or in the mock-exam questions of these objectives.
