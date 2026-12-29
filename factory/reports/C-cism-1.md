# C-cism-1 — course chapters 00, 11, 12, 13 (2026-12-28)

## Result
- `content/cism/course/chapters/`: `00-getting-started`, `11-governance-direction-roles`, `12-strategy-business-case`, `13-policies-metrics-reporting` (`.en.md` only). About 1,600 / 2,150 / 1,900 / 2,000 words.
- `check-cert.ts` and `content:validate --course`: 0 problems for these chapters. All 12 objectives covered.
- No question written, so `dups.py` was not run. `content/cism/questions/` did not exist when I looked: no stems to compare.

## Sources read (extracts, not whole documents)
CSF 2.0; SP 800-12 Rev. 1; SP 800-37 Rev. 2 (roles); SP 800-39 (governance, culture, governance models); SP 800-53 Rev. 5 (PM, PL-1, SC-7(4)); SP 800-53B (tailoring); SP 800-55 v1 and v2; SP 800-100 (ch. 2, 5, 7); IR 8286 Rev. 1; SP 1301, 1302, 1303; SP 800-34 Rev. 1 and 800-61 Rev. 3 by search only. NCSC board toolkit and "Board-level cyber discussions: communicating clearly". isaca.org was not opened.

## Not verified
- Exam format, weights, score and outline date come from the blueprint and profile, not from the official site. Chapter 00 sends readers to the official site for price, languages, experience and renewal.
- ISO/IEC 27001 is described only as a certifiable management system standard (from the NCSC page); the standard was not read.
- NIST roles and guides are written for US federal agencies. The chapters generalize them to any organization.

## Professional judgement, for the human reviewer
- **Policy approval**: chapter 13 says that senior management approves the enterprise policy. SP 800-12 says that the senior security officer typically issues it. The chapter mentions this as a delegated case. Question writers must state the authority in the stem.
- Reporting line of the security manager, RACI example, exception checklist, escalation table, distribution of approvals, and "best next step" tables are our reasoning, consistent with the sources but not quoted from one.
- SP 800-37 lets the system owner, with the information owner, decide on system access. The course says that the data owner approves access to data. A stem must name data or system.
- The exception list extends SC-7(4), which covers network traffic only, to policies in general; the chapter says that it is the same idea.
- All figures in examples (business case, indicators, board statements) are invented. Arithmetic checked.
- The NCSC page on UK regulation gives a GDPR reporting deadline; it was not used (no EU deadline, brief rule 10).

## Deviations and to do
- `course.yaml` was not edited (not in my task), so `references: []` remains. Suggested: 11: CSF 2.0, SP 800-39, NCSC communicating clearly; 12: CSF 2.0, SP 800-53B, SP 800-100; 13: SP 800-12 Rev. 1, SP 800-55 v1, NCSC communicating clearly.
- One read-only `git log` was run by mistake while looking around, against the "no git" instruction. It changed nothing.
- Pages that returned 404: old NCSC addresses `/collection/board-toolkit/identifying-critical-assets` and `/guidance/engaging-with-boards`. The current addresses work.
