Access to a Google Cloud database is controlled at two layers that the exam keeps separate: **IAM** decides who can manage the instance, open a connection through a connector and, for IAM database authentication, log in; the **database engine** decides what that login can read or change once connected. This chapter covers the IAM roles and policies of each managed database, then the database users: built-in users with passwords, IAM users and groups, and the engine privileges they still need.

<!-- section: two-layers | objectives: 2.1.1 -->
## Two layers of access control

| Layer | Controls | Managed with |
| --- | --- | --- |
| Control plane (IAM) | Create, patch, back up, export, delete instances; connect through the Cloud SQL Auth Proxy or connectors; log in with an IAM identity | IAM roles on the project, instance or database; IAM Conditions; organization policies |
| Network path | Which networks reach the instance | Private IP (private services access), Private Service Connect, authorized networks for public IP, VPC Service Controls around the API |
| Data plane (engine) | Which tables, rows and statements a database user may run | `GRANT`/`REVOKE`, engine roles, Spanner database roles, Bigtable authorized views, Firestore Security Rules |

A principal usually needs something at **every** layer: a network path, the IAM permission to connect or log in, and engine privileges on the objects. Least privilege applies to each layer separately: Cloud SQL Admin on the project is never the answer to "the application must read one database".

> **Exam trap.** `roles/cloudsql.client` lets an identity open a connection through the Cloud SQL Auth Proxy or a Language Connector; it does not give access to any table and it is not needed when the client connects directly to the IP address. Data access still depends on the database user and its grants.

<!-- section: iam-roles | objectives: 2.1.1 -->
## Predefined IAM roles by database

**Cloud SQL**

| Role | Use it for |
| --- | --- |
| `roles/cloudsql.admin` | Full control of Cloud SQL resources, including users, SSL certificates, import, restore, clone, delete and promote |
| `roles/cloudsql.editor` | Manage instances and run exports, but not change users, permissions or certificates, and not import, restore, clone, delete or promote |
| `roles/cloudsql.viewer` | Read-only view of instances and settings |
| `roles/cloudsql.client` | Connect through the Cloud SQL Auth Proxy, Language Connectors or App Engine (`cloudsql.instances.connect`) |
| `roles/cloudsql.instanceUser` | Log in with IAM database authentication (`cloudsql.instances.login`) |
| `roles/cloudsql.studioUser` | Use Cloud SQL Studio in the console (list databases and users, run SQL, log in) |

Export needs Cloud SQL Editor (or a custom role with `cloudsql.instances.export`); import needs Cloud SQL Admin (or a custom role with `cloudsql.instances.import`). An application that uses the Auth Proxy **and** IAM database authentication needs both `roles/cloudsql.client` and `roles/cloudsql.instanceUser`.

**AlloyDB for PostgreSQL**: the AlloyDB Auth Proxy and connectors check `roles/alloydb.client` plus `roles/serviceusage.serviceUsageConsumer`; IAM database login needs `roles/alloydb.databaseUser` (with Service Usage Consumer).

**Spanner**

| Role | Use it for |
| --- | --- |
| `roles/spanner.admin` | Everything, including IAM on Spanner resources |
| `roles/spanner.databaseAdmin` | Create and drop databases, manage database access, read and write all databases |
| `roles/spanner.databaseUser` | Read and write data, DML and Partitioned DML, view and update the schema |
| `roles/spanner.databaseReader` | Read data, run queries, view the schema |
| `roles/spanner.databaseReaderWithDataBoost` | Reader plus queries and exports on Data Boost serverless compute |
| `roles/spanner.viewer` | See instances and databases, no data |
| `roles/spanner.backupAdmin`, `roles/spanner.backupWriter`, `roles/spanner.restoreAdmin` | Separate duties: manage backups, only create backups (automation), only restore |

Spanner IAM can be set on the project, instance, database, backup and backup schedule.

**Bigtable**: `roles/bigtable.admin`, `roles/bigtable.user` (read and write data), `roles/bigtable.reader` (read data), `roles/bigtable.viewer` (metadata only, no data), granted on the project, instance, table, backup or **authorized view**. An authorized view exposes a subset of a table; access to the view gives no access to the parent table.

**Firestore**: `roles/datastore.user` (read and write data, for server applications and service accounts), `roles/datastore.viewer`, `roles/datastore.owner`, plus narrow roles such as `roles/datastore.importExportAdmin`, `roles/datastore.indexAdmin`, `roles/datastore.backupsAdmin` and `roles/datastore.restoreAdmin`. IAM governs server client libraries; mobile and web clients are governed by Firebase Security Rules.

**Memorystore for Valkey**: IAM authentication with `roles/memorystore.dbConnectionUser` (`memorystore.instances.connect`); the client sends an access token with the `AUTH` command.

