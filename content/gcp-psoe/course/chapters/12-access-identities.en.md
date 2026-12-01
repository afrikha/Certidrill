Security tools hold the most sensitive data of a company, so access to them is tested in detail. Google SecOps, Security Command Center and the SecOps MCP server all rely on Google Cloud IAM, bound to the Google Cloud project linked to the SecOps instance or to the organization. The exam asks you to pick the sign-in method, the role that grants a feature, the scope that limits the data, the audit logs that prove who did what, and the identity an automation should use.

<!-- section: authentication | objectives: 1.2.1 -->
## Authenticating to the security tools

| Tool | How people sign in | How applications authenticate |
| --- | --- | --- |
| **Google SecOps** (SIEM and SOAR) | Google identities (Cloud Identity or Google Workspace) or a third-party identity provider through **Workforce Identity Federation** | Service accounts with IAM roles on the SecOps project (Chronicle API) |
| **Security Command Center** | Google Cloud console with a Google identity or a federated workforce identity | Service accounts with `roles/securitycenter.*` roles; notifications to Pub/Sub |
| **Google SecOps MCP server** | OAuth 2.0 with IAM: any Google Cloud identity, through an OAuth client | OAuth with a Google Cloud identity or an agent identity |
| **Google Threat Intelligence** | GTI web interface account | A GTI API key sent with each request |

SecOps with a third-party IdP (Okta, Microsoft Entra ID, Ping):

- The workforce identity pool is created at the **organization** level, must be **dedicated** to SecOps and must belong to the same organization as the SecOps project. Each SecOps instance is associated with one pool; a pool can hold several providers.
- Providers are **SAML 2.0** or **OIDC**. Only **SP-initiated** sign-in is supported: users start at SecOps, not from the IdP's app portal.
- The session duration of the pool controls console and token sessions: 1 hour by default, configurable from 15 minutes to 12 hours.

The **SecOps MCP server** is a remote server run by Google. It is enabled with the Google Security Operations API and reached at the regional endpoint followed by `/mcp`, for example `https://us-chronicle.googleapis.com/mcp`. The OAuth scope is `https://www.googleapis.com/auth/chronicle`. The SecOps Workforce Identity Federation provider **can't** be reused for the Google Cloud hosted MCP server: create a separate provider. Customers who still use the standalone SOAR APIs must migrate SOAR to Google Cloud before using the MCP server.

> **Exam trap.** "Users sign in with Microsoft Entra ID, without synchronizing accounts to Cloud Identity" is Workforce Identity Federation. Synchronizing users with Google Cloud Directory Sync and SAML SSO also works, but it creates Google accounts, which the requirement excludes.

<!-- section: feature-access | objectives: 1.2.2 -->
## Feature access with IAM roles

SecOps **feature RBAC** uses IAM roles granted on the Google Cloud project bound to the SecOps instance (project-level policies are the recommended practice). Roles decide which features a user may use, not which records they see.

| Role | ID | Grants |
| --- | --- | --- |
| Chronicle API Admin | `roles/chronicle.admin` | Full access to the application and API, including global settings |
| Chronicle API Editor | `roles/chronicle.editor` | Modify application and API resources (rules, feeds, parsers, reference data) |
| Chronicle API Viewer | `roles/chronicle.viewer` | Read-only access to application and API resources |
| Chronicle API Limited Viewer | `roles/chronicle.limitedViewer` | Read-only, without detection engine rules and retrohunts |
| Chronicle SOAR Admin | `roles/chronicle.soarAdmin` | Full access to SOAR features and API after SOAR is migrated to Google Cloud IAM |

| Requirement | Answer |
| --- | --- |
| Tier 1 analysts search and investigate but must not see rule logic | `roles/chronicle.limitedViewer` |
| Detection engineers write and test rules | `roles/chronicle.editor` (or a custom role with the rule permissions only) |
| A predefined role grants too much | A **custom role** with only the needed `chronicle.*` permissions |
| A project IAM admin of a shared project must manage only SecOps access | Project IAM Admin with an **IAM condition** that limits grantable roles to the Chronicle roles |
| Contractors need access for a fixed period | A role binding with an IAM condition on `request.time` |

SCC roles follow the same logic: `roles/securitycenter.admin` to configure, `roles/securitycenter.adminViewer` to read everything, `roles/securitycenter.findingsViewer` or `findingsEditor` granted at folder or project level so a team sees or updates only its own findings.

