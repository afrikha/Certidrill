Authorization questions on the Professional Cloud Security Engineer exam describe a privileged task and a constraint (separation of duties, temporary access, access only from the corporate network, a permission nobody may use whatever their roles) and ask for the control that meets it with least privilege and least overhead. This chapter covers privileged roles, IAM versus ACLs, conditions and deny policies, least privilege across the hierarchy, groups, Access Context Manager, Policy Intelligence and Privileged Access Manager (PAM).

<!-- section: privileged-roles | objectives: 1.4.1 -->
## Privileged roles and separation of duties

A privileged role can change who has access or which guardrails apply. Recognize them and keep them away from day-to-day operators:

| Role | Why it is privileged |
| --- | --- |
| Owner, Admin, Organization Administrator, Security Admin, Project IAM Admin, Folder Admin | Set allow policies, so they can grant themselves anything |
| Organization Policy Administrator (`roles/orgpolicy.policyAdmin`) | Changes the guardrails every project must obey |
| Role Administrator, Organization Role Administrator | Add any permission to a custom role already granted |
| Service Account User, Service Account Token Creator | Act as a service account and inherit all of its access |
| Deny Admin (`roles/iam.denyAdmin`) | Creates and removes deny policies |

Google's guidance:

- No basic roles in production unless there is no alternative. The basic roles are now Admin, Writer and Reader (`roles/admin`, `roles/writer`, `roles/reader`); Owner, Editor and Viewer are legacy basic roles, which don't accept IAM Conditions. Neither Admin nor Owner contains every permission.
- To delegate policy administration without data access, use Project IAM Admin or Folder IAM Admin: they modify allow policies without direct access to the resources.
- One service account per application component; grant Service Account User on the service account, not on the project (where it covers every service account).
- Audit who can change allow policies; policy changes are in Admin Activity audit logs, always on.

Separation of duties: whoever controls something doesn't use it. Key admins (`roles/cloudkms.admin`, no encrypt/decrypt) in a dedicated key project, apart from workloads holding `roles/cloudkms.cryptoKeyEncrypterDecrypter`; org policy admins apart from project owners; PAM approvers apart from requesters; audit log readers on a central logging project the logged administrators can't change; Shared VPC network admins apart from service project developers.

> **Exam trap.** "Give the auditors visibility into every IAM policy without access to data" is Security Reviewer (`roles/iam.securityReviewer`) at the organization, not Viewer or Reader: the basic roles read resources and data across services.

<!-- section: iam-and-acls | objectives: 1.4.2 -->
## IAM and access control lists

Most Google Cloud services use IAM only. Cloud Storage is the classic exception: it has IAM **and** access control lists (ACLs).

| Bucket mode | Access is controlled by | Use when |
| --- | --- | --- |
| Uniform bucket-level access | Bucket-level IAM only; ACLs are disabled for the bucket and all its objects | Default recommendation: one place to audit, works with IAM Conditions, managed folders and federated identities |
| Fine-grained | IAM **plus** bucket and object ACLs | You need a different permission on individual objects, which IAM can't do at object level |

- With it enabled, ACL requests fail; saved ACLs come back only if you disable it, which is impossible after **90 consecutive days**.
- It is **required** for IAM Conditions set on the bucket, managed folders (IAM on a folder prefix inside the bucket), hierarchical namespace, and for granting Workforce or Workload Identity Federation principals access to Cloud Storage.
- Enforce it for all new buckets with the organization policy `constraints/storage.uniformBucketLevelAccess`; block `allUsers` and `allAuthenticatedUsers` with `constraints/storage.publicAccessPrevention`.

```bash
gcloud storage buckets update gs://northwind-claims --uniform-bucket-level-access
gcloud storage buckets update gs://northwind-claims --public-access-prevention
gcloud storage buckets add-iam-policy-binding gs://northwind-claims \
  --member="group:claims-readers@northwind.example" \
  --role="roles/storage.objectViewer"
```

> **Exam trap.** Per-object permissions mean fine-grained ACLs (or splitting the data into managed folders or buckets); "a single, auditable access model" or bucket IAM Conditions mean uniform bucket-level access. Policy Troubleshooter ignores ACLs, so an unexplained access on a fine-grained bucket is often an ACL.

<!-- section: conditions-and-deny | objectives: 1.4.3 -->
## IAM Conditions and IAM deny policies

**Principals.** Allow and deny policies use different identifier formats, which the exam may show:

| Principal | Allow policy | Deny policy |
| --- | --- | --- |
| User | `user:ana@example.com` | `principal://goog/subject/ana@example.com` |
| Service account | `serviceAccount:SA_EMAIL` | `principal://iam.googleapis.com/projects/-/serviceAccounts/SA_EMAIL` |
| Group | `group:ops@example.com` | `principalSet://goog/group/ops@example.com` |
| Whole Cloud Identity account | `domain:example.com` | `principalSet://goog/cloudIdentityCustomerId/CUSTOMER_ID` |
| Everyone | `allUsers` | `principalSet://goog/public:all` |
| Workforce or workload pool group | `principalSet://iam.googleapis.com/.../POOL_ID/group/GROUP_ID` | Same |

