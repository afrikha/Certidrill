A pipeline turns a commit into a tested, stored, traceable artifact and moves that artifact through environments with the right gates. On Google Cloud the usual pieces are Cloud Build for continuous integration, Artifact Registry for artifacts, Cloud Deploy for delivery to GKE, Cloud Run and attached clusters, and Infrastructure Manager or Terraform for infrastructure changes. The exam gives a team's current process and a constraint (no manual steps, approval before production, deploy to EKS, rebuild only what changed) and asks which trigger, repository setting, target type or approval mechanism to use.

<!-- section: app-infra-cicd | objectives: 2.1.1 -->
## CI/CD of applications and infrastructure

**Applications.** The reference flow separates integration from delivery:

1. A pull request trigger runs Cloud Build: lint, unit tests, build, vulnerability scan; results are reported back to the pull request as a check.
2. A merge to `main` builds the image once, pushes it to Artifact Registry through the `images` field (so it gets provenance), and creates a **Cloud Deploy release** that references the image by digest.
3. Cloud Deploy promotes that release through targets (dev, staging, prod) with verification, approvals and canary phases.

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
  _REPO: europe-west1-docker.pkg.dev/example-ci/apps
serviceAccount: projects/example-ci/serviceAccounts/ci-builder@example-ci.iam.gserviceaccount.com
options:
  logging: CLOUD_LOGGING_ONLY
  requestedVerifyOption: VERIFIED
```

Cloud Build stores the images listed in `images` in Artifact Registry after the build steps complete, records them with their digests in the build results and generates their SLSA provenance; with `requestedVerifyOption: VERIFIED` the build succeeds only if provenance is generated. Cloud Build **can't generate provenance for an image pushed by an explicit `docker push` step**, so don't add one. Because the push happens at the end of the build, create the Cloud Deploy release once the image is stored (from a following stage or a second build), and make it point at the exact artifact that passed the tests, ideally by digest.

**Infrastructure.** Treat Terraform like application code:

| Stage | Action |
| --- | --- |
| Pull request | `terraform fmt -check`, `validate`, policy checks, then `terraform plan` posted for review |
| Merge to the environment branch or directory | `terraform apply` of the reviewed plan by the pipeline's service account |
| State | Remote state in a Cloud Storage bucket with versioning and locking, one state per environment |
| Drift | Scheduled `plan` that alerts on differences |

**Infrastructure Manager** is the managed service that runs Terraform for you: it stores state, runs plans as previews and applies deployments with a service account you supply, from a Git repository or a Cloud Storage source.

```bash
gcloud infra-manager previews create projects/example-ops/locations/europe-west1/previews/net-pr-42 \
  --service-account=projects/example-ops/serviceAccounts/infra-deployer@example-ops.iam.gserviceaccount.com \
  --git-source-repo=https://github.com/example-org/infra --git-source-directory=envs/prod/network \
  --git-source-ref=pr-42
gcloud infra-manager deployments apply projects/example-ops/locations/europe-west1/deployments/prod-network \
  --service-account=projects/example-ops/serviceAccounts/infra-deployer@example-ops.iam.gserviceaccount.com \
  --git-source-repo=https://github.com/example-org/infra --git-source-directory=envs/prod/network \
  --git-source-ref=main