Grant roles to **groups** (Google groups or IdP groups through `principalSet`), never to individual users one by one.

> **Exam trap.** Feature RBAC can't hide one business unit's logs from another: an analyst with `roles/chronicle.viewer` sees all data. Restricting **data** is data RBAC.

<!-- section: data-access | objectives: 1.2.3 -->
## Data access with scopes and conditions

**Data RBAC** limits which data a user sees in search, detections and dashboards:

- A **scope** is a set of **labels**. Default labels are applied at ingestion: **log type** (always), **namespace** and **ingestion labels** (optional). You can also define **custom labels** from UDM queries.
- Allow labels of the same type combine with OR; labels of different types combine with AND. **Deny** labels override allow labels.
- A **scoped user** holds `roles/chronicle.restrictedDataAccess` (or `roles/chronicle.restrictedDataAccessViewer` for read-only) together with a functional role, and the scope is attached to the binding as an IAM condition. A **global user** has no scope and sees everything; if a user is both, **global access wins**.
- Enriched events are visible only if the base event is visible and no enriched label matches a deny label.
- Limits: 200 unique values for scopes and for custom labels, 300 unique ingestion key-value labels.
- Dashboards filter data by the viewer's scope.

| Requirement | Answer |
| --- | --- |
| EMEA analysts see only EMEA logs | Ingestion label or namespace per region, a scope per region, restricted access role with the scope |
| Nobody outside HR sees HR application logs, including future scopes | A deny label on the HR log type in the other scopes |
| An MSSP analyst sees only one customer's data | Namespace or ingestion label per customer, one scope per customer |
| A user lost the restriction unexpectedly | Check for another binding that grants global access: it overrides the scope |

> **Exam trap.** Data RBAC works on labels set at ingestion. If the data has no distinguishing label (same log type, no namespace, no ingestion label), plan the label on the feed or forwarder first; you can't scope data you can't tell apart.

<!-- section: audit-logs | objectives: 1.2.4 -->
## Audit logs of the security tools

Google SecOps writes Cloud Audit Logs to the Google Cloud project bound to the instance:

| Service | Content |
| --- | --- |
| `chronicle.googleapis.com` | Admin Activity (always on): rule creation and updates, feed changes, parser activation. Data Access: reads and data operations |
| `chronicleservicemanager.googleapis.com` | Google Cloud associations and log filter settings; organization level only |
| `malachitefrontend-pa.googleapis.com` | Legacy UI operations such as role and subject changes |

To record **who ran UDM searches**, enable Admin Read, Data Read and Data Write for the Chronicle API (and the Chronicle Service Manager API) on the IAM & Admin > Audit Logs page, as the SecOps audit logging page instructs; check this setting on the bound project rather than assuming a default, because the same page also describes SecOps Data Access logs as enabled by default. Data Access logs can be high-volume; filter routine activity.

```text
resource.type="audited_resource"
resource.labels.service="chronicle.googleapis.com"
protoPayload.authenticationInfo.principalSubject="principal://iam.googleapis.com/locations/global/workforcePools/secops-pool/subject/j.morel@example.com"
```

For Google Cloud resources in general: Admin Activity and System Event logs are always on; **Data Access logs are off by default except for BigQuery** and are enabled per service in the `auditConfigs` of the organization, folder or project IAM policy. Changes to IAM roles on the SecOps project appear as `SetIamPolicy` on `cloudresourcemanager.googleapis.com`.

> **Exam tip.** "Prove which analyst searched for a VIP's emails last week" needs Data Read audit logging on the Chronicle API **before** the searches happen. Admin Activity logs alone record configuration changes, not searches.

<!-- section: api-access | objectives: 1.2.5 -->
## API access for automations

| Automation | Identity and access |
| --- | --- |
| Script or pipeline calling SecOps (rules, searches, reference data) | A **service account** with a Chronicle role on the SecOps project, calling the **Chronicle API** (`chronicle.googleapis.com`) |
| Sending logs with the Bindplane collector over gRPC | The SecOps **ingestion authentication file** downloaded from the SecOps settings |
| Sending logs over HTTPS to the Chronicle API | A service account with the Chronicle Editor role |
| Applications still using the legacy Ingestion API | Migrate: the Ingestion API is deprecated and discontinued on July 20, 2027 |
| A function that reads or updates SCC findings | A service account with the narrowest `roles/securitycenter.*` role at the right level |
| SOAR enrichment calling GTI | A GTI API key stored in the integration instance |
| An AI agent calling the SecOps MCP server | `roles/mcp.toolUser` (permission `mcp.tools.call`) plus Chronicle roles such as `roles/chronicle.admin` or a custom role |

