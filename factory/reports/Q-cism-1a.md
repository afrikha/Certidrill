# Q-cism-1a — questions, domain governance (2026-12-28)

## Output
- 54 `single` questions in `content/cism/questions/governance/cism-1a-*.yaml`, 9 for each of 1.1.1, 1.1.2, 1.1.3, 1.1.4, 1.2.1, 1.2.2. Difficulty 11 easy / 27 medium / 16 hard. English only, `status: draft`.
- `validate.ts`: 0 problem. `dups.py cism 0.6 40`: 0 close pair. The bank held no question when I started. Twelve of my questions were rewritten because batches written at the same time (1b, 2a, 2b, 2c, 3a, 3b, 3d) test the same decision; batches finished later were not compared one by one.

## Sources
- Read in extracts: CSF 2.0, SP 800-39 (2.3, 2.7, 2.8, appendices D and F), 800-100 (chapter 2), 800-12 Rev. 1, 800-37 Rev. 2, 800-53B (2.1 to 2.4), 800-53 Rev. 5 (AU-14), 800-122, 800-161 Rev. 1, SP 1301, 1302, IR 8286 Rev. 1; NCSC board toolkit, governance, culture and "10 Steps" pages. All cited addresses answered 200.
- NIST references point to the publication page (csrc.nist.gov); the text was read in the PDF.
- isaca.org and the refused hosts were not opened. 404: the CSF implementation examples address on www.nist.gov and an old NCSC address; neither is cited.

## Professional judgement, for the human reviewer
- `manager-accountable-for-all`, `steering-agenda`, `competing-priorities`, `cio-reporting-conflict`: consistent with the sources (roles, committees, independence, lines of communication), but no page states the exact case.
- `fine-cheaper`: that a legal gap goes to the level with authority, after legal advice, is our reasoning from the pages on delegation and tolerance. The stem gives the limit of the director's authority.
- `conflicting-countries`, `employee-monitoring`, `new-law-applicability`: no law, country or legal deadline is named. SP 800-122 and AU-14 support consulting legal counsel and privacy; human resources is our addition.
- `notice-chain`: 24 and 72 hours are invented contract periods, not legal deadlines.
- `two-data-owners`: follows the NIST definition (the information owner sets the rules for use and protection). The stem names data, not system access, because of the doubt noted in C-cism-1.
- `certifiable-standard`: the description of ISO/IEC 27001 comes from the NCSC page; the standard was not read.
- NIST roles and guides are written for US federal agencies; the questions generalize them.

## Points avoided (doubts of the C-cism reports)
- Who approves the enterprise policy, EU articles and deadlines, risk capacity, escalation versus elevation. "Tolerance" and "appetite" follow IR 8286.
