Every person who works in a Google Cloud organization signs in with an identity that comes from somewhere: a Cloud Identity or Google Workspace account (usually synchronized from Active Directory or another identity provider and authenticated by it through SSO), or an external identity federated without synchronization through Workforce Identity Federation. The security engineer decides where identities are mastered, how they are provisioned and deprovisioned, how the most powerful accounts are protected, and how administration is automated. Questions test the direction of synchronization, what happens to super administrators under SSO, how leavers lose access, and when federation without synchronization is the better design.

<!-- section: gcds-sso | objectives: 1.1.1 -->
## Google Cloud Directory Sync and single sign-on with a third-party IdP

The usual enterprise design has two independent halves: **provisioning** creates the user and group accounts in Cloud Identity, and **SSO** delegates authentication to the existing identity provider (IdP). A user must be provisioned before SSO can succeed.

**Google Cloud Directory Sync (GCDS)** is a free Google tool that you install in your own environment, next to Active Directory or another LDAP directory:

| Fact | Value |
| --- | --- |
| Direction | **One way**, from LDAP to Google; data on the LDAP server is never modified |
| What it syncs | Users, aliases, groups and their memberships, shared contacts; user profiles and calendar resources with mapping rules |
| Configuration | Configuration Manager (default values for Active Directory and OpenLDAP), LDAP search rules, exclusion rules |
| Test | **Simulate sync** before any real sync, after every configuration change |
| Passwords | Provisioning carries no password when SSO is used: Active Directory remains the only system that manages credentials |
| Safety limits | Deletion limits per object type (users, OUs, groups, group members, shared contacts, calendar resources) and a separate **suspension limit** for users ("Do not synchronize if suspensions exceed"), each a number or a percentage: if a sync would exceed one, GCDS stops and applies **none** of the changes |
| Admin accounts | By default GCDS doesn't suspend or delete Google administrator accounts that are absent from LDAP |

Directory mapping rules: one Active Directory forest maps to one Cloud Identity or Google Workspace account. Several forests **with** a cross-forest trust can share one account, with at least one GCDS instance per forest. Forests **without** trust each need their own Cloud Identity account. User identities are mapped by user principal name (UPN) or by email address, using a verified domain.

**SSO with a third-party IdP** is configured in the Admin console (Security, Authentication, SSO with third-party IdP) as **SSO profiles**:

