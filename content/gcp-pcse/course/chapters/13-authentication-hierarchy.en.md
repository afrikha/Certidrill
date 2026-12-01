Authentication decides how strongly a person proves who they are and how often they must prove it again; the resource hierarchy decides where controls are set so that they reach every project, including the ones created next year. This chapter covers the authentication policies of Cloud Identity (passwords, sessions, SAML SSO, OAuth apps, 2-step verification) and the organization, folders and projects with their two inherited control systems: IAM allow policies and organization policies. Questions test which setting lives where (Admin console or Google Cloud), what is inherited and what can be overridden, and which control stops an action whatever the person's role.

<!-- section: password-session | objectives: 1.3.1 -->
## Password and session management policies

Passwords and sessions of Cloud Identity users are set in the **Admin console**, per organizational unit (child OUs inherit the parent's settings, an OU can override them):

| Password setting (Security, Authentication, Password management) | Value |
| --- | --- |
| Strength | Enforce strong password |
| Length | Minimum and maximum between 8 and 100 characters |
| Enforce password policy at next sign-in | Forces non-compliant users to change their password |
| Allow password reuse | Off unless checked |
| Expiration | Off by default; a period such as 90 or 180 days |

When users sign in through SSO, their password lives in the IdP: the password policy, and the change-password flow, belong there. OIDC SSO users are not subject to the Google password policy at all.

Three different session settings exist, and the exam sets them against each other:

| Session | Default | Where | Covers |
| --- | --- | --- | --- |
| Google session length | 14 days | Admin console, Google Workspace and Cloud Identity session controls (some editions) | Sign-in to Google services in the browser |
| **Google Cloud session control** | Reauthentication policy you choose | Admin console, Security, Access and data control, Google Cloud session control | Google Cloud console, gcloud CLI and apps that require authorization for Google Cloud scopes; not the Google Cloud mobile app |
| Workforce Identity Federation session | 1 hour | Workforce pool (`--session-duration`, 15 minutes to 12 hours) | Federated users of that pool |

Google Cloud session control settings: **reauthentication frequency** from **1 hour to 24 hours** (a fixed timer that doesn't pause when the user is idle), **reauthentication method** password or security key, and an option to **exempt trusted apps**. It applies per organizational unit and requires the Security Settings administrator privilege.

- Set the IdP session **shorter** than the Google session: otherwise the IdP silently signs the user in again and the shorter Google session achieves nothing.
- The Admin console has its own fixed session of 1 hour.

> **Exam trap.** "Administrators of production must re-enter their credentials every 4 hours in the console and gcloud" is **Google Cloud session control** on their OU, not an IAM condition, not the Google session length (which covers Gmail and Drive too) and not an access token lifetime.

<!-- section: saml-oauth | objectives: 1.3.2 -->
## Setting up SAML and OAuth

**SAML 2.0 SSO** makes the external IdP authenticate Cloud Identity users. Google is the service provider:

1. In the Admin console, create a **SAML SSO profile**; Google generates its **Entity ID** and **ACS URL**.
2. In the IdP, create the application (for Microsoft Entra ID, the Google Cloud/G Suite Connector by Microsoft app; for AD FS, a relying party trust) with that Entity ID and ACS URL, and send the user's primary email as the NameID.
3. Back in the profile, enter the IdP **sign-in page URL**, the **sign-out page URL**, the **change password URL** and upload the IdP's **verification certificate**.
4. Assign the profile to OUs or groups; assign "None" to the break-glass and automation accounts.
5. Test with a pilot group, then widen the assignment. Track the expiry date of the IdP's signing certificate and rotate it before it expires.

> **Exam trap.** "The login credentials could not be verified" after the IdP authenticated the user has two classic causes: the response is signed with a key that doesn't match the verification certificate in the profile, or the NameID doesn't match a provisioned username (account never created, wrong attribute, wrong case: NameID is case-sensitive). "Your login credentials have expired" or "are not yet valid" points to the IdP's clock, not to the certificate.

**OAuth 2.0** appears in two places:

| Need | Where |
| --- | --- |
| Your application signs users in with Google or calls Google APIs on their behalf (including an app behind IAP with its own OAuth client) | **Google Auth Platform** in the project: audience (user type), OAuth clients, scopes |
| Control which third-party and internal apps may obtain tokens for your users | Admin console **app access control** |

Google Auth Platform audience: **Internal** (only users of your organization; needs a Google Cloud organization), **External** (any Google account; publishing status Testing or In production), or **Personal** (only the creating account, a one-time choice). An External app in production that requests **sensitive or restricted scopes** must pass Google's OAuth app verification.

App access control in the Admin console:

| Access setting for an app (by name or OAuth client ID) | Effect |
| --- | --- |
| Trusted | Access to all services, including restricted ones |
| Specific Google data | Only the scopes you choose |
| Limited | Only unrestricted services |
| Blocked | No access to Google data |

Unconfigured third-party apps can be allowed, limited to basic sign-in information (name, email, photo), or blocked until an administrator configures them.

> **Exam tip.** "Internal tool, only employees may authorize it" is the **Internal** audience; "stop employees from granting an unknown app access to company data" is **app access control** (block unconfigured third-party apps), not an IAM deny policy.

<!-- section: two-step-verification | objectives: 1.3.3 -->
## Configuring and enforcing 2-step verification

2-step verification (2SV) is configured per OU or configuration group (group settings override OU settings), in a fixed order:

1. Tell users what is required and by when.
2. Check **Allow users to turn on 2-Step Verification** with enforcement **Off**, and let them enroll.
3. Track enrollment in the security user report.
4. Enforce: **On** (immediately) or **Turn on enforcement from date** (starts within 24 to 48 hours of that date).

| Setting | Options |
| --- | --- |
| Methods | Any; Any except verification codes via text, phone call; **Only security key** (passkeys accepted) |
| New user enrollment period | 1 day to 6 months, during which new users sign in with a password only |
| Allow user to trust device | Optional; skips 2SV on that device, not recommended unless users often change devices |
| Security codes | Not allowed, allowed without remote access, or allowed with remote access; valid 5 minutes |
| Lost security key | Administrator generates a backup verification code (users can't generate their own in Only security key mode) |

- **Post-SSO verification** (Security, Authentication, Login challenges, set per OU and per SSO profile type) decides whether Google adds login challenges and 2SV after the IdP. Default: **bypass** for the **legacy SSO profile**, **apply** for the other SSO profiles. Users of a legacy profile therefore get no Google 2SV unless you enable it, so the IdP must require MFA.
- **Super admins** are not redirected to the IdP, so enforce Google 2SV on them, ideally with security keys only; if a legacy profile still allows their IdP-initiated SSO, require 2SV at the IdP and in Google.
- Google Cloud requires 2SV for accounts used interactively by humans: personal Google accounts since May 12, 2025; enterprise Cloud Identity accounts without SSO from October 20, 2026 (organizations created before August 3, 2026) or 30 days after creation (newer organizations); federated accounts at a date to be announced, and the IdP's MFA satisfies it. Workloads, service accounts and apps behind IAP are not affected.

> **Exam trap.** Excluding users from 2SV by placing them in a group without enforcement works, but Google calls it a workaround, not a practice. For a user who lost a security key, the answer is a **backup verification code** generated by an administrator, not turning enforcement off for the OU.

<!-- section: folders-projects | objectives: 1.5.1 -->
## Managing folders and projects at scale

The hierarchy is organization, folders, projects, then resources. Design folders around **how controls differ**: environments (production, non-production), business units, or compliance zones, so that one policy on a folder covers every project in it.

| Fact | Value |
| --- | --- |
| Folder nesting | Up to 10 levels |
| Direct child folders per parent | 300 |
| Folder name | 3 to 30 characters, unique among siblings |
| Create a folder | Folder Creator or Folder Admin on the parent |
| Delete a folder | Folder must be empty; Folder Admin or Folder Editor |
| Move projects between folders | Folder Admin includes the permission |

```bash
gcloud resource-manager folders create --display-name="Production" --organization=123456789012
gcloud resource-manager folders create --display-name="Payments" --folder=456789012345
gcloud projects create woodgrove-pay-prod --folder=567890123456
```

At scale, projects are created by a **project factory**: an infrastructure-as-code pipeline (Terraform) running as a service account that holds Project Creator only on the right folders, and that adds billing, labels, the shared VPC attachment and the baseline roles to every new project.

- When the organization resource is created, every user of the domain receives **Project Creator** and **Billing Account Creator** at the organization: remove these grants and give Project Creator to the pipeline and to a small group.
- Grant roles to **groups** on folders, not to users on projects: one binding instead of hundreds.
- Enforce baseline organization policies (below) on the organization so that a new project is compliant from its first minute.

> **Exam trap.** "Developers keep creating projects outside the approved folders" is an IAM problem: remove the organization-level Project Creator grant to the domain and grant Project Creator only on the approved folders, rather than deleting projects after the fact.

<!-- section: organization-policies | objectives: 1.5.2 -->
## Pre-built and custom organization policies

An **organization policy** sets one **constraint** on an organization, folder or project and is inherited by every descendant. It restricts configurations, whatever the IAM role of the person or service account that acts. Setting policies needs the Organization Policy Administrator role (`roles/orgpolicy.policyAdmin`) on the organization.

| Constraint (`constraints/...`) | Type | Typical requirement |
| --- | --- | --- |
| `gcp.resourceLocations` | List | Resources only in allowed regions (value groups such as `in:eu-locations`) |
| `iam.allowedPolicyMemberDomains` (managed: `iam.managed.allowedPolicyMembers`) | List | Domain restricted sharing: only principals of your Cloud Identity customer IDs can receive roles |
| `compute.vmExternalIpAccess` | List | No external IP on VMs, except listed instances |
| `compute.requireOsLogin` | Boolean | SSH access through IAM (OS Login) |
| `compute.skipDefaultNetworkCreation` | Boolean | New projects get no default network |
| `storage.uniformBucketLevelAccess` | Boolean | No object ACLs on new buckets |
| `storage.publicAccessPrevention` | Boolean | Buckets can't be made public |
| `sql.restrictPublicIp` | Boolean | No public IP on Cloud SQL |
| `gcp.restrictServiceUsage` | List | Only approved Google Cloud APIs |
| `gcp.restrictNonCmekServices` | List | Services that must use CMEK |

Three kinds of constraints exist: **legacy managed constraints** (list or boolean, merged according to hierarchy rules), **managed constraints** (`*.managed.*`, the successors of legacy ones, enforced or overridden, not merged) and **custom constraints** that you write in CEL on the fields of supported resource types.

```yaml
# custom-gke-autoupgrade.yaml: deny node pools that disable auto-upgrade
name: organizations/123456789012/customConstraints/custom.requireGkeAutoUpgrade
resourceTypes:
- container.googleapis.com/NodePool
methodTypes:
- CREATE
- UPDATE
condition: "resource.management.autoUpgrade == false"
actionType: DENY
displayName: Require GKE node auto-upgrade
```

```yaml
# policy.yaml: enforce it on the production folder, first in dry run
name: folders/456789012345/policies/custom.requireGkeAutoUpgrade
dryRunSpec:
  rules:
  - enforce: true
```

```bash
gcloud org-policies set-custom-constraint custom-gke-autoupgrade.yaml
gcloud org-policies set-policy policy.yaml --update-mask=dryRunSpec
# After reviewing the violations in the audit logs: enforce for real
gcloud org-policies set-policy policy-live.yaml --update-mask=spec
gcloud org-policies describe gcp.resourceLocations --project=woodgrove-pay-prod --effective
```

| Fact | Value |
| --- | --- |
| Custom constraints per resource type | Up to 20 |
| CEL condition length | Up to 1,500 characters |
| Time to take effect | Up to 15 minutes |
| Dry run | Violations are logged, not denied |
| Existing resources | Usually not retroactive: an existing public IP stays until you remove it; use Policy Simulator to find violations before enforcing |
| Conditional enforcement | Tags: enforce a constraint only on resources that carry a tag |

> **Exam trap.** An organization policy is evaluated when a resource is created or updated. Enforcing `compute.vmExternalIpAccess` doesn't remove the external IPs that already exist, and enforcing `iam.allowedPolicyMemberDomains` doesn't remove existing external members: both need a clean-up.

<!-- section: hierarchy-inheritance | objectives: 1.5.3 -->
## Access control through the resource hierarchy

The **effective allow policy** of a resource is the union of its own allow policy and those of all its ancestors. A role granted on a folder applies to every project and resource below it.

| Rule | Consequence |
| --- | --- |
| Allow policies only add | A role inherited from the organization or a folder **can't be removed** at the project level |
| Deny policies attach to the organization, a folder or a project and are inherited | They remove a permission whatever the allow policies say; IAM checks deny before allow |
| Deny policy exceptions | Exception principals are not denied; denial conditions use resource tags |
| Organization policies are inherited | A child can override a policy (or inherit), merge rules apply to legacy list constraints only |
| Moving a project | The project loses the roles and policies of its old folder and gains those of the new one |

Designing least privilege with the hierarchy:

- Grant broad operational roles low (project, or resource such as a bucket or dataset), never high.
- Reserve organization-level grants for a few administrative groups (Organization Administrator, Security Reviewer, Organization Policy Administrator) and for centralized functions (log sinks, Security Command Center).
- Use a folder per trust boundary, so a folder-level grant never reaches projects it shouldn't.
- Use deny policies for guardrails that no one may bypass, for example denying the deletion of projects or of custom roles to everyone except a break-glass group.

> **Exam trap.** "Remove a user's Editor access on one project when Editor was granted on the parent folder": a project-level change can't do it. Remove the folder binding and grant narrower roles where needed, or add a **deny policy** for the permissions that must be blocked on that project.

<!-- section: key-points -->
## Key points

- Password policy per OU in the Admin console: 8 to 100 characters, strength, reuse, expiration; for SSO users the IdP owns passwords.
- Google Cloud session control: reauthentication every 1 to 24 hours, password or security key, console and gcloud; keep the IdP session shorter than the Google session.
- SAML SSO: profile with Entity ID and ACS URL, IdP sign-in URL and certificate, assignment to OUs or groups; provisioning must exist first.
- OAuth: Google Auth Platform audience Internal for employee-only apps; app access control in the Admin console for third-party apps.
- 2SV: allow, enroll, then enforce; Only security key for admins; post-SSO verification applies Google 2SV after SSO by default for SSO profiles, not for the legacy profile.
- Folders up to 10 levels, 300 children per parent; project factories with Project Creator on folders; remove the domain-wide Project Creator grant.
- Organization policies restrict configurations whatever the role; custom constraints in CEL, dry run first, not retroactive.
- Allow policies are inherited and add up; only a deny policy or removing the higher binding takes a permission away.
