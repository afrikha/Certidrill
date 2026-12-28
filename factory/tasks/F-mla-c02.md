# Task F-mla-c02 — correction pass, certification MLA-C02 (English only)

Read `factory/BRIEF.md` (roles QUESTIONS and COURSE), `factory/BRIEF-AWS.md`, `factory/BRIEF-EN-ONLY.md`, `factory/profiles/mla-c02.md`, and all the reports `factory/reports/C-mla-c02-*.md` and `factory/reports/Q-mla-c02-*.md`.

1. **Replace four duplicated questions.** Delete each file and write a new one with a new slug (same prefix, same objective, same type, same difficulty) that tests a different decision of the objective, absent from the bank (read the questions of the objective first):
   - `mlac02-3a-hybrid-part-numbers` (3.1.8), repeats `mlac02-2b-ret-hybrid-part-numbers`
   - `mlac02-3a-geo-cross-region` (3.1.4), repeats `mlac02-2a-fm-eu-geographic`
   - `mlac02-1b-firehose-csv-to-parquet` (1.2.3), repeats `mlac02-1a-csv-stream-to-parquet`
   - `mlac02-3a-cmi-llama-weights` (3.1.5), repeats `mlac02-2a-bb-custom-model-import`
2. **Same decisions that the script cannot see.** Read the stems and right answers of the whole bank by service (one listing per domain is enough). List in the report the pairs that test the same decision with the same answer, and replace the later question of each pair, 12 at most, as in step 1.
3. **Course chapters.** The Q reports say where a question goes further than the chapter (chapter 43: AgentCore policy `LOG_ONLY` mode, `sagemaker:AddTags`, the `sagemaker:ModelApprovalStatus` condition key; chapter 31: inline payload of `InvokeEndpointAsync`; chapter 11: recent Kinesis and EBS features, and so on). For each point that an exam candidate needs, verify it on the current AWS page and add one or two sentences in the right section, without exceeding about 2,200 words per chapter. Correct any error the reports name. Leave the rest.
4. **`content/mla-c02/course/course.yaml`**: fill the empty `references` of each chapter with 3 to 6 current docs.aws.amazon.com pages that you open (title as on the page), in the format of `content/dea-c01/course/course.yaml`. Change nothing else in that file.
5. Facts current on 2026-12-28. No practice assessment, sample question or third-party question site. If a site refuses access, do not work around it: note it.

Checks: `npx tsx factory/check-cert.ts mla-c02` and `npm run -s content:validate -- --cert mla-c02` → 0 problem; `python3 factory/dups.py mla-c02 0.46 40`.

Temporary files only in `/tmp/claude-0/s/941968283309/scratchpad/work/F-mla-c02/`, with absolute paths in every command. Everything stays draft. Report: `factory/reports/F-mla-c02.md`.
