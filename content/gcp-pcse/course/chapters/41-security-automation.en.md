Security that depends on someone remembering to check does not survive scale. This chapter covers the controls the exam expects you to automate: vulnerability scanning of container images in the CI/CD pipeline, Binary Authorization to admit only trusted images on GKE and Cloud Run, pipelines that build hardened VM and container images and keep them patched, and posture management that detects misconfiguration and drift across an organization with Security Health Analytics, custom modules, security postures and custom organization policies.

<!-- section: vulnerability-scanning | objectives: 4.1.1 -->
## Automating CVE scanning in CI/CD

**Artifact Analysis** (formerly Container Analysis) provides two scanning modes:

| Mode | API | When it runs | Use it to |
| --- | --- | --- | --- |
| **Automatic scanning** | Container Scanning API (`containerscanning.googleapis.com`) | When an image is pushed to Artifact Registry (once per digest), then **continuous analysis** updates findings as new CVEs are published, for images pulled within the last 30 days | Know the vulnerabilities of everything in the registry; feed dashboards, Pub/Sub notifications and Security Command Center |
| **On-Demand Scanning** | On-Demand Scanning API (`ondemandscanning.googleapis.com`) | When you run `gcloud artifacts docker images scan`, on a local image or one in the registry | Gate a build **before** the image is pushed or deployed |

Facts: scanning covers OS packages of the major distributions (Debian, Ubuntu, Alpine, RHEL and UBI, Rocky, AlmaLinux, SLES, Google Distroless, Chainguard, Wolfi…) and language packages (Go, Java, Node.js, PHP, Python, Ruby, Rust, .NET). Sources: distribution advisories and NVD for OS packages, GitHub Advisory Database for language packages; known malicious packages are reported as CRITICAL. Automatic scanning can be enabled or disabled per repository. Results older than 30 days without pulls become stale; findings are stored as occurrences you can query or receive through Pub/Sub.

A pipeline that blocks on severity (the Cloud Build service account needs `roles/ondemandscanning.admin`):

```yaml
steps:
- id: build
  name: gcr.io/cloud-builders/docker
  args: ['build', '-t', 'europe-west1-docker.pkg.dev/$PROJECT_ID/apps/api:$SHORT_SHA', '.']
- id: scan
  name: gcr.io/google.com/cloudsdktool/cloud-sdk
  entrypoint: bash
  args:
  - -c
  - |
    gcloud artifacts docker images scan \
      europe-west1-docker.pkg.dev/$PROJECT_ID/apps/api:$SHORT_SHA \
      --format='value(response.scan)' > /workspace/scan_id.txt
- id: severity-check
  name: gcr.io/google.com/cloudsdktool/cloud-sdk
  entrypoint: bash
  args:
  - -c
  - |
    gcloud artifacts docker images list-vulnerabilities $(cat /workspace/scan_id.txt) \
      --format='value(vulnerability.effectiveSeverity)' | grep -Exq 'CRITICAL|HIGH' \
      && echo 'Failed vulnerability check' && exit 1 || exit 0
images: ['europe-west1-docker.pkg.dev/$PROJECT_ID/apps/api:$SHORT_SHA']
```

Design rules:

- **Shift left**: scan in the pipeline (On-Demand Scanning) and keep automatic scanning for what is already stored and for new CVEs in old images.
- The grep blocks only the severities listed: a policy of "block HIGH and above" must list both CRITICAL and HIGH.
- Push with the build's `images` field so Cloud Build records provenance and can produce attestations; deploy by **digest**, not by tag.
- Store images only in Artifact Registry (Container Registry is replaced by Artifact Registry) and restrict who can push with `roles/artifactregistry.writer` on the repository.

> **Exam trap.** Automatic scanning reports vulnerabilities; it does not stop anything. "Prevent images with critical vulnerabilities from being deployed" needs a gate: a failing pipeline step, plus Binary Authorization so that only images that passed the pipeline (attested) can run.

