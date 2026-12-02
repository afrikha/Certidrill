Everything stored in Google Cloud is encrypted at rest and almost everything is encrypted in transit without any action from you. Encryption questions on the exam are therefore about **control**: who holds the key, where the key material lives, who can disable it, how it rotates, and what happens to the data when it is destroyed. They also cover the two places where encryption is not automatic (traffic you route yourself, data in use) and the Cloud Storage lifecycle and retention rules that decide how long encrypted data lives.

<!-- section: key-management-options | objectives: 3.2.1 -->
## Default encryption, CMEK, Cloud EKM and CSEK

Google Cloud uses **envelope encryption**: data is encrypted with a data encryption key (DEK), and the DEK is wrapped by a key encryption key (KEK). The options differ in who owns the KEK.

| Option | Who controls the KEK | Where the key material lives | Choose when |
| --- | --- | --- | --- |
| **Google default encryption** | Google (Google-owned and Google-managed) | Google's internal key management service | No regulatory requirement on keys; no setup, no cost |
| **CMEK** with Cloud KMS | You: rotation, disable, destroy, IAM, audit logs | Cloud KMS (software or Cloud HSM) in your project | Regulation or policy requires customer-managed keys, key usage audit, or crypto-shredding |
| **CMEK with Cloud EKM** | You, in a third-party key manager | Outside Google (Fortanix, Futurex, Thales); never shared with Google | Keys must stay outside the cloud provider (sovereignty), or you must be able to cut Google's access to data unilaterally |
| **CSEK** (customer-supplied) | You supply the raw AES-256 key with every request | Not stored by Google (Cloud Storage keeps only a SHA-256 hash) | Cloud Storage objects only; CSEK for Compute Engine is deprecated |

How CMEK works: each Google service that supports CMEK has a **service agent** in your project. That service agent, not the user, needs **Cloud KMS CryptoKey Encrypter/Decrypter** (`roles/cloudkms.cryptoKeyEncrypterDecrypter`) on the key. If you revoke the role, disable the key or destroy it, the data becomes inaccessible; some services delete resources whose key stays unavailable too long (Spanner deletes a database whose key is unavailable for more than 30 consecutive days).

Cloud EKM specifics:

- Both the Cloud EKM key version and the external key are needed for every operation: losing either loses the data. If the external manager is unreachable, Cloud KMS returns `FAILED_PRECONDITION` and the service fails.
- Connection **over the internet** (`EXTERNAL`, always manually managed) or **over a VPC network** (`EXTERNAL_VPC`); **coordinated external keys** (VPC only, compatible partner) let you create, rotate and destroy from Cloud KMS.
- Only some CMEK services support Cloud EKM (BigQuery, Cloud Storage, Compute Engine, Spanner, Secret Manager among them).
- **Key Access Justifications** attaches a reason code to every key access request and lets the external key manager (or a policy) approve or deny it. It is available only with **Assured Workloads**.

CSEK specifics: the key travels in headers (`x-goog-encryption-key`, `x-goog-encryption-key-sha256`) over TLS; you cannot set a CSEK as a bucket default; the console cannot upload or download CSEK objects; Storage Transfer Service and Dataflow do not support them; if you lose the key, the object is unrecoverable.

> **Exam trap.** "The company must be able to prevent Google from decrypting its data, and keys must never be stored by the cloud provider" is Cloud EKM, not Cloud HSM. Cloud HSM keys are hardware-protected but still live in Google-owned HSMs.

<!-- section: software-hardware-keys | objectives: 3.2.2 -->
## Software keys, hardware keys and external keys

The **protection level** is chosen when the key is created and applies to its versions.

| Protection level | Validation | Notes |
| --- | --- | --- |
| `SOFTWARE` | FIPS 140-3 Level 1 (BoringCrypto) | Cheapest; default |
| `HSM` (multi-tenant Cloud HSM) | FIPS 140-2 Level 3 | Google-owned HSMs; same API as software keys; more expensive |
| `HSM_SINGLE_TENANT` | Dedicated HSM partitions for your exclusive use | Administered with a quorum of your administrators using control keys held outside Google; refreshed at least every 730 days; GA since December 2025 in a few regions; highest HSM cost |
| `EXTERNAL` / `EXTERNAL_VPC` | Depends on your external key manager | Cloud EKM; most expensive; symmetric keys for CMEK plus a subset of signing algorithms |

Decision rules:

- "FIPS 140-2 Level 3", "hardware security module" or "keys must never exist outside a hardware boundary" → `HSM`.
- "Keys held outside Google", "we must be able to deny access to Google" → Cloud EKM.
- "Dedicated HSM, we control administration with multi-party approval" → single-tenant Cloud HSM.
- Otherwise `SOFTWARE` keys meet "customer-managed keys" at the lowest cost.
- **Cloud KMS Autokey** creates keys on demand when a resource is created, with protection level **HSM**, AES-256-GCM and a one-year rotation period, and grants the service agent; keys go to a dedicated key project for a folder or, in same-project mode, to the resource's own project.

> **Exam tip.** Separate key administration from key use. `roles/cloudkms.admin` manages keys but cannot encrypt or decrypt; `roles/cloudkms.cryptoKeyEncrypterDecrypter` is granted to service agents. Keep keys in a dedicated key project owned by the security team.

<!-- section: key-lifecycle | objectives: 3.2.3 -->
## Creating, rotating, revoking and importing keys

Hierarchy: project → **location** → **key ring** → **key** → **key versions**. The key location must match the resource (a regional resource needs a key in the same region or a compatible multi-region; GKE does not accept `global` keys). Key rings and keys can be deleted only in limited circumstances (a deleted key name cannot be reused); what removes key material is **destroying key versions**.

**Rotation**

- Automatic rotation applies to symmetric keys: `--rotation-period` (1 day to 100 years) and `--next-rotation-time`. A new **primary** version encrypts new data; old versions still decrypt old data. Rotation **does not re-encrypt** existing data.
- Asymmetric keys do not support automatic rotation: create a new version and distribute the new public key.
- External keys: rotate the Cloud EKM key and point it to the new external key path; the external manager must keep old key material available.
- To retire an old version, re-encrypt the data first (for GKE application-layer secrets encryption, re-encrypt Secrets after rotation), then disable and destroy the old version.

**Revocation and destruction**

| Action | Effect | Reversible |
| --- | --- | --- |
| Disable a key version | Immediate stop of encrypt/decrypt with that version | Yes, re-enable |
| Remove the service agent's Encrypter/Decrypter role | The service can no longer use the key | Yes, grant again |
| Schedule destruction | Version enters scheduled-for-destruction state, **30 days by default** (custom duration set at key creation) | Yes, restore during the period (comes back disabled) |
| Destroyed | Key material removed; data is **crypto-shredded** | No (except re-importing the same material for an imported key) |

Organization policies: `constraints/cloudkms.minimumDestroyScheduledDuration` (7 to 120 days) and `constraints/cloudkms.disableBeforeDestroy` protect against hasty destruction; `constraints/gcp.restrictNonCmekServices` (deny list of services) forces CMEK on new resources; `constraints/gcp.restrictCmekCryptoKeyProjects` limits which projects keys may come from (use both together).

**Import (bring your own key)**

1. Create an **import job** with an import method (RSA-OAEP wrapping key, 3072 bits by default or 4096) and a protection level `SOFTWARE`, `HSM` or `HSM_SINGLE_TENANT` (you cannot import into Cloud EKM). The job accepts requests for **three days**.
2. Wrap your key material with the job's public key (symmetric keys: 32 raw bytes; asymmetric: PKCS #8 DER).
3. Import it as a new version, then make it primary (imported versions are not made primary automatically).

```bash
gcloud kms keyrings create payments --location=europe-west1
gcloud kms keys create ledger-cmek --keyring=payments --location=europe-west1 \
  --purpose=encryption --protection-level=hsm \
  --rotation-period=90d --next-rotation-time=2027-01-01T00:00:00Z
gcloud kms keys add-iam-policy-binding ledger-cmek --keyring=payments \
  --location=europe-west1 \
  --member=serviceAccount:bq-123456789012@bigquery-encryption.iam.gserviceaccount.com \
  --role=roles/cloudkms.cryptoKeyEncrypterDecrypter
gcloud kms keys versions disable 3 --key=ledger-cmek --keyring=payments --location=europe-west1
```

> **Exam trap.** A compromised key version is handled by **disabling** it at once and rotating, then re-encrypting data. Destroying immediately is wrong when data still depends on that version: it is permanent data loss once the scheduled period ends.

<!-- section: encryption-use-cases | objectives: 3.2.4 -->
## Applying encryption to use cases