> **Exam tip.** Separation of duties questions are answered with the narrow roles: a backup script gets `roles/spanner.backupWriter`, not `roles/spanner.backupAdmin`; an operator who must only restore gets `roles/spanner.restoreAdmin`; a reporting tool gets `roles/spanner.databaseReader`, or `roles/spanner.databaseReaderWithDataBoost` when its queries must not consume the instance's compute.

<!-- section: policies-guardrails | objectives: 2.1.1 -->
## Policies and guardrails

IAM grants are only part of the access design. Guardrails set at the organization or folder level apply to every project below:

| Requirement | Control |
| --- | --- |
| "No Cloud SQL instance may have a public IP" | Organization policy `constraints/sql.restrictPublicIp` |
| "No authorized networks open to the internet" | `constraints/sql.restrictAuthorizedNetworks` |
| "Every database must use CMEK" | `constraints/gcp.restrictNonCmekServices` with `sqladmin.googleapis.com` (and other database APIs) in the deny list; `constraints/gcp.restrictCmekCryptoKeyProjects` limits which projects supply keys |
| "Data must stay in the EU" | `constraints/gcp.resourceLocations` |
| "Prevent copying data out of the perimeter through the API" | VPC Service Controls perimeter including the database APIs |
| "Temporary access for a contractor" | IAM Conditions with an expiry date on the binding |
| "Prove who logged in and what they ran" | Data Access audit logs (off by default), pgAudit or the MySQL audit plugin |

Grant roles to **groups** rather than individuals, use a dedicated service account per application, and never use the basic roles (Owner, Editor, Viewer) for database access. Database passwords of built-in users belong in Secret Manager, not in code or instance metadata.

> **Exam trap.** An organization policy prevents a non-compliant configuration; it does not grant or remove IAM permissions. "Developers keep enabling public IP on Cloud SQL" is solved with `constraints/sql.restrictPublicIp`, not by removing their Cloud SQL Editor role.

<!-- section: builtin-users | objectives: 2.1.2 -->
## Built-in database users

Built-in users authenticate with a user name and password stored in the database.

- **Cloud SQL for PostgreSQL** creates the `postgres` user without a password. It is a member of `cloudsqlsuperuser` with `CREATEROLE`, `CREATEDB` and `LOGIN`, but no `SUPERUSER` or `REPLICATION` attribute: nobody gets true superuser on Cloud SQL. New built-in users receive `cloudsqlsuperuser` automatically unless you assign other roles (`gcloud sql users create ... --database-roles=ROLE`, MySQL and PostgreSQL, with custom roles created in the database first), so create narrower roles for applications.
- **Cloud SQL for MySQL** and **SQL Server** have the equivalent administrative users; SQL Server can also use Windows Authentication through Managed Service for Microsoft Active Directory.
- **System users** such as `cloudsqladmin` and `cloudsqlreplica` are internal and can't be modified.

Cloud SQL password policies:

| Level | Options |
| --- | --- |
| Instance (enable explicitly) | Minimum length, complexity, restrict password reuse, disallow the user name, minimum interval between changes |
| User | Password expiration in days, lockout after a number of failed attempts |

Password policies don't apply to hashed passwords, and on read replicas they are managed on the primary. The Cloud SQL security recommender flags instances without instance or user password policies.

```bash
gcloud sql users create app_reporting --instance=orders-db --password="$(gcloud secrets versions access latest --secret=app-reporting-pwd)"
```

<!-- section: iam-authentication | objectives: 2.1.1, 2.1.2 -->
## IAM database authentication

With IAM database authentication, a user or service account logs in with its Google identity and a short-lived OAuth 2.0 access token instead of a stored password. Disabling the IAM account immediately stops new logins, and there is no password to rotate or leak.

| Step | Cloud SQL | AlloyDB |
| --- | --- | --- |
| Enable on the instance | Flag `cloudsql.iam_authentication=on` (PostgreSQL) or `cloudsql_iam_authentication=on` (MySQL); on by default for instances created in the console | Flag `alloydb.iam_authentication=on`; also `alloydb.iam_group_authentication=on` for groups; off by default |
| IAM permission to log in | `roles/cloudsql.instanceUser` | `roles/alloydb.databaseUser` + `roles/serviceusage.serviceUsageConsumer` |
| Add the database user | `gcloud sql users create ... --type=cloud_iam_user`, `cloud_iam_service_account` or `cloud_iam_group` | `gcloud alloydb users create ... --type=IAM_BASED` or `IAM_GROUP` |
| Service account user name | E-mail without `.gserviceaccount.com`: `sa-name@project-id.iam` | Same rule |
| Engine privileges | Still granted with `GRANT` | Still granted with `GRANT` |