<!-- section: binary-authorization | objectives: 4.1.2 -->
## Binary Authorization for GKE and Cloud Run

Binary Authorization enforces, at deploy time, a **policy** (one per project) that decides which container images may run on GKE, Cloud Run, Google Distributed Cloud and Cloud Service Mesh.

| Element | Options |
| --- | --- |
| Evaluation mode of a rule | **Allow all images**, **Disallow all images**, **Require attestations** (`REQUIRE_ATTESTATION` with `requireAttestationsBy` attestors) |
| Enforcement mode | **Block and audit log** (`ENFORCED_BLOCK_AND_AUDIT_LOG`) or **Dry run: audit log only** (`DRYRUN_AUDIT_LOG_ONLY`) |
| Rules | `defaultAdmissionRule`; on GKE, specific rules per cluster, Kubernetes namespace or Kubernetes service account; Cloud Run supports **only the default rule** |
| Exemptions | `admissionWhitelistPatterns` (`namePattern` by path, tag or digest; a trailing `*` matches only images in that directory, `**` also matches subdirectories, so `**` right after a project ID can match other projects); `globalPolicyEvaluationMode: ENABLE` exempts Google-maintained system images |
| Attestor | Holds public keys (PKIX, including keys in Cloud KMS, or PGP) and an Artifact Analysis note; each attestation is an occurrence that signs an image **digest** |
| Breakglass | Bypass for emergencies, always written to Cloud Audit Logs |

Attestations come from:

- **Cloud Build**: the `built-by-cloud-build` attestor is created on the first build; Cloud Build signs an attestation for images pushed through the build's `images` field (not for an explicit `docker push` step). In private pools, add `options: requestedVerifyOption: VERIFIED`.
- **Your pipeline**: a step after tests and scanning signs the digest with a Cloud KMS asymmetric key (`gcloud container binauthz attestations sign-and-create`). The signer needs permission to sign with the key (`roles/cloudkms.signerVerifier`), `roles/containeranalysis.notes.attacher` on the attestor's note and `roles/containeranalysis.occurrences.editor` on the project that stores the attestations.
- **A manual approval**: a QA or security attestor whose key only the approving team can use.

```yaml
globalPolicyEvaluationMode: ENABLE
defaultAdmissionRule:
  evaluationMode: REQUIRE_ATTESTATION
  enforcementMode: ENFORCED_BLOCK_AND_AUDIT_LOG
  requireAttestationsBy:
  - projects/sec-prod/attestors/built-by-cloud-build
  - projects/sec-prod/attestors/vuln-scan-passed
admissionWhitelistPatterns:
- namePattern: europe-west1-docker.pkg.dev/sec-prod/base-images/*
name: projects/sec-prod/policy
```

```bash
gcloud container binauthz policy import policy.yaml
gcloud container clusters update payments-gke --region=europe-west1 \
  --binauthz-evaluation-mode=PROJECT_SINGLETON_POLICY_ENFORCE
gcloud run deploy checkout --image=europe-west1-docker.pkg.dev/sec-prod/apps/checkout@sha256:IMAGE_DIGEST \
  --binary-authorization=default --region=europe-west1
gcloud resource-manager org-policies allow run.allowedBinaryAuthorizationPolicies default \
  --organization=123456789012
```

Rollout and governance:

- Start new rules in **dry run**, review the audit log entries for images that would be blocked, then switch to enforcement.
- On Cloud Run, developers can turn Binary Authorization off on their service unless the organization policy `run.allowedBinaryAuthorizationPolicies` requires `default`.
- When a deployment is rejected, the running service keeps serving its last healthy revision.
- **Continuous validation** (check-based platform policies that re-check running Pods) is **Preview**: never the expected answer.

> **Exam trap.** Binary Authorization verifies attestations at **deploy time**; it does not scan images. The scanning gate produces the attestation, Binary Authorization requires it. And attestations bind to a digest: retagging an image does not carry or remove an attestation.

