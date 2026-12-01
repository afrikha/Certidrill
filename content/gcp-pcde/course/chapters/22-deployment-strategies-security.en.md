Once a pipeline exists, three questions remain: how a new version reaches users without risking the whole service, how anyone can later prove what was deployed where and by whom, and how the organization makes sure only trusted, scanned artifacts run, with each environment protected by its own permissions. The exam tests the deployment strategy that fits a constraint (instant rollback, minimal extra capacity, test with real traffic), the source of truth for a deployment audit, the scanning and attestation chain, and IAM layouts that separate dev from production.

<!-- section: auditing-deployments | objectives: 2.2.1 -->
## Auditing and tracking deployments

Every stage of the pipeline leaves records; an audit joins them through the **image digest** and the **commit SHA**.

| Question | Source of truth |
| --- | --- |
| Which commit, build config and builder produced this image? | Cloud Build build record (build ID, source, steps, logs) and the image's **build provenance** in Artifact Registry |
| Which images exist, with which tags, digests and vulnerabilities? | Artifact Registry versions and Artifact Analysis occurrences |
| Which release was deployed to which target, when, by whom, and who approved? | Cloud Deploy releases and rollouts (approval state and approver), with the release's rendered manifests kept as an immutable snapshot |
| Who changed a trigger, a pipeline, a target, a repository or an IAM policy? | **Cloud Audit Logs**, Admin Activity |
| Who read or downloaded artifacts? | Cloud Audit Logs, **Data Access** logs (off by default for most services, enable them for Artifact Registry where needed) |
| What does production run right now? | Cloud Run revisions and GKE workloads, compared with the Cloud Deploy target's current release |

```bash
gcloud builds describe 3f9c2a7e-1b2c-4d5e-8f90-123456789abc --region=europe-west1
gcloud artifacts docker images describe \
  europe-west1-docker.pkg.dev/example-ci/apps/orders@sha256:DIGEST --show-provenance --format=json
gcloud deploy rollouts list --delivery-pipeline=orders --release=rel-4f2a9c1 --region=europe-west1
gcloud logging read 'protoPayload.serviceName="clouddeploy.googleapis.com"
  AND protoPayload.methodName:"Approve"' --freshness=30d --project=example-ci
```

Retention and reporting:

- Admin Activity audit logs are always written and can't be disabled; they land in the `_Required` bucket. Route audit logs with an aggregated sink at the organization or folder level to a central project (a log bucket with a long retention, or BigQuery for analysis) so pipeline projects can't hide their history.
- Cloud Build publishes build status messages to the `cloud-builds` Pub/Sub topic, and Cloud Deploy to the `clouddeploy-*` topics you create; feed them into a deployment dashboard, DORA metrics (deployment frequency, lead time, change failure rate, time to restore) or the change-management tool.
- Labels and annotations on deployed objects (release name, commit) let operators trace a running Pod or revision back to its pipeline run.

> **Exam trap.** Cloud Build logs show what a build did, not who approved the production rollout or what runs now. "Prove who approved the change that reached production" points to Cloud Deploy rollout records and the Cloud Audit Logs of the approve call, centralized by an aggregated sink.

<!-- section: deployment-strategies | objectives: 2.2.2 -->
## Deployment strategies and success metrics

| Strategy | How it works | Rollback | Cost and caveats |
| --- | --- | --- | --- |
| Recreate | Stop old version, start new | Redeploy old | Downtime; only for non-critical or incompatible changes |
| Rolling | Replace instances or Pods in batches (`maxSurge`, `maxUnavailable`) | Roll back the update (`kubectl rollout undo`, MIG update to the old template) | Little extra capacity; both versions serve during the rollout |
| Blue/green | Deploy the full new environment beside the old, switch all traffic at once (load balancer, Service selector, DNS) | Switch back instantly | Double capacity during the switch; schema changes must suit both versions |
| Canary | Send a small share of traffic to the new version, compare its metrics, increase in steps | Send traffic back to the stable version | Needs per-version telemetry and enough traffic to be significant |
| Traffic splitting | Weighted routing between versions (Cloud Run revisions, Gateway API `HTTPRoute` weights, Cloud Service Mesh) | Change the weights | The mechanism behind canaries and A/B tests |
| Feature flags | New code deployed dark, behavior enabled per user or percentage at runtime | Turn the flag off, no deployment | Decouples deployment from release; flags need lifecycle management and cleanup |

**Where each platform implements them.**