```

Cloud Deployment Manager reached end of support on March 31, 2026; migrate its configurations to Terraform and Infrastructure Manager. Kubernetes resources can also describe Google Cloud infrastructure through **Config Connector**, which is reconciled by GitOps like any other manifest.

> **Exam trap.** One Cloud Build trigger per environment that rebuilds the image each time looks simple but breaks "build once, deploy many" and gives no promotion history, approvals or rollback. Build once in Cloud Build; promote with Cloud Deploy.

<!-- section: artifact-registry | objectives: 2.1.2 -->
## Artifact management with Artifact Registry

Artifact Registry stores container images, Helm charts (OCI) and language packages (Maven, npm, Python, Go, apt, yum and others). Each **repository** has a format, a location (region or multi-region) and a mode.

| Mode | Purpose |
| --- | --- |
| Standard | Your own artifacts |
| Remote | Caching proxy of an upstream (Docker Hub, Maven Central, PyPI, npm): resilience to upstream outages and rate limits, one controlled entry point for public dependencies |
| Virtual | One endpoint over several standard and remote repositories, with priorities, so builds use a single URL |

Image path: `LOCATION-docker.pkg.dev/PROJECT/REPOSITORY/IMAGE:TAG` or `@sha256:DIGEST`. Container Registry is shut down; images live in Artifact Registry.

Settings a DevOps engineer is expected to choose:

- **Location** next to the build and the runtime (pull latency and egress cost) and compatible with data residency rules.
- **Immutable tags**: a tag can't be moved to a different image, so `1.4.0` always means the same artifact. Deploy by digest for complete certainty.
- **Cleanup policies**: delete versions by age or tag state and keep the most recent N or those with given tag prefixes; run a dry run first.
- **Vulnerability scanning**: enabling the Artifact Analysis API makes Artifact Analysis scan images pushed to Docker repositories automatically.
- **CMEK** for repositories that must be encrypted with customer-managed Cloud KMS keys.
- **IAM at repository level**: Artifact Registry Writer for the build service account, Reader for runtime identities (GKE nodes or workloads, Cloud Run service agents, other projects), Repository Administrator for the platform team.
- **Pub/Sub notifications**: Artifact Registry publishes image changes to a topic named `gcr` in the project, which can start downstream automation.

```bash
gcloud artifacts repositories create apps --repository-format=docker --location=europe-west1 \
  --immutable-tags --description="Application images"
gcloud artifacts repositories set-cleanup-policies apps --location=europe-west1 \
  --policy=cleanup.json --dry-run
gcloud artifacts repositories add-iam-policy-binding apps --location=europe-west1 \
  --member=serviceAccount:ci-builder@example-ci.iam.gserviceaccount.com \
  --role=roles/artifactregistry.writer
```

```json
[
  { "name": "delete-old-untagged", "action": { "type": "Delete" },
    "condition": { "tagState": "untagged", "olderThan": "30d" } },
  { "name": "keep-recent-releases", "action": { "type": "Keep" },
    "mostRecentVersions": { "packageNamePrefixes": ["orders"], "keepCount": 20 } }
]
```

| Requirement | Answer |
| --- | --- |
| Builds fail when Docker Hub rate-limits pulls | Remote repository for Docker Hub, builds pull through it |
| A tag in production was overwritten by a later build | Immutable tags on the repository, deploy by digest |
| Storage cost grows with every CI build | Cleanup policies (tested with dry run) |
| Cloud Run in project B can't pull from the repository in project A | Artifact Registry Reader on the repository for project B's runtime identity |

> **Exam trap.** A single shared project-level Writer role "for all CI systems" lets any pipeline overwrite any team's images. Grant Writer on the specific repository to the specific build service account.

<!-- section: hybrid-multicloud | objectives: 2.1.3 -->
## Deployment to hybrid and multicloud environments

Cloud Deploy target types:

| Target | Runtime | Notes |
| --- | --- | --- |
| `gke` | GKE cluster | Private clusters through a private endpoint and a Cloud Build private pool as worker pool |
| `anthosCluster` | GKE attached cluster (AWS, Azure, on-premises) registered in a fleet | Reached through **Connect gateway**; `membership: projects/PROJECT/locations/global/memberships/NAME` |
| `run` | Cloud Run service or job | |
| `multiTarget` | Several child targets deployed in parallel | For example one cluster per region |
| Custom target | Anything a container can deploy to (another cloud's service, a platform API) | Custom target type defines render and deploy actions |

```yaml
apiVersion: deploy.cloud.google.com/v1
kind: Target
metadata:
  name: aws-prod
description: EKS production cluster attached to the fleet
anthosCluster:
  membership: projects/example-fleet-host/locations/global/memberships/eks-prod
requireApproval: true
executionConfigs:
- usages: [RENDER, DEPLOY]
  serviceAccount: deploy-prod@example-ci.iam.gserviceaccount.com
