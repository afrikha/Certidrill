A DevOps team rarely runs one environment: it runs development, staging and production, plus short-lived environments for every pull request, on GKE clusters, Cloud Run services and VMs that all need patches. The exam asks how to create and destroy environments cheaply, keep their configuration and policies consistent, manage dozens of GKE clusters as one fleet, upgrade them without surprises, and isolate code written by AI agents. Expect stems that name a constraint (lowest overhead, no drift, staged upgrades, untrusted code) and options that differ by one product or setting.

<!-- section: ephemeral-environments | objectives: 1.4.1 -->
## Ephemeral environments

An ephemeral environment exists for the life of a change: created when a pull request opens, used for review and automated tests, destroyed when the pull request is merged or closed. It gives every change a production-like place to run without the cost of a permanent environment.

| Platform | Ephemeral environment pattern | Teardown |
| --- | --- | --- |
| Cloud Run | Deploy the commit as a new revision with a tag and no traffic (`--tag=pr-123 --no-traffic`); reviewers use the tag URL | Remove the tag (`gcloud run services update-traffic --remove-tags`) |
| Cloud Run (full isolation) | A separate service per pull request (`orders-pr-123`) in a non-production project | `gcloud run services delete` |
| GKE | One namespace per pull request in a shared non-production cluster, with resource quotas | `kubectl delete namespace` |
| Whole stack (network, database, service) | Terraform root module applied per pull request (Infrastructure Manager deployment or a Terraform workspace) | Destroy the deployment |

```bash
# Preview a pull request on Cloud Run without touching production traffic
gcloud run deploy orders --image=europe-west1-docker.pkg.dev/example-dev/apps/orders:$SHORT_SHA \
  --region=europe-west1 --tag=pr-${_PR_NUMBER} --no-traffic
# Later, when the pull request is closed
gcloud run services update-traffic orders --region=europe-west1 --remove-tags=pr-${_PR_NUMBER}
```

Design rules the exam rewards:

- **Everything as code.** An environment that a pipeline can create must also be destroyable by the pipeline; no hand-made resources.
- **Label every resource** (`env=ephemeral`, `pr=123`, `owner=team-a`) so cost reports and cleanup jobs can find it.
- **Automatic cleanup**: a pipeline step on merge, plus a scheduled job (Cloud Scheduler running a Cloud Run job or a Cloud Build trigger) that deletes anything older than a time-to-live, because closed pull requests are easy to forget.
- **Isolate from production**: ephemeral environments live in a non-production project or folder, with test data and their own service accounts; never production credentials.
- **Cap the cost**: scale-to-zero platforms (Cloud Run, GKE Autopilot billed per Pod) suit environments that sit idle most of the time.

> **Exam trap.** "Create a new GKE cluster for every pull request" is rarely the answer: cluster creation is slow and every cluster adds a cluster management fee. A namespace per pull request in a shared non-production cluster, or a tagged Cloud Run revision, gives isolation at a fraction of the time and cost.

<!-- section: configuration-policy | objectives: 1.4.2 -->
## Managing configuration and policy across environments

The goal is one artifact and one set of manifests promoted through every environment, with only declared, reviewed differences between them.

**Configuration per environment.**

| Need | Mechanism |
| --- | --- |
| Different replicas, resources or URLs per environment, same base manifests | Kustomize base plus overlays (`overlays/dev`, `overlays/prod`), or Helm values files per environment |
| Cloud Deploy renders different manifests per target | Skaffold profiles selected per target, or deploy parameters on the target |
| Application settings (feature switches, endpoints) outside the image | Environment variables, Parameter Manager (GA) or a config file mounted at runtime |
| Secrets per environment | Secret Manager in each environment's project, referenced by name; never in the repository |
| Kubernetes objects identical on many clusters, drift corrected automatically | Config Sync (GitOps) from a Git repository, OCI image or Helm chart |

**Config Sync** is the GKE fleet GitOps feature: a `RootSync` object (cluster-scoped, managed by the platform team) and `RepoSync` objects (namespace-scoped, delegated to application teams) point at a Git repository, an OCI artifact in Artifact Registry or a Helm chart. Config Sync continuously reconciles the cluster to the source, reverts manual changes, and can prevent drift by rejecting conflicting `kubectl` edits at admission. Environments are usually separate directories, branches or Kustomize overlays of one repository.

