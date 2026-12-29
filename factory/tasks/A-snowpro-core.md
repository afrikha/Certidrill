# Task A-snowpro-core — role ARCHITECT

Read `factory/BRIEF.md` (role ARCHITECT), `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-2027B.md`. Work in `content/snowpro-core/`. Models: `content/terraform-004/` and `content/gcp-ace/` (English only), with their files in `factory/plans/` and `factory/profiles/`.

## Facts known on 2026-12-28
SnowPro Core, code COF-C03 (since February 2026). Pass mark 750 on a scale of 0–1000 (official). 100 questions, 115 minutes, single and multiple answers, and the domain weights below come from third parties: **to confirm**. AI Data Cloud features and architecture 31 %; account management and data governance 20 %; data loading, unloading and connectivity 18 %; performance optimization, querying and transformation 21 %; data collaboration 10 %. The official guide was not read (it is behind a form).

## To write
1. `blueprint.yaml`: code `snowpro-core`, vendor `Snowflake`, `languages: [en]`, `active: false`, version `'COF-C03'`, `durationMin: 115`, `questionCount {min: 100, max: 100}`, `passScore: 750`, `maxScore: 1000`, `scoring` all_or_nothing, `typeMix` single 0.72–0.82 / multi 0.18–0.28, difficulty 30/50/20, no case study, no series. State in the header what is official, what is ours and what is still to confirm. Readiness and progression values of `gcp-ace`, adapted to the pass mark. Domain codes: short, one word.
2. `objectives.yaml`: our own outline of 70 to 90 objectives, built from the documentation inside these five domains (architecture layers, editions, objects, warehouses, storage, roles and access, governance, cost, stages and file formats, COPY, Snowpipe, streams and tasks, dynamic tables, connectors, query profile, caching, clustering, search optimization, semi-structured data, UDFs and procedures, Snowpark, Cortex, Time Travel and Fail-safe, cloning, replication, shares, listings, clean rooms...), codes `<domain>.<group>.<n>`, **in our own words**.
3. `course/course.yaml`: `intro` + modules; `00-getting-started` + chapters of 3 to 8 objectives (14 to 16 chapters in all), `free: true` on `00-getting-started` and the first domain chapter only, `status: draft`, `references: []`.
4. `factory/plans/snowpro-core.json`: `{"level": "associate", "bankTotal": 600, "chapters": [...]}`.
5. `factory/profiles/snowpro-core.md` (300–450 words): level, stem style, formats, current product names, renamed or retired features, classic traps, what is out of scope, the best public source for each domain (page addresses that you opened).
6. `npx tsx factory/check-cert.ts snowpro-core` prints `referential OK` (missing chapters expected). Do not edit any shared file. No git command, no other agent. Report: `factory/reports/A-snowpro-core.md` (assumptions, doubts, sources that refused access). Final report: 3 lines.
