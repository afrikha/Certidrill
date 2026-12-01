Security questions on the Professional Cloud Developer exam are about the application's own controls: how long data is kept and who can delete it, how users reach the application, how vulnerabilities are found and fixed, where secrets and keys live, how code authenticates without keys, which identity each service runs as, how services talk privately, and which images may be deployed. The deciding words are usually "least privilege", "without service account keys", "can't be deleted" and "only trusted images".

<!-- section: retention-policies | objectives: 1.2.1 -->
## Data retention and organization policies

**Object Lifecycle Management** applies one action per rule when all its conditions match: `Delete`, `SetStorageClass` or `AbortIncompleteMultipartUpload`. Conditions include `age`, `createdBefore`, `customTimeBefore`, `daysSinceCustomTime`, `isLive`, `numNewerVersions`, `daysSinceNoncurrentTime`, `matchesStorageClass`, `matchesPrefix`, `matchesSuffix`. Changes can take up to 24 hours to apply.

```json
{
  "rule": [
    { "action": { "type": "SetStorageClass", "storageClass": "COLDLINE" },
      "condition": { "age": 90, "matchesStorageClass": ["STANDARD"] } },
    { "action": { "type": "Delete" },
      "condition": { "isLive": false, "numNewerVersions": 3 } },
    { "action": { "type": "Delete" },
      "condition": { "age": 2555 } }
  ]
}
```

```bash
gcloud storage buckets update gs://example-invoices --lifecycle-file=lifecycle.json
```

**Retention policies and Bucket Lock.** A bucket retention policy prevents deleting or replacing any object younger than the retention period (maximum 100 years). **Locking** the policy is permanent: you can't remove it or shorten the period (only increase it), and the bucket can't be deleted until every object has met its retention period. Lifecycle `Delete` rules wait for the retention period. **Object Retention Lock** sets a retention configuration per object instead of per bucket. **Holds** block deletion independently: an event-based hold restarts the retention clock when released, a temporary hold doesn't.

```bash
gcloud storage buckets update gs://example-audit-logs --retention-period=7y
gcloud storage buckets update gs://example-audit-logs --lock-retention-period
gcloud storage objects update gs://example-audit-logs/2026/case-118.pdf --event-based-hold
```

| Requirement | Control |
| --- | --- |
| Move old data to cheaper storage, delete it after N days | Lifecycle rules |
| Nobody, including administrators, may delete records for 7 years (WORM, regulation) | Retention policy, then lock it |
| Keep a specific object until a legal case closes | Event-based or temporary hold |
| Recover objects deleted by mistake | Soft delete (7 days by default) or Object Versioning |

**Organization policies** set guardrails on a whole organization, folder or project:

| Constraint | Effect |
| --- | --- |
| `constraints/storage.retentionPolicySeconds` | Buckets must have one of the allowed retention periods |
| `constraints/storage.publicAccessPrevention` | No public access to buckets |
| `constraints/storage.uniformBucketLevelAccess` | IAM only, no object ACLs |
| `constraints/gcp.resourceLocations` | Resources only in allowed locations |
| `constraints/iam.disableServiceAccountKeyCreation` | No service account keys |
| `constraints/iam.automaticIamGrantsForDefaultServiceAccounts` | Default service accounts don't get the Editor role |

> **Exam trap.** Locking a retention policy can't be undone. If the stem says the retention period may need to be shortened later, or is a test of the configuration, don't lock it yet. A lifecycle rule alone doesn't prevent a user from deleting an object; only a retention policy or a hold does.

<!-- section: protect-identify | objectives: 1.2.2 -->
## Identifying vulnerabilities and protecting services: IAP and Web Security Scanner

**Identity-Aware Proxy** checks the identity and context of each request before it reaches the application, without a VPN: only principals with **IAP-secured Web App User** (`roles/iap.httpsResourceAccessor`) get through. It protects App Engine, Compute Engine and GKE backends behind an Application Load Balancer, and Cloud Run services either directly or through a load balancer. Access levels from Access Context Manager can add conditions (device, IP range).

```bash
gcloud run deploy hr-portal --image=europe-west1-docker.pkg.dev/example-prod/apps/hr-portal:1.0.0 \
  --region=europe-west1 --no-allow-unauthenticated --iap
gcloud run services add-iam-policy-binding hr-portal --region=europe-west1 \
  --member=serviceAccount:service-123456789012@gcp-sa-iap.iam.gserviceaccount.com \
  --role=roles/run.invoker
```