```yaml
apiVersion: configsync.gke.io/v1beta1
kind: RootSync
metadata:
  name: root-sync
  namespace: config-management-system
spec:
  sourceFormat: unstructured
  sourceType: git
  git:
    repo: https://github.com/example-org/platform-config
    branch: main
    dir: clusters/prod
    auth: none
```

**Policy per environment** is layered:

| Layer | Tool | Example |
| --- | --- | --- |
| Organization, folder, project | Organization Policy Service constraints, inherited down the hierarchy | Production folder: no external IPs on VMs, resource locations limited to EU |
| Who can do what | IAM on the environment's folder or project | Developers are Editors in `dev`, Viewers in `prod` |
| What may be deployed | Binary Authorization policy per project or per cluster | Production requires the `built-by-cloud-build` attestation; dev in dry run |
| What Kubernetes objects are allowed | ValidatingAdmissionPolicy (built into Kubernetes, GKE 1.30 and later) and Pod Security Admission | Reject privileged Pods and images from outside Artifact Registry |

Policy Controller is **deprecated** since November 12, 2026 and reaches end of support on December 31, 2027; GKE 1.39 and later clusters can't run it. Google recommends ValidatingAdmissionPolicy for single-resource checks, Pod Security Admission for Pod security standards, and self-managed open source OPA Gatekeeper only for policies that ValidatingAdmissionPolicy can't express (Gatekeeper isn't supported by Customer Care). Distribute these policies to every cluster with Config Sync.

> **Exam trap.** Rebuilding the container image for each environment so that it embeds that environment's settings breaks "build once, deploy many": production would run an artifact that was never tested. Keep the image identical (deploy by digest) and vary only configuration through overlays, profiles, parameters and secrets.

<!-- section: gke-fleets | objectives: 1.4.3 -->
## Managing GKE clusters across an enterprise with fleets

A **fleet** is a logical group of Kubernetes clusters, registered as **memberships** of a fleet host project, that are managed together. A project hosts exactly one fleet. Members can be GKE clusters in several projects and **GKE attached clusters** (EKS, AKS and other conformant clusters), which is how hybrid and multicloud clusters join the same management plane. Since September 2025 GKE Enterprise features are part of a single GKE offering.

What a fleet gives the operations team:

| Fleet capability | What it does |
| --- | --- |
| Config Sync | Same GitOps configuration and policies on every member cluster |
| Fleet default configuration | Settings applied automatically to clusters as they join the fleet |
| Teams and fleet namespaces (team scopes) | A team gets namespaces and access on the clusters bound to its scope, across the fleet |
| Connect gateway | `kubectl` and Cloud Deploy reach member clusters, including attached clusters, through Google Cloud identity |
| Fleet Workload Identity | Workloads on member clusters call Google APIs without service account keys |
| Cloud Service Mesh | One mesh across member clusters (mTLS, traffic management, service telemetry) |
| Multi-cluster Gateway | One load balancer routing to Services on several clusters |
| Rollout sequencing | Ordered automatic upgrades across groups of clusters |

**Sameness** is the fleet's founding assumption: a namespace, service or identity with the same name on several clusters is treated as the same thing. Put clusters that must not share identity or namespaces (for example production and a third-party sandbox) in different fleets.

```bash
# Register an existing GKE cluster in the fleet of the fleet host project
gcloud container fleet memberships register prod-eu-1 \
  --gke-cluster=europe-west1/prod-eu-1 --enable-workload-identity \
  --project=example-fleet-host
gcloud container fleet memberships list --project=example-fleet-host
# Reach a member cluster through Connect gateway
gcloud container fleet memberships get-credentials prod-eu-1 --project=example-fleet-host
```

| Requirement | Answer |
| --- | --- |
| The same network policies and namespaces on 40 clusters, drift reverted | Config Sync enabled for the fleet, one repository |
| Deploy to an EKS cluster with the same tooling as GKE | Attach it to the fleet as a GKE attached cluster, deploy through Connect gateway |
| Team A must manage only its namespaces on every shared cluster | Fleet team scope with fleet namespaces and role bindings for the team |
| A sandbox cluster must not share workload identity with production | Separate fleet (separate fleet host project) |

> **Exam trap.** Registering clusters in a fleet doesn't copy configuration by itself. Consistency comes from fleet features you enable (Config Sync, fleet default configuration, team scopes), not from membership alone.

<!-- section: serverless-environments | objectives: 1.4.4 -->
## Managing serverless environments

Cloud Run (services, jobs, and Cloud Run functions) has no cluster to manage, so environment management is about projects, revisions, identities and traffic.

- **One project per environment** (`orders-dev`, `orders-staging`, `orders-prod`) under environment folders: separate IAM, quotas, budgets, org policies and audit trails. The same image digest is deployed to each.
- **Revisions are immutable.** Deploying a new image or changing the service's configuration creates a new revision (a change that doesn't touch the revision template, such as a traffic split, doesn't); traffic can be split between revisions by percentage or routed by **tag** (a stable URL per revision). `--no-traffic` deploys a revision without serving it.
- **Declarative service definitions.** Export a service with `gcloud run services describe --format=export` and apply it with `gcloud run services replace service.yaml`, so environment settings are versioned and reviewed.
- **Per-environment identity.** Each environment's service runs as its own service account with only the roles it needs; invocation is controlled with Cloud Run Invoker on the service, and ingress settings (`all`, `internal`, `internal-and-cloud-load-balancing`) limit where requests may come from.
- **Promotion.** Cloud Deploy targets of type Cloud Run promote the same release from dev to production with approvals, canary phases and rollback.

```bash
gcloud run services describe orders --region=europe-west1 --format=export > service.yaml
gcloud run services replace service.yaml --region=europe-west1 --project=orders-prod
gcloud run services update-traffic orders --region=europe-west1 --to-revisions=orders-00042-abc=90,orders-00043-def=10
```

| Requirement | Answer |
| --- | --- |
| Developers can deploy to dev but only the pipeline deploys to prod | Separate projects; developers have Cloud Run Developer on dev only; the prod deployer is the pipeline service account |
| Test a new revision in production with no user traffic | `--no-traffic --tag=candidate`, test the tag URL |
| Return to the previous version immediately | Route 100 % of traffic to the previous revision (no rebuild) |
| Keep environment configuration reviewed and repeatable | Service YAML in Git, applied with `gcloud run services replace` or Cloud Deploy |

> **Exam tip.** A Cloud Run rollback is a traffic change, not a redeployment: the previous revision still exists and takes traffic within seconds.

<!-- section: patching-upgrading | objectives: 1.4.5 -->
## Safe and secure patching and upgrading

**GKE clusters.** Enroll clusters in a **release channel** (Rapid, Regular, Stable, Extended): GKE then upgrades the control plane and nodes automatically to versions qualified for that channel. You control *when* with maintenance policies:

- A **maintenance window** is the recurring time when automatic maintenance may start; work that runs past the window pauses and resumes in the next window. One recurring window per cluster.
- A **maintenance exclusion** blocks upgrades for a period. Up to 20 per cluster.

| Exclusion scope | Blocks | Maximum duration |
| --- | --- | --- |
| No upgrades (default) | All control plane and node upgrades | 90 days (less than 30 days recommended); at most three such exclusions, leaving 48 hours of availability in any 92-day rolling window |
| No minor upgrades | Minor upgrades; patch upgrades continue | Until the minor version's end of support |
| No minor or node upgrades | Minor and node upgrades; control plane patches continue | Until the minor version's end of support |

Exclusions can delay security patches, and Google may override maintenance policies for critical vulnerabilities. Node pool exclusions (one per node pool) require a release channel.

**Node pool upgrade strategies.** **Surge upgrades** (the default) replace nodes a few at a time, controlled by `max-surge-upgrade` (extra nodes created) and `max-unavailable-upgrade` (nodes down at once). **Blue-green upgrades** create a new set of nodes, drain the old ones in batches with soak times, and keep the old nodes until the end so the upgrade can be rolled back quickly, at the cost of temporary double capacity.

```bash
gcloud container clusters update prod-eu-1 --location=europe-west1 --release-channel=stable
gcloud container clusters update prod-eu-1 --location=europe-west1 \
  --maintenance-window-start=2026-12-06T01:00:00Z --maintenance-window-end=2026-12-06T05:00:00Z \
  --maintenance-window-recurrence="FREQ=WEEKLY;BYDAY=SA,SU"
gcloud container node-pools update default-pool --cluster=prod-eu-1 --location=europe-west1 \
  --max-surge-upgrade=1 --max-unavailable-upgrade=0
```

**Rollout sequencing** orders automatic upgrades across groups of clusters so that a version soaks in test before staging and production. Fleet-based sequencing chains up to five fleets (upstream to downstream) with a soak time between them (up to 30 days); the newer approach with **custom stages** uses labels to define stages inside a fleet and adds controls such as pausing a rollout, and Google recommends it for new setups. All clusters must use the same release channel, and maintenance windows and exclusions still apply in each group.

**Applications on GKE** survive node upgrades when they have several replicas, readiness probes, a PodDisruptionBudget, and graceful termination.

**Compute Engine.** Patch VMs with **VM Manager** (patch jobs and scheduled patch deployments with compliance reporting), or follow immutable infrastructure: bake a patched image in the pipeline, create a new instance template, and roll it out with a MIG rolling update (`maxSurge`, `maxUnavailable`, optionally a canary version).

**Cloud Run.** Services deployed from source on a Google Cloud buildpacks base image (`--base-image`) can receive **automatic base image updates**: Google patches the OS and language runtime layers without a rebuild, a redeployment or a new revision. They are on by default for functions; compiled languages may still need a rebuild for language-level fixes, and custom base images aren't supported. Other images must be rebuilt and redeployed when Artifact Analysis reports a vulnerability.

```bash
gcloud run deploy orders --source=. --base-image=nodejs24 --automatic-updates --region=europe-west1
```

| Requirement | Answer |
| --- | --- |
| Upgrades must happen only on weekend nights | Maintenance window with a weekly recurrence |
| Freeze upgrades during the retail peak but keep security patches | "No minor upgrades" (or "No minor or node upgrades") exclusion, not "No upgrades" |
| New GKE versions reach production only after a week in staging | Rollout sequencing with a soak time |
| Fast rollback of a node pool upgrade for a critical workload | Blue-green node pool upgrade |
| Patch hundreds of VMs with a compliance report | VM Manager scheduled patch deployment |
| Cloud Run Node.js service must get OS and runtime patches without redeploying | Source deploy with `--base-image` and automatic updates |

> **Exam trap.** Taking clusters off release channels ("static version") to avoid surprise upgrades is the wrong instinct: the version still reaches end of support and is then upgraded anyway. Stay on a channel and control timing with windows, exclusions and rollout sequencing.

<!-- section: agent-sandbox | objectives: 1.4.6 -->
## Isolating agent execution environments with GKE Agent Sandbox

AI agents often generate and run code, open shells or browse the web. That code is **untrusted**: it must run where a container escape or a malicious command can't reach the node, other workloads, the GKE control plane or internal networks.

**GKE Sandbox** provides kernel-level isolation for Pods: **gVisor** (a user-space kernel that intercepts system calls) or microVMs. On Standard clusters you add a node pool with `--sandbox=type=gvisor` (COS containerd image); on Autopilot, gVisor is available automatically. Pods select it with `runtimeClassName: gvisor`.

**Agent Sandbox** is an open source Kubernetes SIG Apps project that adds agent-oriented resources on top. You install its controller on the cluster yourself (and upgrade it); the software is free, GKE pricing applies to the resources it creates. Its custom resources:

| Resource | Role |
| --- | --- |
| `Sandbox` | One stateful, isolated Pod with a stable hostname, network identity and persistent storage |
| `SandboxTemplate` | The Pod configuration (runtime class, security context, limits, allowed egress and ingress) |
| `SandboxWarmPool` | Pre-warmed sandboxes kept ready for sub-second provisioning |
| `SandboxClaim` | A request for a sandbox from a warm pool; if none is ready, the controller creates one from the template |

```yaml
apiVersion: agents.x-k8s.io/v1beta1
kind: Sandbox
metadata:
  name: code-runner-42
spec:
  podTemplate:
    spec:
      runtimeClassName: gvisor
      automountServiceAccountToken: false
      nodeSelector:
        sandbox.gke.io/runtime: gvisor
      tolerations:
      - key: sandbox.gke.io/runtime
        value: gvisor
        effect: NoSchedule
      securityContext:
        runAsNonRoot: true
      containers:
      - name: runner
        image: europe-west1-docker.pkg.dev/example-ai/sandbox/python-runner:1.3
        securityContext:
          capabilities:
            drop: ["ALL"]
        resources:
          limits:
            cpu: "1"
            memory: 2Gi
```

Security features to know:

- For each `SandboxTemplate`, the controller creates a **default-deny NetworkPolicy** for the Pods it creates, blocking internal networks and the control plane; allowed egress is declared in the template. Sandboxes created directly (without a template) get no NetworkPolicy: you must write one.
- The recommended ValidatingAdmissionPolicy (`secure-sandbox-policy` in the GKE guide) isn't applied by default: once you apply it, it rejects sandbox Pods that use a runtime other than gVisor, `hostNetwork`, HostPath volumes, added capabilities, running as root or containers without resource limits. The guide's template also sets `automountServiceAccountToken: false`, and its default network policy blocks the metadata server (`169.254.169.254`).
- A sandbox can be **suspended** (`spec.operatingMode: Suspended`): the Pod is deleted, persistent volumes are kept; memory is lost unless a Pod snapshot was taken (Pod snapshots need gVisor and GKE 1.35.3-gke.1234000 or later, and may be Preview). The application decides when to suspend; idle agents aren't detected.
- Without a sandbox runtime, Pods have no kernel isolation and must not run untrusted code. Kata Containers can be installed instead but isn't a Google Cloud product (no Google support or SLA).

Google's documentation also points to **Agent Substrate on GKE** for running more agents per node; the exam guide names Agent Sandbox. Neither page prints a launch stage, so treat stage-dependent details with care.

| Requirement | Answer |
| --- | --- |
| Agent-generated Python must not be able to attack the node or other Pods | Run it in a Sandbox with the gVisor runtime |
| Each user session needs a sandbox in under a second | `SandboxWarmPool` plus `SandboxClaim` |
| Sandboxes must not reach internal services or the metadata of other workloads | Template with default-deny NetworkPolicy, explicit egress only, no service account token |
| Keep a user's workspace between sessions without paying for idle Pods | Suspend the Sandbox (persistent volume kept) |

> **Exam trap.** A separate namespace or a NetworkPolicy alone isn't isolation for untrusted code: containers still share the host kernel. Kernel isolation (gVisor through GKE Sandbox) is what the Agent Sandbox runtime adds.

<!-- section: key-points -->
## Key points

- Ephemeral environments: tagged no-traffic Cloud Run revisions or a namespace per pull request, labeled, created and destroyed by the pipeline, with scheduled cleanup.
- Same image digest in every environment; differences only through Kustomize overlays, Skaffold profiles, deploy parameters, Parameter Manager and Secret Manager.
- Config Sync (`RootSync`, `RepoSync`) reconciles clusters from Git, OCI or Helm. Policy Controller is deprecated (end of support 2027-12-31): use ValidatingAdmissionPolicy, Pod Security Admission, or self-managed Gatekeeper.
- Fleets group GKE and attached clusters; features (Config Sync, team scopes, Connect gateway, fleet Workload Identity, rollout sequencing) deliver the consistency; sameness applies inside a fleet.
- Cloud Run: one project per environment, immutable revisions, tags and traffic splitting; rollback is a traffic change.
- GKE patching: release channels, maintenance windows, exclusions ("No upgrades" up to 90 days; minor-upgrade exclusions until end of support), surge or blue-green node upgrades, rollout sequencing with soak times.
- VMs: VM Manager or new image plus MIG rolling update. Cloud Run source deploys: automatic base image updates.
- Untrusted agent code: Agent Sandbox with gVisor, warm pools and claims, default-deny network policy, no service account token.