**In transit**, by default: TLS from clients to Google Front End (GFE) for Google APIs and external Application Load Balancers; ALTS between Google services; encryption of VM-to-VM traffic on internal IP addresses within a VPC network and peered networks; encryption between Google data centers. **Not automatic**: traffic to or between VMs on **external** IP addresses, the load balancer to backend hop (configure HTTPS or HTTP/2 backends), and the path between your data center and Google.

| Use case | Method |
| --- | --- |
| Data center to VPC over the internet | HA VPN (IPsec) |
| Encrypt Cloud Interconnect links | MACsec for Cloud Interconnect (on Partner Interconnect it covers only Google's edge to the provider's edge), or HA VPN over Cloud Interconnect (IPsec end to end; encrypted VLAN attachments must be created with IPsec encryption) |
| End-to-end TLS behind an Application Load Balancer | HTTPS backend service; mTLS for client certificates; Cloud Service Mesh for service-to-service mTLS |
| Database connections | Cloud SQL `ENCRYPTED_ONLY` or Auth Proxy/connectors |
| Field-level protection inside an application | Envelope encryption: generate a DEK locally (Tink), wrap it with a Cloud KMS key; direct `encrypt` calls accept at most **64 KiB** |
| Column-level encryption in BigQuery | AEAD SQL functions with keysets wrapped by Cloud KMS |
| Kubernetes Secrets in the GKE control plane | **Application-layer secrets encryption**: `--database-encryption-key` with a Cloud KMS key in the cluster's region; the GKE service agent needs Encrypter/Decrypter |
| Persistent disks, images, snapshots | CMEK at creation; an existing disk's key can be changed or rotated without downtime with `gcloud compute disks update-kms-key` (gcloud or REST only, Persistent Disk and some Hyperdisk volumes) |
| Tokenize identifiers for analytics | Sensitive Data Protection deterministic encryption or FPE (see the sensitive data chapter) |
| Data in use | Confidential Computing (below) |

```bash
gcloud container clusters create payments-gke --region=europe-west1 \
  --database-encryption-key=projects/sec-keys/locations/europe-west1/keyRings/gke/cryptoKeys/etcd
```

> **Exam trap.** Encrypting traffic between two VMs on internal IPs in the same VPC needs no action: Google encrypts it. Adding a VPN between subnets is never the answer; the real gaps are external IPs, on-premises links and load balancer backends.

<!-- section: storage-lifecycle | objectives: 3.2.5 -->
## Object lifecycle policies for Cloud Storage

A lifecycle configuration is a set of rules on a bucket; each rule has **one action** and one or more **conditions**.

| Element | Values |
| --- | --- |
| Actions | `Delete`, `SetStorageClass`, `AbortIncompleteMultipartUpload` |
| Conditions | `age`, `createdBefore`, `customTimeBefore`, `daysSinceCustomTime`, `isLive`, `numNewerVersions`, `daysSinceNoncurrentTime`, `noncurrentTimeBefore`, `matchesStorageClass`, `matchesPrefix`, `matchesSuffix`, `sizeAboveBytes`, `sizeBelowBytes` |

Rules of evaluation:

- Conditions in a rule are combined with **AND**; separate rules are combined with **OR**. If several rules match, `Delete` wins over `SetStorageClass`.
- Changes can take **up to 24 hours** to apply (longer for very large buckets); lifecycle is not instant deletion.
- Transitions go only to colder classes (Standard → Nearline → Coldline → Archive); an invalid transition silently does nothing. Deleting Nearline, Coldline or Archive objects before 30, 90 or 365 days incurs early deletion charges.
- With **Object Versioning**, `isLive: false` plus `numNewerVersions` or `daysSinceNoncurrentTime` cleans up noncurrent versions.
- **Soft delete** keeps deleted objects (including lifecycle deletions) for 7 days by default.

Retention controls override lifecycle:

| Control | Behavior |
| --- | --- |
| Bucket **retention policy** | Objects cannot be deleted or replaced before the period (up to 100 years); lifecycle `Delete` waits until it is met |
| **Bucket Lock** | Locks the retention policy: it can be extended, never shortened or removed; irreversible; the bucket cannot be deleted while objects are retained |
| **Object Retention Lock** | Retention per object, mode Unlocked (can be changed or removed) or Locked (can only be extended); with a bucket retention policy too, the longer applies; enabled on an existing bucket only through the console, and can't be disabled once enabled |
| Event-based and temporary **holds** | Block deletion of a held object until the hold is released |

