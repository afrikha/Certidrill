A pipeline touches the most sensitive material a team owns: signing keys, database passwords, API tokens, TLS certificates and the credentials that let it deploy to production. Exam questions describe a pipeline or a runtime and ask where a value should live (Cloud KMS, Secret Manager, Parameter Manager, Certificate Manager), how it reaches the build or the workload, and how to replace long-lived keys with short-lived, federated credentials. The deciding requirement is usually least privilege, rotation without redeployment, auditability or "no service account keys".

<!-- section: cloud-kms | objectives: 2.3.1 -->
## Key management with Cloud KMS

Cloud KMS stores **cryptographic keys**, not secrets. Applications and Google services call it to encrypt, decrypt, sign or verify; symmetric key material never leaves the service.

| Concept | What to know |
| --- | --- |
| Hierarchy | Project → **key ring** (in a location) → **key** → **key versions**. Key rings and keys cannot be deleted; key versions can be destroyed |
| Purpose | `encryption` (symmetric), `asymmetric-signing`, `asymmetric-encryption`, `mac`, `raw-encryption`, `key-encapsulation`. Fixed at key creation |
| Protection level | Software, HSM, External (Cloud EKM, key held by a third-party key manager) |
| Primary version | Used for new encryptions; older enabled versions still decrypt what they encrypted |
| Automatic rotation | Symmetric encryption keys only: a rotation period creates a new primary version. Existing data is **not** re-encrypted |
| Destruction | Scheduled, not immediate (a pending period you can cancel); data encrypted only with that version becomes unrecoverable |
| Cloud KMS Autokey | Creates CMEK keys on demand when a resource is created, in a dedicated key project |

```bash
gcloud kms keyrings create pipeline-keys --location=europe-west1

gcloud kms keys create artifacts-cmek --keyring=pipeline-keys \
  --location=europe-west1 --purpose=encryption \
  --rotation-period=90d --next-rotation-time=2027-01-01T00:00:00Z

gcloud kms keys create attestor-signing --keyring=pipeline-keys \
  --location=europe-west1 --purpose=asymmetric-signing \
  --default-algorithm=ec-sign-p256-sha256
```

Where Cloud KMS appears in a DevOps stack:

- **CMEK** for Artifact Registry repositories, Cloud Storage buckets holding build artifacts, BigQuery log datasets, Secret Manager secrets and many other services. The Google service agent of the product needs `roles/cloudkms.cryptoKeyEncrypterDecrypter` on the key.
- **Signing**: asymmetric keys sign Binary Authorization attestations or artifacts; the private key stays in Cloud KMS, the pipeline only gets `roles/cloudkms.signer` (or `signerVerifier`).
- **Envelope encryption** in applications: a local data encryption key encrypts the data, Cloud KMS wraps that key.

| Role | Gives |
| --- | --- |
| `roles/cloudkms.admin` | Manage key rings, keys, rotation, IAM; **cannot** use keys |
| `roles/cloudkms.cryptoKeyEncrypterDecrypter` | Encrypt and decrypt with a key |
| `roles/cloudkms.signer` / `signerVerifier` | Sign (and verify) with an asymmetric key |
| `roles/cloudkms.publicKeyViewer` | Read the public key, for example to verify signatures |

Separation of duties: keep keys in a **dedicated key project** administered by the security team, grant usage roles on the individual key to the pipeline or service agent, and never combine admin and usage roles in the same principal.

> **Exam trap.** Cloud KMS is not a password store. A database password or API token goes to Secret Manager (optionally encrypted with a CMEK from Cloud KMS). And rotating a KMS key does not re-encrypt old data: to remove the old version, re-encrypt the data and then destroy the version.

<!-- section: secrets-parameters-certificates | objectives: 2.3.2 -->
## Secret Manager, Parameter Manager and Certificate Manager

Choose the store from the type of value:

| Value | Store | Why |
| --- | --- | --- |
| Password, API key, OAuth client secret, private key used by an app | **Secret Manager** | Versioned, IAM per secret, Data Access audit logs, rotation notifications |
| Non-secret configuration per environment (feature settings, endpoints, sizes) in YAML or JSON, possibly referencing secrets | **Parameter Manager** | Versioned configuration, structured formats, secret references rendered at read time |
| TLS certificates for load balancers | **Certificate Manager** | Google-managed issuance and renewal, certificate maps, many certificates per load balancer |
| Encryption or signing key | **Cloud KMS** | Key material never leaves the service |

**Secret Manager** essentials:

- A **secret** holds **versions** (immutable payloads, up to 64 KiB). Version states: enabled, disabled, destroyed. Aliases can name a version; `latest` points to the newest enabled version.
- Replication: **automatic** (Google chooses locations) or **user-managed** (you list the regions, for data residency). **Regional secrets** live in one region with a regional endpoint.
- Optional CMEK, expiration time, labels, annotations and Pub/Sub **event notifications**. With CMEK, automatic replication needs a Cloud KMS key in `global`; user-managed replication needs one key in each replica location; the Secret Manager service agent needs Encrypter/Decrypter on each key.
- **Rotation schedule**: Secret Manager publishes a `SECRET_ROTATE` message on a Pub/Sub topic at each rotation time; your code (for example a Cloud Run function) creates the new credential, adds a version and disables the old one. Secret Manager never changes the credential itself.
- Grant `roles/secretmanager.secretAccessor` on the **individual secret** to the workload's service account, not on the project. `roles/secretmanager.secretVersionAdder` is enough for a rotation function.