**IAM Conditions** make a role binding apply only when a Common Expression Language (CEL) expression is true:

| Attribute | Example use |
| --- | --- |
| Date/time (`request.time`) | Contractor access that expires; business hours only |
| Resource name, type, service | Only buckets whose name starts with `projects/_/buckets/audit-` |
| Resource tags (`resource.matchTag`) | Only resources tagged `env=dev` |
| Access levels (`request.auth.access_levels`) | IAP-protected apps and IAP TCP tunnels only |
| Destination IP and port | IAP TCP forwarding to one VM and port |
| API attributes | Limit which roles a delegated administrator can grant |

Limits: no conditions on legacy basic roles (Owner, Editor, Viewer) or on bindings to `allUsers` / `allAuthenticatedUsers`; only some resource types accept conditional bindings (grant at the project or organization with a resource condition instead); Google recommends at most 100 conditional bindings per allow policy. A conditional binding never restricts an unconditional binding of the same role.

```bash
gcloud projects add-iam-policy-binding northwind-dev \
  --member="group:contractors@northwind.example" \
  --role="roles/compute.instanceAdmin.v1" \
  --condition='expression=request.time < timestamp("2027-03-31T00:00:00Z") && resource.matchTag("123456789012/env", "dev"),title=dev-until-march'
```

**IAM deny policies** remove permissions whatever the allow policies say:

- Attached to an organization, folder or project and inherited by everything below; up to 500 deny policies per resource, with 500 deny rules in total across them.
- IAM checks deny policies **before** allow policies. A denied permission is refused unless the principal is in `exceptionPrincipals`.
- Permissions use the `SERVICE_FQDN/RESOURCE.ACTION` form (`iam.googleapis.com/serviceAccountKeys.create`). Only some permissions can be denied; wildcards work only in supported permission groups (`iam.googleapis.com/serviceAccountKeys.*`).
- Denial conditions recognize **resource tag functions only**. If the condition is true or can't be evaluated, the deny applies.
- Managed with Deny Admin, granted on the organization.

```json
{
  "displayName": "No key creation outside the platform team",
  "rules": [
    {
      "denyRule": {
        "deniedPrincipals": ["principalSet://goog/public:all"],
        "exceptionPrincipals": ["principalSet://goog/group/platform-admins@northwind.example"],
        "deniedPermissions": ["iam.googleapis.com/serviceAccountKeys.create"],
        "denialCondition": {
          "title": "production only",
          "expression": "resource.matchTag('123456789012/env', 'prod')"
        }
      }
    }
  ]
}
```

```bash
gcloud iam policies create deny-sa-keys \
  --attachment-point=cloudresourcemanager.googleapis.com/organizations/123456789012 \
  --kind=denypolicies --policy-file=deny-sa-keys.json
```

**Principal Access Boundary (PAB) policies** work from the principal's side: bound to a principal set (a workforce or workload identity pool, a Workspace domain, or the principals of a project, folder or organization), they list the resources those principals are eligible to access. They never grant access and fail closed.

| Requirement | Control |
| --- | --- |
| Grant access only until a date, or only on tagged resources | Allow binding with an IAM Condition |
| Nobody except one group may ever use a permission, even Owners | Deny policy with `exceptionPrincipals` |
| Federated or service identities must never reach resources outside our organization | Principal Access Boundary policy |
| Stop a configuration (public IP, key creation) for everyone | Organization policy constraint |

> **Exam trap.** A deny policy can't use `request.time` or resource names in its condition, only tags. "Deny on weekends" is not a deny-policy design.

<!-- section: least-privilege-hierarchy | objectives: 1.4.4 -->
## Least privilege across the organization, folders, projects and resources

Allow policies are inherited and add up: effective access is the union of the resource's policy and every ancestor's. A role granted on a folder can't be removed in a project below it; remove it where it was granted, or deny the permission.

| Need | Grant at |
| --- | --- |
| One bucket, dataset, topic, secret or service account | The resource itself |
| Everything in one workload's project | The project |
| All current **and future** projects of an environment or business unit | The folder |
| Organization-wide duties (security reviewers, org policy admins, network admins of a Shared VPC host) | The organization, to a group |

- Smallest scope that covers today's and tomorrow's need; predefined roles first; a custom role (organization or project, never folder) only when nothing narrower exists, maintained by you.
- Folders as environment boundaries: restricted bindings on production, broader ones on non-production.
- Restrict *who* can be granted roles with organization policies: `constraints/iam.allowedPolicyMemberDomains` (domain restricted sharing, by Cloud Identity customer ID) or the managed `constraints/iam.managed.allowedPolicyMembers`. These are guardrails on configurations, not grants.
- Moving a project to another folder changes its inherited roles and policies at once.