<!-- section: image-automation | objectives: 4.1.3 -->
## Automating hardened VM and container images and patching

**VM images**: build "golden images" in a pipeline instead of configuring each VM by hand.

1. Start from a Google public image (or an approved base), apply hardening (CIS settings, agents, removal of unused services) in a Cloud Build pipeline, run tests and a vulnerability scan.
2. Create the custom image in an **image family** in a central image project, protected with CMEK if required; VMs and instance templates reference the family, so they get the latest image.
3. Retire old images with deprecation states: `DEPRECATED` (still usable, warns), `OBSOLETE` (no new VMs), `DELETED`.
4. Share the image project with `roles/compute.imageUser` and restrict everyone to it with the organization policy `constraints/compute.trustedImageProjects`.
5. Require **Shielded VM** (`constraints/compute.requireShieldedVm`): Secure Boot (enable it), vTPM with Measured Boot and integrity monitoring (on by default); integrity failures are logged as `earlyBootReportEvent` and `lateBootReportEvent`.

```bash
gcloud compute images create web-base-v20261130 --project=img-factory \
  --source-disk=build-vm --source-disk-zone=europe-west1-b --family=web-base \
  --kms-key=projects/sec-keys/locations/europe-west1/keyRings/images/cryptoKeys/golden
gcloud compute images deprecate web-base-v20261015 --project=img-factory \
  --state=DEPRECATED --replacement=web-base-v20261130
```

**Patching running VMs with VM Manager** (enable the OS Config API and the OS Config agent through instance metadata):

| Component | Use |
| --- | --- |
| **Patch** | **Patch jobs** on demand and **patch deployments** on a schedule (maintenance windows), targeted with instance filters, with pre-patch and post-patch scripts and reboot options; patch compliance reporting (Critical, Important/Security, Other, Up-to-date) |
| **OS inventory management** | Collect installed packages and available updates (reported about every 10 minutes) |
| **OS policies** | Declare packages, repositories, files and scripts that must be present or absent; the agent enforces them and reports compliance (configuration drift on the VM) |

VMs need a path to package repositories (Private Google Access or Cloud NAT for private VMs). Patch jobs act on one project; VMs in managed instance groups are skipped by default: for MIGs, roll out a new instance template built from the new image instead of patching in place.

**Container images**: use minimal base images (distroless, Container-Optimized OS on nodes), rebuild automatically when the base image or dependencies change, scan and attest in the pipeline, deploy by digest. On GKE, keep nodes current with release channels, **node auto-upgrade** and maintenance windows rather than patching nodes manually.

> **Exam trap.** "Patch 2,000 stateless web servers in a managed instance group with minimal effort and no configuration drift" is a new golden image plus a rolling update of the MIG, not a VM Manager patch job (which skips MIG instances by default and leaves VMs diverging from their template).

<!-- section: posture-drift | objectives: 4.1.4 -->
## Policy and drift detection at scale

Two families of controls: **preventive** (stop the change) and **detective** (find the bad state and report drift).

| Need | Control | Type |
| --- | --- | --- |
| Block a configuration Google provides a constraint for (external IPs, SA keys, locations) | Predefined (managed) organization policy constraints | Preventive |
| Block a configuration on a specific resource field (GKE node pools without auto-upgrade, buckets without a label) | **Custom organization policy constraint** (CEL) | Preventive |
| Detect common misconfigurations (public buckets, open firewall rules, disabled logging, keys not rotated) | **Security Health Analytics** built-in detectors in Security Command Center | Detective |
| Detect a company-specific misconfiguration on existing resources | **SHA custom module** (CEL), SCC **Premium** in an organization that already uses SHA (newly activated Standard or Premium organizations get Compliance Manager instead of SHA) | Detective |
| Deploy a standard set of preventive and detective controls and report deviations | **Security posture** (SCC Premium, organization-level activation) | Both, with drift findings |
| React in near real time to any change | Cloud Asset Inventory feeds to Pub/Sub, or SCC findings notifications to Pub/Sub, triggering remediation | Automation |