Behind a load balancer, the application should verify the signed `x-goog-iap-jwt-assertion` header (signature, audience, issuer `https://cloud.google.com/iap`) so that a request that bypasses IAP is refused. IAP can't be enabled on both the load balancer and the Cloud Run service, isn't compatible with Cloud CDN and adds latency.

**Web Security Scanner** crawls a public web application on App Engine, Compute Engine or GKE and reports vulnerabilities such as cross-site scripting, SQL injection, mixed content, outdated libraries, clear-text passwords and missing security headers. Custom scans are defined per project; managed scans run weekly with Security Command Center Premium. Because the scanner submits forms and clicks every control, run custom scans against a test copy of the application with a test account, and exclude destructive URLs.

> **Exam trap.** IAP authenticates users of an internal application; it doesn't replace Identity Platform for customer sign-up. Web Security Scanner finds application-level flaws in a running site; it doesn't scan container images: that is Artifact Analysis.

<!-- section: resolve-vulnerabilities | objectives: 1.2.3 -->
## Responding to vulnerabilities from Artifact Analysis and Security Command Center

**Artifact Analysis** scans container images in Artifact Registry for known vulnerabilities in OS packages (Alpine, Debian, Ubuntu, RHEL and others) and language packages (Go, Java, Node.js, Python and others).

| Mode | When | Use |
| --- | --- | --- |
| Automatic scanning | When an image is pushed, once per digest; findings stay updated while the image was pulled in the last 30 days | Continuous visibility over the registry; enabled with the Container Scanning API |
| On-demand scanning | When you run it, on a local image or one in the registry | Gate in a CI pipeline before pushing or deploying |

```bash
gcloud artifacts docker images scan europe-west1-docker.pkg.dev/example-prod/apps/orders:1.4.0 \
  --remote --format="value(response.scan)" > scan_id.txt
gcloud artifacts docker images list-vulnerabilities $(cat scan_id.txt) \
  --format="value(vulnerability.effectiveSeverity)"
gcloud artifacts docker images describe \
  europe-west1-docker.pkg.dev/example-prod/apps/orders@sha256:3f1c... --show-package-vulnerability
```

Responding to a finding follows the same order every time:

1. Read the severity, the affected package and whether a fixed version exists.
2. Fix at the source: update the base image or the dependency, rebuild through the pipeline (never patch a running container).
3. Redeploy the new digest; on Cloud Run, a new revision; on GKE, update the Deployment.
4. Prevent recurrence: fail the build when on-demand scanning finds critical vulnerabilities, and require an attestation with Binary Authorization.

Security Command Center aggregates findings (vulnerabilities, misconfigurations, threats, Web Security Scanner results) for the organization; a developer reads a finding's resource and recommendation and fixes the cause, then the finding becomes inactive at the next scan. The Enterprise tier is deprecated and shuts down on May 21, 2027; Standard and Premium remain.

> **Exam trap.** Tag changes don't trigger a new automatic scan: images are scanned by digest. To catch a vulnerability before deployment, the answer is on-demand scanning in Cloud Build, not waiting for the registry scan of an image that is already running.

<!-- section: secrets-keys | objectives: 1.2.4 -->
## Storing, accessing and rotating secrets, credentials and keys

| Need | Product |
| --- | --- |
| Database password, API key, TLS private key used by the application | Secret Manager (versioned secrets, IAM per secret, audit logs) |
| Encrypt data with a key you control, rotate it, disable it | Cloud KMS (CMEK for Google services, or encrypt and decrypt calls) |
| External workload needs to call Google APIs | Workload Identity Federation (no secret at all) |

**Secret Manager on Cloud Run.** The service's identity needs `roles/secretmanager.secretAccessor` on the secret.

| Delivery | When the value is read | Use |
| --- | --- | --- |
| Environment variable | At instance startup; pin a version number | Values that change rarely; a new version needs a new revision |
| Volume mount | At each file read; `latest` returns the newest version | Rotation without redeploying |

```bash
gcloud run deploy orders --image=europe-west1-docker.pkg.dev/example-prod/apps/orders:1.4.0 \
  --region=europe-west1 \
  --update-secrets=DB_USER=orders-db-user:3,/secrets/db-password=orders-db-password:latest
```