| Platform | Mechanisms |
| --- | --- |
| Cloud Run | Revisions with `--no-traffic` and `--tag`, `update-traffic --to-revisions=NEW=10`, `--to-latest`; Cloud Deploy canary with `automaticTrafficControl` |
| GKE | Deployment rolling update; blue/green with two Deployments and a Service selector or Gateway; Cloud Deploy canary with service networking or Gateway API networking |
| Compute Engine MIG | Rolling update with a new template, canary version with `target-size` |

```yaml
apiVersion: deploy.cloud.google.com/v1
kind: DeliveryPipeline
metadata:
  name: orders
serialPipeline:
  stages:
  - targetId: staging
  - targetId: prod
    strategy:
      canary:
        runtimeConfig:
          kubernetes:
            gatewayServiceMesh:
              httpRoute: orders-route
              service: orders
              deployment: orders
        canaryDeployment:
          percentages: [10, 50]
          verify: true
```

The prod rollout then runs phases `canary-10`, `canary-50` and `stable`. Each phase can be advanced manually (`gcloud deploy rollouts advance`) or by an `advanceRolloutRule` automation; a `repairRolloutRule` can retry and then roll back a failed rollout. A Cloud Deploy **rollback** creates a new rollout of the last successfully deployed release on the target (`gcloud deploy targets rollback`); it doesn't rebuild anything.

**Defining success metrics.** A rollout is promoted only if the new version meets explicit criteria, defined before the deployment:

- **Service SLIs for the new version only**: error rate (5xx ratio), latency percentiles (p95, p99), saturation; compared with the stable version over the same window, and with the SLO's error budget burn.
- **Business or application telemetry**: checkout completion, queue lag, crash-free sessions.
- **ML pipelines**: model evaluation metrics against a baseline before deployment (accuracy, precision and recall, fairness checks), then online metrics during the canary (prediction latency, error rate, prediction distribution drift, downstream conversion). A model that is better offline but worse online is rolled back.

Implement the criteria as automated checks: `verify` jobs that query Cloud Monitoring, alerting policies on per-revision or per-version metrics, and automation that advances only when checks pass. Keep the canary long enough and large enough to observe the metric with confidence.

| Requirement | Strategy |
| --- | --- |
| Instant rollback, extra capacity acceptable | Blue/green |
| Minimal extra capacity, no downtime, low risk | Rolling with `maxUnavailable: 0` and a small surge |
| Validate with 5 % of real users, measure errors before going further | Canary (Cloud Deploy canary or Cloud Run traffic split) |
| Release a feature to beta customers without a new deployment | Feature flag |
| Compare two versions of a recommendation model on live traffic | Traffic split with per-version metrics |

> **Exam trap.** Canary success measured on the whole service's error rate hides a bad canary that serves 5 % of traffic. Compare metrics per version. And to undo a bad Cloud Deploy rollout, use rollback (or move traffic back), not a new build of the old commit.

<!-- section: vulnerability-scanning | objectives: 2.4.1 -->
## Artifact Analysis and vulnerability scanning

**Artifact Analysis** stores metadata (notes and occurrences) about artifacts, including vulnerabilities, build provenance and attestations, and scans images for known vulnerabilities in OS packages and language packages.

| Scanning mode | How it runs | When to use |
| --- | --- | --- |
| **Automatic scanning** | Enable the Artifact Analysis API; images pushed to Docker repositories are scanned automatically and then **continuously** re-analyzed as new vulnerability data arrives, for images pulled in the last 30 days. Other formats are scanned only once scanning is allowed on the repository (`--allow-vulnerability-scanning`); `--disable-vulnerability-scanning` turns it off per repository | Ongoing visibility of what is stored and running |
| **On-Demand Scanning** | `gcloud artifacts docker images scan` on a local image or one in the registry; results retrieved with `list-vulnerabilities` | Gate a build **before** pushing, fail on a severity threshold |

```bash
gcloud artifacts docker images scan europe-west1-docker.pkg.dev/example-ci/apps/orders:$SHORT_SHA \
  --remote --format='value(response.scan)' > scan_id.txt
gcloud artifacts docker images list-vulnerabilities $(cat scan_id.txt) \
  --format='value(vulnerability.effectiveSeverity)' | grep -Exq 'CRITICAL|HIGH' && exit 1 || exit 0
gcloud artifacts docker images list europe-west1-docker.pkg.dev/example-ci/apps \
  --show-occurrences --occurrence-filter='kind="VULNERABILITY"'
```

Practices:

- Fail the build on critical findings in CI, and keep automatic scanning for images already stored, because new CVEs appear after the push.
- Route findings to the owners: Pub/Sub notifications from Artifact Analysis, Security Command Center findings, or dashboards.
- Fix by rebuilding on a patched base image (a Pub/Sub trigger on base image updates automates this), then redeploying through the pipeline; for Cloud Run source deployments, automatic base image updates patch OS and runtime layers.
- Prefer minimal base images (distroless or scratch) to reduce the attack surface and the number of findings.

> **Exam trap.** Automatic scanning happens after the push, so on its own it doesn't stop a vulnerable image from being stored and deployed. "Block vulnerable images before they reach the registry" is On-Demand Scanning in the build; "block them at deployment" is Binary Authorization with an attestation that is created only when the scan passes.

<!-- section: supply-chain-security | objectives: 2.4.2 -->
## Software supply chain security: SLSA and Binary Authorization

**SLSA** (Supply-chain Levels for Software Artifacts) is a framework of increasing guarantees about how an artifact was built. Its build track asks for provenance (level 1), provenance generated and signed by a hosted build platform (level 2), and a hardened build platform that resists tampering by the build's own tenants (level 3). **Cloud Build generates SLSA level 3 build provenance** for container images and language packages stored in Artifact Registry when they are pushed through the `images` (or artifacts) fields, never for an image pushed by an explicit `docker push` step; `requestedVerifyOption: VERIFIED` makes the build fail if provenance and attestations can't be generated.

**Binary Authorization** enforces, at deploy time on GKE and Cloud Run, that images satisfy a policy:

- **Attestors** verify signed attestations. Cloud Build automatically creates the `built-by-cloud-build` attestor and attests the images it builds (a build that specifies a location, such as a regional or private pool build, gets the attestation only with `requestedVerifyOption: VERIFIED`); custom attestors (keys in Cloud KMS) represent other checks such as "scan passed" or "QA approved".
- **Rules**: a default rule plus specific rules per GKE cluster (or per Kubernetes service account or namespace), each with an evaluation mode (always allow, always deny, require attestations) and an enforcement mode.
- **Dry run** (`DRYRUN_AUDIT_LOG_ONLY`) logs violations without blocking, to roll out a policy safely; `ENFORCED_BLOCK_AND_AUDIT_LOG` blocks.
- **Exempt images** by path pattern (for example Google-maintained system images); **break-glass** deploys bypass the policy in an emergency and are recorded in Cloud Audit Logs for review.
- On Cloud Run, enforcement is set per service or job (`--binary-authorization=default`); Google recommends an organization policy that requires it.
- Continuous validation (checking running Pods against check-based policies) is Preview; the enforcement at deploy time is the mechanism to rely on.

```yaml
globalPolicyEvaluationMode: ENABLE
defaultAdmissionRule:
  evaluationMode: ALWAYS_DENY
  enforcementMode: ENFORCED_BLOCK_AND_AUDIT_LOG
clusterAdmissionRules:
  europe-west1.prod-eu-1:
    evaluationMode: REQUIRE_ATTESTATION
    enforcementMode: ENFORCED_BLOCK_AND_AUDIT_LOG
    requireAttestationsBy:
    - projects/example-prod/attestors/built-by-cloud-build
    - projects/example-prod/attestors/vuln-scan-passed
  europe-west1.staging-eu-1:
    evaluationMode: REQUIRE_ATTESTATION
    enforcementMode: DRYRUN_AUDIT_LOG_ONLY
    requireAttestationsBy:
    - projects/example-prod/attestors/built-by-cloud-build
```

```bash
gcloud container binauthz policy import policy.yaml --project=example-prod
gcloud container clusters update prod-eu-1 --location=europe-west1 \
  --binauthz-evaluation-mode=PROJECT_SINGLETON_POLICY_ENFORCE
gcloud run services update orders --binary-authorization=default --region=europe-west1
```

The end-to-end chain: source in a protected repository with reviews, build in Cloud Build with provenance, scan, attest when checks pass, store in Artifact Registry, deploy through Cloud Deploy, enforce with Binary Authorization, audit with Cloud Audit Logs.

| Requirement | Answer |
| --- | --- |
| Only images built by the company's pipeline may run in production | Binary Authorization requiring the `built-by-cloud-build` attestor, enforced on the prod clusters and Cloud Run services |
| Images must also have passed a vulnerability check | Custom attestor; the build step attests only when the scan passes |
| Introduce the policy without breaking existing workloads | Dry run mode first, review the audit logs, then enforce |
| Prove how an artifact was built | SLSA build provenance from Cloud Build in Artifact Registry |
| Emergency fix must deploy while the attestor service is down | Break-glass, reviewed afterwards in audit logs |

