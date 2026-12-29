# Batch of 2026-12-28 — PL-300, MD-102, MLA-C02, Terraform Associate (004), PSM I

Set up on the owner's instruction "Fais les 3 démarrer et les 9 après vérifications" (2026-12-28), after the scoping document of 2026-12-27 (24 exams studied).

## Decisions
- To produce now: `pl-300`, `md-102` (EN + FR), `mla-c02` (EN only). After reading the trademark policies on 2026-12-28: `terraform-004` and `psm-i` (EN only), drafts.
- Waiting for the owner: GitHub Foundations / Actions / Copilot (written permission), CISM and CISA (ISACA's permission), SnowPro Core (official guide behind a form, trademark rules not readable), PMP (pmi.org refuses access: outline and trademark rules to be supplied). Nothing is written for these before the owner's answer. isaca.org, scrum.org, pmi.org and snowflake.com are not read by agents.
- Everything `draft`, certifications `active: false`. At most 10 agents at once. Pull request only when the owner asks.
- PSM I: bank of 420 (five exams), sources limited to the Scrum Guide.

## Steps per certification
A (outline) → C (course) → Q and K (bank, case studies and series for Microsoft) → minutes → QZ (quizzes) → FIX (corrections from the reports) → blind check of the bank → check-cert, content:validate, simulate → `lib/certification-data`, legal texts, docs → commit.
Tasks: `python3 factory/wave13_tasks.py <course|questions|cases> <cert>`.

## Runs
| Run | Result |
|---|---|
| Orchestrator | vendors HashiCorp and Scrum.org added (lib/vendors.ts, messages) |
| A-mla-c02 | 4 domains, 107 objectives, 13 chapters, bank of 683 planned; duration of 130 min to check on the AWS page from 2027-01-14 |
| A-ms-2027 | PL-300: 4 domains, 78 objectives, 15 chapters; MD-102: 5 domains, 83 objectives, 14 chapters; French terms settled in the tasks |
| A-psm-i | 7 domains, 54 objectives, 14 chapters, our weights |
| A-terraform-004 | 8 domains, 38 objectives, 12 chapters, our weights, 70 % practice threshold |
| C-psm-i-2, 3, 4 | 10 chapters, 0 problem; inferences beyond the Guide listed in the reports |
| C-psm-i-1 | 4 chapters; course complete: 14 chapters, 54/54 objectives, 0 problem |
| C-mla-c02-4 | chapter 43, 0 problem; 2,820 words (nine objectives) |
| C-mla-c02-1 | 4 chapters (00, 11, 12, 13), 0 problem; unverified facts listed |
| C-terraform-004-1 | 4 chapters (00, 11, 21, 31), 0 problem; HCL not run |
| C-mla-c02-2 | 4 chapters (21, 22, 23, 31), 0 problem; one read-only `git status` against the rule |
| C-mla-c02-3 | 4 chapters (32, 33, 41, 42), 0 problem; course complete: 13 chapters, code blocks parsed |
| C-terraform-004-1 (second pass) | examples run on 1.12.2, 6 corrections, 0 problem |
| C-pl-300-2 | chapters 14, 21, 22, 23 EN + FR, 0 problem; terms of the study guide kept (« dimension de jeu de rôle », « À sens unique ») |
| C-pl-300-3 | chapters 31 to 34 EN + FR, 0 problem |
| C-pl-300-4 | chapters 35, 41, 42 EN + FR, 0 problem |
| C-pl-300-1 | chapters 00, 11, 12, 13 EN + FR, 0 problem; course complete |
| Q-psm-i-1a | 32 questions, 0 problem |
| C-terraform-004-3 | chapters 51, 61, 71, 81, 0 problem; run on 1.12.2; no question on overriding hard mandatory Sentinel policies |
| Q-psm-i-1b | 31 questions, 0 problem |
| C-md-102-1 | chapters 00, 11, 12, 13 EN + FR, 0 problem; no question on the LAPS rotation role |
| C-terraform-004-2 | chapters 32, 41, 42, 43, 0 problem; run on 1.12.2; course complete |
| Q-psm-i-2a | 48 questions, 0 problem |
| C-md-102-4 | chapters 51, 52 EN + FR, 0 problem |
| Q-psm-i-2b | 36 questions, 0 problem |
| Q-psm-i-3a | 42 questions, 0 problem |
| C-md-102-2 | chapters 21 to 24 EN + FR, 0 problem |
| Q-psm-i-3b | 42 questions, 0 problem |
| Q-psm-i-4a | 32 questions, 0 problem |
| Q-psm-i-4b | 31 questions, 0 problem |
| C-md-102-3 | chapters 31, 32, 41, 42 EN + FR, 0 problem; course complete |
| Q-psm-i-5a | 42 questions, 0 problem |
| Q-psm-i-6a | 42 questions, 0 problem |
| Q-psm-i-7a | 42 questions, 0 problem; bank complete: 420 |
| Q-mla-c02-1a | 48 questions, 0 problem |
| Q-mla-c02-1c | 53 questions, 0 problem; to recheck: Glue dynamic rules in chapter 13 |
| Q-mla-c02-1d | 42 questions, 0 problem |
| B-psm-i-1, B-psm-i-2 | 280 blind answers |
| B-psm-i-3 | 140 blind answers |
| Q-mla-c02-1b | 48 questions, 0 problem; domain data complete |
- To do in the MLA-C02 correction pass: replace `mlac02-1b-firehose-csv-to-parquet` (repeats `mlac02-1a-csv-stream-to-parquet`); run `factory/dups.py mla-c02` on the full bank (batches 2a, 3a, 3b, 3c, 4a, 4b, 4c started without the duplicate rule).
| Q-mla-c02-2b | 60 questions, 0 problem; 6 duplicates replaced |
| Q-mla-c02-2c | 48 questions, 0 problem; 8 duplicates replaced |
| Q-mla-c02-3a | 60 questions, 0 problem |
- MLA-C02 correction pass, batch 3a: replace `hybrid-part-numbers` (repeats 2b) and `geo-cross-region` (repeats 2a). Batches 2a, 3b, 3c, 4a, 4b, 4c were told to check for duplicates themselves.
| Q-mla-c02-2a | 56 questions, 0 problem; 5 duplicates replaced |
| QZ-psm-i 11, 12, 21 | 30 questions, 0 problem |
| Q-mla-c02-3c | 45 questions, 0 problem; 12 duplicates replaced |
| Q-mla-c02-3b | 59 questions, 0 problem; 17 duplicates replaced |
| QZ-psm-i 22, 23, 31 | 30 questions, 0 problem |
| QZ-psm-i 32, 33, 41, 42, 51, 61, 71 | 70 questions, 0 problem; 13 quizzes complete |
| Q-mla-c02-4a | 56 questions, 0 problem |
| Blind check, PSM I quizzes | 130 answers |
| Q-mla-c02-4c | 48 questions, 0 problem |
| Q-terraform-004-1a | 37 questions, 0 problem |
| Q-mla-c02-4b | 60 questions, 0 problem; 6 duplicates replaced; bank complete: 683 |
| F-mla-c02 | launched: 4 duplicates, chapters, references |
| Q-terraform-004-2a | 37 questions, 0 problem |
| Q-terraform-004-3a | 64 questions, 0 problem |
| Q-terraform-004-3b | 46 questions, 0 problem; 4a must drop `destroy-order` |
| Q-terraform-004-2b | 36 questions, 0 problem; one command batch refused by the permission control (community provider download, aws tests): dropped |
| Q-terraform-004-4a | 45 questions, 0 problem; 6 duplicates replaced |
| Q-terraform-004-5a | 37 questions, 0 problem |
| Q-terraform-004-4b | 45 questions, 0 problem |
| Q-terraform-004-4c | 44 questions, 0 problem |
| Q-terraform-004-6a | 37 questions, 0 problem |
| F-mla-c02 | 16 questions replaced, chapters and references completed |
| BLIND-mla-c02-lot1 | launched (Sonnet) |
| BLIND-mla-c02-lot1 | 137 answers |
| Q-terraform-004-8a | 34 questions, 0 problem |
| BLIND-mla-c02-lot2 | 137 answers |
| Q-terraform-004-7a | 43 questions, 0 problem |
| BLIND-mla-c02-lot3 | 137 answers, 1 ambiguous |
| Q-terraform-004-8b | 33 questions, 0 problem |
| BLIND-mla-c02-lot4 | 137 answers |
| BLIND-mla-c02-lot5 | 135 answers |
| Blind check, MLA-C02 bank | 681/683 confirmed; 2 gaps + 1 ambiguous settled with the AWS pages: keys right |
| Q-terraform-004-5b | 36 questions, 0 problem |
| Q-terraform-004-6b | 36 questions, 0 problem; bank complete |
| F-terraform-004 | launched |
| QZ-mla-c02 11, 12 | 0 problem; 3 course gaps noted in the reports |
| QZ-mla-c02 13, 21 | 0 problem |
| QZ-mla-c02 22, 23 | 0 problem |
| QZ-mla-c02 31, 32 | 0 problem; chapter 32: two facts to update (S3 Vectors index types, flexible training plans) |
| QZ-mla-c02 33, 41 | 0 problem; chapters 33 and 41: one fact each to fix |
| QZ-mla-c02 42, 43 | 0 problem; the 12 quizzes are written |
| Q-pl-300-1c | 40 questions, 0 problem |
| BLIND-quiz-mla-c02 | launched (Sonnet) |
| BLIND-quiz-mla-c02 | 120 answers |
| Q-pl-300-1b | 49 questions, 0 problem; to replace in the F-pl-300 pass: `pl300-1c-key-datetime-match` (repeats `pl300-1b-type-timestamp-relationship`) |
| Blind check, MLA-C02 quizzes | 120/120 confirmed |
| Q-pl-300-1a | 54 questions, 0 problem; 5 points to check first in the report |
| F-terraform-004 | 15 questions replaced, chapters and references completed |
| BLIND-terraform-004-lot1 | launched (Sonnet) |
| F2-mla-c02 | chapters corrected, 2 quiz stems corrected, 0 problem |
| BLIND-terraform-004-lot1, lot2 | 244 answers, 1 gap |
| Q-pl-300-2a | 54 questions, 0 problem; 2c to change `rel-both-slicer-options` |
| BLIND-terraform-004-lot3 | 122 answers |
| BLIND-terraform-004-lot4, lot5 | 244 answers, 1 gap |
| Blind check, Terraform bank | 608/610 confirmed; 2 gaps reproduced with Terraform 1.12.2: keys right |
| Q-pl-300-2b | 54 questions, 0 problem |
| Q-pl-300-2c | 35 questions, 0 problem; F-pl-300: harmonize « filtre croisé » / « filtrage croisé », « Trim » |
| Q-pl-300-3a | 50 questions, 0 problem; two points missing from chapter 31 |
| Q-pl-300-3b | 50 questions, 0 problem |
| Q-pl-300-3c | 43 questions, 0 problem |
| Q-pl-300-4b | 42 questions, 0 problem; F-pl-300: « Prendre en charge » (Take over), as on Learn fr-fr |
| Q-pl-300-4a | 49 questions, 0 problem; bank complete |
| F-pl-300 | launched |
| QZ-terraform-004 41, 42 | 0 problem |
| QZ-terraform-004 11, 21, 31, 32 | 0 problem; chapter 32: `removed` needs an apply before destroy |
| QZ-terraform-004 81 | 0 problem |
| QZ-terraform-004 43, 51 | 0 problem |
| QZ-terraform-004 61, 71 | 0 problem; the 11 quizzes are written |
| K-pl-300-cs1 | 3 cases, 16 questions, 0 problem |
| BLIND-quiz-terraform-004 | 110 answers |
| Blind check, Terraform quizzes | 109/110 confirmed; the gap is a course fact (lock file records providers only): key right |
| K-pl-300-cs2 | 3 cases, 15 questions, 0 problem |
| K-pl-300-sr2 | 5 series, 15 questions, 0 problem |
| K-pl-300-cs3 | 3 cases, 17 questions, 0 problem; 2 repeats of cs2 replaced |
| K-pl-300-cs4 | 2 cases, 10 questions, 0 problem |
| K-pl-300-sr1 | 6 series, 18 questions, 0 problem |
| F-pl-300 | 13 questions replaced, chapters, French terms and references completed |
| Q-md-102-1b | 42 questions, 0 problem |
| BLIND-pl-300-lot1, lot2 | launched (Sonnet) |
| Q-md-102-1c | 36 questions, 0 problem |
| Q-md-102-1a | 42 questions, 0 problem |
| BLIND-pl-300-lot2 | 123 answers received |
| BLIND-pl-300-lot2 | 122/123; gap settled with the Learn page on anomaly detection (forecast lines do not work with it): key right |
| BLIND-pl-300-lot3 | 123 answers received |
| BLIND-pl-300-lot1, lot3, lot4 | 118/122, 121/123, 123/123; 6 gaps to settle |
| Blind check, PL-300 lots 1-4 | 484/491; 7 gaps settled with Learn: keys right, one stem made more precise (2c-gr-monthly-date-key) |
| BLIND-pl-300-lot5 | 119/120 |
| Blind check, PL-300 complete | 603/611 confirmed; the 8 gaps settled with Learn: keys right |
| Q-md-102-2a | 54 questions, 0 problem |
| SITE-2027 | site data written; psm-i related links wait for a decision |
| To do in F-md-102 | course ch. 21-22: Windows 10 option of the feature update policy no longer on the page; restore at first sign-in also for hybrid joined devices (24H2 26100.7922+, 25H2 26200.7922+); 26H2: backup on by default. Course references. French terms |
| Q-md-102-2c | 40 questions, 0 problem; 3a must replace enc-key-rotation |
| Q-md-102-5b | 30 questions, 0 problem |
| Q-md-102-2b | 53 questions, 0 problem; 3b must replace android-freeze |
| Q-md-102-3b | 42 questions, 0 problem; 4 repeats replaced |
| Q-md-102-5a | 37 questions, 0 problem; 5.1.2 and five of 5.1.4 rest on a preview feature (Intune agents) |
| Q-md-102-3a | 52 questions, 0 problem; course ch. 31 behind Learn on ASR Warn mode (F-md-102) |
| Q-md-102-4b | 46 questions, 0 problem |
| Q-md-102-4a | 48 questions, 0 problem; MD-102 bank written (12 batches) |
| K-md-102-cs1 | 3 cases, 16 questions, 0 problem; 2 bank questions to replace (sent to F-md-102) |
| K-md-102-sr2 | 5 series, 15 questions, 0 problem; compare with cs3 and cs4 at the end |
| K-md-102-sr1 | 6 series, 18 questions, 0 problem |
| K-md-102-cs2 | 3 cases, 15 questions, 0 problem; cs3 must replace chart-licenses |
| K-md-102-cs3 | 3 cases, 16 questions, 0 problem |
| QZ-pl-300-11, 12 | 2 quizzes, 0 problem; ch. 11 to correct: Import back to DirectQuery |
| QZ-pl-300-13, 14 | 2 quizzes, 0 problem |
| QZ-pl-300-21, 22 | 2 quizzes, 0 problem; ch. 21 date table marking to correct |
| QZ-pl-300-32, 33 | 2 quizzes, 0 problem; ch. 32 and 33 to complete |
| Recheck before publication | PL-300: Q&A switch required by Copilot (ch. 32), to check again after February 2027 |
| K-md-102-cs4 | 2 cases, 11 questions, 0 problem |
| QZ-pl-300-34, 35 | 2 quizzes, 0 problem; ch. 34 and 35 to complete |
| QZ-pl-300-41, 42 | 2 quizzes, 0 problem; ch. 41 and 42 to correct |
| QZ-pl-300-23, 31 | 2 quizzes, 0 problem; ch. 23 and 31 and one bank question to correct |
| F-md-102 | 12 questions replaced, 4 corrected, 7 chapters, French terms, references |
| BLIND-quiz-pl-300 | launched (Sonnet), 140 questions |
| BLIND-md-102-lot1 | 120 answers received |
| BLIND-md-102-lot2 | 122/123 |
| BLIND-quiz-pl-300 | 140 answers received |
| Blind check, PL-300 quizzes | 136/140; 4 gaps settled with Learn: keys right; 33-10 made unambiguous. PL-300 content finished |
| BLIND-md-102-lot3 | 118/123; 5 gaps settled with Learn, keys right |
| BLIND-md-102-lot4 | 117/123; 6 gaps settled with Learn, keys right |
| BLIND-md-102-lot5 | 120/124; 2 gaps and 2 doubts settled with Learn, keys right. Bank finished: 596/613 |
| QZ-md-102 ch. 52 | done; 2 course sentences fixed after checking Learn |
| QZ-md-102 ch. 13, 21 | done; 2 course points completed after checking Learn |
| QZ-md-102 ch. 11, 12 | done; 5 course points corrected or completed after checking Learn; afw#setup on COPE limited to Android 8-10 confirmed |
| QZ-md-102 ch. 22, 23, 32, 41, 42, 51 | done; 9 course points corrected or completed after checking Learn |
| QZ-md-102 ch. 24, 31 | done; 7 course points corrected or completed after checking Learn. 13 quizzes, 130 questions |
| BLIND-quiz-md-102 | launched |
| BLIND-quiz-md-102 | 123/130; gaps settled with Learn, keys right. Batch 2027 finished: 5 certifications, all draft |

## Second part (2026-12-28): GitHub ×3, SnowPro Core, CISM, CISA, PMP

Owner's instruction: "Fais quand même les certifications bloquées. Je prends mes responsabilités". The written permissions are no longer a condition for writing; the owner takes the trademark risk. Still drafts, `active: false`, original content. isaca.org and pmi.org are still not opened (automated access forbidden or refused): public sources replace them (`factory/BRIEF-2027B.md`). English only for the seven.

| Run | Result |
|---|---|
| A-cism | 4 domains, 66 objectives, 16 chapters, 600 questions planned; official task list not read |
| C-cism-1 to 4 | launched |
| A-pmp | 3 domains, 75 objectives, 18 chapters, 720 questions planned; official outline not read |
| A-gh-300 | 6 domains, 58 objectives, 14 chapters, 520 questions planned |
| A-cisa | 5 domains, 75 objectives, 18 chapters, 600 questions planned; PCAOB standards added as sources for auditing |
| A-snowpro-core | 5 domains, 89 objectives, 16 chapters, 600 questions planned; weights and format from third parties |
| A-gh-200 | 5 domains, 62 objectives, 15 chapters, 600 questions planned |
| A-gh-900 | 7 domains, 58 objectives, 13 chapters, 440 questions planned |
| C-pmp-1 | chapters 00, 11, 12, 13 written, 15/15 objectives, 0 problem |
| C-gh-300-4 | chapters 52, 61 written, 10/10 objectives, 0 problem |
| C-cism-4 | chapters 41 to 44 written, 19/19 objectives, 0 problem |
| C-cism-2 | chapters 21, 22, 23, 31 written, 18/18 objectives, 0 problem |
| C-cism-1 | chapters 00, 11, 12, 13 written, 12/12 objectives, 0 problem |
| C-cism-3 | chapters 32 to 35 written, 17/17 objectives, 0 problem; CISM course complete |
| C-gh-300-1 | chapters 00, 11, 21, 22 written, 15/15 objectives, 0 problem |
| C-gh-300-3 | chapters 31, 41, 42, 51 written, 18/18 objectives, 0 problem |
| C-gh-900-1 | chapters 00 to 41 written (8), 0 problem |
| C-gh-300-2 | chapters 23 to 26 written, 0 problem; GH-300 course complete |
| C-gh-900-2 | chapters 42 to 71 written, 24/24 objectives, 0 problem; GH-900 course complete |
| C-cisa-3 | chapters 32, 41, 42, 43 written, 17/17 objectives, 0 problem |
| C-cisa-1 | chapters 00, 11, 12, 13 written, 13/13 objectives, 0 problem |
| C-cisa-5 | chapters 54, 55 written, 8/8 objectives, 0 problem |
| C-cisa-2 | chapters 21, 22, 23, 31 written, 19/19 objectives, 0 problem |
| C-cisa-4 | chapters 44, 51, 52, 53 written, 18/18 objectives, 0 problem; CISA course complete |
| C-snowpro-core-1 | chapters 00, 11, 12, 13 written, 0 problem |
| C-snowpro-core-3 | chapters 31, 32, 33, 41 written, 0 problem |
| C-snowpro-core-2 | chapters 14, 21, 22, 23 written, 27/27 objectives, 0 problem |
| C-gh-200-1 | chapters 00, 11, 12, 13 written, 0 problem |
| C-snowpro-core-4 | chapters 42, 43, 51, 52 written, 18/18 objectives, 0 problem; SnowPro Core course complete |
| C-gh-200-4 | chapters 43, 51, 52 written, 13/13 objectives, 0 problem |
| C-gh-200-3 | chapters 31, 32, 41, 42 written, 13/13 objectives, 0 problem |
| C-gh-200-2 | chapters 14, 15, 21, 22 written, 20/20 objectives, 0 problem; GH-200 course complete |
| C-pmp-4 | chapters 27, 28, 31, 32 written, 16/16 objectives, 0 problem |
| C-pmp-2 | chapters 14, 15, 21, 22 written, 17/17 objectives, 0 problem |
| C-pmp-5 | chapters 33, 34 written, 9/9 objectives, 0 problem |
| C-pmp-3 | chapters 23 to 26 written, 18/18 objectives, 0 problem; PMP course complete |
| Q-cism-2c | 27 questions, 0 problem |
| Q-cism-2a | 48 questions, 0 problem |
| Q-cism-1b | 54 questions, 0 problem |
| Q-cism-1a | 54 questions, 0 problem |
| Q-cism-2b | 45 questions, 0 problem |
| Q-cism-3c | 54 questions, 0 problem; dups at 0.6 misses same-decision questions: do a pass by meaning, per domain, once the bank is complete |
| Q-cism-3b | 54 questions, 0 problem |
| CISM chapter 32 | first zero trust process corrected after SP 800-207, 7.3.3 |
| Q-cism-3d | 36 questions, 0 problem |
| Q-cism-4b | 45 questions, 0 problem |
| Q-cism-3a | 54 questions, 0 problem; queue interleaved by certification: batches of one exam written at the same time collide |
| Q-cism-4a | 48 questions, 0 problem |
| Q-cism-4d | 36 questions, 0 problem |
| Q-cism-4c | 45 questions, 0 problem; CISM bank complete: 600 questions, 0 problem, 600/600 seen in simulation, no pair above 0.3 |
| Q-gh-900-1a | 44 questions, 0 problem |
| BV-cism-1, 2 | blind check launched |
| Q-gh-900-1b, 1c | 44 + 43 questions, 0 problem; basics domain complete (131) |
| BV-cism-1 | 150 answers received |
| BV-cism | 599/600 confirmed, 1 ambiguous; reviewers opened only their own file |
| Q-gh-900-2a, 2b | 31 + 28 questions, 0 problem |
| Q-gh-900-3a | 31 questions, 0 problem |
| CISM options-only test | 117/120 found without the stem: distractors too weak; baseline being measured |
| Q-gh-900-3b | 28 questions, 0 problem |
| RW-cism-3a | pilot of the rewrite launched |
| options-only baseline | psm-i 35/40, ccna 33/40, gh-900 24/40, az-900 24/40; target for CISM, CISA, PMP: 65% or less, with a normal blind check still above 95% |
| Q-gh-300-1a | 48 questions, 0 problem; options-only test launched on this batch (responsible use = judgement) |
| gh300-1a options-only test | 29/36 found without the stem: scenario questions to rewrite (RW-gh-300-1a) |
| Q-gh-200-1a | 49 questions, 0 problem |
| Q-gh-900-4b | 24 questions, 0 problem |
| Q-gh-900-4a | 35 questions, 0 problem; chapter 41 to check: own approval of a Copilot pull request |
| Q-gh-300-1b | 48 questions, 0 problem; written before rule 19: options-only test next |
| Q-gh-200-1b | 49 questions, 0 problem |
| Q-gh-300-2c | launched |
| Q-gh-300-2a | 55 questions, 0 problem |
| options-only test, GitHub | gh-900 lots 4: 26/40; gh200-1a: 32/37 (technical knowledge, kept); gh300-1b: 31/36 (tone: RW-gh-300-1b launched) |
| Q-gh-200-1c | 48 questions, 0 problem |
| Q-gh-900-5a | 36 questions, 0 problem |
| Q-gh-200-2a | 44 questions, 0 problem; two questions on the YAML merge key to settle |
| RW-gh-300-1a | 39 of 48 rewritten, 0 problem; both tests launched |
| Q-gh-200-2b | 40 questions, 0 problem |
| RW-gh-300-1a options-only test | 12/36 found without the stem (29/36 before): method validated, 11 CISM rewrites queued, RW-cism-1a launched |
| Q-gh-300-2b | 54 questions, 0 problem; chapter 23 to review (Local mode deprecated in VS Code) |
| BV gh300-1a rewritten | 48/48 confirmed, 0 ambiguous |
| Q-gh-900-6a | 35 questions, 0 problem |
| Q-gh-300-2c | 42 questions, 0 problem; five questions on prompt files to recheck in February 2027 |
| Q-gh-900-6b | 24 questions, 0 problem |
| Q-gh-200-2c | 30 questions, 0 problem |
| RW-cism-3a | 54 rewritten, 0 problem; both tests launched |
| options-only test, batches written with rule 19 | gh200-2c: 10/22 found without the stem (45%);gh300-2c: 23/30 found without the stem (77%);gh900-6b: 6/11 found without the stem (55%);gh300-2b: 21/30 found without the stem (70%);gh900-6a: 8/19 found without the stem (42%); |
| RW-cism-3a tests | options only 26/54 (97 % before the rewrite); blind check 54/54, 0 ambiguous |
| RW-gh-300-1b | 44 of 48 rewritten, 0 problem; both tests launched |
| Q-gh-300-3a | 35 questions, 0 problem; chapter 31 to nuance (route of requests with own API key: two pages of GitHub Docs disagree) |
| RW-gh-300-1b tests | options only 11/36 (31/36 before); blind check 48/48, 0 ambiguous |
| RW-cism-2a | 48 rewritten, 0 problem; both tests launched; references not reopened: to check in the reference pass |
| Q-gh-300-3b | 33 questions, 0 problem |
| RW-cism-1a | 54 rewritten, 0 problem; difficulty 2/28/24, too few easy questions; both tests launched |
| Q-gh-900-7a | 36 questions, 0 problem; GitHub Foundations bank complete |
| RW-cism-2a tests | options only 17/48; blind check 47/48 |
| Q-gh-200-3a | 44 questions, 0 problem |
| RW-cism-3b | 54 rewritten, 0 problem; difficulty 5/27/22; both tests launched |
| BV-gh-900-1 | answers received |
| BV-gh-900-1, 2 | 294/294 confirmed, 0 ambiguous |
| RW-cism-1a tests | options only 16/54; blind check 54/54 |
| BV-gh-900 | 438/439, disagreement settled in favour of the key (documentation); 12 quiz tasks queued |
| RW-cism-3b tests | options only 22/54; blind check 53/54, 2 stems clarified |
| Q-gh-200-3b | 42 questions, 0 problem |
| RW-cism-1b | 54 rewritten, 0 problem; difficulty 12/26/16; both tests launched |
| RW-cism-2b | 45 rewritten, 0 problem; difficulty 9/23/13; both tests launched |
| RW-cism-4a | 48 rewritten, 0 problem; difficulty 6/30/12; both tests launched |
| RW-cism-1b tests | options only 24/54; blind check 54/54 (a first file with shifted letters was rewritten by the reviewer) |
| RW-cism-4a tests | options only 21/48; blind check 47/48, stem clarified |
| RW-cism-2b tests | options only 24/45; blind check 44/45, 2 stems clarified |
| QZ-gh-900-11 | 10 questions, 0 problem |
| Q-gh-200-3c | 28 questions, 0 problem |
| QZ-gh-900-11 q10 | five merge cases run in Git: key confirmed |
| Q-gh-300-4a | 40 questions, 0 problem |
| QZ-gh-900-21 | 10 questions, 0 problem |
| RW-cism-3c | 54 rewritten, 0 problem; difficulty 13/25/16; both tests launched |
| QZ-gh-900-12 | 10 questions, 0 problem |
| Q-gh-300-4b | 28 questions, 0 problem; prompting domain complete: both tests launched on 4a and 4b |
| QZ-gh-900-22 | 10 questions, 0 problem; two points of chapter 22 to fix |
| RW-cism-3c tests | options only 19/54; blind check 53/54, stem clarified |
| RW-cism-4b | 45 rewritten, 0 problem; difficulty 10/22/13; both tests launched |
| gh300-4a, 4b tests | options only 38/51 (75 %): 20 questions to rewrite (RW-gh-300-4); blind check 67/68 |
| RW-cism-4b tests | options only 20/45; blind check 45/45 |
| RW-gh-300-4 | launched |
| RW-cism-2c | 27 rewritten, 0 problem; difficulty 6/13/8; both tests launched |
| Q-gh-300-5a | 40 questions, 0 problem; both tests launched |
| RW-cism-2c tests | options only 10/27; blind check 27/27 |
| gh300-5a tests | options only 19/30 (63 %, accepted); blind check 40/40 |
| RW-cism-3d | 36 rewritten, 0 problem; difficulty 8/17/11; both tests launched |
| QZ-gh-900-31 | 10 questions, 0 problem |
| Q-gh-200-4a | 50 questions, 0 problem |
| RW-cism-3d tests | options only 19/36; blind check 36/36 with 2 ambiguous, stems clarified |
| QZ-gh-900-32 | 10 questions, 0 problem |
| Q-gh-300-5b | 28 questions, 0 problem; both tests launched |
| RW-cism-4d | 36 rewritten, 0 problem; difficulty 8/17/11; both tests launched |
| gh300-5b tests | options only 13/21 (62 %, accepted: reading code); blind check 27/28, stem clarified |
| Q-gh-200-4b | 60 questions, 0 problem |
| QZ-gh-900-41 | 10 questions, 0 problem |
| RW-cism-4d tests | options only 18/36; blind check 36/36, 1 ambiguous, stem clarified |
| RW-gh-300-4 | 20 rewritten, 0 problem; both tests launched again on 4a and 4b |
| RW-cism-4c | 45 rewritten, 0 problem; difficulty 10/23/12; both tests launched; every CISM batch is rewritten |
| Q-gh-200-4c | 36 questions, 0 problem |
| gh300-4 tests (2) | options only 24/51 (47 %, was 75 %); blind check 67/68, 1 ambiguous, stem clarified |
| RW-cism-4c tests | options only 18/45; blind check 45/45, 1 ambiguous, stem clarified |
| CISM bank, after the rewrite | options only 254/600 (42 %, was 97 % on a sample of 120); blind check 595/600; simulation 600/600 seen, 0 shortfall; 0 pair above 0.45 |
| Q-gh-300-6a | 35 questions, 0 problem; tests with 6b |
| Q-gh-200-5a | 41 questions, 0 problem |
| QZ-gh-900-42 | 10 questions, 0 problem; two points added to chapter 42 |
| QZ-gh-900-51 | 10 questions, 0 problem |
| Q-gh-300-6b | 33 questions, 0 problem; bank complete |
| gh300-6 tests | options only 23/51 (45 %); blind check 68/68 |
| QZ-gh-900-61 | 10 questions, 0 problem |
| Q-snowpro-core-1a | 48 questions, 0 problem |
| gh300-3 tests | options only 40/51 (78 %, accepted: product knowledge); blind check 68/68 |
| Q-gh-200-5b | 40 questions, 0 problem; bank complete (601), 0 shortfall in 10 simulated exams |
| snowprocore-1a tests | options only 17/37 (46 %); blind check 48/48, 1 ambiguous settled for the key by the edition matrix of Snowflake |
| DR-cism-risk | 12 rewritten, 5 references or titles corrected, 3 close pairs left; blind check with the other domains |
| gh300-2a tests | options only 38/41 (93 %): 18 questions to rewrite (RW-gh-300-2a); blind check 55/55, 2 ambiguous settled for the key by GitHub Docs |
| gh300-2b tests | options only 27/41 (66 %, accepted: product knowledge); blind check 54/54 |
| DR-cism-governance | 12 rewritten, 5 references changed; are-we-secure reworded |
| RW-gh-300-2a | launched |
| Q-pmp-1a | 50 questions, 0 problem; both tests launched |
| gh300-2c tests | options only 22/32 (69 %, accepted: product knowledge); blind check 41/42, settled for the key by GitHub Docs |
| QZ-gh-900-62 | 10 questions, 0 problem |
| Q-cisa-1a | 60 questions, 0 problem; both tests launched |
| pmp-1a tests | options only 18/41 (44 %); blind check 49/50, 1 ambiguous, 2 questions clarified |
| gh200-1a tests | options only 31/37 (84 %, accepted: real syntax to know); blind check 49/49 |
| gh200-1b tests | blind check 49/49 |
| cisa-1a tests | options only 34/60 (57 %, accepted); blind check 60/60 |
| DR-cism-incident | 12 rewritten, 2 references replaced, 4 close pairs left |
| QZ-gh-900-71 | 10 questions, 0 problem; 12 quizzes complete |
| gh200-1c tests | options only 33/36 (92 %): 13 questions to rewrite (RW-gh-200-1c); blind check 48/48 |
| QZ gh-900 blind | 119/120; 1 question had wrong dates (51-10), corrected |
| DR-cism-program | 12 rewritten, 5 references changed, 8 close pairs left |
| QZ-gh-300-11 | 10 questions, 0 problem |
| Q-snowpro-core-1b | 47 questions, 0 problem; both tests launched |
| cism-dr tests | 49 questions; options only 30/49 (61 %); blind check 49/49, 1 ambiguous (clicks-and-reports-fall) rewritten |
| RW-gh-300-2a | 18 rewritten, 0 problem; both tests launched again on the whole batch |
| snowprocore-1b tests | options only 19/36 (53 %); blind check 46/47, both doubts settled for the key by Snowflake Docs |
| gh200-2a tests | options only 26/33 (79 %, accepted: real syntax); blind check 44/44, cmd example corrected (echo keeps ERRORLEVEL) |
| QZ-gh-300-22 | 10 questions, 0 problem |
| gh300-2a tests (2) | options only 27/41 (66 %, was 93 %); blind check 55/55 |
| QZ-gh-300-21 | 10 questions, 0 problem |
| RW-gh-200-1c | 13 rewritten, 0 problem; both tests launched again on the whole batch |
| gh200-2b tests | options only 21/30 (70 %, accepted: real syntax); blind check 40/40 |
| gh200-1c tests (2) | options only 25/36 (69 %, was 92 %); blind check 48/48, 1 doubt settled for the key by the GitHub changelog |
| Q-snowpro-core-1c | 49 questions, 0 problem; both tests launched |
| Q-pmp-1b | 50 questions, 0 problem; both tests launched |
| snowprocore-1c tests | options only 16/38 (42 %); blind check 49/49, 1 doubt settled for the key by Snowflake Docs |
| Q-cisa-1b | 48 questions, 0 problem; both tests launched |
| gh200-2c tests | options only 11/22 (50 %); blind check 30/30 |
| pmp-1b tests | options only 19/41 (46 %); blind check 49/50, 1 question clarified |
| QZ-gh-300-23 | 10 questions, 0 problem |
| cisa-1b tests | options only 11/48 (23 %); blind check 48/48 |
| QZ-cism-11 | 10 questions, 0 problem |
| gh200-3a tests | options only 27/33 (82 %, accepted after reading: every wrong option is a real setting); blind check 44/44 |
| QZ-cism-12 | 10 questions, 0 problem |
| Q-pmp-1c | 50 questions, 0 problem; both tests launched |
| QZ-gh-300-24 | 10 questions, 0 problem |
| Q-snowpro-core-1d | 42 questions, 0 problem; both tests launched |
| QZ-cism-13 | 10 questions, 0 problem |
| pmp-1c tests | options only 17/41 (41 %); blind check 50/50 |
| Q-cisa-2a | 56 questions, 0 problem; both tests launched |
| snowprocore-1d tests | options only 13/32 (41 %); blind check 42/42 |
| gh200-3b tests | options only 24/31 (77 %, accepted: real syntax); blind check 42/42 |
| cisa-2a tests | options only 17/56 (30 %); blind check 56/56, 1 ambiguous, stem clarified |
| QZ-cism-21 | 10 questions, 0 problem |
| gh200-3c tests | options only 16/21 (76 %, accepted: real options); blind check 27/28, settled for the key by GitHub Docs |
| Q-pmp-1d | 50 questions, 0 problem; both tests launched |
| QZ-cism-22 | 10 questions, 0 problem |
| pmp-1d tests | options only 21/41 (51 %); blind check 50/50 |
| Q-cisa-2b | 52 questions, 0 problem; both tests launched |
| Q-snowpro-core-2a | 42 questions, 0 problem; both tests launched |
| QZ-gh-300-25 | 10 questions, 0 problem |
| cisa-2b tests | options only 17/52 (33 %); blind check 52/52, 1 ambiguous, stem clarified |
| snowprocore-2a tests | options only 14/32 (44 %); blind check 42/42 |
| gh200-4a tests | options only 25/38 (66 %); blind check 49/50, settled for the key by GitHub Docs (the repository setting overrides) |
| QZ-cism-23 | 10 questions, 0 problem |
| gh300-2c-rule-missing-in-editor | moved from VS Code to Copilot CLI: GitHub Docs and the VS Code docs disagree for editors; chapter 25 nuanced |
| QZ-gh-300-26 | 10 questions, 0 problem |
| gh200-4b tests | options only 32/45 (71 %, accepted: real settings); blind check 59/60, settled for the key by GitHub Docs (latest tag) |
| QZ-cism-31 | 10 questions, 0 problem |
| Q-pmp-1e | 38 questions, 0 problem; both tests launched |
| QZ-cism-32 | 10 questions, 0 problem |
| pmp-1e tests | options only 11/32 (34 %); blind check 37/38, 2 ambiguous, both stems clarified |
| Q-cisa-3a | 37 questions, 0 problem; both tests launched |
| QZ-cism-33 | 10 questions, 0 problem |
| gh200-4c tests | options only 23/27 (85 %, accepted after reading: real endpoints, contexts and settings); blind check 34/36, both settled for the key, 1 stem clarified |
| QZ-cism-34 | 10 questions, 0 problem |
| cisa-3a tests | options only 17/37 (46 %); blind check 37/37 |
| Q-snowpro-core-2b | 42 questions, 0 problem; both tests launched |
| QZ-gh-300-31 | 10 questions, 0 problem |
| QZ-cism-35 | 10 questions, 0 problem |
| snowprocore-2b tests | options only 11/32 (34 %); blind check 39/42: 1 key wrong (self-service activation of Tri-Secret Secure) fixed, 1 question replaced (lineage of a filter table undocumented), 1 settled for the key |
| gh200-5 tests | options only 44/61 (72 %, accepted: real settings); blind check 81/81 |
| QZ-cism-41 | 10 questions, 0 problem |
| Q-pmp-2a | 50 questions, 0 problem; both tests launched |
| Q-cisa-3b | 35 questions, 0 problem; both tests launched |
| QZ-gh-300-41 | 10 questions, 0 problem |
| pmp-2a tests | options only 16/41 (39 %); blind check 50/50 |
| cisa-3b tests | options only 12/35 (34 %); blind check 35/35, 1 ambiguous, option clarified |
| Q-snowpro-core-2c | 36 questions, 0 problem; both tests launched |
| snowprocore-2c tests | options only 12/28 (43 %); blind check 35/36, settled for the key by the docs, 2 ambiguous: 1 settled (alerts and tags), 1 stem clarified |
| QZ-cism-43 | 10 questions, 0 problem |
| QZ-cism-42 | 10 questions, 0 problem |
| QZ-gh-300-42 | 10 questions, 0 problem |
| QZ-gh-200-11 | 10 questions, 0 problem |
| QZ-cism-44 | 10 questions, 0 problem |
| QZ-gh-200-12 | 10 questions, 0 problem |
| Q-pmp-2b | 56 questions, 0 problem; both tests launched |
| quiz-cism tests | options only 68/150 (45 %); blind check 149/150 |
| QZ-gh-300-51 | 10 questions, 0 problem |
| pmp-2b tests | options only 21/46 (46 %); blind check 55/56, settled for the key (the risk remains, its reserve stays) |
| QZ-gh-200-13 | 10 questions, 0 problem |
| Q-cisa-4a | 54 questions, 0 problem; both tests launched |
| Q-snowpro-core-3a | 56 questions, 0 problem; both tests launched |
| cisa-4a tests | options only 22/54 (41 %); blind check 54/54, 2 ambiguous, both stems corrected |
| snowprocore-3a tests | options only 22/43 (51 %); blind check 56/56, 2 ambiguous settled for the key by the docs (COPY_HISTORY: completed loads only) |
| QZ-gh-300-52 | 10 questions, 0 problem |
| Q-pmp-2c | 54 questions, 0 problem; both tests launched |
| QZ-gh-200-14 | 10 questions, 0 problem |
| Q-cisa-4b | 54 questions, 0 problem; both tests launched |
| pmp-2c tests | options only 6/45 (13 %); blind check 54/54, 1 ambiguous, stem completed |
| cisa-4b tests | options only 21/54 (39 %); blind check 54/54, none ambiguous |
| QZ-gh-200-15 | 10 questions, 0 problem |
| Q-cisa-4c | 48 questions, 0 problem; both tests launched |
| QZ-gh-300-61 | 10 questions, 0 problem; quizzes complete 13/13 |
| cisa-4c tests | options only 26/48 (54 %); blind check 48/48, none ambiguous |
| QZ-gh-200-21 | 10 questions, 0 problem |
| Q-snowpro-core-3b | 52 questions, 0 problem; both tests launched |
| Q-pmp-2d | 54 questions, 0 problem; both tests launched |
| QZ-gh-200-22 | 10 questions, 0 problem |
| snowprocore-3b tests | options only 23/40 (57 %); blind check 52/52, none ambiguous |
| quiz-gh-300 tests | options only 54/91 (59 %); blind check 129/130, 4 disputed, all four settled for the key by the docs |
| pmp-2d tests | options only 11/45 (24 %); blind check 53/54, 2 ambiguous; three questions clarified |
| Q-snowpro-core-4a | 48 questions, 0 problem; both tests launched |
| snowprocore-4a tests | options only 19/37 (51 %); blind check 48/48, none ambiguous |
| Q-snowpro-core-4b | 43 questions, 0 problem; both tests launched |
| QZ-gh-200-31 | 10 questions, 0 problem |
| snowprocore-4b tests | options only 10/33 (30 %); blind check 41/43, both misses settled for the key by the docs (dynamic tables supported; scale factor for the whole warehouse) |
| Q-pmp-2e | 54 questions, 0 problem; both tests launched |
| Q-snowpro-core-4c | 35 questions, 0 problem; both tests launched |
| QZ-gh-200-32 | 10 questions, 0 problem |
| Q-cisa-5a | 56 questions, 0 problem; both tests launched |
| Q-pmp-2f | 27 questions, 0 problem; both tests launched |
| pmp-2e tests | options only 9/45 (20 %); blind check 54/54, none ambiguous |
| snowprocore-4c tests | options only 9/27 (33 %); blind check 34/35, 1 ambiguous: Snowflake pages disagree on a UDF in DEFAULT, option replaced; the other key confirmed by the docs |
| pmp-2f tests | options only 5/22 (23 %); blind check 27/27, none ambiguous |
| cisa-5a tests | options only 22/56 (39 %); blind check 56/56, none ambiguous |
| QZ-gh-200-41 | 10 questions, 0 problem |
| Q-pmp-3a | 50 questions, 0 problem; both tests launched |
| QZ-gh-200-42 | 10 questions, 0 problem |
| Q-cisa-5c | 44 questions, 0 problem; both tests launched |
| QZ-gh-200-43 | 10 questions, 0 problem |
| pmp-3a tests | options only 13/41 (32 %); blind check 50/50, 1 ambiguous, stem completed |
| cisa-5c tests | options only 14/44 (32 %); blind check 44/44, 1 ambiguous, stem completed |
| Q-snowpro-core-5a | 30 questions, 0 problem; both tests launched |
| Q-snowpro-core-5b | 30 questions, 0 problem; bank complete 600/600; both tests launched |
| Q-cisa-5b | 56 questions, 0 problem; bank complete 600/600; both tests launched |
| snowprocore-5a tests | options only 6/23 (26 %); blind check 30/30, none ambiguous |
| snowprocore-5b tests | options only 12/23 (52 %); blind check 30/30, none ambiguous |
| cisa-5b tests | options only 19/56 (34 %); blind check 56/56, none ambiguous |
| Q-pmp-3b | 50 questions, 0 problem; both tests launched |
| Q-pmp-3c | 50 questions, 0 problem; both tests launched |
| QZ-snowpro-core-11 | 10 questions, 0 problem |
| Q-pmp-3d | 37 questions, 0 problem; bank complete 720/720; both tests launched |
| pmp-3b tests | options only 15/41 (37 %); blind check 50/50, none ambiguous |
| pmp-3c tests | options only 15/41 (37 %); blind check 50/50, none ambiguous |
| pmp-3d tests | options only 15/31 (48 %); blind check 37/37, 2 ambiguous, both clarified |
| QZ-gh-200-51 | 10 questions, 0 problem |
| QZ-cisa-11 | 10 questions, 0 problem |
| QZ-gh-200-52 | 10 questions, 0 problem; quizzes complete 14/14; both tests launched |
| QZ-snowpro-core-12 | 10 questions, 0 problem |
| QZ-pmp-11 | 10 questions, 0 problem |
| quiz-gh-200 tests | options only 65/93 (70 %), above the 65 % target; blind check 139/140; gh200-qz-41-10 key confirmed by GitHub Docs (the repository setting overrides the organization and enterprise ones) |
| QZ-cisa-12 | 10 questions, 0 problem |
| QZ-pmp-12 | 10 questions, 0 problem |
| QZ-snowpro-core-13 | 10 questions, 0 problem |
| QZ-pmp-13 | 10 questions, 0 problem |
| QZ-cisa-13 | 10 questions, 0 problem |
| QZ-snowpro-core-14 | 10 questions, 0 problem |
| QZ-pmp-14 | 10 questions, 0 problem |
| QZ-snowpro-core-21 | 10 questions, 0 problem |
| QZ-cisa-21 | 10 questions, 0 problem |
| QZ-snowpro-core-22 | 10 questions, 0 problem |
| QZ-cisa-23 | 10 questions, 0 problem |
| QZ-cisa-22 | 10 questions, 0 problem |
| QZ-pmp-21 | 10 questions, 0 problem |
| QZ-snowpro-core-23 | 10 questions, 0 problem |
| QZ-pmp-15 | 10 questions, 0 problem |
| QZ-pmp-22 | 10 questions, 0 problem |
| QZ-snowpro-core-31 | 10 questions, 0 problem |
| QZ-cisa-31 | 10 questions, 0 problem |
| QZ-pmp-23 | 10 questions, 0 problem |
| QZ-snowpro-core-32 | 10 questions, 0 problem |
| QZ-pmp-24 | 10 questions, 0 problem |
| QZ-cisa-32 | 10 questions, 0 problem |
| QZ-snowpro-core-33 | 10 questions, 0 problem |
| QZ-cisa-41 | 10 questions, 0 problem |
| QZ-cisa-42 | 10 questions, 0 problem |
| QZ-snowpro-core-41 | 10 questions, 0 problem |
| QZ-pmp-25 | 10 questions, 0 problem |
| QZ-snowpro-core-42 | 10 questions, 0 problem |
| QZ-cisa-44 | 10 questions, 0 problem |
| QZ-pmp-26 | 10 questions, 0 problem |
| QZ-cisa-43 | 10 questions, 0 problem |
| QZ-pmp-27 | 10 questions, 0 problem |
| QZ-snowpro-core-43 | 10 questions, 0 problem |
| QZ-pmp-28 | 10 questions, 0 problem |
| QZ-snowpro-core-51 | 10 questions, 0 problem |
| QZ-snowpro-core-52 | 10 questions, 0 problem; quizzes complete 15/15; both tests launched |
| QZ-cisa-52 | 10 questions, 0 problem |
| QZ-cisa-51 | 10 questions, 0 problem |
| QZ-pmp-31 | 10 questions, 0 problem |
| QZ-pmp-32 | 10 questions, 0 problem |
| QZ-cisa-53 | 10 questions, 0 problem |
| QZ-cisa-54 | 10 questions, 0 problem |
| QZ-pmp-33 | 10 questions, 0 problem |
| QZ-cisa-55 | 10 questions, 0 problem; quizzes complete 17/17; both tests launched |
| retest of 27 clarified questions | 27/27 keys found; 4 still debated, one fact added to each stem |
| quiz-snowpro-core tests | options only 50/107 (47 %); blind check 149/150, 0 ambiguous; snowprocore-qz-42-07 key confirmed by the docs (the scale factor applies to the whole warehouse) |
| QZ-pmp-34 | 10 questions, 0 problem; quizzes complete 17/17; both tests launched |
| quiz-cisa tests | options only 59/170 (35 %); blind check 170/170 keys found, 2 ambiguous, both stems clarified |
| quiz-pmp tests | options only 34/133 (26 %); blind check 169/170, 0 ambiguous; pmp-qz-23-10 recalculated, key right (the inspector forbids an early start of the tests) |

# Second series (2026-12-29): ten exams without repetition

The owner chose to enlarge the seven banks that hold fewer than ten exams: 3,848 questions in 79 tasks (targets: `factory/bank-targets.ts`; rules: `BRIEF-2027C.md`).

| Task | Result |
| --- | --- |
| G-snowpro-core-03 | 40 files, 0 problem(s). Types: multi=9 single=31 |
| x tests | snowprocore-x03: options only 19/31 (61 %); blind check 40/40, none ambiguous |
| G-gh-900-03 | 43 files, 0 problem(s). Types: single=32 multi=11 |
| G-gh-900-01 | 44 files, 0 problem(s). Types: single=33 multi=11 |
| G-gh-900-02 | 43 files, 0 problem(s). Types: single=33 multi=10 |
| G-snowpro-core-02 | 60 files, 0 problem(s). Types: single=46 multi=14 |
| G-snowpro-core-01 | 64 files, 0 problem(s). Types: single=49 multi=15 |
| x tests | gh900-x03: options only 25/32 (78 %, options read: product knowledge); blind check 43/43, 1 ambiguous settled word for word by GitHub Docs |
| G-snowpro-core-04 | 40 files, 0 problem(s). Types: single=31 multi=9 |
| G-gh-300-01 | 44 files, 0 problem(s). Types: single=33 multi=11 |
| x tests | gh900-x01: options only 23/33 (70 %); 44/44. gh900-x02: options only 22/33 (67 %); 42/43 (1 test error, 1 ambiguous settled by GitHub Docs) |
| x tests | snowprocore-x01: options only 29/49 (59 %); 63/64, the disputed one confirmed word for word by the docs. snowprocore-x02: options only 32/46 (70 %); 60/60, 1 ambiguous |
| G-snowpro-core-05 | 72 files, 0 problem(s). Types: single=55 multi=17 |
| x tests | gh300-x01: options only 21/33 (64 %); 42/44, the 3 disputed confirmed by GitHub Docs. snowprocore-x04: options only 20/31 (65 %); 40/40 |
| fix | snowprocore-x01-one-statement-in-each-request (same decision as 3b-one-statement-in-each-request) replaced by x01-stop-button-in-a-web-app |
| x tests | snowprocore-x05: options only 33/55 (60 %); 72/72, none ambiguous |
| G-snowpro-core-06 | 44 files, 0 problem(s). Types: single=35 multi=9 |
| G-snowpro-core-08 | 40 files, 0 problem(s). Types: single=31 multi=9 |
| x tests | snowprocore-x06: options only 23/35 (66 %); 42/44, the 2 errors settled (docs, arithmetic), 2 stems clarified |
| G-snowpro-core-07 | 40 files, 0 problem(s). Types: single=31 multi=9 |
| x tests | snowprocore-x08: options only 15/31 (48 %); 38/40, both disputed confirmed by the docs, 1 stem clarified |
| G-cisa-03 | 49 files, 0 problem(s). Types: single=49 |
| x tests | snowprocore-x07: options only 23/31 (74 %, options read: syntax and product knowledge); 40/40 |
| G-cisa-02 | 52 files, 0 problem(s). Types: single=52 |
| G-cisa-01 | 61 files, 0 problem(s). Types: single=61 |
| x tests | cisa-x03: options only 30/49 (61 %); 49/49, none ambiguous; 1 stem changed (program bought, no conflict with x01) |
| G-cisa-04 | 59 files, 0 problem(s). Types: single=59 |
| x tests | cisa-x02: options only 25/52 (48 %); 52/52, none ambiguous |
| G-cisa-05 | 55 files, 0 problem(s). Types: single=55 |
| x tests | cisa-x01: options only 29/61 (48 %); 61/61, none ambiguous |
| x tests | cisa-x04: options only 30/59 (51 %); 59/59, none ambiguous |
| G-cisa-06 | 48 files, 0 problem(s). Types: single=48 |
| G-cisa-07 | 64 files, 0 problem(s). Types: single=64 |
| x tests | cisa-x05: options only 28/55 (51 %); 55/55, 1 stem clarified |
| x tests | cisa-x06: options only 31/48 (65 %); 48/48, none ambiguous |
| x tests | cisa-x07: options only 35/64 (55 %); 64/64, none ambiguous |
| G-cisa-11 | 39 files, 0 problem(s). Types: single=39 |
| G-cisa-13 | 39 files, 0 problem(s). Types: single=39 |
| G-cisa-10 | 52 files, 0 problem(s). Types: single=52 |
| G-cisa-08 | 44 files, 0 problem(s). Types: single=44 |
| G-cisa-09 | 52 files, 0 problem(s). Types: single=52 |
| x tests | cisa-x11: options only 23/39 (59 %); 39/39, 1 ambiguous option and 1 unclear option rewritten |
| x tests | cisa-x13: options only 22/39 (56 %); 39/39, none ambiguous |
| x tests | cisa-x09: options only 31/52 (60 %); 52/52, none ambiguous |
| G-cisa-15 | 48 files, 0 problem(s). Types: single=48 |
| G-cisa-14 | 48 files, 0 problem(s). Types: single=48 |
| G-cisa-12 | 52 files, 0 problem(s). Types: single=52 |
| x tests | cisa-x10: options only 31/52 (60 %); 52/52. cisa-x08: options only 25/44 (57 %); 44/44, none ambiguous |
| x tests | cisa-x15: options only 31/48 (65 %); 48/48, 2 stems clarified |
| x tests | cisa-x14: options only 27/48 (56 %); 48/48, 1 stem rewritten. cisa-x12: options only 33/52 (63 %); 52/52, none ambiguous |
| G-cisa-16 | 46 files, 0 problem(s). Types: single=46 |
| x tests | cisa-x16: options only 37/46 (80 %): 16 questions to revise (weak wrong options); 46/46, none ambiguous |
| G-cisa-17 | 56 files, 0 problem(s). Types: single=56 |
| G-cisa-18 | 36 files, 0 problem(s). Types: single=36 |
| x tests | cisa-x17: options only 42/56 (75 %): 12 questions to revise; 56/56. cisa-x18: options only 22/36 (61 %); 36/36 (one test error, arithmetic) |
| brief | rule 12 added to BRIEF-2027C (stricter rule 19), for the batches launched from G-cism-10 on |
| G-cism-05 | 42 files, 0 problem(s). Types: single=42 |
| G-cism-02 | 56 files, 0 problem(s). Types: single=56 |
| G-cism-04 | 56 files, 0 problem(s). Types: single=56 |
| x tests | cism-x05: options only 24/42 (57 %); 42/42 |
| fix | shuffle: false moved from body to the root in 102 questions of the new certifications (it was ignored); 42 older files of 14 certifications in production have the same defect, not changed |
| G-cism-01 | 56 files, 0 problem(s). Types: single=56 |
| G-cism-03 | 53 files, 0 problem(s). Types: single=53 |
| x tests | cism-x02: options only 35/56 (62 %); 56/56. cism-x04: options only 39/56 (70 %): 8 questions to revise; 56/56 |
| G-cism-06 | 42 files, 0 problem(s). Types: single=42 |
| x tests | cisa after revision: x16 options only 29/46 (63 %), 46/46; x17 32/56 (57 %), 56/56 |
| x tests | cism options only: x01 38/56 (68 %, 5 to revise), x03 39/53 (74 %, 10 to revise), x06 25/42 (60 %); 56/56, 53/53, 42/42 |
| G-cism-08 | 56 files, 0 problem(s). Types: single=56 |
| G-cism-07 | 42 files, 0 problem(s). Types: single=42 |
| x tests | cism-x08: options only 36/56 (64 %); 55/56, stem of position-open-for-seven-months clarified. cism-x04 after revision: 32/56 (57 %), 56/56 |
| x tests | cism-x07: options only 23/42 (55 %); 42/42 |
| x tests | cism after revision: x01 options only 32/56 (57 %), 55/56 (when-to-ask-the-regulator: reading error, key kept); x03 33/53 (62 %), 53/53 with one remark, stem of right-access-within-a-day softened |
| G-cism-10 | 42 files, 0 problem(s). Types: single=42 |
| G-cism-09 | 56 files, 0 problem(s). Types: single=56 |
| x tests | cism-x10: options only 22/42 (52 %); 41/42, stem of six-hundred-new-positions clarified |
| x tests | cism-x09: options only 39/56 (70 %), 8 to revise (three-unknown-numbers, accounts-of-fifteen-testers, sixty-projects-two-specialists, forty-programs-one-password, eight-workshops-one-network, suitably-protected, refused-four-thousand-times, treasurer-away-in-august); 56/56, back-to-the-thursday-copy corrected after a fair remark |
| G-cism-11 | 53 files, 0 problem(s). Types: single=53 |
| G-cism-13 | 39 files, 0 problem(s). Types: single=39 |
| x tests | cism-x11: options only 31/53 (58 %); 53/53 with one remark, stem of a-trial-worth-paying-for clarified. cism-x09 after revision: 38/56 (68 %), 56/56; 7 more to revise (door-during-a-power-cut, open-since-eight, is-the-player-eighteen, six-copiers-for-four-years, drawings-of-forty-megabytes, two-openings-and-a-move, always-the-next-cycle: found by both readers) |
| G-cism-15 | 56 files, 0 problem(s). Types: single=56 |
| G-cism-12 | 52 files, 0 problem(s). Types: single=52 |
| x tests | cism-x13: options only 19/39 (49 %); 39/39 |
| x tests | cism-x15: options only 24/56 (43 %); 56/56. cism-x12: 31/52 (60 %); 52/52 with one remark, stem of sixty-calls-to-suppliers clarified |
| G-cism-14 | 55 files, 0 problem(s). Types: single=55 |
| G-cism-16 | 56 files, 0 problem(s). Types: single=56 |
| x tests | cism-x09 third reader: options only 31/56 (55 %), 56/56 |
| G-pmp-01 | 60 files, 0 problem(s). Types: single=49 multi=7 dragdrop=4 |
| G-pmp-02 | 45 files, 0 problem(s). Types: single=37 multi=5 dragdrop=3 |
| G-cism-18 | 42 files, 0 problem(s). Types: single=42 |
| G-cism-17 | 56 files, 0 problem(s). Types: single=56 |
| x tests | cism-x14: options only 34/55 (62 %), 55/55. cism-x16: 25/56 (45 %); 54/56, stems of account-on-the-rebuild-list and three-hundred-blocked-accounts clarified |
| bank | cism 1510 written, 10 mock exams without repetition |
| x tests | pmp-x01: options only 27/49 (55 %); 59/60, stem of silence-after-the-question clarified |
| x tests | cism-x18: options only 21/42 (50 %), 42/42. pmp-x02: 17/37 (46 %), 41/45, four stems clarified (never-finish-anything, never-says-no, no-chat-on-three-days, steel-or-composite), to be read again |
| x tests | cism-x17: options only 38/56 (68 %), 7 to revise; 56/56 |
| G-pmp-03 | 60 files, 0 problem(s). Types: single=49 multi=7 dragdrop=4 |
| x tests | pmp-x03: options only 26/49 (53 %); 60/60 with one remark, "free from week 20" replaced |
| G-pmp-04 | 45 files, 0 problem(s). Types: single=37 multi=5 dragdrop=3 |
| x tests | cism-x17 after revision: options only 30/56 (54 %), 56/56 |
| retest | 7 clarified cism questions: 7/7, none ambiguous |
| bank | cism finished: 1510 questions, 18 batches tested, 10 mock exams without repetition |
| G-pmp-05 | 45 files, 0 problem(s). Types: single=37 dragdrop=3 multi=5 |
| x tests | pmp-x04: options only 15/37 (41 %); 45/45 with two remarks, stems of do-as-you-like and no-more-than-forty-thousand clarified |
| retest | 5 clarified pmp questions: 5/5, one remark, stem of never-finish-anything clarified again |
| x tests | pmp-x05: options only 18/37 (49 %); 45/45, option of a-letter-in-the-bag reworded |
| G-pmp-10 | 42 files, 0 problem(s). Types: single=34 multi=5 dragdrop=3 |
| G-pmp-06 | 57 files, 0 problem(s). Types: single=48 multi=6 dragdrop=3 |
| x tests | pmp-x10: options only 12/34 (35 %); 42/42 |
| G-pmp-07 | 44 files, 0 problem(s). Types: single=36 multi=5 dragdrop=3 |
| G-pmp-09 | 53 files, 0 problem(s). Types: multi=6 single=44 dragdrop=3 |
| x tests | pmp-x06: options only 18/48 (38 %); 56/57, stem of comments-on-missing-parts clarified, to be read again |
| G-pmp-08 | 56 files, 0 problem(s). Types: single=47 multi=6 dragdrop=3 |
| G-pmp-11 | 56 files, 0 problem(s). Types: single=47 multi=5 dragdrop=4 |
| x tests | pmp-x07: options only 16/36 (44 %); 43/44, stem of from-twelve-tests-to-thirty-one clarified, to be read again |
| x tests | pmp-x09: options only 23/44 (52 %); 53/53 with one remark, stem of on-the-first-morning clarified |
| x tests | pmp-x08: options only 26/47 (55 %); 56/56 with one remark, stem of sixty-functions-in-a-charter clarified |
| G-pmp-12 | 42 files, 0 problem(s). Types: single=34 multi=5 dragdrop=3 |
| x tests | pmp-x11: options only 18/47 (38 %); 56/56 |
| x tests | pmp-x12: options only 20/34 (59 %); 42/42 |
| G-pmp-13 | 56 files, 0 problem(s). Types: single=47 multi=6 dragdrop=3 |
| x tests | pmp-x13: options only 21/47 (45 %); 56/56 with one remark, stem of twenty-five-parts-in-stock corrected |
| G-pmp-14 | 42 files, 0 problem(s). Types: single=34 multi=5 dragdrop=3 |
| G-pmp-15 | 56 files, 0 problem(s). Types: multi=6 single=47 dragdrop=3 |
| x tests | pmp-x15: options only 27/47 (57 %); 55/56, messages-older-than-a-year and a-bench-to-build-or-to-order corrected, to be read again |
| x tests | pmp-x14: options only 14/34 (41 %); 42/42 with two remarks on wording, both reworded |
| G-pmp-16 | 42 files, 0 problem(s). Types: single=34 dragdrop=3 multi=5 |
| G-pmp-17 | 60 files, 0 problem(s). Types: single=49 multi=7 dragdrop=4 |
| G-pmp-19 | 45 files, 0 problem(s). Types: single=37 multi=5 dragdrop=3 |
| x tests | pmp-x16: options only 14/34 (41 %); 42/42 |
| G-pmp-20 | 45 files, 0 problem(s). Types: single=37 multi=5 dragdrop=3 |
| G-pmp-18 | 45 files, 0 problem(s). Types: single=37 multi=5 dragdrop=3 |
| x tests | pmp-x17: options only 21/49 (43 %); 59/60, stems of visitors-to-a-park (corrected) and a-cheaper-floor clarified, to be read again |
| x tests | pmp-x19: options only 13/37 (35 %); 44/45, key of ten-weeks-on-paper kept (the stem allows the archive later), to be read again |
| G-pmp-21 | 43 files, 0 problem(s). Types: single=35 multi=5 dragdrop=3 |
| G-pmp-22 | 45 files, 0 problem(s). Types: single=37 multi=5 dragdrop=3 |
| G-psm-i-01 | 44 files, 0 problem(s). Types: multi=6 single=38 |
| G-psm-i-02 | 23 files, 0 problem(s). Types: single=19 multi=4 |
| x tests | pmp-x18: options only 21/37 (57 %); 45/45 with one remark, stem of what-the-agile-sponsor-wants-to-hear clarified. pmp-x20: 18/37 (49 %); 45/45 |
| G-psm-i-03 | 30 files, 0 problem(s). Types: single=23 multi=7 |
| x tests | psmi-x02: options only 12/15 (80 %, accepted: knowledge of a short text, first series 35/40); 23/23 |
| x tests | psmi-x01: options only 21/29 found without the stem (72%); 44/44 confirmed |
| x tests | pmp-x21: options only 15/35 (43 %), 43/43. pmp-x22: 14/37 (38 %), 45/45 |
| bank | pmp finished: 1804 questions, 22 batches tested, 10 mock exams without repetition; closest pairs read, different decisions |
| retest | 18 corrected pmp questions read again by a new reader: twenty-five-parts-in-stock had a second right answer, numbers changed and checked by script; 17/18 confirmed without remark |
| G-psm-i-04 | 29 files, 0 problem(s). Types: single=24 multi=5 |
| x tests | psmi-x03: options only 12/19 (63 %); 30/30 |
| G-psm-i-05 | 26 files, 0 problem(s). Types: multi=4 single=22 |
| x tests | psmi-x04: options only 16/19; 29/29 confirmed |
| x tests | psmi-x05: options only 12/17 (71 %); 26/26 confirmed |
| G-psm-i-06 | 31 files, 0 problem(s). Types: single=25 multi=6 |
| retest | 13 clarified questions (cisa 8, snowpro 4 with stop-button-in-a-web-app, pmp 1): 13/13, two remarks, stems of cisa-2a-list-sent-to-human-resources and snowprocore-x06-two-savings-on-the-invoices clarified |
| G-psm-i-07 | 35 files, 0 problem(s). Types: single=29 multi=6 |
| G-psm-i-09 | 16 files, 0 problem(s). Types: single=14 multi=2 |
| x tests | psmi-x06: options only 16/20 (80 %); 31/31 confirmed |
| G-psm-i-08 | 36 files, 0 problem(s). Types: single=31 multi=5 |
| x tests | psmi-x07: options only 21/23 (91 %); 35/35 confirmed |
| x tests | psmi-x09: options only 7/11 (64 %); 16/16 confirmed |
| x tests | psmi-x08: options only 21/26 (81 %); 35/36 confirmed |
| G-psm-i-07 | 35 files, 0 problem(s). Types: single=29 multi=6 |
| x tests | psmi-x07: options only 14/23 (61 %); 35/35 confirmed |
