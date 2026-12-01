A service account is the identity of a workload: a VM, a Cloud Run service, a GKE Pod, a pipeline or an application outside Google Cloud. It is both a **principal** (it holds roles on resources) and a **resource** (people hold roles on it, such as the right to attach or impersonate it). For a security engineer, service accounts are the most common path to privilege escalation and credential leaks: a key committed to a repository, an Editor grant on a default account, a developer allowed to impersonate a more powerful account. Questions ask which credential a workload should use, how to stop key creation and detect leaked keys, who may act as which account, and how external workloads authenticate without keys.

<!-- section: when-service-accounts | objectives: 1.2.2 -->
## Identifying scenarios that require service accounts

A service account is for a **workload**, never for a person. Choose the credential from where the code runs:

| Scenario | Credential |
| --- | --- |
| Code on Compute Engine, Cloud Run, Cloud Run functions, GKE nodes, Dataflow | **Attached** user-managed service account; tokens come from the metadata server, no key |
| Pod on GKE | **Workload Identity Federation for GKE**: the Kubernetes ServiceAccount gets its own Google Cloud identity |
| Application on AWS, Azure, on-premises (Active Directory, X.509 client certificates), CI/CD (GitHub Actions, GitLab) | **Workload Identity Federation**: the external credential is exchanged for a short-lived token |
| Developer testing locally what the workload is allowed to do, admin script, Terraform | **Impersonation** of the service account from the person's own identity |
| Application that reads Google Workspace data for all users | Domain-wide delegation, only when no other flow fits (the best practices say to avoid it) |
| Third-party tool that accepts only a JSON key, with none of the above possible | A **service account key**, as a documented exception, with expiry and monitoring |
| A human administrator | Not a service account: a Cloud Identity or federated user in a group |

> **Exam trap.** "Create a service account and give the key to the on-call engineers so they can fix production" is wrong twice: a service account must not be shared by people, and keys are the last resort. Give the engineers a group with the needed role, possibly through Privileged Access Manager.

<!-- section: protect-service-accounts | objectives: 1.2.1 -->
## Securing service accounts, including default service accounts

Google Cloud has three kinds of service accounts:

| Kind | Example | What you control |
| --- | --- | --- |
| User-managed | `orders-api@woodgrove-prod.iam.gserviceaccount.com` | Everything: roles, keys, who may use it |
| Default (user-managed, created automatically when a service is enabled) | Compute Engine `PROJECT_NUMBER-compute@developer.gserviceaccount.com`, App Engine `PROJECT_ID@appspot.gserviceaccount.com` | Same as user-managed; they may receive **Editor** on the project automatically |
| Service agents (Google-managed) | `service-PROJECT_NUMBER@gcp-sa-...iam.gserviceaccount.com` | Only their roles; don't remove the `...serviceAgent` roles, the service breaks |

Hardening rules from the IAM best practices:

| Practice | Control |
| --- | --- |
| No automatic Editor on default service accounts | Boolean constraint `constraints/iam.automaticIamGrantsForDefaultServiceAccounts` at the organization or folder; enforced by default in organizations created on or after May 3, 2024. It **doesn't remove** Editor from default accounts that already have it: remove that binding yourself |
| Don't run workloads as default accounts | Create one **single-purpose** service account per application and environment, and attach it explicitly; Compute Engine, Cloud Run and GKE nodes otherwise fall back to the Compute Engine default account. A custom GKE node service account needs `roles/container.defaultNodeServiceAccount` on the project |
| Least privilege on the account | Predefined or custom roles on the narrowest resource (bucket, dataset, topic), never basic roles |
| Control who can use it | Grant Service Account User and Token Creator **on the individual service account**, not on the project or folder |
| Don't let users escalate | Nobody should impersonate or `actAs` an account more privileged than themselves, or hold `iam.serviceAccounts.setIamPolicy` on it |
| Naming and documentation | A prefix per kind of workload and the description field for the owner; no sensitive terms in the email address |
| Cross-project use | Boolean constraint `constraints/iam.disableCrossProjectServiceAccountUsage` keeps service accounts attachable only in their own project. It is **enforced by default** and can be configured **only at the project level** (on the project that owns the service accounts); not enforcing it adds a project lien that blocks deleting that project |

> **Exam trap.** Enforcing `iam.automaticIamGrantsForDefaultServiceAccounts` today doesn't fix the projects created yesterday. "All existing projects still have Editor on the Compute Engine default account" needs the bindings removed (or the default account replaced by a dedicated one) in addition to the constraint.