> **Exam tip.** "The team still has access after you removed the role from the project" points to an inherited binding (folder or organization), a group membership, or, on a Cloud Storage bucket in fine-grained mode, an ACL.

<!-- section: groups | objectives: 1.4.7 -->
## Managing permissions through groups

Grant roles to groups rather than to individual users: access then follows group membership, managed by the identity team (often synchronized with Google Cloud Directory Sync or provisioned by the IdP).

- Every member of a group inherits all IAM roles granted to the group, whatever their role inside the group (member, manager, owner).
- Group creation and membership are managed in Cloud Identity or Google Workspace, not by IAM permissions.
- Service agents can't be added to Google groups unless external members are allowed.
- Deleting a group is irreversible: revoke its IAM roles, then wait at least 7 days before deleting it.
- Model groups by job function and environment (`gcp-prod-network-admins@`), grant each the roles of that function at the right folder, and keep privileged groups small and owned by the security team.
- Joiners and leavers are handled in the directory: access follows membership, no allow policy changes. Federated workforce users get roles through their pool groups (`principalSet://.../workforcePools/POOL/group/GROUP`).
- To see who can do what through groups, use Policy Analyzer with group expansion.

<!-- section: access-context-manager | objectives: 1.4.5 -->
## Configuring Access Context Manager

Access Context Manager defines **access levels**: conditions on the context of a request. They are used by VPC Service Controls (ingress to a perimeter), Identity-Aware Proxy (context-aware access to apps and VMs), Context-Aware Access for Google Workspace, and IAM Conditions on IAP-protected resources.

- **Access policy**: the organization-wide container for access levels and service perimeters. A **scoped policy** applies to a folder or project and lets a delegated administrator manage only that scope.
- **Basic access level**: a list of conditions (IP subnetworks in CIDR form, geographic regions as ISO country codes, members, device policy, other required access levels), combined with AND (default) or OR. `members` accepts users and service accounts, not groups.
- **Custom access level**: a CEL expression, for logic a basic level can't express.
- Device attributes (OS, encryption, screen lock, company-owned) require Endpoint Verification on computers and MDM for mobile devices.
- Roles: Access Context Manager Policy Admin, Policy Editor, Policy Reader (`roles/accesscontextmanager.policyAdmin`, `policyEditor`, `policyReader`), granted on the organization or on a single policy; permissions granted on folders or projects have no effect on scoped policies.

```yaml
# corp-network.yaml: basic access level conditions
- ipSubnetworks:
  - 203.0.113.0/24
  - 198.51.100.0/24
  regions:
  - FR
  - BE
```

```bash
gcloud access-context-manager levels create corp_network \
  --policy=POLICY_ID --title="Corporate network, EU" \
  --basic-level-spec=corp-network.yaml --combine-function=and

# Use it in IAP: only from the corporate network
gcloud iap web add-iam-policy-binding --resource-type=backend-services \
  --service=claims-portal-backend \
  --member="group:claims-agents@northwind.example" \
  --role="roles/iap.httpsResourceAccessor" \
  --condition='expression="accessPolicies/POLICY_ID/accessLevels/corp_network" in request.auth.access_levels,title=corp-only'
```

> **Exam trap.** Private IP addresses can't be geolocated: an access level that requires a region always denies requests from private IP addresses and doesn't support requests made through Private Google Access. Access levels decide *from where*; IAM still decides *who*.

<!-- section: policy-intelligence | objectives: 1.4.6 -->
## Applying Policy Intelligence