```

Requirements for an attached cluster target: the cluster is registered in a fleet with Connect gateway set up for the Cloud Deploy **execution service account**, that service account has the Connect gateway permissions and Kubernetes RBAC on the cluster, and the cluster can pull the image (an imagePullSecret may be needed on clusters outside Google Cloud to pull from Artifact Registry). The cluster doesn't need to be in the delivery pipeline's project.

**Pull-based alternative.** With **Config Sync**, Argo CD or Flux, each cluster pulls its desired state from Git or an OCI artifact; the pipeline only updates the repository. Pull-based GitOps needs no inbound access to the cluster, which suits clusters behind firewalls, and drift is reverted continuously.

**Builds that need private access.** The default Cloud Build pool can't reach private networks. A **private pool** runs builds on workers peered to your VPC, so steps reach a private GKE control plane, an on-premises package mirror through Cloud VPN or Interconnect, or private endpoints.

| Requirement | Answer |
| --- | --- |
| Same promotion pipeline for GKE in Google Cloud and EKS in AWS | Fleet membership for EKS (attached cluster) plus Cloud Deploy `anthosCluster` target |
| Deploy to an on-premises cluster with no inbound connectivity allowed | Pull-based GitOps (Config Sync or Argo CD) or Connect gateway (agent initiates the outbound connection) |
| Build steps must reach an artifact server in the data center | Cloud Build private pool with hybrid connectivity |
| Deploy the same release to three regional clusters at once | `multiTarget` (parallel deployment) |

> **Exam trap.** Storing a long-lived kubeconfig or cloud access key in the pipeline to reach an external cluster is the wrong answer when Connect gateway and Workload Identity Federation can provide short-lived, IAM-governed access.

<!-- section: pipeline-triggers | objectives: 2.1.4 -->
## CI/CD pipeline triggers

Cloud Build triggers start builds from events:

| Trigger event | Typical use |
| --- | --- |
| Push to a branch (regex) | Build and test on every commit; release builds from `main` |
| Push of a tag (regex) | Release builds from `v*` tags |
| Pull request (GitHub, GitHub Enterprise, GitLab, Bitbucket) | Presubmit checks; comment control decides whether a collaborator must comment `/gcbrun` first |
| Manual | On-demand jobs, run with chosen substitutions |
| Pub/Sub message | Rebuild when a base image changes (Artifact Registry `gcr` topic), react to other systems |
| Webhook | Events from systems without a native connection |
| Schedule | A manual trigger invoked by Cloud Scheduler for nightly or weekly builds |

Refinements:

- **Included and ignored files** filters run a trigger only when matching paths change: a monorepo gets one trigger per service (`--included-files=services/orders/**`). They exist only for "Push to a branch" and "Push new tag" events, not for pull request triggers.
- **Substitutions** pass values into the build (built-in `$BRANCH_NAME`, `$SHORT_SHA`, `$TAG_NAME`, pull request `$_PR_NUMBER`, user-defined `_ENV`).
- **Service account per trigger**: each trigger runs as a dedicated, least-privilege service account. A build with a user-specified service account must store its logs in Cloud Logging only (`options.logging: CLOUD_LOGGING_ONLY`) or in a user-created Cloud Storage bucket, not in the Google-owned default bucket.
- **Regional triggers and repository connections** (2nd generation) link GitHub, GitLab or Bitbucket repositories through a connection in a region.

```bash
gcloud builds triggers create github --name=orders-main --region=europe-west1 \
  --repository=projects/example-ci/locations/europe-west1/connections/github/repositories/shop \
  --branch-pattern='^main$' --build-config=services/orders/cloudbuild.yaml \
  --included-files='services/orders/**' \
  --service-account=projects/example-ci/serviceAccounts/ci-builder@example-ci.iam.gserviceaccount.com
```

**Delivery-side triggers.** Cloud Deploy **automations** react to rollout events: `promoteReleaseRule` promotes automatically after success in the previous target (optionally after a wait), `timedPromoteReleaseRule` promotes on a schedule, `advanceRolloutRule` advances canary phases, `repairRolloutRule` retries or rolls back failed rollouts. External CI (GitHub Actions, GitLab CI) can create Cloud Deploy releases too, authenticating with Workload Identity Federation instead of keys.

| Requirement | Answer |
| --- | --- |
| Only rebuild the service whose folder changed | Included files filter on each trigger |
| Rebuild every image when the shared base image is updated | Pub/Sub trigger on the `gcr` topic, filtered on the base image |
| External contributors' pull requests must not run builds automatically | Pull request trigger with comment control requiring a collaborator comment |
| Promote to staging automatically after dev succeeds | Cloud Deploy `promoteReleaseRule` |

> **Exam tip.** Path filters decide *whether* a trigger fires; substitutions decide *what* the build does. A stem about "unnecessary builds" in a monorepo is answered with included or ignored files.

<!-- section: approval-flows | objectives: 2.1.5 -->
## Configuring deployment processes and approval flows

Two places can hold a gate:

| Gate | Mechanism | Who approves |
| --- | --- | --- |
| Before a **build** runs | Trigger option "approval required" (`approvalConfig.approvalRequired`); the build waits in a pending state | Users with Cloud Build Approver (`roles/cloudbuild.builds.approver`), with `gcloud builds approve` or the console |
| Before a **rollout** to a target | `requireApproval: true` on the Cloud Deploy target | Users with Cloud Deploy Approver (`roles/clouddeploy.approver`), with `gcloud deploy rollouts approve` |

```bash
gcloud deploy rollouts approve rel-4f2a9c1-to-prod-0001 --delivery-pipeline=orders \
  --release=rel-4f2a9c1 --region=europe-west1
gcloud deploy rollouts reject rel-4f2a9c1-to-prod-0001 --delivery-pipeline=orders \
  --release=rel-4f2a9c1 --region=europe-west1
```

**Integration with change management.** Cloud Deploy publishes notifications to Pub/Sub topics that you create: `clouddeploy-approvals` (rollouts awaiting or given approval or rejection), `clouddeploy-operations` (render and deploy start, success, failure), `clouddeploy-resources` (create, update, delete of pipelines, targets, releases, rollouts), and `clouddeploy-advances` (canary phase progression). A subscriber opens a ticket in the ITSM tool, posts to chat, and a ticketing system with Approver rights can approve through the API once the change is approved there.

A complete deployment process usually combines:

- **Verification**: a `verify` job runs a test container after each deployment (and each canary phase); failure marks the rollout failed.
- **Deploy hooks**: `predeploy` and `postdeploy` actions (for example database migrations before deploying).
- **Canary phases** with manual or automatic advance.
- **Deploy policies** that restrict rollouts in a time window (for example a freeze during a holiday peak) on chosen pipelines and targets.
- **Separation of duties**: developers create releases, a different group approves production, and only the pipeline's execution service account can deploy. Without an explicit `executionConfigs` service account, a target uses the Compute Engine default service account; whoever creates a release or rollout needs `iam.serviceAccounts.actAs` (Service Account User) on the execution service account, which needs Cloud Deploy Runner (`roles/clouddeploy.jobRunner`).

| Requirement | Answer |
| --- | --- |
| Production deployments need a sign-off by the release manager | `requireApproval: true` on the prod target; release manager has Cloud Deploy Approver |
| Approval requests must create tickets in the ITSM tool | Subscriber on the `clouddeploy-approvals` topic |
| Builds from a sensitive trigger may run only after a security lead agrees | Cloud Build trigger with approval required, lead holds Cloud Build Approver |
| No production rollouts during the year-end freeze | Cloud Deploy deploy policy with a restricted time window |
| Smoke tests must pass before the rollout is considered successful | Verification on the target |

> **Exam trap.** Approval on the Cloud Build trigger gates the build, not the deployment to production. When the requirement is "approve before it reaches production" with promotion through environments, the gate is `requireApproval` on the Cloud Deploy target.

<!-- section: key-points -->
## Key points

- Cloud Build for CI (test, build once, push through `images`, provenance), Cloud Deploy for CD (release promoted through targets); never rebuild per environment.
- Infrastructure: plan on pull request, apply on merge, remote state per environment; Infrastructure Manager runs Terraform as a managed service; Deployment Manager is past end of support.
- Artifact Registry: standard, remote and virtual repositories; immutable tags and digests; cleanup policies with dry run; automatic scanning; repository-level Writer and Reader; `gcr` Pub/Sub topic.
- Hybrid and multicloud: `anthosCluster` targets through Connect gateway for attached clusters, `multiTarget` for parallel deployments, custom targets, pull-based GitOps, private pools for private networks.
- Triggers: branch, tag, pull request with comment control, manual, Pub/Sub, webhook, scheduled; included and ignored files; a service account per trigger. Cloud Deploy automations promote, advance and repair.
- Gates: Cloud Build approval (build) vs Cloud Deploy `requireApproval` (rollout); approver roles; Pub/Sub topics for ITSM integration; verification, deploy hooks, deploy policies.