<!-- section: create-disable-authorize | objectives: 1.2.3 -->
## Creating, disabling and authorizing service accounts

```bash
# Create (Create Service Accounts or Service Account Admin role)
gcloud iam service-accounts create orders-api --project=woodgrove-prod \
  --display-name="Orders API" --description="Runtime identity of orders; owner: payments team"

# Authorize the account: role on one bucket only
gcloud storage buckets add-iam-policy-binding gs://woodgrove-invoices \
  --member="serviceAccount:orders-api@woodgrove-prod.iam.gserviceaccount.com" \
  --role="roles/storage.objectCreator"

# Authorize people to deploy workloads that run as it (on the account, not the project)
gcloud iam service-accounts add-iam-policy-binding \
  orders-api@woodgrove-prod.iam.gserviceaccount.com \
  --member="group:orders-deployers@woodgrove.example" --role="roles/iam.serviceAccountUser"

# Lifecycle
gcloud iam service-accounts disable old-batch@woodgrove-prod.iam.gserviceaccount.com
gcloud iam service-accounts enable old-batch@woodgrove-prod.iam.gserviceaccount.com
gcloud iam service-accounts delete old-batch@woodgrove-prod.iam.gserviceaccount.com
gcloud beta iam service-accounts undelete 112233445566778899001
```

| Role on the service account | Allows |
| --- | --- |
| Service Account User (`roles/iam.serviceAccountUser`) | Attach the account to a resource, deploy jobs that run as it (`iam.serviceAccounts.actAs`) |
| Service Account Token Creator (`roles/iam.serviceAccountTokenCreator`) | Impersonate it: access tokens, ID tokens, signed JWTs and blobs |
| Service Account OpenID Connect Identity Token Creator (`roles/iam.serviceAccountOpenIdTokenCreator`) | ID tokens only |
| Workload Identity User (`roles/iam.workloadIdentityUser`) | Let federated identities impersonate it |
| Service Account Admin (`roles/iam.serviceAccountAdmin`) | Create, update, disable, delete, manage its allow policy |
| Service Account Key Admin (`roles/iam.serviceAccountKeyAdmin`) | Create, list, disable, delete keys |

