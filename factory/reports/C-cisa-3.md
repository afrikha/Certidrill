# C-cisa-3 — report (2026-12-28)

Chapters written (English only): `32-build-test-implement`, `41-infrastructure-operations`, `42-databases-user-tools`, `43-service-change-patch`. `check-cert.ts`: 0 problem for the four chapters; the 17 objectives appear in a section marker. Length: about 1,730 to 1,920 words each, without table bars and links.

isaca.org was not opened; none of the refused hosts was tried. All requests used curl's own identity. `content/cisa/questions/` does not exist yet: there were no stems to read, and `dups.py` reports 0 question.

## Sources read (extracts, not whole documents)

NIST SP 800-53 Rev. 5 (AC-5, AC-6(9), AU-9, CA-3, CM-2, CM-3, CM-5, CM-6, CM-8, CM-10, CM-11, CP-2(2), CP-10(2), SA-3(2), SA-10, SA-11, SA-22, SI-2, SI-7, SI-10, SI-12, SI-18), SP 800-128, SP 800-40 Rev. 4, SP 800-218, SP 800-204D, SP 800-47 Rev. 1, SP 800-61 Rev. 3, SP 800-125, SP 800-190 (table of contents only), SP 500-153 (1988), SP 500-307; PCAOB AS 2201 (Appendix B) and AS 2110 (Appendix B); NCSC "Shadow IT"; OWASP Database Security Cheat Sheet.

- SP 500-307 has no page on csrc.nist.gov at the address tried (404). Chapter 43 links to the PDF on nvlpubs.nist.gov.

## Not supported by a source opened (professional knowledge, for a human reviewer)

- **32**: the vocabulary of totals (record count, amount total, hash total); the strengths and weaknesses of phased, pilot and direct cutover (SP 500-153 mentions only the parallel test, the field test and the conversion plan); the order of the conversion steps; the difference between project closure and post-implementation review, and "often several months".
- **41**: controls over job scheduling and restart, the definitions of availability and capacity, the calculated example (216 minutes, ours), the two-direction inventory test, elastic cloud cost, the split of duties by cloud service model.
- **42**: relational rules, concurrency, normalization, data owner / steward / custodian roles, six quality dimensions, lineage, ranking of spreadsheets. SI-18 covers personal data only, and the text says so.
- **43**: incident against problem management, SLA / OLA / supplier contract, standard / normal / emergency changes. This is common service management vocabulary; the documents opened do not cover it (no wider search was made on the allowed hosts), and ITIL was neither opened nor quoted.

Question writers for 4.1.3, 4.2.1 (concurrency), 4.3.1 and 4.3.2 will have few pages to cite. Closest references: SP 800-53 (CP-10, AC-6, CM-3), SP 500-307, SP 800-61 Rev. 3.

## Judgements to review

- A single test of an automated control can support a period if change and access controls work: principle of AS 2201 Appendix B, which concerns internal control over financial reporting. The text presents it as a logic, not as a rule for IS auditors.
- "An emergency change approved after the event is not automatically a finding; the absence of later review is": consistent with SP 800-128, but an organization's own policy may be stricter. Questions should state the policy.
- Investigate an unknown modification before restoring the baseline: our reasoning.

## Deviations

- `course.yaml` was not edited (not in the task), so `references: []` stay empty. Proposed: 32: SP 800-218, SP 800-53 Rev. 5; 41: SP 800-53 Rev. 5, SP 800-47 Rev. 1; 42: NCSC Shadow IT, OWASP Database Security Cheat Sheet; 43: SP 800-128, SP 800-40 Rev. 4.