**Parameter Manager** is an extension of Secret Manager for configuration. A **parameter** has a format (unformatted, YAML or JSON) and **versions** (up to 1 MiB each) that you can name, so configuration is tracked and rolled back like code. Parameters are global or regional. A structured payload can reference a secret:

```yaml
db_host: 10.20.0.5
pool_size: 20
db_password: __REF__("//secretmanager.googleapis.com/projects/example-prod/secrets/db-password/versions/3")
```

```bash
gcloud parametermanager parameters versions create v12 \
  --parameter=orders-config --location=global \
  --payload-data-from-file=orders-config.yaml

gcloud parametermanager parameters versions render v12 \
  --parameter=orders-config --location=global
```

Rendering returns the payload with the secret values substituted. The **parameter's own principal** (`principal://parametermanager.googleapis.com/...`) needs `roles/secretmanager.secretAccessor` on each referenced secret; a version can hold at most 15 references, and the referenced secret must not itself contain YAML or JSON. Parameter Manager is GA; parameter templates are Preview and never a correct answer.

**Certificate Manager** issues and serves TLS certificates for Application Load Balancers and proxy Network Load Balancers:

| Need | Feature |
| --- | --- |
| Google-managed certificate before the load balancer serves traffic, or a wildcard | **DNS authorization** (a CNAME record proves domain control) |
| Google-managed certificate for a domain already pointing to the load balancer | Load balancer authorization (no wildcards; issued only once the load balancer is fully set up and serving the domain) |
| Certificates from your private CA | Certificate issuance config with **Certificate Authority Service** |
| Hundreds of hostnames on one global load balancer | **Certificate map** with entries per hostname, attached to the target proxy |
| Mutual TLS: validate client certificates | **Trust config** (trust anchors, intermediates) |

Google-managed certificates renew automatically; self-managed certificates (you upload key and chain) must be replaced before expiry, which a pipeline can automate.

**Workload Identity Federation** completes the picture: instead of storing a service account key as a secret in an external CI system, the CI system exchanges its own OIDC token for a short-lived Google credential (see the last section).

> **Exam trap.** Configuration that is not secret does not belong in Secret Manager when the requirement is versioned, structured, per-environment configuration: that is Parameter Manager. Conversely, a password written in plain text in a parameter payload is wrong: reference it with `__REF__`.

<!-- section: build-vs-runtime | objectives: 2.3.3 -->
## Build-time versus runtime secret injection

| | Build-time injection | Runtime injection |
| --- | --- | --- |
| When | During the Cloud Build step that needs it | When the container starts or reads the value |
| Typical use | Token for a private package registry, signing, calling a test API, deploying with a third-party CLI | Database password, API key used by the running service |
| Mechanism | `availableSecrets` + `secretEnv` in `cloudbuild.yaml`; Docker build secrets | Cloud Run `--set-secrets`; Secret Manager add-on for GKE; client library call at startup |
| Risk | Value ends up in an image layer, a log or an artifact | Value exposed to anyone who can read the environment of the instance |
| Rotation | Next build picks the new version | Volume mount with `latest`, or a new revision |

Build-time secrets in Cloud Build:

```yaml
steps:
- name: gcr.io/cloud-builders/npm
  entrypoint: bash
  args: ['-c', 'npm config set //npm.example.com/:_authToken=$$NPM_TOKEN && npm ci']
  secretEnv: ['NPM_TOKEN']
availableSecrets:
  secretManager:
  - versionName: projects/example-ci/secrets/npm-token/versions/latest
    env: NPM_TOKEN
```

- `$$` escapes the variable so the shell, not Cloud Build substitution, expands it. Secrets are never put in **substitutions** (they appear in build details).
- The **build service account** (a user-specified service account per trigger) needs `secretAccessor` on that secret only.
- A secret needed while building an image must not be copied into a layer with `ARG`, `ENV` or `COPY`: it stays in the image history. Use a build secret mount or fetch it in a step that does not produce the image.

Runtime secrets on Cloud Run:

```bash
gcloud run deploy orders --image=europe-west1-docker.pkg.dev/example-prod/apps/orders:1.8.2 \
  --service-account=orders-runtime@example-prod.iam.gserviceaccount.com \
  --set-secrets=DB_PASSWORD=db-password:3,/secrets/api/key=partner-api-key:latest
```

| Exposure on Cloud Run | Resolved | Use when |
| --- | --- | --- |
| Environment variable | At instance startup | Pin a version number; a rotation goes through a new revision (safe rollback) |
| Volume mount | At each file read | Running instances must pick up rotated values without redeployment (`latest`) |