| Question | Tool |
| --- | --- |
| Who can access this resource, or what can this principal reach? | **Policy Analyzer** (Cloud Asset Inventory): inherited policies, group and role expansion, export to BigQuery or Cloud Storage |
| Why does (or doesn't) this principal have this permission? | **Policy Troubleshooter** for IAM: evaluates allow and deny policies, including inherited ones (troubleshooting PAB policies and conditional role bindings is Preview) |
| Why was this call blocked by a perimeter? | VPC Service Controls **violation analyzer** (console, from the denial's unique ID or troubleshooting token), or the audit log entry (`violationReason`); Policy Troubleshooter doesn't diagnose VPC SC |
| Which granted permissions are unused? | **Role recommendations** (IAM recommender) and policy insights |
| Which service accounts or keys are unused? | Cloud Monitoring usage metrics for service accounts and keys (Activity Analyzer and service account insights, unused for 90 days, are **Preview**) |
| Which roles let a service account in one project impersonate one in another? | **Lateral movement insights** |
| What would this change break? | **Policy Simulator** for allow, deny and PAB policies, and for organization policies |

Role recommendations compare granted and used permissions over up to 90 days and suggest removing a role or replacing it with a smaller one; they are never applied automatically and ignore conditional bindings. Recommendations on basic roles are free; other roles, custom role suggestions, policy insights and lateral movement insights need Security Command Center Premium or Enterprise. Policy Analyzer is free for 20 queries per day per organization.

```bash
gcloud recommender recommendations list --project=northwind-prod \
  --location=global --recommender=google.iam.policy.Recommender

gcloud asset analyze-iam-policy --organization=123456789012 \
  --identity="user:ana@northwind.example" --expand-groups --expand-roles

gcloud policy-intelligence troubleshoot-policy iam \
  //cloudresourcemanager.googleapis.com/projects/northwind-prod \
  --principal-email=ana@northwind.example --permission=compute.instances.delete

gcloud policy-intelligence query-activity --project=northwind-prod \
  --activity-type=serviceAccountKeyLastAuthentication
```

> **Exam trap.** Policy Troubleshooter checks a user, a service account or an agent identity, never a group, a domain, a workforce identity or a workload identity as the principal, and it ignores Cloud Storage ACLs. To find everyone who can do something, use Policy Analyzer.

<!-- section: privileged-access-manager | objectives: 1.4.8 -->
## Privileged Access Manager

PAM replaces standing privileged bindings with **just-in-time, temporary** grants: "no permanent admin access in production", "elevation must be approved and logged".

An **entitlement**, created on an organization, folder or project, defines:

- eligible requesters (users, groups, service accounts, federated identities);
- the roles to grant (predefined, custom, or the Admin, Writer, Reader basic roles; **not** the legacy Owner, Editor, Viewer), optionally with IAM Conditions to narrow them to some resources;
- the maximum grant duration, from 30 minutes to 7 days;
- whether the requester must give a justification;
- an optional approval workflow (approvers, approvals needed, approver justification) and extra email notifications.

A **grant** (a request) goes through pending approval, active, denied, expired (not decided within 24 hours), revoked or ended. While active, PAM adds the role binding to the allow policy, then removes it. Everything is in Cloud Audit Logs; grant records leave PAM 30 days after they end.

- Setup: grant the organization-level PAM service agent its role and add it to deny policy and VPC Service Controls exceptions where needed.
- Entitlement admins need Privileged Access Manager Admin (`roles/privilegedaccessmanager.admin`) **plus** the right to set the allow policy at that level (Security Admin, Folder Admin or Project IAM Admin). Requesters and approvers need no PAM role.
- Don't edit PAM-managed bindings by hand; with Terraform, use non-authoritative resources.

```yaml
# prod-break-glass.yaml
privilegedAccess:
  gcpIamAccess:
    resourceType: cloudresourcemanager.googleapis.com/Project
    resource: //cloudresourcemanager.googleapis.com/projects/northwind-prod
    roleBindings:
    - role: roles/compute.admin
maxRequestDuration: 3600s
eligibleUsers:
- principals:
  - group:sre-oncall@northwind.example
requesterJustificationConfig:
  unstructured: {}
approvalWorkflow:
  manualApprovals:
    requireApproverJustification: true
    steps:
    - approvalsNeeded: 1
      approvers:
      - principals:
        - group:sre-leads@northwind.example
```

```bash
gcloud pam entitlements create prod-break-glass --project=northwind-prod \
  --location=global --entitlement-file=prod-break-glass.yaml

gcloud pam grants create --entitlement=prod-break-glass \
  --project=northwind-prod --location=global \
  --requested-duration=1800s --justification="INC-4821 disk full on db-1"
```

Several PAM features are Preview and therefore never the expected answer: multi-level approvals, scope customization, inheritance of entitlements, grant scheduling, service account approvers and grant withdrawal.

> **Exam trap.** An IAM Condition with an expiry date gives temporary access but no request, approval or justification. When the stem asks for approval or just-in-time elevation, the answer is PAM.

<!-- section: key-points -->
## Key points

- Privileged roles change access; keep them few, granted to groups and separated from operators.
- Cloud Storage: uniform bucket-level access (IAM only, irreversible after 90 days) versus fine-grained ACLs for per-object permissions.
- IAM Conditions narrow allow bindings (time, resource, tags, IAP access levels); deny policies are checked first, support exception principals and only tag conditions; PAB policies limit the resources principals can reach.
- Grant to groups at the smallest scope; inherited roles can't be removed lower down.
- Access Context Manager access levels (IP, region, device, identity) feed VPC Service Controls, IAP and IAM Conditions on IAP resources.
- Policy Analyzer answers "who can", Policy Troubleshooter "why", recommender "what is unused", Policy Simulator "what if".
- PAM gives approved, time-bound (30 minutes to 7 days), audited grants; no legacy basic roles.