```bash
# Enable the flag (patching database flags replaces the whole list: repeat existing flags)
gcloud sql instances patch orders-db --database-flags=cloudsql.iam_authentication=on

# Add the application's service account as a database user
gcloud sql users create orders-api@contoso-prod.iam --instance=orders-db --type=cloud_iam_service_account

# Allow the service account to log in and to connect through the proxy
gcloud projects add-iam-policy-binding contoso-prod \
  --member=serviceAccount:orders-api@contoso-prod.iam.gserviceaccount.com --role=roles/cloudsql.instanceUser
gcloud projects add-iam-policy-binding contoso-prod \
  --member=serviceAccount:orders-api@contoso-prod.iam.gserviceaccount.com --role=roles/cloudsql.client
```

Two ways to log in:

- **Automatic** (recommended): the Cloud SQL Auth Proxy or the Go, Java or Python Language Connector fetches and refreshes the token; the application passes only the user name. With the proxy, use `--auto-iam-authn`.
- **Manual**: the client gets a token (for example `gcloud sql generate-login-token`) and passes it as the password. Tokens last one hour, so manual mode doesn't suit long-lived processes or connection pools.

**IAM group authentication** adds a Cloud Identity group as a database user: members log in with their own identity, a database account is created at first login, and they inherit the group's database privileges. Limits: 200 IAM groups per instance, about 15 minutes for membership changes to propagate.

Limits that appear in troubleshooting questions: logins require SSL/TLS, user names must be lowercase, 12,000 logins per minute per instance, read replicas don't inherit IAM authentication settings automatically, and shared-core machine types can time out under IAM login load.

```bash
./cloud-sql-proxy --auto-iam-authn --private-ip contoso-prod:europe-west1:orders-db
```

> **Exam trap.** A new IAM database user can log in but sees nothing: on PostgreSQL it gets no database role unless you assign one, and on MySQL privileges are granted with `GRANT`. "IAM authentication works but the query fails with permission denied" is fixed with a `GRANT` in the database, not with another IAM role.

<!-- section: spanner-fgac | objectives: 2.1.1, 2.1.2 -->
## Spanner fine-grained access control

Spanner has no database users with passwords: every request is authorized by IAM. Database-level roles such as `roles/spanner.databaseReader` apply to the whole database. When a principal must see only some tables or columns, use **fine-grained access control**:

1. Create database roles and grant them privileges in DDL: `SELECT`, `INSERT`, `UPDATE`, `DELETE` on tables, `SELECT`, `INSERT`, `UPDATE` on columns, `SELECT` on views, `SELECT` on change streams. Up to 100 roles per database; roles can be granted to roles.
2. Grant the principal `roles/spanner.fineGrainedAccessUser` on the database.
3. Grant `roles/spanner.databaseRoleUser` with an **IAM condition** on the database role name. Without a condition, the principal can use every database role.
4. Remove the principal's database-level IAM roles so that only one access method applies.

```text
CREATE ROLE hr_rep;
GRANT SELECT(employee_id, name, department) ON TABLE employees TO ROLE hr_rep;
```

```bash
gcloud spanner databases add-iam-policy-binding hr-db --instance=prod-instance \
  --role=roles/spanner.databaseRoleUser --member=group:hr-reps@contoso.com \
  --condition='expression=(resource.type == "spanner.googleapis.com/DatabaseRole" && resource.name.endsWith("/hr_rep")),title=hr_rep only'
```

System roles: `public` (granted to every fine-grained access user, no privileges by default), `spanner_info_reader` (unfiltered `INFORMATION_SCHEMA`), `spanner_sys_reader` (statistics tables and Key Visualizer). Privileges on a parent table don't propagate to interleaved child tables. Exports don't include roles and privileges, and backups keep role definitions but not IAM policies: re-grant access after a restore.

> **Exam tip.** Column-level or table-level restriction in Spanner = fine-grained access control. In Bigtable the equivalent is an authorized view; in Cloud SQL and AlloyDB it is engine `GRANT` statements or views.

<!-- section: key-points -->
## Key points

- IAM controls management, connector access and IAM login; the engine controls data privileges. Most access designs need both, plus a network path.
- Cloud SQL: `cloudsql.client` to connect through the proxy or connectors, `cloudsql.instanceUser` to log in with IAM, Editor for exports, Admin for imports and user management.
- Use narrow roles for separation of duties: Spanner backupWriter, restoreAdmin, databaseReaderWithDataBoost; Bigtable reader or authorized views; Firestore importExportAdmin.
- Organization policies (`sql.restrictPublicIp`, `sql.restrictAuthorizedNetworks`, `gcp.restrictNonCmekServices`, `gcp.resourceLocations`) prevent non-compliant configurations across projects.
- Built-in users: no true superuser on Cloud SQL (`cloudsqlsuperuser` instead); enforce instance and user password policies; keep passwords in Secret Manager.
- IAM database authentication: enable the flag, add the IAM user, service account or group, grant the IAM login role, then `GRANT` engine privileges; prefer automatic token handling through the Auth Proxy or Language Connectors.
- Spanner fine-grained access control: database roles in DDL, `fineGrainedAccessUser` plus `databaseRoleUser` with a condition per role.
