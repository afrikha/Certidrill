# A-pmp — architect report, Project Management Professional (PMP), 2026-12-28

## Output
- `content/pmp/blueprint.yaml`, `content/pmp/objectives.yaml` (3 domains, 17 groups, 75 objectives), `content/pmp/course/course.yaml` (4 modules, 18 chapters, all draft; 00 and 11 free), `factory/plans/pmp.json` (bankTotal 720), `factory/profiles/pmp.md` (350 words).
- `check-cert.ts`: `referential OK: pmp vJuly 2026, 3 domains, 75 objectives`; 93 course problems = 18 missing chapters + 75 uncovered objectives (expected).

| Domain | Weight | Objectives | Questions of 720 | Per objective |
|---|---|---|---|---|
| people | 33 % | 24 | 238 | 9.9 |
| process | 41 % | 32 | 295 | 9.2 |
| business | 26 % | 19 | 187 | 9.9 |

## Assumptions
- Exam facts (180 questions, 240 minutes, weights, formats) come from the task file only. Nobody read the official page or outline: pmi.org was not opened.
- The 75 objectives are our own outline. Its coverage of the official outline is unknown and must be compared by the owner.
- Ours: pass threshold 70, typeMix, difficulty 20/55/25, all-or-nothing scoring, maxPerObjective 4 (= ceil(180 x weight / objectives) + 1), level titles. Readiness and progression values are those of `gcp-pca` unchanged: same threshold.
- The 10 unscored questions and the breaks are not simulated.
- The "winning answer" habits, the stem style and the list of traps in the profile are our editorial choice, not something read in a source about the exam.

## Doubts
- "Practical scenarios": the exam may group several questions on one case. The blueprint has no case study, as the task asks; to review if the outline says so.
- Languages: from memory, PMI also offers the exam in French. `languages: [en]` follows the task and `lib/vendors.ts` ("English only for now"), but the reason given in `BRIEF-EN-ONLY.md` (exam not offered in French) may not apply here. To confirm.
- The share of agile and hybrid questions is not known to us; writers should vary the approach inside each chapter.
- 720 questions for a 180-question exam means four full exams without repetition, against about ten elsewhere.

## Sources
- Refused: www.gao.gov (HTTP 403 on the home page and on the cost, schedule, agile, technology readiness and AI guides). Not insisted. Writers have no GAO guide unless access changes; NASA and Praxis replace them.
- Opened: about 60 Praxis pages, pm2.europa.eu (PM2, PM2-Agile, artefacts, Highlights 2025 PDF), the op.europa.eu record of the PM2 guide v3.1 (the guide PDF itself was not found by script), NASA (EVM handbook and PM handbook records, PP&C guidance page, NPR 7120.5F, NPR 8000.4C), the NASA AI ethics framework (PDF), FAR parts 16 and 46, the Scrum Guide, the Kanban Guide (May 2025), the Agile Manifesto. Several were only checked for access and title, not read in full.
- Dead addresses, do not cite: Praxis `/knowledge/critical-path-analysis`, `/knowledge/earned-value-management` (both are under `/library/`) and `/knowledge/quality-management`.
- Weak spots: quality management (no Praxis page found; FAR part 46 and PM2 only) and AI (one NASA document of 2021, before generative AI; NIST AI RMF is not on csrc.nist.gov, and www.nist.gov is not in `docsHosts`). Adding www.nist.gov / nvlpubs.nist.gov to the PMI hosts would help chapter 34; not done, shared file.
- Praxis is under CC BY-SA 4.0: no copied sentence.