| Setting | Purpose |
| --- | --- |
| SAML profile | IdP sign-in page URL, sign-out page URL, verification certificate (public key of the IdP's signing certificate), change password URL |
| Entity ID and ACS URL | Generated per profile on the Google side; you copy them into the IdP |
| OIDC profile | Custom OIDC profile, or the preconfigured Microsoft Entra OIDC profile; the IdP's `email` claim must match the user's primary email |
| Assignment | To organizational units or groups (not individual users); "None" excludes a unit or group from SSO; a **group assignment overrides** an OU assignment |

With Microsoft Entra ID, both provisioning and SSO use the Google Cloud/G Suite Connector by Microsoft gallery app (maintained by Microsoft). Okta and other IdPs also have built-in provisioning adapters, so GCDS is mainly the Active Directory answer.

> **Exam trap.** GCDS never writes back to Active Directory, and Cloud Identity is never the source. "Users created in the Admin console must appear in Active Directory" has no GCDS answer. And changing a user's department in Google is overwritten at the next sync: change it in the directory.

> **Exam tip.** Put the account used by the provisioning connector or by GCDS in a dedicated organizational unit assigned the SSO profile "None", so that it keeps signing in with Google credentials if the IdP is down, and protect it with 2-step verification.

<!-- section: super-admin | objectives: 1.1.2 -->
## Managing super administrator accounts

The **super administrator** of Cloud Identity or Google Workspace has every right in the Admin console, and it controls the organization resource: the account that creates the organization resource receives Organization Administrator, and super administrators assign that role to others. Compromise of a super admin is compromise of the whole organization.

| Practice | Why |
| --- | --- |
| A **separate account** for super admin work (for example with an `-admin` suffix), not the person's daily account | Daily email and browsing don't expose the most powerful credentials; audit logs show when the account is used |
| Few super admins, named people only | Each additional account is an additional target |
| **2-step verification with security keys** (or passkeys) enforced on every super admin | Phishing-resistant second factor |
| Delegate day-to-day Google Cloud administration to the **Organization Administrator** role (`roles/resourcemanager.organizationAdmin`), through a group that does **not** include the super admin | Separation of duties; least privilege |
| Keep account self-recovery disabled for super admins (disabled by default for new customers) and know the recovery process | An attacker can't take over the account through a recovery email or phone |
| Alert on `SetIamPolicy` at the organization level | Every change to an allow policy is visible |

**Super admins and SSO.** Super admins are **not redirected** to the external IdP: they sign in with their Google password, and IdP MFA policies don't apply to them, which is why Google 2-step verification must be enforced on them. Super admin SSO is supported **only with the legacy SSO profile**: its ACS URL still accepts assertions about super admins, so they can use **IdP-initiated** SSO (an app-launcher link in the IdP). If you keep it, enforce 2-step verification at both the IdP and Google, and post-SSO verification. The newer **SSO profiles don't accept assertions about super admins**, so the way to disable super admin SSO is to migrate to SSO profiles and turn off the legacy profile. The Admin console session has a fixed length of 1 hour.

> **Exam trap.** "If the identity provider is unavailable, administrators must still be able to manage the organization." The answer relies on the super admin signing in with a Google password protected by a security key, not on a second IdP or on keeping an IAM role on a personal account.

<!-- section: user-lifecycle | objectives: 1.1.3 -->
## Automating the user lifecycle

The IdP (or HR system feeding it) should be the **source of truth**, and every change in it should reach Cloud Identity automatically: GCDS on a schedule for Active Directory, the IdP's provisioning connector for Microsoft Entra ID, Okta or others. Manual creation in the Admin console leads to misspelled addresses and accounts that are never removed.

| Event in the IdP | Expected effect in Cloud Identity |
| --- | --- |
| Joiner | User created in the right OU, added to the groups that carry its IAM roles |
| Mover | Group memberships updated: the IAM roles follow, no binding to edit |
| Leaver (disabled) | User **suspended**: active sessions end, tokens are invalidated, data and licenses are kept |
| Leaver (deleted) | User deleted after a retention period, so that the address can't be reused with the old access |

- Configure GCDS to **suspend rather than delete** users missing from LDAP; deletion is destructive.
- Sync users more often than other data: a leaver must lose access quickly.
- Set deletion limits and the user suspension limit: a wrong LDAP search base must not suspend or delete the whole company.
- Grant IAM roles to **groups**, never to individual users: the lifecycle then only changes group memberships.
- **Consumer accounts** (personal Google accounts using a corporate address) are not managed: create a managed user for every employee address and migrate or evict existing conflicting accounts before you deploy SSO.

> **Exam trap.** Suspending or deleting the user in Cloud Identity removes access to Google Cloud through that identity, but long-lived credentials the person created (a downloaded service account key, for example) keep working. Lifecycle automation and a key policy go together.

<!-- section: programmatic-admin | objectives: 1.1.4 -->
## Administering users and groups programmatically

| Interface | Use |
| --- | --- |
| Admin SDK **Directory API** | Users, groups, OUs, admin roles of Cloud Identity / Google Workspace; for example `POST https://admin.googleapis.com/admin/directory/v1/users` to create a user (a password is required), `users/USER_KEY/undelete` within 20 days of deletion (super admin only) |
| **Cloud Identity Groups API** (`cloudidentity.googleapis.com`) | Groups and memberships, including security groups, dynamic groups and membership expiration; used by `gcloud identity groups` |
| Provisioning connectors, GCDS | Synchronization from an IdP or LDAP rather than scripts |

```bash
gcloud services enable cloudidentity.googleapis.com

# Security group that carries IAM roles for the payments team
gcloud identity groups create payments-admins@example.com \
  --organization="example.com" --group-type="security" \
  --display-name="Payments administrators" \
  --description="IAM roles on the payments folder"

# Temporary membership for a contractor: removed automatically after 30 days
gcloud identity groups memberships add \
  --group-email="payments-admins@example.com" \
  --member-email="contractor@example.com" --expiration="30d"

# Dynamic group: membership computed from user attributes
gcloud identity groups create sre-all@example.com --organization="example.com" \
  --group-type="dynamic" \
  --dynamic-user-query="user.organizations.exists(org,org.title=='SRE')"
```

- `--group-type` is `discussion` (default), `security` or `dynamic`; it adds the matching labels. `--labels` and `--group-type` can't be combined.
- A service account can call the Groups API as a group administrator once a super admin assigns it the **Groups Administrator** admin role; prefer this to domain-wide delegation, which lets the account impersonate any user.
- Membership roles are `MEMBER` (default), `MANAGER` and `OWNER`.

> **Exam tip.** "Grant access for a limited period without anyone remembering to remove it" can be a membership expiration on a group (`--expiration`) or an IAM condition with a date. Both remove access on time; the group expiration also keeps the grant group-based.

<!-- section: workforce-identity-federation | objectives: 1.1.5 -->
## Configuring Workforce Identity Federation

**Workforce Identity Federation** lets users and groups of an external IdP (employees, partners, contractors) sign in to Google Cloud with SSO **without synchronizing** them into Cloud Identity: no GCDS, no Google account. The IdP issues an OIDC or SAML 2.0 credential, the Security Token Service exchanges it for a short-lived Google Cloud access token.

| Component | Detail |
| --- | --- |
| Workforce pool | Created at the **organization** level, location `global`; pool ID unique across Google Cloud; one pool per population (employees, partners) |
| Session duration | Default 1 hour, from 15 minutes to 12 hours (`--session-duration`, in seconds) |
| Provider | OIDC (authorization code flow recommended, implicit flow supported) or SAML 2.0 (IdP metadata XML) |
| `google.subject` | Required mapping; stable, unique value; at most 127 bytes |
| `google.groups` | Optional; users in more than 400 groups can't sign in |
| `google.display_name` | Optional, shown in the console, at most 100 bytes; not usable in IAM policies |
| Custom attributes | `attribute.KEY` mappings, used in `principalSet://` identifiers and attribute conditions |
| Attribute condition | CEL expression that rejects credentials that don't match, required for multi-tenant IdPs with a single issuer |

```bash
gcloud iam workforce-pools create partners-pool \
  --organization=123456789012 --location=global \
  --display-name="Partner engineers" --session-duration=28800s

gcloud iam workforce-pools providers create-saml partner-idp \
  --workforce-pool=partners-pool --location=global \
  --idp-metadata-path=partner-idp-metadata.xml \
  --attribute-mapping="google.subject=assertion.subject,google.groups=assertion.attributes.groups" \
  --attribute-condition="'gcp-partners' in assertion.attributes.groups"

# Grant a role to a group of the IdP, on one project only
gcloud projects add-iam-policy-binding fabrikam-shared-analytics \
  --role="roles/bigquery.dataViewer" \
  --member="principalSet://iam.googleapis.com/locations/global/workforcePools/partners-pool/group/gcp-partners"

# gcloud CLI sign-in for federated users
gcloud iam workforce-pools create-login-config \
  locations/global/workforcePools/partners-pool/providers/partner-idp \
  --output-file=login-config.json
gcloud auth login --login-config=login-config.json
```

Principal identifiers have no project number, because pools belong to the organization:

| Principal | Identifier |
| --- | --- |
| One user | `principal://iam.googleapis.com/locations/global/workforcePools/POOL_ID/subject/SUBJECT` |
| An IdP group | `principalSet://iam.googleapis.com/locations/global/workforcePools/POOL_ID/group/GROUP_ID` |
| An attribute value | `principalSet://iam.googleapis.com/locations/global/workforcePools/POOL_ID/attribute.ATTRIBUTE_NAME/VALUE` |
| Whole pool | `principalSet://iam.googleapis.com/locations/global/workforcePools/POOL_ID/*` |

Limits to know: users reach Google Cloud through the federated console, not the standard one; not every product supports Workforce Identity Federation (check the supported products list); federated principals can't directly access resources of another organization; token exchanges share a quota of 1,000 requests per minute per organization by default.

| Requirement | Choose |
| --- | --- |
| Employees need Google Workspace and Google Cloud | Cloud Identity / Workspace accounts, provisioning + SAML SSO |
| Users must not be copied into Google (data residency of the directory, partner identities, no sync tooling) | Workforce Identity Federation |
| Access must depend on IdP attributes (department, cost center) | Workforce Identity Federation with attribute mapping and `principalSet://.../attribute.` bindings |
| An application outside Google Cloud needs access | Workload Identity Federation (chapter 12), not workforce |

> **Exam trap.** Workforce pools are created on the **organization** (`--organization`), workload identity pools in a **project**. A question that creates a workforce pool in a project, or that uses Workforce Identity Federation for a CI/CD pipeline, has the wrong design.

<!-- section: key-points -->
## Key points

- GCDS: one way from LDAP to Google, never writes back; simulate sync, suspend rather than delete, deletion and suspension limits stop the whole sync.
- Provisioning and SSO are separate; users must be provisioned before SSO works; SSO profiles are assigned to OUs or groups, groups win.
- Super admins: separate accounts, few, security keys, not redirected to the IdP; IdP-initiated SSO only through the legacy SSO profile (SSO profiles refuse super admin assertions); Organization Administrator for daily work.
- The IdP is the source of truth: joiners, movers and leavers flow automatically; suspend leavers, grant IAM roles to groups.
- Directory API for users and OUs, Cloud Identity Groups API (`gcloud identity groups`) for security, dynamic and expiring group memberships.
- Workforce Identity Federation: organization-level pools, OIDC or SAML providers, `google.subject` required, sessions from 15 minutes to 12 hours, `principalSet://` bindings, no synchronization.