> **Exam trap.** Provenance describes how an image was built; it doesn't block anything. Blocking at deployment requires a Binary Authorization policy in enforced mode on the runtime (GKE cluster or Cloud Run service).

<!-- section: iam-by-environment | objectives: 2.4.3 -->
## IAM policies based on environment

The environment boundary should be an IAM boundary.

- **Separate projects per environment** under environment folders (`dev`, `staging`, `prod`); grant roles at the folder for groups, so a new project inherits the right access. Organization policies (for example disabling service account key creation, restricting locations) are set per folder too.
- **Humans**: broad roles in dev (Cloud Run Developer, Kubernetes Engine Developer), read-only in prod (Viewer, Logs Viewer, Monitoring Viewer); production changes only through the pipeline; emergency elevated access granted temporarily with Privileged Access Manager (time-bound, approved, audited) or IAM Conditions with an expiry.
- **Pipelines**: a separate service account per environment. In Cloud Deploy, each target's `executionConfigs` names the service account used to render and deploy, so the dev target's identity has no rights in prod. Each Cloud Build trigger runs as its own service account.
- **Deploying as another identity**: to deploy a Cloud Run service or attach a service account to a workload, the deployer needs Service Account User (`roles/iam.serviceAccountUser`) on that runtime service account; grant it on that service account only, not on the project.
- **Approvals** separated from authorship: Cloud Deploy Approver for the release managers on the prod pipeline; developers keep Cloud Deploy Releaser to create releases.
- **External CI** (GitHub Actions, GitLab CI) uses **Workload Identity Federation** with attribute conditions (repository, branch, environment claim) so only the protected `main` branch of one repository can impersonate the production deployer.
- **Runtime identities**: each workload runs as its own service account in its environment's project (Workload Identity Federation for GKE on clusters).

```bash
gcloud iam service-accounts add-iam-policy-binding deploy-prod@example-ci.iam.gserviceaccount.com \
  --role=roles/iam.workloadIdentityUser \
  --member="principalSet://iam.googleapis.com/projects/123456789/locations/global/workloadIdentityPools/github/attribute.repository/example-org/orders"
gcloud iam workload-identity-pools providers create-oidc github-provider --location=global \
  --workload-identity-pool=github --issuer-uri=https://token.actions.githubusercontent.com \
  --attribute-mapping=google.subject=assertion.sub,attribute.repository=assertion.repository,attribute.ref=assertion.ref \
  --attribute-condition="assertion.repository=='example-org/orders' && assertion.ref=='refs/heads/main'"
```

| Requirement | Answer |
| --- | --- |
| The dev pipeline must not be able to deploy to production even if misconfigured | Separate execution service accounts per Cloud Deploy target, prod account has no role in dev and vice versa |
| GitHub Actions deploys to prod only from `main` | WIF provider with an attribute condition on repository and ref |
| Engineers need temporary write access to prod during incidents | Privileged Access Manager entitlement with approval and time limit |
| New projects in the prod folder automatically get the right access | Role bindings on the prod folder for groups |
| A pipeline deploys a Cloud Run service that runs as `orders-run` | Service Account User on `orders-run` for the deployer, not on the project |

> **Exam trap.** One "CI service account" with Editor on every project is the most common wrong answer: a compromised dev build could change production. Least privilege per environment means one identity per pipeline stage, with roles granted only on that environment's resources.

<!-- section: key-points -->
## Key points

- Audit by digest and commit: Cloud Build records and provenance, Artifact Registry versions, Cloud Deploy releases and rollouts with approvers, Cloud Audit Logs centralized by aggregated sinks; Data Access logs are off by default.
- Strategies: rolling (little capacity), blue/green (instant rollback, double capacity), canary and traffic splitting (real traffic, per-version metrics), feature flags (release without deploying).
- Cloud Deploy canary phases advanced manually or by automation; rollback redeploys the last successful release.
- Success metrics defined in advance: per-version SLIs, business telemetry, ML offline and online metrics; automated verification.
- Artifact Analysis: automatic and continuous scanning after push (30-day window), On-Demand Scanning to gate builds before push.
- SLSA level 3 provenance from Cloud Build; Binary Authorization with `built-by-cloud-build` and custom attestors, per-cluster rules, dry run, break-glass; continuous validation is Preview.
- IAM per environment: folders and projects per environment, read-only humans in prod, separate execution service accounts per target, Service Account User on the runtime account only, WIF with attribute conditions, Privileged Access Manager for temporary elevation.
