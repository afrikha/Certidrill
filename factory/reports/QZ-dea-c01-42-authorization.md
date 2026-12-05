# QZ-dea-c01-42-authorization — report

File: `content/dea-c01/quizzes/42-authorization.yaml` (10 questions, 6 single + 4 multi at positions 7–10). Objectives: 4.2.1 (Q1), 4.2.2 (Q2), 4.2.3 (Q3, Q7), 4.2.4 (Q4, Q8), 4.2.5 (Q5, Q9), 4.2.6 (Q6, Q10). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
Policy evaluation logic; AWS Systems Manager Parameter Store; Row-level security (Redshift, overview only); ATTACH RLS POLICY; Data filtering and cell-level security in Lake Formation; Lake Formation tag-based access control; IAM Access Analyzer policy generation; Using identity-based policies (IAM policies) for Amazon Redshift; Cross-account data sharing in Lake Formation; Permissions boundaries for IAM entities; IAM tutorial: Define permissions to access AWS resources based on tags. (Two Lake Formation URLs, `data-filters-about.html` and `TBAC-overview.html`, returned only front matter and are not referenced.)

## Mock-exam overlap avoided
The 24 mock questions of 4.2.x cover column grants, USAGE + SELECT, sys:monitor, scoped future-table grants, IAMAllowedPrincipals, hybrid access, EMR runtime roles, DATA_LOCATION_ACCESS, LF-Tag expression evaluation, SAML session tags, tag-on-create, Data API secret tag, Glue/DMS/EMR/MWAA secrets, catalog ARN hierarchy, ListBucket on bucket ARN, Athena least privilege. The quiz tests: explicit deny, Parameter Store standard String, RLS ignored for superusers, cell-level data filter, LF-Tag column override, Access Analyzer policy generation limits, GetClusterCredentials with AutoCreate/DbGroups, LF cross-account consumer steps, ABAC with a tag-tampering deny, permissions-boundary delegation.

## Chapter remarks (not edited)
- Section "Database users, groups and roles": the chapter says superusers and `sys:secadmin` manage RLS policies, but not that **RLS policies attached to superusers or `sys:secadmin` users are ignored** (ATTACH RLS POLICY page). Worth adding as an exam trap (Q3). The same page lists objects that cannot receive a policy (external, temporary, catalog tables, policy lookup tables).
- Section "Building least-privilege policies": the chapter says policy generation does not list "S3 data-event actions or `iam:PassRole`" — confirmed. The page adds that for many services only service-level information (from last accessed data) is returned, and that organization trails in another account need a service role and a bucket policy.
- Section "Storing application and database credentials": the chapter says Parameter Store cross-account sharing is "Advanced parameters only" — confirmed. Sizes (4 KB standard, 8 KB advanced) and counts (10,000 / 100,000) could be added.

## Doubts / unverified
- Q8 option c: "SELECT on the shared table and DESCRIBE on the resource link" is standard Lake Formation practice but was not on the fetched page (which says resource links are required for Athena and that the invitation must be accepted outside an organization).
- Q9: that Glue `TagResource`/`UntagResource` support the `aws:TagKeys` condition key was not checked on the Glue service authorization reference; the fetched IAM tutorial shows the same pattern for Secrets Manager.
- Q7 option b: the JDBC option names (AutoCreate, DbGroups) are the GetClusterCredentials parameters named on the fetched page; the JDBC driver documentation was not fetched.
- Q6 option d relies on the profile note that CloudTrail Lake closed to new customers on May 31, 2026 (not refetched).
- No mock-exam question of 4.2.x found wrong or out of date against the pages fetched.
