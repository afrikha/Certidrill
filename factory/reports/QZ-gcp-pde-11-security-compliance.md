# QZ-gcp-pde-11-security-compliance — report

File: `content/gcp-pde/quizzes/11-security-compliance.yaml` (10 questions, English only). Check: `npx tsx factory/check-quiz.ts gcp-pde 11-security-compliance` → 0 problem(s), 0 warning(s).

Coverage: 1.1.1 (q2), 1.1.2 (q1, q10 multi), 1.1.3 (q4, q7), 1.1.4 (q3), 1.1.5 (q6, q9 multi), 1.1.6 (q8), 1.1.7 (q5). Mock-exam decisions avoided (checked against every 1.1.x question in `questions/design/`).

Pages fetched on 2026-12-01: BigQuery CMEK, Cloud HSM, Access Approval overview, BigQuery data masking intro, Dataflow templates, Knowledge Catalog data lineage, SDP transformation reference, BigQuery column-level access control intro, HIPAA compliance on Google Cloud.

## Doubts / not verified on a fetched page
- q8: table-level IAM grants (Data Viewer on one table) and billing of jobs to the project where they run are standard BigQuery behaviour but were not re-read on a fetched page this run (the column-level page only confirms that column-level control is enforced in addition to dataset ACLs).
- q7: the SDP reference page says FPE preserves alphabet and size and is advised against otherwise; that AES-SIV output does not keep a 16-digit numeric format is inferred (the summary of the page was ambiguous on AES-SIV length).
- q3: Access Approval allows auto-approval of some time-sensitive outage requests (disabled for EU Data Boundary with Access Justifications); stem worded as "request and obtain approval" without claiming an absolute guarantee.
- Launch stages of Cloud HSM, Access Approval and data lineage are not printed on the fetched pages (all long-standing GA products).

## Chapter issues (11-security-compliance.en.md)
- Data masking: the list of rules omits **Random hash**, now a rule ranked between custom routine and Hash (SHA-256) in the hierarchy.
- Data masking/column security: **data governance tags** (Preview) now exist as an alternative to policy tags; not in the chapter (fine, but worth an Exam trap: not a correct answer).
- CMEK: the chapter says a disabled key makes data unreadable "until it is re-enabled"; the doc adds that BigQuery may delete tables whose key stays inaccessible 60 consecutive days, and that revocation takes up to an hour to propagate. Worth adding.
- CMEK: `constraints/gcp.restrictCmekCryptoKeyProjects` (allowed key projects) is not in the organization policy table.
- Lineage (1.1.5 table): lineage is kept only 30 days and is recorded only after the Data Lineage API is enabled per project; not stated in the chapter.
- HIPAA row: the doc also says not to use pre-GA offerings with PHI and to keep PHI out of monitoring labels, dashboard titles and alert configurations.