On GKE, prefer the **Secret Manager add-on** (CSI driver that mounts secrets as volumes) with **Workload Identity Federation for GKE**, or the client library, over Kubernetes Secrets, which are only base64-encoded in etcd unless you add application-layer encryption with Cloud KMS.

> **Exam trap.** Baking a secret into a container image, a Git repository, a `cloudbuild.yaml` substitution or a Kubernetes manifest is always wrong. If the stem says the runtime credential must change without rebuilding, the answer is runtime injection, not a new build.

<!-- section: short-lived-credentials | objectives: 2.3.4 -->
## Managing short-lived credentials

Google's order of preference for a workload's identity:

| Workload location | Credential |
| --- | --- |
| On Google Cloud (Cloud Build, Cloud Run, GKE, Compute Engine) | Attached service account; tokens come from the metadata server and expire after one hour by default |
| GKE Pod | **Workload Identity Federation for GKE**: the Kubernetes service account maps to IAM directly or through a Google service account. Enabling it on an existing Standard cluster doesn't change existing node pools: update them with `--workload-metadata=GKE_METADATA`, otherwise their Pods keep using the node's service account |
| GitHub Actions, GitLab, Azure DevOps, HCP Terraform, AWS, Azure, on-premises with an OIDC or SAML IdP | **Workload Identity Federation** (pool + provider) |
| A human or job that needs temporary elevated access | **Service account impersonation** (`--impersonate-service-account`) or Privileged Access Manager grants |
| Nothing else possible | Service account key, as a last resort: expiry set, rotated, kept out of source code; disable a key as soon as it is no longer needed and delete it only once you are sure. Google doesn't recommend storing service account keys in Secret Manager (or another cloud's secret service): a workload that can authenticate to it already has an identity it should use instead |

**Workload Identity Federation for pipelines.** An external CI system presents its OIDC token to the Security Token Service, which returns a federated token.

- **Attribute mapping** defines `google.subject` (for GitHub, `assertion.sub`) and custom attributes.
- **Attribute condition** (CEL) rejects tokens you do not trust. For GitHub, one issuer serves every organization, so a condition such as `assertion.repository_owner_id=='123456'` is mandatory in practice; prefer numeric IDs to names to resist typosquatting.
- **Direct resource access** (recommended): grant roles to `principalSet://iam.googleapis.com/projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/POOL/attribute.repository/ORG/REPO`. **Impersonation**: grant `roles/iam.workloadIdentityUser` on a service account to the principal set, then the service account holds the roles (required by some products, such as HCP Terraform).
- Manage pools in a dedicated project, one service account per workload, never basic roles.

```bash
gcloud iam workload-identity-pools providers create-oidc github \
  --location=global --workload-identity-pool=ci-pool \
  --issuer-uri="https://token.actions.githubusercontent.com" \
  --attribute-mapping="google.subject=assertion.sub,attribute.repository=assertion.repository,attribute.repository_owner_id=assertion.repository_owner_id" \
  --attribute-condition="assertion.repository_owner_id=='123456'"
```

**Short-lived service account credentials** come from the Service Account Credentials API: OAuth 2.0 access tokens, OpenID Connect ID tokens (to call Cloud Run or IAP-protected services), self-signed JWTs and signed blobs. The caller needs **Service Account Token Creator** (`roles/iam.serviceAccountTokenCreator`) on the target service account. Access tokens last one hour by default; the organization policy `constraints/iam.allowServiceAccountCredentialLifetimeExtension` lets listed service accounts get tokens of up to 12 hours.

```bash
gcloud auth print-access-token \
  --impersonate-service-account=deployer@example-prod.iam.gserviceaccount.com
```

Guardrails against long-lived keys (enforced by default for organizations created on or after May 3, 2024):

- `constraints/iam.disableServiceAccountKeyCreation`: no new user-managed keys.
- `constraints/iam.disableServiceAccountKeyUpload`: no uploaded public keys.
- `constraints/iam.serviceAccountKeyExpiryHours`: new keys expire after a set number of hours (existing keys unaffected). User-managed keys otherwise never expire.

> **Exam tip.** "The CI system runs outside Google Cloud and security forbids service account keys" always points to Workload Identity Federation with an attribute condition. "A developer needs to test as the deployment identity for an hour" points to impersonation with Token Creator, not to downloading a key.

<!-- section: key-points -->
## Key points

- Cloud KMS for keys (CMEK, signing, envelope encryption); rotation adds a primary version and does not re-encrypt; destruction is scheduled.
- Secret Manager for secrets: per-secret `secretAccessor`, user-managed replication or regional secrets for residency, rotation = Pub/Sub notification plus your code.
- Parameter Manager for versioned YAML/JSON configuration; `__REF__` to secrets, rendered at read time by a parameter principal with `secretAccessor`.
- Certificate Manager: DNS authorization for pre-traffic or wildcard certificates, certificate maps for many hostnames, trust configs for mTLS.
- Build secrets through `availableSecrets`/`secretEnv`, never substitutions or image layers; runtime secrets through Cloud Run `--set-secrets` or the GKE Secret Manager add-on.
- Workload Identity Federation (with an attribute condition) instead of keys for external CI; impersonation and Token Creator for temporary access; org policies block key creation.
