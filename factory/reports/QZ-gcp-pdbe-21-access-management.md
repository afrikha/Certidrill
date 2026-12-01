# QZ-gcp-pdbe-21-access-management — report

File: `content/gcp-pdbe/quizzes/21-access-management.yaml` (10 questions, 8 single + 2 multi at positions 7 and 9; objectives 2.1.1 and 2.1.2 tested). Check: 0 problem(s), 0 warning(s).

## Facts verified (docs fetched 2026-12-01)
- Cloud SQL roles: Instance User = executeSql, get, login; Client = connect (not needed for IP access); Editor has export, no import/delete/users; Admin only for import, delete, user management; Studio User; Schema Viewer.
- Export needs Cloud SQL Editor for the caller and storage.objectAdmin (or objects.create) for the instance service account.
- IAM authentication: token 1 hour, SSL required, lowercase, 12,000 logins/min, group membership ~15 min to propagate, account created at first login, 200 groups per instance, replicas not enabled automatically.
- Built-in users: gcloud sql users create --database-roles assigns custom roles instead of cloudsqlsuperuser; password policies managed on the primary for replicas, re-enable after promotion, not applied to hashed passwords.
- Firestore: per-database IAM condition on resource.name; server client libraries bypass Security Rules (Firebase page).
- Spanner: backupWriter (create only), restoreAdmin (restoreDatabase, databases.create, backups.list), FGAC coexists with database-level IAM roles, recommendation to revoke them; public role has no privileges; databaseRoleUser without condition = all roles.
- VPC Service Controls for Cloud SQL: restrict sqladmin and storage APIs; export/import only to buckets inside the same perimeter.

## Doubts
- q6: the pages fetched state that FGAC coexists with database-level IAM roles and that non-FGAC requests are governed by IAM roles; the exact rule "a request without a database role is authorized by the database-level IAM roles" is inferred from that, not quoted.
- q10 distractor a: assumes a plain-text --password is checked by the policy (the page only says hashed passwords are exempt).

## Chapter remarks (not edited)
- Cloud SQL role table: Cloud SQL Viewer also holds cloudsql.backupRuns.export; Cloud SQL Schema Viewer (roles/cloudsql.schemaViewer, Knowledge Catalog) is not listed. Minor.
- "New built-in users receive cloudsqlsuperuser automatically unless you assign other roles": correct; the chapter could name the `--database-roles` flag of gcloud sql users create.