- **Disable before delete.** A disabled account can be re-enabled at once. A deleted account can be undeleted for **30 days**, with its 21-digit numeric ID (not the email); its bindings stay with a `deleted:` prefix until they are purged, within 60 days at most.
- A new account with the same name is a **different principal**: it doesn't get the old bindings back.
- To find accounts that can be disabled, cross-reference Cloud Monitoring service account authentication metrics with service account insights (accounts that haven't authenticated in 90 days) and Activity Analyzer; both of these Policy Intelligence tools are documented as Preview in November 2026. Security Command Center Event Threat Detection reports actions by **dormant** service accounts (inactive for more than 180 days).

> **Exam tip.** "Stop a service account immediately without losing its configuration in case it is still needed" is **disable**, not delete and not removing its roles one by one.

<!-- section: service-account-keys | objectives: 1.2.4 -->
## Securing, auditing and mitigating service account keys

A user-managed key is a long-lived credential: whoever holds the JSON file is the service account, from anywhere, with no prior authentication.

| Fact | Value |
| --- | --- |
| Keys per service account | Up to 10 |
| Expiry | Never, by default |
| What Google keeps | Only the public part of a user-managed key |
| Google-managed keys | Used by the Service Account Credentials API and Google services; never downloadable, rotated by Google |

Preventive controls, set at the organization and overridden only for the projects that truly need keys:

| Constraint | Effect |
| --- | --- |
| `constraints/iam.disableServiceAccountKeyCreation` (boolean; managed version `iam.managed.disableServiceAccountKeyCreation`) | Blocks key creation; enforced by default in organizations created on or after May 3, 2024 |
| `constraints/iam.disableServiceAccountKeyUpload` | Blocks uploading a public key; also enforced by default in those organizations |
| `constraints/iam.serviceAccountKeyExpiryHours` | Lifetime of **newly created** keys; existing keys are not affected |
| `constraints/iam.serviceAccountKeyExposureResponse` (list) | `DISABLE_KEY`: Google automatically disables a key it finds exposed (for example in a public repository) and notifies project owners and security contacts; `WAIT_FOR_ABUSE`: notification only. `DISABLE_KEY` applies when the organization made no choice |

When a key is unavoidable:

- Prefer **uploading** your own public key generated in an HSM or a TPM: the private key never leaves the hardware, which signs the JWTs.
- Rotate keys routinely; delete a key as soon as it is committed to source code by accident, and enable secret detection in the source control system.
- Store keys apart from code (Secret Manager rather than the repository or the image).
- Audit use: the **Key Authentication Events** metric shows when each key was last used; key creation and deletion appear in Admin Activity audit logs; Security Command Center anomaly detection surfaces leaked credentials.

```bash
gcloud iam service-accounts keys list \
  --iam-account=legacy-etl@woodgrove-prod.iam.gserviceaccount.com --managed-by=user
gcloud iam service-accounts keys disable KEY_ID \
  --iam-account=legacy-etl@woodgrove-prod.iam.gserviceaccount.com
gcloud iam service-accounts keys delete KEY_ID \
  --iam-account=legacy-etl@woodgrove-prod.iam.gserviceaccount.com
```

> **Exam trap.** Setting `iam.serviceAccountKeyExpiryHours` or enforcing `iam.disableServiceAccountKeyCreation` doesn't revoke the keys that already exist. "A key was found on a public website" is answered by **disabling or deleting that key now** (and reviewing what it accessed in the audit logs), then by the preventive constraints. Deleting a key doesn't revoke short-lived credentials already issued from it: to revoke those, disable or delete the service account itself.

<!-- section: short-lived-credentials | objectives: 1.2.5 -->
## Managing and creating short-lived credentials

The IAM Service Account Credentials API (`iamcredentials.googleapis.com`) issues short-lived credentials for a service account to a caller that has a role on that account:

| Credential | Lifetime | Role on the service account |
| --- | --- | --- |
| OAuth 2.0 access token (`generateAccessToken`) | 1 hour by default; up to **12 hours** when the account is listed in the list constraint `constraints/iam.allowServiceAccountCredentialLifetimeExtension` | Service Account Token Creator |
| OpenID Connect ID token (`generateIdToken`) | 1 hour | OpenID Connect Identity Token Creator |
| Self-signed JWT (`signJwt`), signed blob (`signBlob`) | Set by the caller in the JWT | Service Account Token Creator |

```bash
gcloud services enable iam.googleapis.com iamcredentials.googleapis.com

gcloud iam service-accounts add-iam-policy-binding \
  reporting@woodgrove-prod.iam.gserviceaccount.com \
  --member="serviceAccount:scheduler@woodgrove-prod.iam.gserviceaccount.com" \
  --role="roles/iam.serviceAccountTokenCreator"

gcloud auth print-access-token \
  --impersonate-service-account=reporting@woodgrove-prod.iam.gserviceaccount.com
gcloud auth print-identity-token \
  --impersonate-service-account=reporting@woodgrove-prod.iam.gserviceaccount.com \
  --audiences="https://reports-abc123-ew.a.run.app"
```

- Short-lived credentials expire on their own: a leaked access token is useful for an hour, a leaked key until someone deletes it.
- A **delegation chain** lets the caller reach the target through intermediate service accounts, each holding Token Creator on the next; the direct method is enough in most cases.
- Extending access tokens to 12 hours is an exception for long batch jobs, decided per service account in the organization policy.

> **Exam tip.** "A job outside Google Cloud needs a token for one hour without storing any secret" combines Workload Identity Federation (to authenticate the job) with a short-lived access token, never a key.

<!-- section: workload-identity-federation | objectives: 1.2.6 -->
## Configuring Workload Identity Federation

**Workload Identity Federation** lets workloads outside Google Cloud use their own credentials (an AWS role, an Azure managed identity, an OIDC token of GitHub Actions or GitLab, a SAML assertion, an X.509 client certificate) to obtain a short-lived Google Cloud token from the Security Token Service. No service account key exists.

| Component | Detail |
| --- | --- |
| Workload identity pool | In a **project**; Google recommends a pool per non-Google Cloud environment (development, staging, production) |
| Provider | One trust relationship: AWS account, OIDC issuer, SAML IdP, X.509 trust store |
| Attribute mapping | `google.subject` from a stable claim; custom `attribute.NAME` values for `principalSet://` bindings |
| Attribute condition | CEL expression that rejects credentials from the wrong tenant, repository or account; it protects against the confused deputy problem and is essential for multi-tenant issuers such as GitHub |
| Access | **Direct resource access** (roles granted to the federated principal; recommended, some APIs have limitations) or **impersonation** of a service account (Workload Identity User on it) |

```bash
gcloud services enable iam.googleapis.com cloudresourcemanager.googleapis.com \
  iamcredentials.googleapis.com sts.googleapis.com

gcloud iam workload-identity-pools create cicd-prod --location=global \
  --project=woodgrove-cicd --display-name="Production pipelines"

gcloud iam workload-identity-pools providers create-oidc github \
  --project=woodgrove-cicd --location=global --workload-identity-pool=cicd-prod \
  --issuer-uri="https://token.actions.githubusercontent.com/" \
  --attribute-mapping="google.subject=assertion.sub,attribute.repository=assertion.repository" \
  --attribute-condition="assertion.repository_owner=='woodgrove'"

# Direct access for one repository (project NUMBER of the pool's project)
gcloud artifacts repositories add-iam-policy-binding apps \
  --location=europe-west1 --project=woodgrove-prod --role="roles/artifactregistry.writer" \
  --member="principalSet://iam.googleapis.com/projects/987654321098/locations/global/workloadIdentityPools/cicd-prod/attribute.repository/woodgrove/orders"
```

The workload uses a **credential configuration file** (created with `gcloud iam workload-identity-pools create-cred-config`), which holds no secret: only where to read the external token, which provider to use and, optionally, which service account to impersonate.

On GKE, **Workload Identity Federation for GKE** applies the same idea inside Google Cloud: the cluster's pool is `PROJECT_ID.svc.id.goog`, and each Kubernetes ServiceAccount is a principal that you grant roles to, instead of every Pod sharing the node's service account.

> **Exam trap.** A provider for GitHub Actions without an attribute condition accepts tokens from **any** repository on GitHub that targets it. The fix is an attribute condition on the owner or repository, not a narrower role.

<!-- section: impersonation | objectives: 1.2.7 -->
## Managing service account impersonation

**Impersonation** lets an authenticated principal act as a service account with short-lived credentials. It needs `iam.serviceAccounts.getAccessToken` on the target account (Service Account Token Creator). Use it so that privileged permissions live on a service account that nobody holds directly, and people borrow them only when they need them.

```bash
# One command
gcloud storage ls gs://woodgrove-audit \
  --impersonate-service-account=org-auditor@woodgrove-sec.iam.gserviceaccount.com

# Every gcloud command of the configuration
gcloud config set auth/impersonate_service_account terraform@woodgrove-sec.iam.gserviceaccount.com
gcloud config unset auth/impersonate_service_account

# Application Default Credentials for local code and Terraform
gcloud auth application-default login \
  --impersonate-service-account=terraform@woodgrove-sec.iam.gserviceaccount.com
```

| Control | Purpose |
| --- | --- |
| Token Creator granted on the **individual** account to a **group** | Only the intended people can impersonate it |
| IAM condition with an expiry date on the Token Creator binding, or Privileged Access Manager | Time-bound impersonation |
| Audit logs | Record both identities: the caller and the impersonated account |
| Privilege review | Nobody impersonates an account with more permissions than they should have; `actAs`, `getAccessToken`, key creation and `setIamPolicy` on a service account are all escalation paths |

> **Exam trap.** Token Creator granted **on the project** lets the principal impersonate every service account of the project, including the most privileged ones. For least privilege, grant it on the one service account, and remember that Service Account User is not enough to impersonate (it allows `actAs`, not token creation).

<!-- section: key-points -->
## Key points

- Service accounts are for workloads: attached account on Google Cloud, Workload Identity Federation outside, impersonation for people, keys as a documented last resort.
- Default accounts: enforce `iam.automaticIamGrantsForDefaultServiceAccounts` and remove existing Editor grants; one single-purpose account per workload.
- Grant Service Account User, Token Creator and Workload Identity User on the individual account, to groups.
- Disable before delete; undelete within 30 days with the numeric ID.
- Keys: creation and upload blocked by default in new organizations, `iam.serviceAccountKeyExpiryHours` for new keys only, `DISABLE_KEY` exposure response, Key Authentication Events metric to audit use.
- Access tokens last 1 hour (12 hours with the lifetime extension constraint); ID tokens 1 hour.
- Workload Identity Federation: project-level pool, provider, `google.subject` mapping, attribute condition, direct access or impersonation, credential configuration file without secret.