Secret Manager best practices recommend referencing a version number rather than the `latest` alias, read at startup, so that a bad new version can't break running workloads and the change goes through your release and rollback process. Use `latest` on a volume only when the stem requires running instances to pick up rotated values without a redeployment.

**Rotation.** Secret Manager doesn't change secret values itself: a rotation schedule (`rotation_period`, minimum one hour, with `next_rotation_time`) publishes a `SECRET_ROTATE` message to a Pub/Sub topic, and your code (for example a Cloud Run function) creates the new credential, adds a secret version and disables the old one after clients have moved.

**Cloud KMS.** Keys live in key rings in a location; protection levels are software, HSM, external (Cloud EKM). Automatic rotation is available for symmetric keys: it creates a new primary version for new encryptions; older versions still decrypt existing data, which is not re-encrypted. Destroying a version is scheduled, not immediate. Applications use **envelope encryption**: a local data encryption key encrypts the data, Cloud KMS encrypts that key.

```bash
gcloud kms keyrings create app-keys --location=europe-west1
gcloud kms keys create invoices-key --keyring=app-keys --location=europe-west1 \
  --purpose=encryption --rotation-period=90d --next-rotation-time=2027-01-01T00:00:00Z
```

| Role | Grants |
| --- | --- |
| `roles/secretmanager.secretAccessor` | Read secret payloads |
| `roles/secretmanager.secretVersionAdder` | Add versions (rotation function) |
| `roles/cloudkms.cryptoKeyEncrypterDecrypter` | Encrypt and decrypt with a key |
| `roles/cloudkms.admin` | Manage keys, without using them to encrypt or decrypt |

> **Exam trap.** A secret in an environment variable with `latest` keeps the old value in running instances after rotation. Credentials in source code, container images or plain environment variables in a manifest are never the answer.

<!-- section: authentication | objectives: 1.2.5 -->
## Authenticating to Google Cloud services

**Application Default Credentials** let the same code run locally and in production. Client libraries look, in order, at the `GOOGLE_APPLICATION_CREDENTIALS` environment variable, the file written by `gcloud auth application-default login`, then the attached service account through the metadata server (preferred in production).

```bash
# Local development, as yourself or impersonating the service's account
gcloud auth application-default login
gcloud auth application-default login \
  --impersonate-service-account=orders-sa@example-prod.iam.gserviceaccount.com
```

| Situation | Mechanism |
| --- | --- |
| Code on Cloud Run, GKE, Compute Engine | Attached service account through ADC; on GKE, Workload Identity Federation for GKE |
| Code on AWS, Azure, GitHub Actions, on-premises with an OIDC or SAML identity provider | Workload Identity Federation: a pool, a provider, a credential configuration file for ADC; no key |
| Calling another Cloud Run service | Google-signed ID token with the target URL as audience, sent as `Authorization: Bearer`; caller has `roles/run.invoker` |
| Calling Google APIs | OAuth 2.0 access token from ADC (scopes on behalf of the service account) |
| Act on behalf of end users in their Google data | OAuth 2.0 authorization code flow with user consent |
| Sign-up and sign-in of the application's customers, SAML or OIDC federation, MFA, multi-tenancy | Identity Platform |
| Connect to Cloud SQL with IAM authorization and TLS, without allowlisting IPs | Cloud SQL Auth Proxy (`roles/cloudsql.client`) or a Cloud SQL Language Connector |
| Connect to AlloyDB the same way | AlloyDB Auth Proxy (`roles/alloydb.client` and `roles/serviceusage.serviceUsageConsumer`) or an AlloyDB Language Connector |

**JSON Web Tokens** are signed claims (`iss`, `aud`, `exp`, `sub`). Google ID tokens, IAP assertions and Identity Platform tokens are JWTs: the receiver verifies the signature with the issuer's public keys and checks audience and expiry.

```bash
# Workload Identity Federation for GKE: the Kubernetes service account gets IAM roles directly
gcloud projects add-iam-policy-binding example-prod --role=roles/pubsub.publisher \
  --member="principal://iam.googleapis.com/projects/123456789012/locations/global/workloadIdentityPools/example-prod.svc.id.goog/subject/ns/shop/sa/orders-ksa"

# Cloud SQL Auth Proxy as a sidecar or local process
./cloud-sql-proxy --private-ip --auto-iam-authn example-prod:europe-west1:orders-db
```

The Auth Proxies don't create a network path: the client still needs connectivity to the instance's public or private IP.

