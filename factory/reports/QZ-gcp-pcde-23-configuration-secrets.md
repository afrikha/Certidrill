# QZ-gcp-pcde-23-configuration-secrets — end-of-chapter quiz

## Output
`content/gcp-pcde/quizzes/23-configuration-secrets.yaml`: 10 questions `gcppcde-qz-23-01` to `-10`, English only, `status: draft`.
- Objectives: Q1 2.3.2, Q2 2.3.1, Q3 2.3.4, Q4 2.3.3, Q5 2.3.2, Q6 2.3.2, Q7 2.3.1, Q8 2.3.4, Q9 2.3.3, Q10 2.3.4.
- Types: 8 single, 2 multi (Q7, Q9; "Choose two.", 5 options, no scoring NOTE).
- Difficulty: 1, 1, 2, 2, 2, then 3 ×5.
- Check: `npx tsx factory/check-quiz.ts gcp-pcde 23-configuration-secrets` → 0 problem(s), 0 warning(s).

## Overlap with the mock exam
Replaced drafts that repeated bank decisions under other objectives: Parameter Manager as the store for per-environment settings (1b-parameter-manager-config), Token Creator for local impersonation (1b-script-local-impersonation, 1a-impersonation-token-creator), numeric `repository_owner_id` condition (1b-gha-wif-condition). Remaining overlap risk: Q4 (missing `entrypoint: bash` for a `secretEnv` step) touches the same mechanism as 1b-cb-secret-manager and 2c-bt-double-dollar, but tests a different failure; Q2 (rotation doesn't re-encrypt) is the premise of 2b-kms-destroy-old-versions, asked as recall.

## Facts verified (WebFetch, docs.cloud.google.com, 2026-12-01)
- Certificate Manager domain authorization: load balancer authorization for new environments, no CNAME, no wildcard; DNS authorization needs a CNAME, supports wildcards and pre-provisioning.
- Cloud KMS key rotation: no automatic re-encryption; previous versions not disabled or deleted; automatic rotation for symmetric keys only.
- Service account keys: disable/enable (`gcloud iam service-accounts keys disable|enable`), disable before delete, disabling doesn't revoke short-lived credentials already issued.
- Cloud Build secrets: `availableSecrets`/`secretEnv`, `$$`, `entrypoint: bash` with `-c` required, build service account needs Secret Accessor.
- Parameter Manager: YAML/JSON/unformatted, 1 MiB per version (Secret Manager 64 KiB); `__REF__()`, parameter principal needs Secret Accessor, max 15 references, references only in structured parameters, referenced secret not YAML/JSON; render returns raw payload plus rendered payload; caller role Parameter Manager Parameter Accessor.
- Secret Manager CMEK: automatic replication → key in `global`; user-managed replication → keys that match each replica location.
- GKE application-layer secrets encryption: key in the cluster's location (global unsupported), may be in another project; Kubernetes Engine Service Agent needs Encrypter/Decrypter; `--database-encryption-key` on `clusters update` re-encrypts existing Secrets.
- Cloud Run secrets: env vars resolved at startup; volume reads always fetch from Secret Manager; `latest` default for volumes.
- Workload Identity Federation with Kubernetes (non-GKE): issuer URL, JWKS upload (cluster needn't be internet-reachable), projected token with the provider audience, subject `system:serviceaccount:NS:KSA`, credential configuration file.
- Workload Identity Federation for GKE: enabling on an existing cluster leaves existing node pools unchanged; `--workload-metadata=GKE_METADATA`; principal format `.../PROJECT_ID.svc.id.goog/subject/ns/NS/sa/KSA`.

## Doubts / not verified
- Q6: the Secret Manager service agent as the identity that needs Encrypter/Decrypter on each key is standard CMEK practice; the fetched page's summary didn't quote that line.
- Q10 explanation: that Pods on a node pool without the GKE metadata server use the node's service account is implied by the docs ("modifying the node pool immediately enables..."), not stated in one sentence.
- Q4: the exact symptom (npm receives the literal variable text) follows from the documented `entrypoint: bash` requirement; the page doesn't describe the failure.

## Chapter issues (content/gcp-pcde/course/chapters/23-configuration-secrets.en.md)
- Secret Manager CMEK isn't detailed: worth adding that automatic replication needs a key in `global` and user-managed replication needs one key per replica location.
- Certificate Manager table: "Load balancer authorization — domain already pointing to the load balancer" is right but incomplete: it doesn't support wildcards and only provisions once the load balancer is fully set up.
- Service account keys: no mention of disabling a key (reversible) before deleting it, nor that disabling a key doesn't revoke tokens already minted.
- Workload Identity Federation for GKE: no mention that enabling it on an existing Standard cluster leaves existing node pools on the old metadata server until updated with `--workload-metadata=GKE_METADATA`.
- Non-GKE Kubernetes clusters (JWKS upload, projected token audience, `system:serviceaccount:` subject) aren't covered; the table only lists GKE Pods and CI systems.
- Everything else checked (Parameter Manager GA, 1 MiB, 15 references, KMS rotation semantics) matches current docs.
