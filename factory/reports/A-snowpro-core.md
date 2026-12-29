# A-snowpro-core — architect report (2026-12-28)

## Output
- `content/snowpro-core/blueprint.yaml`: 5 domains, 31/20/18/21/10 %, 100 questions, 115 min, 750/1000.
- `content/snowpro-core/objectives.yaml`: 89 objectives (architecture 25, governance 20, loading 16, performance 17, collaboration 11), our own outline.
- `content/snowpro-core/course/course.yaml`, `factory/plans/snowpro-core.json`: 16 chapters (00 + 15), bankTotal 600; 00 and 11 free.
- `factory/profiles/snowpro-core.md`: 336 words.
- `check-cert.ts`: `referential OK: snowpro-core vCOF-C03, 5 domains, 89 objectives`; 105 course problems = 16 missing chapters + 89 uncovered objectives (expected).

## Sources
- docs.snowflake.com only: about 170 Markdown pages downloaded, searched for the facts used rather than read in full. No refusal from that host; some guessed addresses gave 404 (moved pages). No other snowflake.com host, no exam-preparation site opened.
- The official exam guide was not read. The code and the pass mark come from the task, not from a check of ours.

## Assumptions, to confirm with the official guide
- Question count, duration, formats, domain names and weights (third parties). Languages offered by Snowflake: not checked.
- Placement of topics is ours: Time Travel, Fail-safe, cloning, backups and replication are under collaboration; Snowpark, Cortex and ML under architecture; streams, tasks and dynamic tables under loading; UDFs and procedures under performance. A misplaced topic shifts the mock-exam shares.
- Mock score = linear share of 1000. Readiness values are gcp-ace's, moved by the same offsets (minScore 810, floor 670, scale 600–870); scs-c03, with the same pass mark, uses 800/650/600–850.

## Doubts for writers
- Gen2 default: `warehouses-overview` says Gen2 is not the default; `warehouses-gen2` says it is where available; `create-warehouse` gives '2' for GENERATION, but adds a condition on the organization's creation date under RESOURCE_CONSTRAINT. No question on it.
- The documentation is newer than the exam (February 2026). Later changes may not be in the exam: Adaptive Compute GA (June 2026), join policies GA (December 2026), `AUTO` resolving to ADAPTIVE for new dynamic tables (20 November 2026). Prefer points that hold before and after; do not make them the only deciding fact.
- "CoWork, was Snowflake Intelligence" and "CoCo, was Cortex Code" are inferred from page addresses and variable names; no page read states the renaming. `SNOWFLAKE.CORTEX` functions are called legacy in the title of BCR-2432 (page not opened).
- MFA: the rollout page gives estimated dates (last phase August–October 2026) and exempts reader and trial accounts; no question on dates.
- The edition matrix lists data quality and event tables per database as Enterprise, and clean room creation as Enterprise; the clean room page gives rules per role. State the role in any question.
- Chapters 21 (7 objectives) and 22 (8) are the densest: watch the 2,200-word limit.
- Markdown pages show unresolved variables (`%sf-web-interface%` = Snowsight): read the HTML page when a name matters.