> **Exam trap.** A service account key file mounted in a container works but is never the recommended answer when ADC, Workload Identity Federation for GKE or Workload Identity Federation is available. For an ID token to Cloud Run, the audience is the service URL, not a custom domain.

<!-- section: service-account-iam | objectives: 1.2.6 -->
## Securing resources with IAM roles for service accounts

A service account is both an **identity** (it receives roles on resources) and a **resource** (principals receive roles on it).

| Role on the service account | Lets the holder |
| --- | --- |
| `roles/iam.serviceAccountUser` | Attach it to a Cloud Run service, a VM or a job when deploying (`actAs`) |
| `roles/iam.serviceAccountTokenCreator` | Impersonate it: create access or ID tokens, sign JWTs |
| `roles/iam.workloadIdentityUser` | Let an external or Kubernetes identity impersonate it |
| `roles/iam.serviceAccountAdmin` | Create and manage service accounts |

Grant roles to the service account **on the narrowest resource**: `roles/storage.objectViewer` on one bucket, `roles/pubsub.publisher` on one topic, `roles/secretmanager.secretAccessor` on one secret, rather than on the project.

```bash
gcloud iam service-accounts create orders-sa --display-name="orders service"
gcloud pubsub topics add-iam-policy-binding orders \
  --member=serviceAccount:orders-sa@example-prod.iam.gserviceaccount.com --role=roles/pubsub.publisher
gcloud iam service-accounts add-iam-policy-binding orders-sa@example-prod.iam.gserviceaccount.com \
  --member=group:orders-devs@example.com --role=roles/iam.serviceAccountUser
```

> **Exam trap.** The Compute Engine default service account, used by Cloud Run and GKE nodes when you specify nothing, may have the Editor role on the project. Replace it with a dedicated user-managed service account per service. A developer who deploys a service with a given service account needs `serviceAccountUser` on that account, not the account's own roles.

<!-- section: service-to-service | objectives: 1.2.7 -->
## Secure service-to-service communication

| Requirement | Control |
| --- | --- |
| Cloud Run service reachable only from inside the VPC or through the load balancer | Ingress `internal` or `internal-and-cloud-load-balancing`, plus `--no-allow-unauthenticated` |
| Cloud Run reaches private IPs (Memorystore, Cloud SQL private IP, internal services) | Direct VPC egress (`--network`, `--subnet`, `--vpc-egress`), or a Serverless VPC Access connector |
| Pods may receive traffic only from specific Pods | Kubernetes NetworkPolicy, enforced by GKE Dataplane V2 (default on Autopilot) or Calico on Standard |
| Mutual TLS and identity-based authorization between microservices, without code changes | Cloud Service Mesh: `PeerAuthentication` STRICT and `AuthorizationPolicy` |
| Reach Google APIs or a managed service without public IPs | Private Google Access, Private Service Connect endpoints, private services access |

```bash
gcloud run deploy billing --image=europe-west1-docker.pkg.dev/example-prod/apps/billing:2.3.0 \
  --region=europe-west1 --ingress=internal --no-allow-unauthenticated \
  --network=prod-vpc --subnet=run-europe-west1 --vpc-egress=private-ranges-only
```

Direct VPC egress needs a subnet of /26 or larger, scales its cost to zero with the service and accepts network tags for firewall rules; a connector is a set of VMs billed while running. Known limitation: with Cloud NAT, Direct VPC egress can add cold start delays of 30 seconds or more, and Google recommends a connector with Cloud NAT for better startup performance.

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: payments-from-checkout
  namespace: shop
spec:
  podSelector:
    matchLabels:
      app: payments
  policyTypes:
  - Ingress
  ingress:
  - from:
    - podSelector:
        matchLabels:
          app: checkout
    ports:
    - protocol: TCP
      port: 8080
```

```yaml
apiVersion: security.istio.io/v1beta1
kind: PeerAuthentication
metadata:
  name: default
  namespace: shop
spec:
  mtls:
    mode: STRICT
