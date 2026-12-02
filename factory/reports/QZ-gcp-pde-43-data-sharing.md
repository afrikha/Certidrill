# QZ-gcp-pde-43-data-sharing — report

File: `content/gcp-pde/quizzes/43-data-sharing.yaml` (10 questions, English only). Check: `npx tsx factory/check-quiz.ts gcp-pde 43-data-sharing` → 0 problem(s), 0 warning(s).

Objectives: 4.3.1 (q2, q5, q6, q10), 4.3.2 (q3, q7), 4.3.3 (q4), 4.3.4 (q1, q8, q9). Multi at q7 and q10.

## Pages fetched (2026-12-01)
- docs.cloud.google.com/bigquery/docs/analytics-hub-introduction (roles, private/public exchanges, linked dataset read-only and IAM only at dataset level, authorized views supported in shared datasets, egress controls)
- docs.cloud.google.com/bigquery/docs/authorized-datasets (current and future views, 2,500 authorized resources)
- docs.cloud.google.com/bigquery/docs/analysis-rules (join restriction values; list overlap combinable only with join restriction)
- docs.cloud.google.com/bigquery/docs/column-level-security-intro, docs.cloud.google.com/bigquery/docs/row-level-security-intro
- docs.cloud.google.com/data-studio/data-credentials-article (owner's / viewer's / service account credentials; "Looker Studio is now called Data Studio")
- docs.cloud.google.com/resource-manager/docs/organization-policy/restricting-domains, docs.cloud.google.com/vpc-service-controls/docs/overview

## Doubts / not verified
- q5: the fetched row-level security page does not itself state that policies apply through views; this relies on the chapter and the mock question `gcppde-4b-rules-row-policies-through-view` (separate page "Using row-level security with other BigQuery features" not fetched).
- q10: domain-restricted sharing worded generically ("allows only the bank's own identities"). The docs now recommend the managed constraint `iam.managed.allowedPolicyMembers`; the legacy `iam.allowedPolicyMemberDomains` is enforced by default on organizations created on or after May 3, 2024, and allowed values are organization principal sets or Workspace customer IDs, not plain domains.
- q4: service account credentials are limited to BigQuery data sources in Workspace / Cloud Identity organizations (not decisive for the question).

## Chapter remarks (not edited)
- Chapter table names only `constraints/iam.allowedPolicyMemberDomains` for domain-restricted sharing; the docs now recommend the managed constraint `iam.managed.allowedPolicyMembers` and say public principals (`allUsers`, `allAuthenticatedUsers`) are blocked by default and need a custom-policy exception — relevant to public exchanges in an organization that enforces it.
- Chapter says egress controls block CTAS and destination tables; the docs also list `CREATE VIEW AS SELECT` and writing to destination views.
- Analysis rules: the docs say differential privacy enforcement in clean rooms is GA but parameter-driven privacy budgeting is Preview; the chapter could state that nuance. Also: once a join restriction is combined with another policy, the other policy can't be changed later.
