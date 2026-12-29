# Task A-pmp — role ARCHITECT

Read `factory/BRIEF.md` (role ARCHITECT), `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-2027B.md`. Work in `content/pmp/`. Models: `content/terraform-004/` and `content/gcp-ace/` (English only), with their files in `factory/plans/` and `factory/profiles/`.

## Facts known on 2026-12-28
PMP, exam in force since 9 July 2026. 180 questions, 10 of them unscored, 240 minutes with two breaks; single and multiple answers, matching, practical scenarios. Domains: People 33 %; Process 41 %; Business Environment 26 %. No published pass mark. The outline itself was not read. Predictive, agile and hybrid approaches all appear.

## To write
1. `blueprint.yaml`: code `pmp`, vendor `PMI`, `languages: [en]`, `active: false`, version `'July 2026'`, `durationMin: 240`, `questionCount {min: 180, max: 180}`, `passScore: 70`, `maxScore: 100` (Certidrill's practice threshold), `scoring` all_or_nothing, `typeMix` single 0.78–0.86 / multi 0.08–0.14 / dragdrop 0.04–0.08, difficulty 20/55/25, no case study, no series. State in the header what is official, what is ours and what is still to confirm. Readiness and progression values of `gcp-pca`, adapted to the pass mark. Domain codes: short, one word.
2. `objectives.yaml`: our own outline of 65 to 80 objectives inside these three domains, from the public sources, at the level of a project manager (conflict, team performance, servant leadership, stakeholders, virtual teams, negotiation, scope, schedule and critical path, cost and earned value, quality, risk, procurement, change, artifacts, closing, value delivery, compliance, organizational change, sustainability, AI use, governance), codes `<domain>.<group>.<n>`, **in our own words**.
3. `course/course.yaml`: `intro` + modules; `00-getting-started` + chapters of 3 to 8 objectives (16 to 18 chapters in all), `free: true` on `00-getting-started` and the first domain chapter only, `status: draft`, `references: []`.
4. `factory/plans/pmp.json`: `{"level": "professional", "bankTotal": 720, "chapters": [...]}`.
5. `factory/profiles/pmp.md` (300–450 words): level, stem style, formats, current product names, renamed or retired features, classic traps, what is out of scope, the best public source for each domain (page addresses that you opened).
6. `npx tsx factory/check-cert.ts pmp` prints `referential OK` (missing chapters expected). Do not edit any shared file. No git command, no other agent. Report: `factory/reports/A-pmp.md` (assumptions, doubts, sources that refused access). Final report: 3 lines.
