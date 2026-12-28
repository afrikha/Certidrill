# C-cism-2 — report (2026-12-28)

Chapters written (English only): `21-risk-context-threats`, `22-risk-analysis-evaluation`, `23-risk-treatment-monitoring`, `31-program-resources-integration`. `check-cert.ts`: 0 problem for the four chapters. All 18 objectives (2.1.1 to 3.1.5) appear in a section marker.

isaca.org was not opened. No refused host was tried. `content/cism/questions/` does not exist yet: there were no stems to read, and `dups.py` does not apply to a course task.

## Sources read (extracts, not whole documents)

NIST: SP 800-30 Rev. 1, 800-35, 800-37 Rev. 2, 800-39, 800-53 Rev. 5 (AC-5, CM-3, CM-4, PM-1, PM-3, PM-13, PM-28, PS-4, PS-5, RA-3, RA-7, SA-2, SA-3, SA-4), 800-100, 800-115, 800-150, 800-181 Rev. 1, 800-218, FIPS 199, CSF 2.0, IR 8286 Rev. 1, IR 8286A Rev. 1, IR 8286C Rev. 1, IR 8286D-upd1.

- The IR 8286 series was revised: 8286A, 8286B and 8286C first editions are withdrawn. Use `ir/8286/a/r1/final`, `ir/8286/c/r1/final` and `ir/8286/d/upd1/final`. Rev. 1 of 8286B was not found at the PDF address tried (404), so 8286B was not read.

## Not verified on a source

- ARO as a term, and ALE = SLE x ARO. IR 8286A Rev. 1 defines SLE and ALE only. The formula is standard practice.
- The net benefit calculation of a control (loss before, minus loss after, minus annual cost) and the amounts are ours. SP 800-39 and IR 8286 support the cost and benefit principle, not the formula.
- "Insurance may exclude losses when promised controls were not in place": general knowledge, no source opened.
- The strategic / tactical / technical levels of threat intelligence: common usage. SP 800-150 gives types of information, not this grouping.

## Professional judgement, for a human reviewer

- Who may accept a risk (owner within delegated limits, senior management above) and the content of an acceptance record. NIST supports named accountability and leaves the levels to each organization.
- The list of facts that move a risk up in a ranking (duty, capacity, links, speed), and an acquisition assessed before signature.
- "Early weaknesses cost less to correct" is stated without a figure, on purpose.
- Budget cuts, sourcing table and the project one week from launch (chapter 31): our reasoning.
- Risk capacity: the definition is ours, after IR 8286C Rev. 1. That report quotes an ISACA glossary entry; the entry was not used or paraphrased.
- NIST terms differ: SP 800-39 uses "risk tolerance" for what IR 8286 splits into appetite and tolerance. Questions should follow IR 8286, as chapter 21 does.

## Deviations

- `course.yaml` was not edited (not in the task), so its `references: []` stay empty for these chapters. Proposed, all fetched (HTTP 200): 21: SP 800-30 Rev. 1, SP 800-150, SP 800-115; 22: SP 800-30 Rev. 1, IR 8286 Rev. 1; 23: SP 800-39, IR 8286C Rev. 1; 31: SP 800-100, SP 800-35, SP 800-218 (csrc.nist.gov pages).
- Length without table bars and links: 1,950 / 1,764 / 2,043 / 2,014 words (raw `wc -w` shows up to about 2,340).