```

> **Exam trap.** A NetworkPolicy on a GKE Standard cluster without Dataplane V2 or Calico enforcement is accepted but does nothing. Network-level controls and IAM work together: internal ingress doesn't replace `run.invoker` checks, and IAM doesn't hide a service from the internet.

<!-- section: least-privilege | objectives: 1.2.8 -->
## Running services with least privileged access

1. One user-managed service account per service, never the default one.
2. Predefined roles over basic roles (Owner, Editor, Viewer); a custom role when no predefined role is narrow enough.
3. Bind on the resource (bucket, topic, secret, Cloud Run service), not the project.
4. Use IAM Conditions to limit by resource name, prefix or time.
5. Remove unused permissions with the role recommendations from IAM Recommender.
6. No long-lived keys: block them with `constraints/iam.disableServiceAccountKeyCreation`; use impersonation for humans who need the service's permissions temporarily.
7. Containers run as a non-root user with a read-only root file system where possible; on GKE, `securityContext` with `runAsNonRoot: true` and `allowPrivilegeEscalation: false`.

```bash
gcloud storage buckets add-iam-policy-binding gs://example-exports \
  --member=serviceAccount:report-job@example-prod.iam.gserviceaccount.com \
  --role=roles/storage.objectCreator \
  --condition='expression=resource.name.startsWith("projects/_/buckets/example-exports/objects/reports/"),title=reports-only'
```

> **Exam trap.** `roles/storage.objectCreator` can create objects but not read or overwrite them; `objectUser` can read, create and delete. Pick the role that matches the verbs in the stem, and no more.

<!-- section: binary-authorization | objectives: 1.2.9 -->
## Securing artifacts with Binary Authorization

Binary Authorization enforces, at deploy time, that only trusted images run on GKE, Cloud Run, Cloud Service Mesh and Google Distributed Cloud. A **policy** has rules; a rule can allow all images, deny all, or **require attestations** from attestors. An **attestation** is a signature over an image digest by an attestor (for example "built by our Cloud Build pipeline", "passed vulnerability scan", "approved by QA"). Cloud Build can create the `built-by-cloud-build` attestation automatically and records build provenance.

```yaml
globalPolicyEvaluationMode: ENABLE
defaultAdmissionRule:
  evaluationMode: REQUIRE_ATTESTATION
  enforcementMode: ENFORCED_BLOCK_AND_AUDIT_LOG
  requireAttestationsBy:
  - projects/example-prod/attestors/built-by-cloud-build
admissionWhitelistPatterns:
- namePattern: europe-west1-docker.pkg.dev/example-prod/base-images/*
```

```bash
gcloud container binauthz policy import policy.yaml
gcloud container clusters update shop-prod --location=europe-west1 \
  --binauthz-evaluation-mode=PROJECT_SINGLETON_POLICY_ENFORCE
gcloud run deploy orders --image=europe-west1-docker.pkg.dev/example-prod/apps/orders@sha256:3f1c... \
  --region=europe-west1 --binary-authorization=default
```

| Need | Setting |
| --- | --- |
| Test a policy without blocking deployments | `enforcementMode: DRYRUN_AUDIT_LOG_ONLY` (violations logged) |
| Emergency deployment of an unattested image | Breakglass (logged in Cloud Audit Logs) |
| Developers can't turn Binary Authorization off on Cloud Run | Organization policy requiring Binary Authorization |
| Allow Google-maintained system images on GKE | `globalPolicyEvaluationMode: ENABLE` |

Attestations bind to the **digest**: deploy images by digest so that what was attested is what runs. A blocked deployment is recorded in Cloud Audit Logs; on Cloud Run, the service keeps serving its previous revision.

> **Exam trap.** Artifact Analysis reports vulnerabilities but doesn't stop a deployment; Binary Authorization does. To block images with critical vulnerabilities, combine them: the pipeline scans, signs an attestation only when the scan passes, and the policy requires that attestation.

<!-- section: key-points -->
## Key points

- Lifecycle rules manage cost and expiry; retention policies and holds prevent deletion; a locked policy is permanent.
- IAP gates internal web applications by identity, directly on Cloud Run or on a load balancer; Web Security Scanner tests running sites from a test copy.
- Artifact Analysis scans by digest on push or on demand; fix by rebuilding from an updated base image and redeploying.
- Secret Manager for secrets (volume mounts follow `latest`, environment variables are fixed at startup); Cloud KMS for keys with automatic rotation of symmetric keys.
- ADC order: environment variable, gcloud ADC file, attached service account. No keys: Workload Identity Federation for GKE and for external workloads.
- `serviceAccountUser` to attach, `serviceAccountTokenCreator` to impersonate, roles on the narrowest resource.
- Internal ingress, Direct VPC egress, NetworkPolicy with Dataplane V2, mTLS STRICT with Cloud Service Mesh.
- Binary Authorization requires attestations on digests; dry run to test, breakglass for emergencies.
