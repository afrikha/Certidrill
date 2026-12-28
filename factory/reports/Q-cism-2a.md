# Q-cism-2a — report (2026-12-28)

48 `single` questions in `content/cism/questions/risk/` (`cism-2a-*`), English only, draft. 2.1.1: 10, 2.1.2: 10, 2.1.3: 10, 2.1.4: 9, 2.2.1: 9. Difficulty: 11 easy, 23 medium, 14 hard (23 / 48 / 29 %). Right answers: 12 at each position.
`validate.ts --prefix cism-2a-`: 0 problem(s). `dups.py cism 0.6 40`: 0 close pairs (174 questions in the bank at that time; other batches were still being written).

## Sources
- Opened: every page cited (csrc.nist.gov, ncsc.gov.uk, first.org). For the NIST publications the PDF was searched and read in extracts, not whole: SP 800-30, 800-37, 800-53, 800-60 Vol. 1, 800-115, 800-150, FIPS 199, IR 8286, 8286A, 8286C. SP 800-39, SP 800-61 Rev. 3 and IR 8286D: search and short extracts only.
- The references are the publication pages, which link to the PDF. No refused host was tried, and isaca.org was not opened.

## Professional judgement, for the human reviewer
No page states these answers word for word; they apply the cited principles to a case.
- `criteria-moved-late`: who may change the criteria, and why not during an assessment.
- `supplier-silent-deadline`: deliver on time with the gap stated. The stem fixes the date to exclude a postponement.
- `orphan-contract-share`: senior management names the owner across units.
- `hr-survey-service`: learn the facts before blocking. The stem says that there is no sign of misuse.
- `fraud-stopped-by-chance`: "near miss" is not a term of the cited NIST pages; they support learning from events and looking for the cause.
- `self-assessments-all-green`: independent tests on a sample. The pages support independent assessment, not this sampling choice.
- `planned-mfa-counted`: the current level counts operating controls only, as chapter 22 of the course says. SP 800-30 mentions controls "planned or implemented" when likelihood is assessed; the question separates the current level from the target to avoid this difference.
- `restricted-bulletin-supplier`: based on TLP 2.0 (permission of the source). The label is not named in the stem.

## Doubts and deviations
- IR 8286 separates appetite and tolerance; SP 800-39 uses one term for both. The questions follow IR 8286, like the course.
- The themes of `divisions-common-scales` and `best-written-scenario` are close to `cism-2c-different-rating-scales` and `cism-2c-entries-as-scenarios` (other decision or other form). A question on combined losses was replaced, since batches 1b and 2c already test it.
- Risk capacity appears only as a wrong option (`recognize-tolerance`).
- All companies, amounts and percentages are invented.
