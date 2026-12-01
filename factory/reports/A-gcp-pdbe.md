# A-gcp-pdbe — architect report (2026-11-30)

## Result
- `content/gcp-pdbe/objectives.yaml`: 4 domains (design, manage, migrate, deploy), 10 groups, 46 objectives, English verbatim.
- `content/gcp-pdbe/blueprint.yaml`: 120 min, 50–60 questions, pass 70/100 (assumption), single/multi, difficulty 20/50/30, no case study, no series, weights 0.32/0.25/0.23/0.20 (from the guide), languages `[en]`.
- `content/gcp-pdbe/course/course.yaml`: 5 modules, 11 chapters (00 + 10), 00 and 11 free.
- `factory/plans/gcp-pdbe.json`: level professional, 46/46 objectives each in one chapter.
- `factory/profiles/gcp-pdbe.md`: 400 words.
- `npx tsx factory/check-cert.ts gcp-pdbe` → `referential OK: gcp-pdbe v2026-11-30, 4 domains, 46 objectives` (57 course problems = missing chapters, expected).

## Exam facts (certification page, read 2026-11-30)
2 hours; "50-60 multiple choice questions"; $200; English, Japanese; online or test-centre proctoring; valid 2 years; renewal via Google Skills (designated courses/skill badges in the last year of validity, no renewal exam mentioned); no prerequisite; 5+ years database/IT experience incl. 2 years hands-on Google Cloud databases. No case study on the page or in the guide. Not retired; no new version announced. Exam guide: https://services.google.com/fh/files/misc/professional_cloud_database_engineer_exam_guide_english.pdf (no date/version printed).

## Chapters
| Chapter | Objectives |
|---|---|
| 11-capacity-availability | 1.1.1–1.1.3, 1.2.1–1.2.2 (merged: 3 + 2 objectives) |
| 12-connectivity-security | 1.3.1–1.3.3 (small subsection left alone: the other small ones of section 1 were already merged) |
| 13-choosing-databases | 1.4.1–1.4.8 |
| 21-access-management | 2.1.1–2.1.2 (only small subsection of section 2) |
| 22-monitoring-troubleshooting | 2.2.1–2.2.5 |
| 23-backup-recovery | 2.3.1–2.3.4 |
| 24-cost-performance | 2.4.1–2.4.5 |
| 25-automation | 2.5.1–2.5.4 |
| 31-migration-replication | 3.1.1–3.1.4 |
| 41-ha-deployment | 4.1.1–4.1.6 |

## Doubts and deviations
- **Question types**: the page says only "multiple choice" (no "multiple select", unlike gcp-ace/gcp-pca pages). I kept the Google single/multi mix (single 0.75–0.85, multi 0.15–0.25) per BRIEF-GCP; reduce multi if you want to follow the page literally.
- **Verbatim quirks kept**: "RAM, CPU storage, I/O" (missing comma in the guide), "(e.g. federation, …)" (no comma), group 4.1 title ends with a period. PDF text extraction dropped ff/fi ligatures; restored ("tradeoffs", "Configure", "Differentiate", "offerings", "notifications", "Define").
- **The guide names no product**: scope by product is inferred in the profile (Cloud SQL, AlloyDB, Spanner, Bigtable, Firestore, Memorystore, DMS, Datastream, Oracle Database@Google Cloud, Bare Metal Solution…). Question/course agents should keep to products relevant to the bullets.
- **"Session pooler services" (1.3.2)**: maps to Cloud SQL Managed Connection Pooling (GA 2025-09-25, Enterprise Plus, PostgreSQL page) and AlloyDB managed connection pooling (GA 2025-12-18), plus PgBouncer-style self-managed poolers. Whether Cloud SQL MCP covers MySQL was not confirmed.
- **Stages verified (release notes / docs, 2026-11-30)**: Memorystore for Memcached deprecated (no new projects after 2027-02-01, shutdown 2029-01-31, migrate to Valkey); Bare Metal Solution moving to allowlist-only, Oracle Database@Google Cloud recommended; AlloyDB cross-region failover and write endpoints Preview (2026-07-27); Gemini Cloud Assist investigations Preview and need Premium Support; Spanner instance-partition autoscaling Preview; Spanner vector indexes/ANN for PostgreSQL GA (2026-05-04); Firestore Enterprise edition Native mode GA (2026-04-20); Database Center for self-managed databases on Compute Engine Preview; Dataplex Universal Catalog renamed Knowledge Catalog; Vector Search now under Gemini Enterprise Agent Platform docs. Not verified: Database Center overall stage, DMS per-scenario stages, Gemini conversion assistance stage in DMS — agents must check before using.
- **Documentation hosts**: none beyond docs.cloud.google.com / cloud.google.com expected. Oracle Database@Google Cloud is documented on docs.cloud.google.com; Oracle's own docs (docs.oracle.com) would only be needed for Exadata/Autonomous internals, which are out of scope.
