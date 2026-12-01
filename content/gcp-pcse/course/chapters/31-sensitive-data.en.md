Data protection questions on the Professional Cloud Security Engineer exam start from a concrete risk: personal data spread across BigQuery and Cloud Storage, analysts who must see trends but not names, a database password in a startup script, a VM whose metadata exposes SSH keys. The answer is rarely "encrypt it" (Google Cloud already does): it is the right Sensitive Data Protection transformation, data service access layer, Secret Manager setting or metadata control.

<!-- section: sdp-discovery-inspection | objectives: 3.1.1 -->
## Sensitive Data Protection: discovery and inspection

Sensitive Data Protection (formerly Cloud DLP) finds, classifies and de-identifies sensitive data. It works with **infoTypes**: built-in detectors (`EMAIL_ADDRESS`, `CREDIT_CARD_NUMBER`, `US_SOCIAL_SECURITY_NUMBER`…) and custom infoTypes (dictionary, regular expression, stored dictionary), refined by likelihood thresholds, hotword rules and exclusion rules.

| Need | Feature | What it does |
| --- | --- | --- |
| Know where sensitive data lives across the organization, continuously | **Discovery** (data profiles) | Scan configuration at organization, folder or project scope; profiles every table, bucket or database with infoTypes found, sensitivity and data risk levels |
| Find every occurrence in a specific table or bucket | **Inspection job** (or job trigger for a schedule) | Deep scan that returns findings, with optional sampling |
| Inspect or de-identify data in flight in your own pipeline | **Content methods** (`content:inspect`, `content:deidentify`, `content:reidentify`) | Synchronous API calls on text, tables or images |
| Inspect data outside Google Cloud storage (on-premises, other clouds, a custom app) | **Hybrid job** | Your code sends content to a hybrid job, which applies the same inspection |
| Reuse configuration across jobs | **Inspection templates** and **de-identification templates** | Change the template once, every job that references it follows |

**Discovery** facts the exam uses:

- Sources include BigQuery, Cloud SQL (a default connection is created per instance; give it a database user with read access, `SELECT` and `SHOW VIEW` on MySQL, whose password is in a Secret Manager secret in the instance's project, and grant the service agent the Data Profiles Driver role plus Secret Manager Secret Accessor; IAM database authentication is offered only for PostgreSQL), Cloud Storage (profiled per bucket), Agent Platform training data, Amazon S3 and Azure Blob Storage. Discovery also scans **Cloud Run environment variables** and reports secrets found there to Security Command Center.
- New data is profiled shortly after it is added; profiles are refreshed on a configurable schedule (daily, weekly, monthly).
- Results can be saved to a BigQuery dataset (recommended for a central view), sent to **Security Command Center**, published to **Pub/Sub** (for example when a profile's sensitivity changes, to trigger automation), and added as aspects in Knowledge Catalog.
- The service agent `service-PROJECT_NUMBER@dlp-api.iam.gserviceaccount.com` reads the data; administrators need `roles/dlp.admin`; read-only users get DLP Data Profiles Reader.

**Inspection job actions** (set when the job is created):

| Action | Available for |
| --- | --- |
| Save findings to BigQuery or Cloud Storage | BigQuery, Cloud Storage, Datastore, hybrid |
| Publish to Pub/Sub, notify by email, publish to Cloud Monitoring | All |
| Publish to Security Command Center | BigQuery, Cloud Storage, Datastore (organization with SCC activated) |
| Publish to Knowledge Catalog | BigQuery |
| **Make a de-identified copy** | Cloud Storage only |

> **Exam trap.** "Continuously identify which BigQuery tables across the organization contain PII, with minimal effort" is **discovery** at the organization level, not a scheduled inspection job per table. Inspection jobs are for a deep, exhaustive scan of a known target.

<!-- section: sdp-deidentification | objectives: 3.1.1 -->
## De-identification: redaction, masking, pseudonymization and FPE

A de-identification template holds the transformations. Choose them by asking: must the value be recoverable, must joins still work, must the format survive?

| Transformation | API config | Reversible | Keeps joins (referential integrity) | Keeps format and length |
| --- | --- | --- | --- | --- |
| Redaction | `RedactConfig` | No | No | No (value removed) |
| Replace with a fixed value / with the infoType name | `ReplaceValueConfig` / `ReplaceWithInfoTypeConfig` | No | No | No |
| Character masking (`***-**-1234`) | `CharacterMaskConfig` | No | No | Length yes |
| Cryptographic hash (HMAC-SHA-256) | `CryptoHashConfig` | No | Yes | No (fixed length) |
| Deterministic encryption (AES-SIV) | `CryptoDeterministicConfig` | **Yes** | Yes | No |
| Format-preserving encryption (FPE-FFX) | `CryptoReplaceFfxFpeConfig` | **Yes** | Yes | **Yes** (same alphabet and length) |
| Bucketing (fixed or custom ranges) | `FixedSizeBucketingConfig` / `BucketingConfig` | No | No | No (value becomes a range) |
| Date shifting | `DateShiftConfig` | Consistent per context | Sequence and intervals preserved | Date type kept |
| Time extraction | `TimePartConfig` | No | No | Keeps only a part (year, for example) |

Pseudonymization rules:

- **Two-way tokens** (AES-SIV, FPE) can be re-identified with `content:reidentify` and the same key; anyone holding the key can reverse them, so the key is the control.
- Google recommends **AES-SIV** for tokenization; use **FPE** only when a legacy system requires the same character set and length (FPE has fewer security guarantees: no authentication, no initialization vector). FPE input must be ASCII, the alphabet between 2 and 95 characters, and for variable-length input or input over 32 bytes Google points to deterministic encryption.
- A **surrogate infoType** (for example `SSN_TOKEN(52):…`) prefixes the token so it can be found again; it is **required to re-identify unstructured text** and optional for structured records.
- **Hashing** gives one-way tokens that still allow counting and joining (same input, same hash with the same key).
- **Key options** for crypto transformations: a **Cloud KMS-wrapped key** (recommended for production; the wrapping key stays in Cloud KMS and access to it is audited), a **transient key** (generated and discarded; integrity only within one request, so no re-identification and no consistent joins across requests), or an **unwrapped** raw key in the request (not recommended).

```json
{
  "deidentifyConfig": {
    "infoTypeTransformations": {
      "transformations": [{
        "infoTypes": [{ "name": "US_SOCIAL_SECURITY_NUMBER" }],
        "primitiveTransformation": {
          "cryptoDeterministicConfig": {
            "cryptoKey": { "kmsWrapped": {
              "wrappedKey": "BASE64_WRAPPED_KEY",
              "cryptoKeyName": "projects/sec-keys/locations/global/keyRings/sdp/cryptoKeys/tokenizer" } },
            "surrogateInfoType": { "name": "SSN_TOKEN" }
          }
        }
      }]
    }
  }
}
```

Also in scenarios: **image redaction**, **risk analysis** (k-anonymity, l-diversity) to measure re-identification risk before releasing a dataset, and `recordTransformations` to de-identify structured data per column.

> **Exam trap.** "Data scientists must join records across tables, but the support team must occasionally recover the original card number" rules out hashing (irreversible) and masking. The answer is deterministic encryption (or FPE if the format must be kept) with a KMS-wrapped key, with re-identification limited to the support team through IAM on the KMS key.

<!-- section: data-service-access | objectives: 3.1.2 -->
## Restricting access to BigQuery, Cloud Storage and Cloud SQL

**BigQuery** offers layers from coarse to fine:

| Requirement | Control |
| --- | --- |
| Access to a whole dataset or table | IAM on the dataset or table (`roles/bigquery.dataViewer`, `roles/bigquery.dataEditor`); run queries with `roles/bigquery.jobUser` on the project |
| Share query results without access to the source tables | **Authorized view**, authorized routine or authorized dataset |
| Users see only rows for their region or customer | **Row-level security**: `CREATE ROW ACCESS POLICY … GRANT TO (…) FILTER USING (…)` |
| Hide a column (salary, SSN) from most readers | **Column-level access control**: policy tags in a taxonomy; readers of the column need **Data Catalog Fine-Grained Reader** (`roles/datacatalog.categoryFineGrainedReader`) on the policy tag |
| Users may query the column but see a masked value | **Dynamic data masking**: a data policy on the policy tag or column; grant **BigQuery Masked Reader** (`roles/bigquerydatapolicy.maskedReader`) |
| Stop copying data to projects outside the company | VPC Service Controls perimeter (see the boundary chapters) |

Details that decide answers:

- Once a row access policy exists, principals not in any policy see **no rows**; add a `TRUE` filter policy for those who need full access. Only BigQuery Admin or BigQuery Data Owner can create row access policies.
- Column-level control is enforced **in addition to** dataset access. Taxonomy and table must be in the same region. Manage taxonomies with Data Catalog Policy Tag Admin (`roles/datacatalog.categoryAdmin`).
- Masking rules, in priority order when several apply: custom masking routine, random hash, SHA-256 hash (joinable), email mask, last four characters, first four characters, date year mask, default masking value, nullify (last). Fine-Grained Reader sees the **unmasked** value.

```text
CREATE ROW ACCESS POLICY emea_only
ON sales.orders
GRANT TO ("group:emea-analysts@example.com")
FILTER USING (region = "EMEA");
```

**Cloud Storage**:

- **Uniform bucket-level access** disables ACLs: IAM alone governs the bucket and its objects. Required for IAM Conditions on a bucket and for managed folders. It can be turned off only within **90 consecutive days** of enabling it; enforce it with the organization policy constraint `constraints/storage.uniformBucketLevelAccess`.
- **Public access prevention** blocks `allUsers` and `allAuthenticatedUsers` grants, per bucket or with `constraints/storage.publicAccessPrevention`.
- **Signed URLs** give time-limited access to one object to someone without a Google identity (V4 signing, at most 7 days).
- **Managed folders** let you grant IAM on a prefix instead of the whole bucket.

**Cloud SQL**:

| Requirement | Control |
| --- | --- |
| No exposure to the internet | Private IP only; organization policy `constraints/sql.restrictPublicIp` (not retroactive: existing public IP access keeps working until you reconfigure the instance) |
| No `0.0.0.0/0` authorized networks | `constraints/sql.restrictAuthorizedNetworks` (not retroactive either); prefer the Cloud SQL Auth Proxy or language connectors (IAM-authorized, TLS automatically, need `roles/cloudsql.client`) |
| No database passwords for people and workloads | **IAM database authentication** (flag `cloudsql_iam_authentication`); principals need Cloud SQL Instance User (`cloudsql.instances.login`); **automatic** mode through the Auth Proxy or connectors is recommended (tokens last one hour); IAM groups are supported |
| Encrypted connections only | `--ssl-mode=ENCRYPTED_ONLY`; for mutual TLS `TRUSTED_CLIENT_CERTIFICATE_REQUIRED` (the default `ALLOW_UNENCRYPTED_AND_ENCRYPTED` allows plaintext) |

> **Exam trap.** Removing a user from the dataset does not help when the requirement is "analysts can query the table but must not see the `ssn` column". Use a policy tag (deny) or a masking data policy (masked value); an authorized view is the right answer only when users must not touch the base table at all.

<!-- section: secret-manager | objectives: 3.1.3 -->
## Securing secrets with Secret Manager

A **secret** is a container (metadata, labels, annotations, IAM policy, replication, rotation settings); a **secret version** holds the payload (up to **64 KiB**) and is enabled, disabled or destroyed. Applications read a pinned version or the `latest` alias; custom **version aliases** (`prod`, `canary`) can point to versions.

| Setting | Options and facts |
| --- | --- |
| Replication | **Automatic** (Google chooses locations, billed as one location) or **user-managed** (you list regions, billed per location). **Regional secrets** keep the secret in one location for residency |
| Encryption | AES-256 at rest by default; **CMEK** supported: automatic replication needs a key in the `global` location (so no Cloud EKM), user-managed replication needs keys in exactly the replica locations; grant the Secret Manager service agent Cloud KMS CryptoKey Encrypter/Decrypter |
| Rotation | `rotation_period` (minimum one hour) and `next_rotation_time`; at that time Secret Manager publishes a `SECRET_ROTATE` message to the secret's Pub/Sub topics. **It does not change the credential**: your subscriber (a Cloud Run function, for example) creates the new version and updates the backend |
| Expiration | A secret can be given an expiration time, after which it is deleted |
| Audit | Admin Activity logs always; `AccessSecretVersion` calls are **Data Access** logs, which you must enable |

IAM roles (grant on the **individual secret**, not the project, for least privilege):

| Role | Can read the payload? | Use |
| --- | --- | --- |
| `roles/secretmanager.secretAccessor` | Yes | Workload service account |
| `roles/secretmanager.secretVersionAdder` | No | Rotation function or CI pipeline that only adds versions |
| `roles/secretmanager.secretVersionManager` | No | Add, enable, disable, destroy versions |
| `roles/secretmanager.editor` | No | Manage secrets and versions without reading them |
| `roles/secretmanager.viewer` | No | Metadata only |
| `roles/secretmanager.admin` | **Yes** | Full administration |

IAM Conditions work on secrets (name prefix, specific version, time window). The basic Owner role includes payload access; Editor and Viewer do not.

```bash
gcloud secrets create payments-db-password \
  --replication-policy=user-managed --locations=europe-west1,europe-west4 \
  --topics=projects/fin-prod/topics/secret-rotation \
  --rotation-period=2592000s --next-rotation-time=2026-12-15T02:00:00Z
gcloud secrets add-iam-policy-binding payments-db-password \
  --member=serviceAccount:payments-api@fin-prod.iam.gserviceaccount.com \
  --role=roles/secretmanager.secretAccessor
```

Cloud Run exposes a secret as an environment variable (resolved at instance start: pin a version) or a volume (read at access time: follows `latest`); GKE and Compute Engine code call the API with their workload identity.

> **Exam trap.** A secret stored in instance metadata, a startup script, a container image, source code or a plain environment variable is always the wrong answer. So is granting `secretAccessor` at the project level when one service needs one secret.

<!-- section: instance-metadata | objectives: 3.1.4 -->
## Protecting and managing compute instance metadata

Every Compute Engine VM reads its metadata from the **metadata server** at `http://metadata.google.internal` (`169.254.169.254`) with the header `Metadata-Flavor: Google`; the request never leaves the physical host. Metadata exists at the **project** level (inherited by all VMs) and the **instance** level, plus guest attributes written by the VM.

Security facts:

- **Any process on the VM can read all metadata values**, and anyone with `compute.instances.get` (Compute Viewer) can read them through the API. Never put credentials in custom metadata or `startup-script`; use Secret Manager.
- `compute.instances.setMetadata` and `compute.projects.setCommonInstanceMetadata` let a user push SSH keys or startup scripts: treat them as privileged.
- The service account token the VM obtains from the metadata server is limited by the attached service account's roles (and access scopes): attach a dedicated, minimally privileged service account.
- Set `disable-legacy-endpoints=TRUE` in project metadata (legacy `v0.1` and `v1beta1` endpoints); Shielded VMs can also use an **HTTPS** metadata endpoint that protects against metadata spoofing and tampering.
- On GKE, **Workload Identity Federation for GKE** runs the GKE metadata server, which stops Pods from reading the node's metadata and node service account credentials. Exceptions: Pods with `hostNetwork: true` still reach the Compute Engine metadata server, and GKE's logging and monitoring agents keep using the node service account. Enabling it on an existing cluster leaves existing node pools unchanged: update each with `--workload-metadata=GKE_METADATA`.

| Requirement | Setting |
| --- | --- |
| SSH access controlled by IAM, no keys in metadata | `enable-oslogin=TRUE` (project or instance); grant `roles/compute.osLogin` or `roles/compute.osAdminLogin` (sudo), plus `roles/iam.serviceAccountUser` on the VM's service account |
| Enforce OS Login everywhere, no opt-out | Organization policy `constraints/compute.requireOsLogin` (requests setting `enable-oslogin=FALSE` are rejected) |
| Second factor on SSH | `enable-oslogin-2fa=TRUE` together with `enable-oslogin=TRUE` (not enforced for service accounts) |
| Users from another organization | `roles/compute.osLoginExternalUser`, granted at the organization |
| One VM must ignore project-wide SSH keys (metadata-based SSH) | Instance key `block-project-ssh-keys=TRUE` |
| No interactive serial console | Leave `serial-port-enable` off; `constraints/compute.disableSerialPortAccess` |
| SSH without external IP | IAP TCP forwarding, `roles/iap.tunnelResourceAccessor` |

When OS Login is turned on, Compute Engine stops accepting SSH keys from project and instance metadata. An instance-level `enable-oslogin=FALSE` overrides a project-level `TRUE` unless the organization policy enforces it.

```bash
gcloud compute project-info add-metadata \
  --metadata=enable-oslogin=TRUE,enable-oslogin-2fa=TRUE,disable-legacy-endpoints=TRUE
gcloud resource-manager org-policies enable-enforce compute.requireOsLogin \
  --organization=123456789012
```

> **Exam trap.** "A developer added a personal SSH key to project metadata and now reaches every VM" is solved by OS Login enforced by `compute.requireOsLogin` and removing `compute.projects.setCommonInstanceMetadata` from developers, not by `block-project-ssh-keys` on each VM, which does not scale and still relies on metadata keys.

<!-- section: key-points -->
## Key points

- Discovery profiles data continuously at organization, folder or project scope; inspection jobs scan a known target deeply; hybrid jobs cover data outside Google Cloud storage.
- Reversible tokens: AES-SIV (preferred) or FPE (format kept); irreversible but joinable: crypto hash; irreversible: redaction, masking, bucketing. Use a Cloud KMS-wrapped key; surrogate infoTypes are needed to re-identify unstructured text.
- BigQuery: authorized views to share results, row access policies (others see no rows), policy tags with Fine-Grained Reader, masking with Masked Reader.
- Cloud Storage: uniform bucket-level access (revert within 90 days), public access prevention, signed URLs. Cloud SQL: private IP, Auth Proxy, IAM database authentication, `ENCRYPTED_ONLY` or trusted client certificates.
- Secret Manager: grant `secretAccessor` on the secret; rotation only notifies through Pub/Sub; payload 64 KiB; access logs are Data Access logs.
- Metadata is readable by every process on the VM and by Compute Viewers: no secrets in metadata. Enforce OS Login with `compute.requireOsLogin`, add 2FA with `enable-oslogin-2fa`.