**Custom organization policy constraints**:

- Defined in the organization (`name: organizations/ORG_ID/customConstraints/custom.xxx`) with `resourceTypes`, `methodTypes` (`CREATE`, plus `UPDATE` where the resource type supports it), a CEL `condition` and `actionType` `ALLOW` or `DENY`; then enforced by an organization policy at organization, folder or project level.
- Evaluated when resources are created or updated: they do not fix existing resources (use SHA custom modules or a posture to find those).
- Test with **dry run** (`dryRunSpec`): violations are audit-logged, not denied.

```yaml
name: organizations/123456789012/customConstraints/custom.gkeRequireAutoUpgrade
resourceTypes:
- container.googleapis.com/NodePool
methodTypes:
- CREATE
- UPDATE
condition: "resource.management.autoUpgrade == true"
actionType: ALLOW
displayName: Require node auto-upgrade
description: GKE node pools must keep auto-upgrade enabled.
```

```bash
gcloud org-policies set-custom-constraint gke-autoupgrade-constraint.yaml
gcloud org-policies set-policy gke-autoupgrade-policy.yaml --update-mask=dryRunSpec
```

**SHA custom modules** (Premium tier; default quota 100 modules): a YAML definition with `resource_selector`, a CEL `predicate`, `severity`, `description`, `recommendation` and optional `custom_output`; created at organization, folder or project level; findings appear in Security Command Center like built-in ones (but without attack path simulation scores).

```yaml
severity: HIGH
description: "Cloud KMS keys must rotate at least every 30 days."
recommendation: "Set a rotation period of 30 days or less on the key."
resource_selector:
  resource_types:
  - cloudkms.googleapis.com/CryptoKey
predicate:
  expression: resource.rotationPeriod > duration("2592000s")
```

```bash
gcloud scc custom-modules sha create --organization=organizations/123456789012 \
  --display-name="kms_rotation_over_30d" --enablement-state="ENABLED" \
  --custom-config-from-file=kms-rotation.yaml
```

**Security posture service**: a **posture** groups **policy sets** of organization policy constraints (managed and custom) and SHA detectors (built-in and custom modules); start from predefined templates (secure by default, Secure AI, BigQuery, Cloud Storage, VPC networking, CIS 2.0, NIST SP 800-53, ISO 27001, PCI DSS). Deploy one posture per organization, folder or project (inherited by children); Security Command Center reports **drift** (a change that departs from the deployed posture) as findings. Requires Premium (or the deprecated Enterprise tier) with organization-level activation. Policy Controller is deprecated and the SCC Enterprise tier is deprecated (shuts down on 2027-05-21): neither is a correct answer.

> **Exam trap.** A custom organization policy constraint prevents new violations but reports nothing about the hundreds of non-compliant resources that already exist. "Detect existing and future violations and block new ones" needs both: the custom constraint (preventive) and a SHA custom module or posture (detective).

<!-- section: key-points -->
## Key points

- Automatic scanning (Container Scanning API) watches Artifact Registry continuously for 30 days after the last pull; On-Demand Scanning gates the pipeline with `gcloud artifacts docker images scan` and `list-vulnerabilities`.
- Binary Authorization: one policy per project, default rule plus GKE-specific rules (Cloud Run: default rule only), require attestations from `built-by-cloud-build` or KMS-signed attestors, dry run first, breakglass is logged, enforce on Cloud Run with `run.allowedBinaryAuthorizationPolicies`. Continuous validation is Preview.
- Golden images: pipeline-built, image families, deprecation states, `compute.trustedImageProjects`, Shielded VM. VM Manager: patch jobs and deployments, OS inventory, OS policies; rebuild MIGs from new templates.
- Custom org policy constraints (CEL, create/update, dry run) prevent; SHA custom modules (Premium, CEL) and security postures (Premium, drift findings) detect.
