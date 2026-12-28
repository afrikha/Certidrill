# Task F2-mla-c02 — last course pass, certification MLA-C02 (English only)

Read `factory/BRIEF.md` (role COURSE), `factory/BRIEF-AWS.md`, `factory/BRIEF-EN-ONLY.md`, `factory/profiles/mla-c02.md`, then the 12 reports `factory/reports/QZ-mla-c02-*.md`.

1. **Errors and outdated facts named by the reports.** Verify each one on the current AWS page, then correct the chapter. Known: chapter 32, S3 Vectors filterable metadata limit by index type (CLASSIC, ENHANCED) and what flexible training plans cover; chapter 33, the cause of `INSUFFICIENT_SUBNET`; chapter 41, `EstimatedTPMQuotaUsage` is an approximation.
2. **Gaps named by the reports.** For those that an exam candidate needs, one or two sentences in the right section, verified on an AWS page. At most 120 words added per chapter; chapter 43 is already long: compensate with cuts.
3. **Questions that use these facts.** Read `mlac02-1b-pgvector-beside-orders`, `mlac02-1b-s3v-new-index-needed`, `mlac02-1b-s3v-tenant-isolation`, `mlac02-4b-retraining-due-tomorrow`, and every other question of the bank on S3 Vectors metadata or training plans (text search). Correct a question or explanation only if the current AWS page makes it wrong or ambiguous; keep its slug, objective, type and difficulty.
4. **Quiz answers that rest on reasoning**, listed in the reports: check that no other option is defensible. In particular `43` q3 (count equal to the threshold) and q8 (safetensors). Correct the stem only if there is a real doubt.
5. If a site refuses access, do not work around it: note it. No practice assessment, no sample question.

Checks: `npx tsx factory/check-cert.ts mla-c02`, `npm run -s content:validate -- --cert mla-c02`, and `npx tsx factory/check-quiz.ts mla-c02 <chapter>` for each quiz changed → 0 problem.

Temporary files only in `/tmp/claude-0/s/941968283309/scratchpad/work/F2-mla-c02/`, with absolute paths. Everything stays draft. Report: `factory/reports/F2-mla-c02.md`.
