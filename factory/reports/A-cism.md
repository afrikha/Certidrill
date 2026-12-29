# A-cism — architect report (2026-12-28)

## Output
- `content/cism/blueprint.yaml`, `objectives.yaml` (4 domains, 15 groups, 66 objectives: 12 / 13 / 22 / 19), `course/course.yaml` (16 chapters: 00 + 15; 00 and 11 free), `factory/plans/cism.json` (bankTotal 600), `factory/profiles/cism.md` (337 words).
- `check-cert.ts cism`: `referential OK: cism vNovember 2026, 4 domains, 66 objectives`; 82 course problems = 16 missing chapters + 66 uncovered objectives (expected).

## Assumptions
- Exam facts (150 questions, 4 hours, four options, 200–800 / 450, weights, 3 November 2026) are those of the task file. I did not verify them: isaca.org was not opened.
- `passScore` 70 is a practice threshold, not an equivalent of 450. Readiness and progression are those of `gcp-pcse`, unchanged because its threshold is also 70. `maxPerObjective: 4` = ceil(150 x 0.0154) + 1. `warningsMin` stays at 10 and 5 as elsewhere; an earlier warning could suit a 4-hour exam.
- English only is Certidrill's choice; the vendor's exam languages were not checked.

## Doubts, for a human
- The official task list was not read. The objectives are our reading of the four domains; a human must compare them with the official outline before publication (coverage, exact domain titles).
- Business impact and continuity are placed in the incident domain, supplier contracts, cloud and AI in the program domain, legal obligations in governance: our choices, from the task's list.
- 34 (third parties, cloud, AI) and 43 (triage to recovery) are the densest chapters.

## Sources
- How far I read: extracts, not whole documents. Text searched: CSF 2.0, SP 800-30, 800-34, 800-39, 800-55 v1/v2, 800-61 Rev. 3, 800-84, 800-100, IR 8286 Rev. 1, AI RMF 1.0. Landing page only (date, status, abstract): SP 800-37, 800-40, 800-50, 800-53, 800-86, 800-144, 800-161, 800-181, 800-207, IR 8286D. NCSC, ENISA, FIRST and OWASP: entry pages; NCSC incident communication page read further. The traps of the profile are partly professional judgement: writers must support each one with a page.
- **Refused (HTTP 403 to curl, not retried another way)**: ithandbook.ffiec.gov (information security, business continuity), www.cisa.gov (incident playbooks, ransomware guide), www.gao.gov (one product page), www.enisa.europa.eu/topics/cyber-crisis-management (ENISA publication pages work).
- **eur-lex.europa.eu**: HTTP 202 with an empty body for GDPR, NIS 2 and DORA. No EU deadline or article was verified: do not write one until the text is readable.
- 404: csrc.nist.gov/pubs/ai/100/1/final. Use https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf.

## To watch
- SP 800-61 Rev. 2 is withdrawn (April 2025) and SP 800-18 Rev. 1 too (June 2026, replaced by Rev. 2). SP 800-34 Rev. 1, 800-84, 800-86, 800-100 and 800-144 are old but not marked withdrawn on their pages.
- The NIST AI RMF page now presents a draft 2.0 (9 December 2026, comments until 8 February 2027) under the name "Super Intelligence Risk Management Framework", and uses "SI" for "AI" in most of its text. AI RMF 1.0 remains the final version. Do not test the draft or its name; check the page again before writing chapter 34.
