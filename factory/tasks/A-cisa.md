# Task A-cisa — role ARCHITECT

Read `factory/BRIEF.md` (role ARCHITECT), `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-2027B.md`. Work in `content/cisa/`. Models: `content/terraform-004/` and `content/gcp-ace/` (English only), with their files in `factory/plans/` and `factory/profiles/`.

## Facts known on 2026-12-28
CISA. 150 multiple-choice questions, 4 hours, single answers with four options; scaled score 200–800, 450 to pass. Domains: information system auditing process 18 %; governance and management of IT 18 %; information systems acquisition, development and implementation 12 %; information systems operations and business resilience 26 %; protection of information assets 26 %. The task list was not read; an update is rumoured for 2027 (third party).

## To write
1. `blueprint.yaml`: code `cisa`, vendor `ISACA`, `languages: [en]`, `active: false`, version `'August 2024'`, `durationMin: 240`, `questionCount {min: 150, max: 150}`, `passScore: 70`, `maxScore: 100` (Certidrill's practice threshold: the official scale can't be converted), `typeMix` single 1.0, difficulty 20/50/30, no case study, no series. State in the header what is official, what is ours and what is still to confirm. Readiness and progression values of `gcp-pcse`, adapted to the pass mark. Domain codes: short, one word.
2. `objectives.yaml`: our own outline of 65 to 80 objectives inside these five domains, from the public sources, at the level of an IS auditor (independence, planning on risk, evidence, sampling, reporting, follow-up, IT governance, outsourcing, project and SDLC controls, data migration, operations, databases, change and patch management, backup, recovery objectives, access control, network, cryptography, physical security, logging, incident response), codes `<domain>.<group>.<n>`, **in our own words**.
3. `course/course.yaml`: `intro` + modules; `00-getting-started` + chapters of 3 to 8 objectives (16 to 18 chapters in all), `free: true` on `00-getting-started` and the first domain chapter only, `status: draft`, `references: []`.
4. `factory/plans/cisa.json`: `{"level": "professional", "bankTotal": 600, "chapters": [...]}`.
5. `factory/profiles/cisa.md` (300–450 words): level, stem style, formats, current product names, renamed or retired features, classic traps, what is out of scope, the best public source for each domain (page addresses that you opened).
6. `npx tsx factory/check-cert.ts cisa` prints `referential OK` (missing chapters expected). Do not edit any shared file. No git command, no other agent. Report: `factory/reports/A-cisa.md` (assumptions, doubts, sources that refused access). Final report: 3 lines.
