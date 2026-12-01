# Q-gcp-pde-4b — report

35 standalone questions in `content/gcp-pde/questions/analysis/`, prefix `gcppde-4b-`.

- Per objective: 4.2.2 = 7, 4.3.1 = 7, 4.3.2 = 7, 4.3.3 = 7, 4.3.4 = 7.
- Types: single 28, multi 7 (no scoring NOTE, multi is all-or-nothing in the blueprint).
- Difficulty: 7 easy / 18 medium / 10 hard.
- Correct answers of the singles: a 7, b 6, c 7, d 8.
- Validator: `CERT=gcp-pde npx tsx factory/validate.ts --prefix gcppde-4b-` → 35 files, 0 problem(s).

## Sources fetched (2026-12-01)

BigQuery sharing intro, data clean rooms, analysis rules, authorized views, row-level security intro, data masking intro, IAM access control, vector search intro, vector indexes, object tables, AI.GENERATE_EMBEDDING, RAG PDF tutorial, BigQuery export, Sensitive Data Protection de-identification, Requester Pays, Data Studio data credentials, Data Studio service account setup, Data Studio scheduled delivery, Looker `access_filter`, Looker vs Data Studio comparison.

## Overlap with the parallel 4a batch

The 4a batch (written at the same time) already covers viewer's credentials with row access policies, switching to service account credentials, Masked Reader with Nullify, masking-rule precedence, the `FILTER USING (TRUE)` row policy and the SDP replace-with-infoType decision. I rewrote or dropped my questions that tested the same decisions. What remains here: the Data Studio service-agent grants, owner's credentials, the SHA-256 hash for joins, row policies applied through an authorized view, and de-identifying data before embedding.

## Doubts and choices

- **Reference titles.** The analysis-rules page title ("Restrict data access using analysis rules | BigQuery | Google Cloud Documentation") and the Data Studio service-account page title were rebuilt from the H1 and the usual suffix. Curl from this workspace is blocked, so I could not read the `<title>` tags directly.
- **`AI.CHUNK_DOCUMENT` / `AI.EMBED`.** The current RAG PDF tutorial uses these. I could not confirm their launch stage, so no question needs them. Chunking is tested as a design choice, not as a function.
- **Random-hash masking and data policies set directly on columns.** I did not verify their launch stage, so no question uses them.
- **Dynamic masking and editions.** The masking page notes that masking may not be available in some editions. The masking question does not state an edition.
- **Row access policies and owners.** I did not confirm whether dataset owners or admins are exempt from row access policies, so no option relies on it.
- **Name used for vector search outside BigQuery.** It appears only in a distractor, as "Agent Platform Vector Search" (the course chapter's name). Its exact current product name was not checked.
- **`rep-hourly-schedule`.** It depends on the Pro limits on the scheduling page: without Pro, at most one schedule per report and at most daily; with Pro, up to hourly. These limits can change.
- **`hub-usage-metrics`.** It assumes that subscriber query jobs run in the subscriber projects, so they are not in the publisher's `INFORMATION_SCHEMA.JOBS`. This follows from the billing model (the subscriber pays for its queries), but the page does not state it explicitly.