Google-recommended practice for service accounts:

- Run automation on Google Cloud with an **attached** service account (Cloud Run, Compute Engine), no key.
- From outside Google Cloud, prefer **Workload Identity Federation** over a downloaded key.
- When a key or API key can't be avoided, store it in **Secret Manager**, restrict it and rotate it.
- Give each automation its own service account with only the roles it needs; never reuse an analyst's identity.

> **Exam trap.** A service account with `roles/chronicle.admin` "so the script never fails" breaks least privilege. A script that only reads detections needs a viewer role; a script that writes reference data or rules needs editor permissions, or a custom role with only those permissions.

<!-- section: workforce-federation | objectives: 1.2.6 -->
## Provisioning identities with Workforce Identity Federation

Workforce Identity Federation lets IdP users access SecOps and Google Cloud **without synchronizing** them into Cloud Identity. Steps for SecOps with a SAML IdP:

1. In the IdP, create a SAML application with the SecOps ACS URL and the workforce provider entity ID; the IdP must return a `NameID` and attributes for subject, email, first and last name, display name and, optionally, groups.
2. Create the pool at the organization level and the provider from the IdP metadata.
3. Map attributes: `google.subject` is required; map `google.groups` to keep group-based roles working; `google.display_name` for display; for SOAR, also `attribute.first_name`, `attribute.last_name` and `attribute.user_email`.
4. Grant roles to the pool's groups with `principalSet`, or to one user with `principal`.
5. In SOAR, map IdP groups to SOC roles, permission groups and environments.

```bash
gcloud iam workforce-pools create secops-pool \
  --location="global" \
  --organization=482917305512 \
  --display-name="SecOps workforce pool" \
  --session-duration=28800s

gcloud iam workforce-pools providers create-saml entra-saml \
  --workforce-pool="secops-pool" \
  --location="global" \
  --display-name="Microsoft Entra ID" \
  --idp-metadata-path=entra-metadata.xml \
  --attribute-mapping="google.subject=assertion.subject,google.display_name=assertion.attributes.display_name[0],google.groups=assertion.attributes.groups"

gcloud projects add-iam-policy-binding secops-prod \
  --role="roles/chronicle.limitedViewer" \
  --member="principalSet://iam.googleapis.com/locations/global/workforcePools/secops-pool/group/soc-tier1"
```

Identities are provisioned **just in time**: nothing is created ahead of sign-in, and access follows the IdP's group membership on the next session. Removing a user from the IdP group removes access when the current session ends, which is one reason to keep sessions short for privileged users.

> **Exam trap.** Workforce Identity Federation is for **people**. A CI/CD pipeline in GitHub Actions or AWS that deploys rules uses **Workload** Identity Federation, with a service account or direct resource access.

<!-- section: key-points -->
## Key points

- SecOps sign-in: Google identities or a third-party IdP through a dedicated, organization-level workforce pool (SAML or OIDC, SP-initiated only, sessions 15 minutes to 12 hours, 1 hour default).
- The SecOps MCP server uses OAuth 2.0 and IAM, needs `roles/mcp.toolUser` plus Chronicle roles, and a workforce provider separate from the SecOps one.
- Feature RBAC: Chronicle Admin, Editor, Viewer, Limited Viewer (no rules or retrohunts), SOAR Admin, on the SecOps project, granted to groups; custom roles and IAM conditions narrow them.
- Data RBAC: scopes of labels (log type, namespace, ingestion labels, custom labels); restricted data access roles; deny labels override allows; global access overrides scopes.
- SecOps audit logs: Admin Activity always on; to record searches, enable Data Read (with Admin Read and Data Write) on the Chronicle API. Google Cloud Data Access logs are off by default except BigQuery.
- Automations: dedicated service accounts on the Chronicle API, ingestion authentication file for gRPC collectors, Ingestion API discontinued July 20, 2027, GTI API keys in Secret Manager or integration instances, no service account keys when avoidable.
- Workforce Identity Federation: required `google.subject` mapping, `google.groups` for group roles, `principalSet` bindings, just-in-time access.
