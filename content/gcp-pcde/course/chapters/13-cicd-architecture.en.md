The CI/CD stack the exam expects on Google Cloud has a clear division of labor: a Git provider holds the code and configuration, **Cloud Build** tests and builds once, **Artifact Registry** stores the immutable artifact, **Cloud Deploy** renders and promotes it through targets with Skaffold and Kustomize, and GitOps tools keep clusters in the declared state. Questions ask which component owns a responsibility, how to configure it, how to connect third-party tools such as GitHub Actions, Argo CD or Flux, and how to keep the whole chain secure.

<!-- section: reference-architecture | objectives: 1.3.1, 1.3.2 -->
## The reference CI/CD architecture

| Stage | Google Cloud service | Responsibility |
| --- | --- | --- |
| Source | GitHub, GitLab, Bitbucket (through repository connections), Secure Source Manager | Application code, Dockerfiles, Kubernetes manifests, `skaffold.yaml`, Terraform |
| Continuous integration | Cloud Build | Test, scan, build once, push with provenance, create the release |
| Artifact storage | Artifact Registry | Immutable images, Helm charts and packages, close to the runtime |
| Continuous delivery | Cloud Deploy | Render manifests once per target, promote, approve, canary, verify, roll back |
| Runtime | GKE, GKE attached clusters, Cloud Run, custom targets | Run what was promoted |

Hybrid and multicloud: Cloud Deploy deploys to **GKE attached clusters** (for example EKS or AKS clusters registered in a fleet, reached through the Connect gateway), and **custom targets** run your own container to deploy to anything else. Cloud Build **private pools** run builds inside a peered VPC to reach on-premises or private resources.

> **Exam trap.** Rebuilding the image in each environment means production runs something that was never tested. Build once, push to Artifact Registry, promote the same digest; only configuration (Skaffold profiles, Kustomize overlays, deploy parameters) changes between targets.

<!-- section: cloud-build-ci | objectives: 1.3.1 -->
## Continuous integration with Cloud Build

A build is a sequence of steps, each running in a container with the shared `/workspace`. **Triggers** start builds on a push to a branch or tag, on a pull request, from Pub/Sub, a webhook or manually. Repositories connect through **repository connections** (GitHub, GitHub Enterprise, GitLab, GitLab Enterprise, Bitbucket). Cloud Source Repositories is not available to new customers.

```yaml
steps:
- id: test
  name: golang:1.23
  entrypoint: bash
  args: ['-c', 'go vet ./... && go test ./...']
- id: build
  name: gcr.io/cloud-builders/docker
  args: ['build', '-t', '${_REPO}/orders:$SHORT_SHA', '.']
images: ['${_REPO}/orders:$SHORT_SHA']
substitutions:
  _REPO: europe-west1-docker.pkg.dev/cicd-prod/apps
serviceAccount: projects/cicd-prod/serviceAccounts/build-runner@cicd-prod.iam.gserviceaccount.com
options:
  logging: CLOUD_LOGGING_ONLY
  requestedVerifyOption: VERIFIED
```

Design choices:

| Requirement | Cloud Build feature |
| --- | --- |
| Builds must reach a private package mirror or a private GKE control plane | **Private pool** in a peered VPC (optionally without public egress) |
| Build only on changes to one service in a monorepo | Trigger `--included-files` / `--ignored-files` (push to a branch or push new tag events only, not pull requests) |
| External contributors' pull requests must not run builds automatically | Pull request trigger with comment control: `COMMENTS_ENABLED_FOR_EXTERNAL_CONTRIBUTORS_ONLY` (console: "Required except for owners and collaborators"), `COMMENTS_ENABLED` ("Required", the gcloud default) or `COMMENTS_DISABLED` ("Not required"); an owner or collaborator comments `/gcbrun` to start the build |
| A human must approve before a sensitive build runs | Trigger with `--require-approval` (Cloud Build Approver role) |
| Faster builds | Larger `machineType`, parallel steps with `waitFor`, cached layers |
| Images listed with provenance | Push through `images`, not a `docker push` step (Cloud Build can't generate provenance for an explicit push) |

```bash
gcloud builds triggers create github --name=orders-main --region=europe-west1 \
  --repository=projects/cicd-prod/locations/europe-west1/connections/github/repositories/orders \
  --branch-pattern='^main$' --build-config=cloudbuild.yaml \
  --included-files='services/orders/**' \
  --service-account=projects/cicd-prod/serviceAccounts/build-runner@cicd-prod.iam.gserviceaccount.com
```

<!-- section: cloud-deploy | objectives: 1.3.2 -->
## Continuous delivery with Cloud Deploy, Skaffold and Kustomize

Cloud Deploy concepts:

| Concept | Meaning |
| --- | --- |
| Delivery pipeline | Ordered progression of targets (`serialPipeline.stages`), with a strategy per stage |
| Target | Where to deploy: a GKE cluster, an attached cluster, a Cloud Run location, a custom target, or several at once (multi-target) |
| Release | Immutable: references the images and the rendered manifests for every target, created from source once |
| Rollout | Deployment of a release to one target, in phases (for example canary 25 %, then stable) |
| Execution environment | Cloud Build workers and the service account that render, deploy and verify (default: Compute Engine default service account) |

**Skaffold** is how Cloud Deploy renders and deploys: on release creation, Cloud Build runs `skaffold render` for each target; on rollout, `skaffold apply` applies the rendered manifests. Skaffold is included in Cloud Deploy, you don't install it. Cloud Deploy needs only a Skaffold configuration that identifies the manifests; `gcloud deploy releases create --from-k8s-manifest` or `--from-run-manifest` can generate one. Cloud Deploy doesn't build images: the images are passed with `--images`.

**Kustomize** (or Helm, or kpt) is the renderer. Keep a base and one overlay per environment, and bind a **Skaffold profile** to each pipeline stage:

```yaml
apiVersion: skaffold/v4beta7
kind: Config
manifests:
  kustomize:
    paths: ["k8s/overlays/dev"]
profiles:
- name: staging
  manifests:
    kustomize:
      paths: ["k8s/overlays/staging"]
- name: prod
  manifests:
    kustomize:
      paths: ["k8s/overlays/prod"]
deploy:
  kubectl: {}
```

```yaml
apiVersion: deploy.cloud.google.com/v1
kind: DeliveryPipeline
metadata:
  name: orders
serialPipeline:
  stages:
  - targetId: staging
    profiles: [staging]
  - targetId: prod
    profiles: [prod]
    strategy:
      canary:
        runtimeConfig:
          kubernetes:
            gatewayServiceMesh:
              httpRoute: orders-route
              service: orders
              deployment: orders
        canaryDeployment:
          percentages: [25]
          verify: true
---
apiVersion: deploy.cloud.google.com/v1
kind: Target
metadata:
  name: prod
requireApproval: true
gke:
  cluster: projects/payments-prod/locations/europe-west1/clusters/prod
executionConfigs:
- usages: [RENDER, DEPLOY, VERIFY]
  serviceAccount: deployer-prod@cicd-prod.iam.gserviceaccount.com
```

```bash
gcloud deploy apply --file=clouddeploy.yaml --region=europe-west1
gcloud deploy releases promote --release=rel-4f2a9c1 --delivery-pipeline=orders --region=europe-west1
gcloud deploy targets rollback prod --delivery-pipeline=orders --region=europe-west1
```

| Requirement | Cloud Deploy answer |
| --- | --- |
| Sign-off before production | `requireApproval: true`; approvers hold `roles/clouddeploy.approver` |
| Different replicas or config per environment, same image | Skaffold profile per stage with a Kustomize overlay, or deploy parameters |
| Smoke tests after deployment | `verify: true` with a `verify` stanza in `skaffold.yaml` |
| Database migration before deploy | Predeploy and postdeploy hooks |
| Promote automatically after success, advance canary phases, retry then roll back | Automations: `promoteReleaseRule`, `advanceRolloutRule`, `repairRolloutRule` |
| No production rollouts during a freeze window | Deploy policy with rollout restrictions |
| Return to the last good version now | `gcloud deploy targets rollback`: a new rollout of the last successful release |

> **Exam trap.** A rollback doesn't build or render anything: it redeploys a release that already exists. Creating a new release from an older commit is slower and rebuilds what was already validated. Each canary percentage becomes a phase (`canary-25`, then `stable` at 100 %).

The Cloud Deploy documentation warns that Skaffold will be removed from gcloud CLI releases after January 15, 2027, and that the Skaffold GitHub repository will be archived on January 29, 2027.

<!-- section: artifact-registry | objectives: 1.3.3 -->
## Artifact Registry configuration

A repository has a **format** (Docker, Maven, npm, Python, Go, Apt, Yum and others), a **location** (region or multi-region, fixed at creation) and a **mode**:

| Mode | Use |
| --- | --- |
| Standard | Your own artifacts |
| Remote | Caching proxy for Docker Hub, Maven Central, PyPI or npm; credentials for private upstreams from Secret Manager |
| Virtual | One endpoint over several standard and remote repositories, by priority (an upstream policy file) |

```bash
gcloud artifacts repositories create apps --repository-format=docker \
  --location=europe-west1 --immutable-tags \
  --kms-key=projects/kms-prod/locations/europe-west1/keyRings/ar/cryptoKeys/apps
gcloud artifacts repositories create dockerhub --repository-format=docker \
  --location=europe-west1 --mode=remote-repository --remote-docker-repo=DOCKER-HUB
gcloud artifacts repositories set-cleanup-policies apps --location=europe-west1 \
  --policy=cleanup.json --dry-run
```

```json
[
  {"name": "delete-untagged", "action": {"type": "Delete"},
   "condition": {"tagState": "untagged", "olderThan": "14d"}},
  {"name": "keep-last-20", "action": {"type": "Keep"},
   "mostRecentVersions": {"keepCount": 20}}
]
```

Configuration points the exam tests:

- **IAM on the repository**: Artifact Registry Writer for the build service account, Reader for runtime identities (GKE nodes or workloads, Cloud Run service agent) even in other projects, Repository Administrator for the platform team.
- **Immutable tags** stop a tag from moving; deploy by **digest** to be certain. **Cleanup policies** (Keep wins over Delete; test with dry run) control storage cost.
- **CMEK** is chosen at creation. **Vulnerability scanning** with Artifact Analysis can be allowed or disabled per repository.
- Put repositories in the same region as the runtime to cut latency and egress, and inside the VPC Service Controls perimeter for regulated projects.

> **Exam trap.** Remote repositories are the answer to "builds must keep working when the upstream registry is slow, unavailable or limits our pulls" and "only approved upstream sources": builds pull from the cache in your project, and an artifact already cached is served without reaching the upstream again.

<!-- section: third-party-tooling | objectives: 1.3.4 -->
## Widely used third-party tooling

**Git practices.** Trunk-based development with short-lived branches, pull requests with required checks (Cloud Build or another CI as a status check), protected `main`, and everything in Git: application, `skaffold.yaml`, manifests, Terraform. A Git tag or commit SHA identifies each release.

**External CI.** GitHub Actions, GitLab CI or Jenkins can drive Google Cloud with **Workload Identity Federation** (an OIDC provider restricted by attribute condition to your organization or repository), never with a downloaded key. A common split is external CI for tests and builds, Cloud Deploy for delivery.

**GitOps** declares the desired state in Git and lets an agent in the cluster pull and reconcile it:

| Tool | Model | What to remember |
| --- | --- | --- |
| Argo CD | Pull, CNCF | `Application` objects point at a repo path; automated sync with prune and self-heal; ApplicationSet for many clusters; UI for diff and sync status |
| Flux | Pull, CNCF | `GitRepository` (or OCI, Helm) sources and `Kustomization` or `HelmRelease` objects; image automation can update tags in Git |
| Config Sync | Pull, Google-managed | `RootSync` and `RepoSync` from Git, OCI or Helm; enabled across a GKE fleet |
| kpt | Package and function toolchain | `kpt pkg get` and `update` for upstream packages, `kpt fn render` for KRM functions, `kpt live apply`; a renderer that Skaffold and Cloud Deploy can use |

```yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: orders-prod
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/example-org/orders-config
    targetRevision: main
    path: overlays/prod
  destination:
    server: https://kubernetes.default.svc
    namespace: orders
  syncPolicy:
    automated:
      prune: true
      selfHeal: true
```

> **Exam tip.** Push-based delivery (Cloud Build or a CI job runs `kubectl apply`) needs cluster credentials in the pipeline. Pull-based GitOps keeps credentials inside the cluster and corrects drift automatically, which is why "detect and revert manual changes in the cluster" points to Config Sync, Argo CD or Flux.

<!-- section: cicd-security | objectives: 1.3.5 -->
## Security of CI/CD tooling

The pipeline can change production, so it is a primary target.

**Identities.** Since May–June 2024, new projects run Cloud Build with the **Compute Engine default service account** by default; existing projects keep the **legacy Cloud Build service account**, which holds the broad Cloud Build Service Account role. Google presents a **user-specified service account** for manual and triggered builds as the most secure option; triggers require one unless the project default is the legacy account. Submitting a build that runs as another service account needs `iam.serviceAccounts.actAs` on it. Organization policies `cloudbuild.useBuildServiceAccount` and `cloudbuild.useComputeServiceAccount` control which defaults are allowed.

| Identity | Least-privilege roles |
| --- | --- |
| Build service account | Artifact Registry Writer on the repository, Logs Writer, Cloud Deploy Releaser plus Service Account User on the execution service account |
| Cloud Deploy execution service account (per environment) | Cloud Deploy Runner (`roles/clouddeploy.jobRunner`) in the Cloud Deploy project, plus Kubernetes Engine Developer on the target cluster or Cloud Run Developer and Service Account User on the runtime account |
| Humans | Releaser in dev, Approver for production, Viewer elsewhere; no direct production deploy rights |

**Controls along the chain.**

| Risk | Control |
| --- | --- |
| Long-lived credentials in CI | Workload Identity Federation, impersonation |
| Secrets in repositories or build logs | Secret Manager through `availableSecrets` and `secretEnv` |
| Untrusted pull requests running code with the build identity | Comment control, approval on triggers, separate trigger and service account for pull requests |
| Builds exfiltrating data or reaching the internet | Private pools without public egress, VPC Service Controls perimeter |
| Vulnerable or tampered images | Artifact Analysis scanning, SLSA build provenance from Cloud Build, Binary Authorization requiring the `built-by-cloud-build` attestation |
| Unreviewed production changes | Protected branches, required reviews, Cloud Deploy approvals and deploy policies |
| Who changed what | Cloud Audit Logs for Cloud Build, Cloud Deploy and Artifact Registry; build and rollout history |

> **Exam trap.** Granting the build service account Owner or Editor "so the pipeline never fails" is the classic wrong answer. So is one service account for every environment: a compromised dev pipeline then reaches production.

<!-- section: key-points -->
## Key points

- Git for source, Cloud Build for CI, Artifact Registry for artifacts, Cloud Deploy for delivery; build once and promote the same digest.
- Cloud Build: repository connections, trigger filters, comment control, approvals, private pools, push through `images` for provenance.
- Cloud Deploy: pipelines, targets, immutable releases, rollouts; Skaffold renders and applies; Kustomize overlays bound by profiles per stage; approvals, canary with verification, automations, deploy policies, rollback to the last successful release.
- Artifact Registry: format, location and CMEK fixed at creation; standard, remote and virtual modes; repository-level IAM; immutable tags; cleanup policies with dry run; per-repository scanning.
- GitOps pull model (Argo CD, Flux, Config Sync) keeps credentials in the cluster and reverts drift; kpt manages KRM packages.
- Dedicated least-privilege service accounts per stage and environment, no keys, secrets from Secret Manager, provenance and Binary Authorization.
