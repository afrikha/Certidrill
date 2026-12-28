# Task A-cism — role ARCHITECT

Read `factory/BRIEF.md` (role ARCHITECT), `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-2027B.md`. Work in `content/cism/`. Models: `content/terraform-004/` and `content/gcp-ace/` (English only), with their files in `factory/plans/` and `factory/profiles/`.

## Facts known on 2026-12-28
CISM, outline in force since 3 November 2026. 150 multiple-choice questions, 4 hours, single answers with four options; scaled score 200–800, 450 to pass. Domains: information security governance 18 %; information security risk management 20 %; information security program 33 %; incident management 29 %. The task list was not read.

## To write
1. `blueprint.yaml`: code `cism`, vendor `ISACA`, `languages: [en]`, `active: false`, version `'November 2026'`, `durationMin: 240`, `questionCount {min: 150, max: 150}`, `passScore: 70`, `maxScore: 100` (Certidrill's practice threshold: the official scale can't be converted), `typeMix` single 1.0, difficulty 20/50/30, no case study, no series. State in the header what is official, what is ours and what is still to confirm. Readiness and progression values of `gcp-pcse`, adapted to the pass mark. Domain codes: short, one word.
2. `objectives.yaml`: our own outline of 60 to 75 objectives inside these four domains, from the public sources, at the level of a security manager (strategy, business case, roles, policies, metrics, risk assessment and treatment, third parties, program resources, control selection, awareness, cloud and AI risks, incident readiness, triage, containment, business impact, continuity, communication, lessons learned), codes `<domain>.<group>.<n>`, **in our own words**.
3. `course/course.yaml`: `intro` + modules; `00-getting-started` + chapters of 3 to 8 objectives (15 to 17 chapters in all), `free: true` on `00-getting-started` and the first domain chapter only, `status: draft`, `references: []`.
4. `factory/plans/cism.json`: `{"level": "professional", "bankTotal": 600, "chapters": [...]}`.
5. `factory/profiles/cism.md` (300–450 words): level, stem style, formats, current product names, renamed or retired features, classic traps, what is out of scope, the best public source for each domain (page addresses that you opened).
6. `npx tsx factory/check-cert.ts cism` prints `referential OK` (missing chapters expected). Do not edit any shared file. No git command, no other agent. Report: `factory/reports/A-cism.md` (assumptions, doubts, sources that refused access). Final report: 3 lines.