```json
{
  "lifecycle": {
    "rule": [
      { "action": { "type": "SetStorageClass", "storageClass": "COLDLINE" },
        "condition": { "age": 90, "matchesStorageClass": ["STANDARD", "NEARLINE"] } },
      { "action": { "type": "Delete" },
        "condition": { "age": 2555, "matchesPrefix": ["audit/"] } },
      { "action": { "type": "Delete" },
        "condition": { "isLive": false, "numNewerVersions": 3 } }
    ]
  }
}
```

```bash
gcloud storage buckets update gs://contoso-audit --lifecycle-file=lifecycle.json
gcloud storage buckets update gs://contoso-audit --retention-period=2557d
gcloud storage buckets update gs://contoso-audit --lock-retention-period
```

> **Exam trap.** "Records must be kept for seven years and nobody, including administrators, may delete them earlier" needs a **locked** retention policy. A lifecycle rule deletes after seven years but protects nothing before; IAM can be changed by an administrator.

<!-- section: confidential-computing | objectives: 3.2.6 -->
## Confidential Computing: encryption in use

Confidential Computing encrypts data **in memory** with keys generated in the CPU, so the hypervisor and Google operators cannot read it.

| Technology | Machine series | Live migration | Adds |
| --- | --- | --- | --- |
| AMD SEV | N2D, C2D, C3D, C4D | Yes on N2D and C3D only | Memory encryption, boot attestation through vTPM |
| AMD SEV-SNP | N2D | No | Integrity protection against hypervisor attacks (replay, remapping), attestation reports from the AMD Secure Processor |
| Intel TDX | C3, C4, `a3-highgpu-1g` | No | Isolated trust domain, protection against some physical memory attacks |
| NVIDIA Confidential Computing | `a3-highgpu-1g` (H100) with TDX | No | Extends the trusted environment to the GPU for AI workloads |

Products:

- **Confidential VM**: `gcloud compute instances create … --confidential-compute-type=SEV|SEV_SNP|TDX` with a supported machine type, image and `--maintenance-policy=TERMINATE` where live migration is not supported.
- **Confidential GKE Nodes**: `--enable-confidential-nodes` (SEV) or `--confidential-node-type=sev|sev_snp|tdx` at cluster level (irreversible, cannot be added to an existing cluster at that level), per node pool on Standard clusters, or per workload with a ComputeClass.
- **Confidential Space**: a hardened image on Confidential VM that runs one approved container; data collaborators release their KMS keys or data only to a workload whose attestation matches the conditions of their **workload identity pool provider**. Neither the operator nor the workload author can see the data. Use it for multi-party analytics on data no party may see.
- Enforce with the organization policy `constraints/compute.restrictNonConfidentialComputing` (deny `compute.googleapis.com`), so every new VM must be confidential.

```bash
gcloud compute instances create risk-engine-1 --zone=europe-west4-a \
  --machine-type=n2d-standard-8 --confidential-compute-type=SEV_SNP \
  --min-cpu-platform="AMD Milan" --maintenance-policy=TERMINATE \
  --image-family=ubuntu-2404-lts-amd64 --image-project=ubuntu-os-cloud
```

> **Exam trap.** CMEK and Cloud EKM protect data **at rest**; they do nothing while the data is processed in memory. "Protect data while it is being processed, including from the cloud provider" is Confidential Computing; "two banks combine data without either seeing the other's records" is Confidential Space.

<!-- section: key-points -->
## Key points

- Default encryption needs nothing; CMEK gives you control and audit; Cloud EKM keeps keys outside Google; CSEK is Cloud Storage only. The service agent needs Encrypter/Decrypter on the key.
- `SOFTWARE` is FIPS 140-3 Level 1, `HSM` is FIPS 140-2 Level 3, single-tenant Cloud HSM adds dedicated partitions with quorum administration; Autokey creates HSM keys on demand.
- Rotation creates a new primary version and does not re-encrypt; asymmetric keys rotate manually; destruction is scheduled for 30 days by default and then crypto-shreds; disable first.
- Import jobs last three days and cannot target Cloud EKM; imported versions must be made primary.
- Google encrypts internal VM traffic; external IPs, on-premises links and load balancer backends need your configuration.
- Lifecycle rules: one action, conditions ANDed, up to 24 hours to apply, retention policies and holds win; Bucket Lock is irreversible.
- Confidential VM, Confidential GKE Nodes and Confidential Space protect data in use; enforce them with `compute.restrictNonConfidentialComputing`.
