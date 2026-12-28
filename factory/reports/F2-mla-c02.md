# F2-mla-c02 — last course pass (English only, 2026-12-28)

Checks after the edits: `check-cert.ts` OK; `content:validate` 683 questions, 13 chapters, 120 quiz questions, 0 problem; `check-quiz.ts` 0 problem on the two quizzes changed. Everything stays `draft`.

## Chapters changed (words added)
- **11** (+61): full-text and hybrid queries in S3 Vectors need `ENHANCED` mode; Kinesis On-demand Advantage and warm throughput; a record with an *equal* event time doesn't replace the online one either (`PutRecord` page).
- **12** (+53): chunking can't be changed after the data source is created; hierarchical chunking and S3 Vectors; `api_invocation_time` for late corrections.
- **13** (+20): SMOTE of Data Wrangler accepts tables with non-numeric columns.
- **21** (+12): Comprehend prompt safety classification is closed too; replacements.
- **32** (+42): filterable metadata 2 KB (`CLASSIC`) or 40 KB (`ENHANCED`); training plans also cover inference endpoints and Studio apps.
- **33** (+13): `INSUFFICIENT_SUBNET` = reserved IP address in the VPC CIDR block, as on the AWS page.
- **41** (+43): `EstimatedTPMQuotaUsage` is an approximation; throttling follows input tokens + `max_tokens`.
- **42** (+35): disk-based search on Classic collections; NextGen collections.
- **43** (-1): pickle and Safetensors; add the VPC endpoint test instead of replacing the IP test. Four short sentences or phrases cut to compensate.
- 00, 22, 23, 31: no error or gap named by the reports that needs a change.

## Mock-exam questions: none changed
Read against the current pages: the four named by the task, plus `1b-s3v-putvectors-429`, `1b-s3v-infrequent-corpus`, `1b-aoss-high-query-rate` (the only others that name S3 Vectors or training plans) and quiz 32 q4 and q9. All remain correct with both index modes.

## Quiz answers based on reasoning
Reread the questions listed in the reports. Two stems had a real doubt and were corrected (same id, objective, type, difficulty, answer):
- **12 q6**: one-hot encoding also removes the leak, so a + e was defensible. The stem now requires a single numeric column for the merchant.
- **13 q5**: every narrower range also contains only non-outliers. The stem now asks for the full range.

Kept:
- **43 q3**: "beyond which" (CodePipeline page). The Amazon Inspector Jenkins plugin page says the same more clearly: the build fails if the number is *greater than* the threshold. No page gives the equal case for CodePipeline itself.
- **43 q8**: confirmed. The AWS SRA – AI security PDF says to prefer Safetensors over pickle-based formats, which can run code during loading. Not added to the references (PDF only, see below).

## For the human review
- 33 q8: with a cache expiration of 30 days, the catalog step still runs again about once a month. The other options remain wrong.
- 33: the AWS explanation of `INSUFFICIENT_SUBNET` is unusual, but it is the only one documented.

## Access
- No site refused access. The HTML pages of the AWS SRA for generative AI and one AWS security blog post came back without their text; the PDF of the SRA was readable.
- `AGENTS.md`, imported by `CLAUDE.md`, doesn't exist at the repository root.
