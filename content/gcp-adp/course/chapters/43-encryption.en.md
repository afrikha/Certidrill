Every byte stored on Google Cloud is encrypted at rest and every request to a Google API travels encrypted, without any setting. The exam therefore asks a narrower question: who must own and control the key, and what does that choice cost in effort and risk? This chapter compares Google-owned and Google-managed keys, customer-managed encryption keys (CMEK) in Cloud KMS and customer-supplied encryption keys (CSEK), explains the role of Cloud Key Management Service, and separates encryption in transit from encryption at rest.

<!-- section: key-options | objectives: 4.4.1 -->
## Default keys, CMEK and CSEK

| | Google-owned and Google-managed encryption keys (default) | Customer-managed encryption keys (CMEK) | Customer-supplied encryption keys (CSEK) |
| --- | --- | --- | --- |
| Where the key lives | Google's internal key management | Your Cloud KMS key (software, HSM or external through Cloud EKM) | Your own system; you send the key with each request |
| Setup | None | Create a key ring and key (or use Autokey), grant the service agent, set the key on the resource | Generate an AES-256 key, pass it on every read and write |
| You control rotation, disable, destroy | No | Yes | Yes (you hold the key) |
| Key usage in your audit logs | No | Yes (Cloud Audit Logs of Cloud KMS) | No Google-side key to audit |
| Supported by | Every service | Most data services: Cloud Storage, BigQuery, Cloud SQL, Spanner, Pub/Sub, Dataflow and more | Cloud Storage objects (Compute Engine CSEK is deprecated) |
| Risk | None for you | Disabling or destroying the key makes data unreadable | Losing the key means losing the data; Google can't recover it |

How default encryption works: data is split into chunks, each chunk is encrypted with AES-256 using its own **data encryption key (DEK)**, and DEKs are wrapped by **key encryption keys (KEKs)** (envelope encryption). CMEK replaces the Google-owned KEK with a key you control in Cloud KMS; the data is still encrypted by the service.

| Requirement | Answer |
| --- | --- |
| No compliance requirement, least operational effort | Default (Google-owned and Google-managed keys) |
| Security team must rotate keys every 90 days and see every use of the key | CMEK |
| Ability to make a dataset unreadable at once ("crypto-shredding") | CMEK, then disable or destroy the key version |
| Keys must be generated in a FIPS 140-2 Level 3 HSM | CMEK with protection level `HSM` |
| Keys must stay outside Google Cloud, in a third-party key manager | CMEK with Cloud EKM (protection level `EXTERNAL` or `EXTERNAL_VPC`) |
| Company generates its own key and refuses to store it in any Google service, Cloud Storage only | CSEK |
| BigQuery table with a key the customer controls | CMEK (BigQuery does not support CSEK) |
| Cloud Storage objects moved with Storage Transfer Service or processed by Dataflow | CMEK or default (CSEK objects are not supported by either) |

**CSEK in Cloud Storage.** You send a base64-encoded AES-256 key with each request; Cloud Storage uses it, purges it from memory, and stores only a SHA-256 hash of the key to validate later requests. CSEK is per object: a bucket can't have a default CSEK, and the console can neither upload nor download CSEK objects.

```bash
gcloud storage cp ./payroll.csv gs://example-hr/ --encryption-key=YOUR_BASE64_AES256_KEY
gcloud storage cp gs://example-hr/payroll.csv . --decryption-keys=YOUR_BASE64_AES256_KEY
```

> **Exam trap.** "Most control over the key" is not always CSEK. CSEK works only for Cloud Storage objects among the data services, breaks Storage Transfer Service and Dataflow, and puts the whole burden of key storage on the company: a lost key is lost data. When the requirement is "control rotation and audit key use", the answer is CMEK. CSEK for Compute Engine is deprecated and never the right answer.

> **Exam tip.** CMEK does not change how users access data. Users still need IAM roles on the bucket or the table; the **service agent** of the product, not the user, needs permission on the key.

<!-- section: cloud-kms | objectives: 4.4.2 -->
## Cloud KMS: managing encryption keys

Cloud Key Management Service creates, stores, rotates and controls access to the keys used as CMEK, and logs every use.

**Resource hierarchy:** project → **location** → **key ring** → **key** → **key versions**. A key ring is created in one location and can't move. A symmetric key has a **primary version** used for new encryption; older versions stay available to decrypt data they encrypted.

| Concept | What to know |
| --- | --- |
| Location | The key ring must match the data location: same region for a regional bucket, BigQuery dataset or Cloud SQL instance; matching Cloud KMS multi-region for multi-region data: `us` for `US`, `europe` for `EU` (Cloud KMS has no `eu` location). Cloud SQL accepts only a key in the instance's region |
| Protection level | `SOFTWARE` (lowest cost), `HSM` (FIPS 140-2 Level 3 Cloud HSM), `EXTERNAL` and `EXTERNAL_VPC` (Cloud EKM, key held by a partner key manager) |
| Rotation | Creates a new key version that becomes primary. Existing data is **not** re-encrypted; old versions stay enabled. Automatic rotation is recommended (for example every 90 days); it is not available for asymmetric keys |
| Version states | Enabled, Disabled (reversible), Scheduled for destruction (default **30 days**, can be restored), Destroyed (permanent) |
| Access | IAM on the key or key ring: `roles/cloudkms.cryptoKeyEncrypterDecrypter` for the service agent that uses the key; `roles/cloudkms.admin` to manage keys without using them |
| Autokey | Creates key rings and keys on demand when a resource is created, and grants the service agents automatically |
| Audit | Admin Activity logs for key management; Data Access logs (when enabled) for encrypt and decrypt calls |

