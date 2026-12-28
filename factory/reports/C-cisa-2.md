# C-cisa-2 — report (2026-12-28)

Chapters written (English only): `21-strategy-structures`, `22-risk-value-compliance`, `23-people-suppliers`, `31-projects-acquisition`. `check-cert.ts`: 0 problem for the four chapters. All 19 objectives (2.1.1 to 2.3.4, 3.1.1 to 3.1.5) appear in a section marker.

isaca.org was not opened, and no host listed as refusing access was tried. Requests used curl's own identity. No stem was compared: `content/cisa/questions/` did not exist yet.

## Sources read (extracts, not whole documents)

NIST SP 500-153, 800-12 Rev. 1, 800-35, 800-39, 800-53 Rev. 5 (AC-5, PL-1, PM-6, PM-7, PS-3 to PS-7, SA-3, SA-4, SA-9, SA-22, SR-6), 800-55 Vol. 1, 800-100, 800-161 Rev. 1, 800-204D, 800-218, CSF 2.0, IR 8286 Rev. 1, IR 8286C Rev. 1, AI RMF 1.0; PCAOB AS 2601; NCSC supply chain principles and board discussions.

SP 500-153 dates from 1988: used for principles (business case, steering committee, timing of the audit), and its age is stated in chapter 31. SP 800-65 is withdrawn: not used.

## Not supported by a source opened (professional practice, for a human reviewer)

- 2.3.1: mandatory leave and job rotation as fraud detection, cross-training. SP 800-53 only mentions rotating dual authorization duties to limit collusion.
- 2.3.4: letter covering the gap after the report period; subcontractors included in or left out of the report; limits of a certificate. The names "type 1 / type 2" are common usage: AS 2601 describes both kinds of report without these names. AS 2601 is written for audits of financial statements; the chapter says so.
- 3.1.4: source code escrow, customization of packages, order of a request for proposals, supplier viability.
- 2.1.4: the four functions (authorize, execute, record, check) and the compensating control examples. AC-5 supports separation, not the examples.
- 2.1.2: audit attending the steering committee without a vote. SP 500-153 gives audit a seat and says nothing about a vote.
- 2.2.3: charging models, decision to stop, sunk cost. 2.2.4: privacy questions are general; no law, article or deadline is cited.
- 3.1.2: list of warning signs, partly from SP 500-153. The projection of 1.7 times the budget (60 / 35) is a simple ratio, not a full earned value method.
- All amounts, percentages and scenarios are invented.

## Doubts

- "Without approval, a policy may have no authority" ranks a missing approval above an old review date: defensible, but a stem must state the facts that decide.
- SP 800-221 has a Revision 1 draft since October 2026: not cited.

## Deviations

- `course.yaml` was not edited, so `references: []` stay empty. Proposed, all fetched: 21: SP 800-12 Rev. 1, SP 800-39; 22: IR 8286 Rev. 1, SP 800-55 Vol. 1; 23: AS 2601, SP 800-161 Rev. 1; 31: SP 500-153, SP 800-218.
- Length without links and table bars: 2,180 to 2,260 words, at or slightly above the 2,200 of the brief.