Separation of duties: the people who administer keys (`cloudkms.admin`) should not be the people who read the data, and keys are often kept in a dedicated security project.

```bash
gcloud kms keyrings create analytics-ring --location=us-central1
gcloud kms keys create sales-key --keyring=analytics-ring --location=us-central1 \
  --purpose=encryption --protection-level=software \
  --rotation-period=90d --next-rotation-time=2027-01-01T00:00:00Z

# Let the Cloud Storage service agent use the key, then make it the bucket default
gcloud storage service-agent --project=example-prj \
  --authorize-cmek=projects/example-sec/locations/us-central1/keyRings/analytics-ring/cryptoKeys/sales-key
gcloud storage buckets update gs://example-sales \
  --default-encryption-key=projects/example-sec/locations/us-central1/keyRings/analytics-ring/cryptoKeys/sales-key
```

**CMEK per product:**

| Product | How the key is set | Points tested |
| --- | --- | --- |
| Cloud Storage | Bucket default key, or a key per object | Existing objects keep their key until rewritten; a CSEK in a request overrides the bucket default |
| BigQuery | Dataset default key (`default_kms_key_name`) or table key (`kms_key_name`) | A new dataset default applies only to **new** tables; convert an existing table with `bq cp` and `--destination_kms_key`; the BigQuery service account needs Encrypter/Decrypter |
| Cloud SQL | At instance **creation** only | Can't add CMEK to an existing instance: create a new one and migrate; backups use the same key; a disabled key suspends the instance |

```sql
ALTER SCHEMA `example-prj.finance`
  SET OPTIONS (default_kms_key_name =
    'projects/example-sec/locations/us/keyRings/bq-ring/cryptoKeys/finance-key');
```

> **Exam trap.** Disabling or destroying a key version is not a way to "rotate". Rotation adds a version and keeps the old ones; destroying a version still used by objects, tables or Cloud SQL backups makes that data permanently unreadable. In BigQuery, a key that stays inaccessible for 60 consecutive days can lead to deletion of the table.

<!-- section: transit-vs-rest | objectives: 4.4.3 -->
## Encryption in transit and at rest

| | Encryption at rest | Encryption in transit |
| --- | --- | --- |
| Protects | Stored data: disks, objects, tables, backups, logs | Data moving between a client and Google, or between services |
| Default on Google Cloud | Always on, AES-256, Google-owned and Google-managed keys | TLS to Google APIs through the Google Front End; ALTS between Google services; VM-to-VM traffic on internal IPs encrypted |
| Threat addressed | Stolen disks, access to the storage layer | Eavesdropping and tampering on the network |
| What you choose | Who controls the key: default, CMEK, CSEK | Use HTTPS; enforce TLS on database connections; encrypt traffic you route yourself (load balancer to backends, VMs with external IPs, on-premises links with IPsec VPN or MACsec) |

For Cloud SQL, connections through the **Cloud SQL Auth Proxy** or the Cloud SQL language connectors are encrypted with TLS automatically. For direct connections, enforce TLS on the instance:

```bash
gcloud sql instances patch orders-db --ssl-mode=ENCRYPTED_ONLY
# or require client certificates as well
gcloud sql instances patch orders-db --ssl-mode=TRUSTED_CLIENT_CERTIFICATE_REQUIRED
```

The default `ALLOW_UNENCRYPTED_AND_ENCRYPTED` accepts unencrypted connections.

| Requirement | Answer |
| --- | --- |
| Data in a Cloud Storage bucket must be encrypted on disk | Already done by default; CMEK only if the key must be customer-controlled |
| Reject any unencrypted connection to a Cloud SQL instance | `--ssl-mode=ENCRYPTED_ONLY` (or connect through the Cloud SQL Auth Proxy) |
| Upload from an on-premises script must not travel in clear text | Use the HTTPS endpoints (`gcloud storage`, client libraries use TLS) |
| Data must be protected while it is processed in memory | Neither: that is Confidential Computing, outside these two categories |

> **Exam trap.** CMEK and CSEK are **at-rest** controls. They do nothing for data on the network, and TLS does nothing for data on disk. When a question says "encrypt data in transit", the answer is about TLS or HTTPS, not about keys in Cloud KMS.

<!-- section: key-points -->
## Key points

- Default: everything is encrypted at rest with AES-256 and Google-owned and Google-managed keys, with no action and no key to manage.
- CMEK: your key in Cloud KMS; you control rotation, disabling, destruction, location and audit; the service agent needs `roles/cloudkms.cryptoKeyEncrypterDecrypter`.
- CSEK: your key sent with each request, Cloud Storage objects only, not with Storage Transfer Service or Dataflow; Google keeps only a hash; lost key = lost data.
- Cloud KMS: location → key ring → key → versions; rotation creates a new primary version without re-encrypting data; destruction is scheduled (30 days by default) then permanent.
- Key location must match the data location; Cloud SQL CMEK only at creation; a new BigQuery dataset default key affects only new tables.
- At rest = stored data, keys; in transit = TLS, HTTPS, Cloud SQL `--ssl-mode`, Auth Proxy.
