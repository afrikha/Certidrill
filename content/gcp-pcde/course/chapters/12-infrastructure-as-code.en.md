A DevOps team never builds production by clicking: infrastructure is declared in code, reviewed like application code, applied by a pipeline and checked for drift. The exam asks which tool fits a team (Terraform, Infrastructure Manager, Config Connector, GitOps, Helm, Application Design Center), how to change infrastructure safely with Google's modules and practices, when a script is the right automation and how to write it, and how Provisioned Throughput keeps an AI agent's model capacity reliable.

<!-- section: iac-tools | objectives: 1.2.1 -->
## Choosing infrastructure as code tooling

| Requirement | Tool |
| --- | --- |
| Declarative, multi-cloud IaC for Google Cloud resources, with plan before apply | **Terraform** with the `google` provider |
| Run Terraform as a managed service: no runner to operate, state, logs and revisions kept by Google, previews and drift detection | **Infrastructure Manager** |
| Manage Google Cloud resources (Pub/Sub topics, Cloud SQL, IAM) as Kubernetes objects, reconciled continuously | **Config Connector** (GKE add-on, manual install, or the hosted **Config Controller**) |
| Keep clusters and Kubernetes objects in sync with a Git repository, OCI image or Helm chart (GitOps) | **Config Sync** (Google-managed, fleet-wide), or third-party Argo CD or Flux |
| Package and version a Kubernetes application with per-environment values | **Helm** charts, stored in Artifact Registry as OCI artifacts |
| Platform team publishes approved architectures; application teams design and deploy from them in a governed way | **Application Design Center** |

Deployment Manager is not an answer for new or existing work: it reached end of support on 2026-03-31. Google's migration path is Terraform, usually run by Infrastructure Manager.

**Infrastructure Manager** runs `terraform plan` and `apply` in Cloud Build on your behalf. Each **deployment** keeps **revisions** with their configuration, logs, resources and state; a **preview** shows what would change; resource drift is reported. Sources are a Git repository, a Cloud Storage bucket or a local directory. It acts with a service account you provide, which needs the roles to create the managed resources, and can use a Cloud Build private pool for private networks.

```bash
gcloud infra-manager previews create projects/platform-prod/locations/europe-west1/previews/net-change \
  --service-account=projects/platform-prod/serviceAccounts/infra-deployer@platform-prod.iam.gserviceaccount.com \
  --git-source-repo=https://github.com/example-org/platform-infra.git \
  --git-source-directory=environments/prod --git-source-ref=main
gcloud infra-manager deployments apply projects/platform-prod/locations/europe-west1/deployments/net-prod \
  --service-account=projects/platform-prod/serviceAccounts/infra-deployer@platform-prod.iam.gserviceaccount.com \
  --git-source-repo=https://github.com/example-org/platform-infra.git \
  --git-source-directory=environments/prod --git-source-ref=main \
  --tf-version-constraint=">=1.5"
```

**Config Connector** installs controllers and CRDs: applying a `StorageBucket` or `PubSubTopic` object creates the resource, and the controller keeps correcting drift. It uses its own Google service account through Workload Identity Federation for GKE, so who can write the Kubernetes objects effectively decides who can change Google Cloud. Deleting the object deletes the resource unless it carries `cnrm.cloud.google.com/deletion-policy: abandon`. Config Controller is a hosted control plane bundling Config Connector and Config Sync, for platform teams that want KRM-based infrastructure without running a cluster.

**Config Sync** pulls declared configuration from a source of truth into clusters: a `RootSync` (cluster-wide, managed by the platform team) and `RepoSync` objects (one namespace, delegated to an application team).

```yaml
apiVersion: configsync.gke.io/v1beta1
kind: RootSync
metadata:
  name: root-sync
  namespace: config-management-system
spec:
  sourceType: git
  sourceFormat: unstructured
  git:
    repo: https://github.com/example-org/platform-config
    branch: main
    dir: clusters/prod
    auth: gcpserviceaccount
    gcpServiceAccountEmail: config-sync@platform-prod.iam.gserviceaccount.com
```

**Application Design Center** (GA since December 2025; some features such as composite templates and importing existing Terraform are Preview) organizes work in **spaces**; platform teams publish **templates** built from components into shared **catalogs**; application teams turn a template into an **application**, review the generated Terraform plan and deploy. The deployed application is registered in **App Hub**. Deployers need Application Admin or Application Operator on the app-enabled folder or management project.

> **Exam trap.** Config Connector and Config Sync are complementary: Config Sync delivers manifests from Git to the cluster; Config Connector turns some of those manifests into Google Cloud resources. Neither replaces the other.

<!-- section: recommended-changes | objectives: 1.2.2 -->
## Making infrastructure changes with Google-recommended practices and blueprints

Start from Google-maintained code instead of writing everything:

| Starting point | What it is |
| --- | --- |
| **Cloud Foundation Toolkit** modules (`terraform-google-modules` on GitHub) | Opinionated Terraform modules for projects, networks, GKE, IAM, log export and more |
| **Enterprise foundations blueprint** | Terraform for a secure organization: bootstrap, org policies, folders per environment, networking, logging and project creation, with its own CI/CD |
| **Cloud Foundation Fabric / Fabric FAST** | Modules plus a staged landing zone (organization setup, security, networking, project factory) run in order by separate teams |
| **Application Design Center templates** | Approved application architectures that teams instantiate |

Google's Terraform best practices for root configurations:

| Practice | Reason |
| --- | --- |
| A directory per environment (`environments/dev`, `environments/prod`), each with its `backend.tf` and a `main.tf` calling shared modules | Clear, independent states; no `terraform.workspace` conditionals |
| Use only the default workspace; don't model environments with CLI workspaces | A shared backend becomes a single point of failure and configurations are hard to inspect |
| Keep fewer than 100 resources per state, ideally a few dozen | Every run refreshes every resource of the state |
| Pin providers to a minor version in `versions.tf` and commit `.terraform.lock.hcl` | Reproducible runs; provider upgrades are reviewed changes |
| Pass inputs through `terraform.tfvars`, not `-var` flags or alternate var files | The applied values are in version control |
| Remote state in a versioned Cloud Storage bucket (`gcs` backend, which locks the state) | Shared, recoverable, protected from concurrent applies |

The change workflow the exam expects:

1. A change is a pull request on the infrastructure repository.
2. CI runs `terraform fmt -check`, `terraform validate` and `terraform plan` (or an Infrastructure Manager preview) and posts the plan for review.
3. After approval and merge, only the pipeline's service account applies, to dev first, then to production.
4. Drift (manual console changes) is detected and corrected from code, not the reverse.

```text
environments/prod/backend.tf
terraform {
  backend "gcs" {
    bucket = "example-tfstate-prod"
    prefix = "payments"
  }
}

environments/prod/main.tf
module "project" {
  source  = "terraform-google-modules/project-factory/google"
  version = "PINNED_VERSION"
  name    = "payments-prod"
  ...
}
```

Details that decide answers: the IAM resources of the `google` provider differ in scope. `google_project_iam_policy` is authoritative for the whole policy and can remove grants made elsewhere (including service agents); `google_project_iam_binding` is authoritative for one role; `google_project_iam_member` is additive and the safe default when several configurations manage the same project. Use `lifecycle { prevent_destroy = true }` on stateful resources and import existing resources into state rather than recreating them (with `import` blocks, Terraform 1.5 and later, the import shows in the reviewed plan and the pipeline applies it).

> **Exam trap.** "Apply the change directly in production from an engineer's laptop, then update the code" creates drift and bypasses review. The recommended path is pull request, plan review, apply by the pipeline identity, environment by environment.

<!-- section: scripting | objectives: 1.2.3 -->
## Automation with scripting

Declarative tools describe the target state; scripts are for **procedures**: bulk operations, cleanups, reports, glue between APIs, custom remediation. Use the **Cloud Client Libraries** (Python `google-cloud-*` packages, Go `cloud.google.com/go/...`) rather than calling REST by hand or parsing `gcloud` output.

Rules for production scripts:

| Rule | How |
| --- | --- |
| No key files | **Application Default Credentials**: the attached service account on Cloud Run, GKE or a VM; `gcloud auth application-default login` (optionally with impersonation) on a workstation |
| Survive transient errors | Retry `429`, `500`, `503` with exponential backoff and jitter; client libraries do this for many calls |
| Safe to re-run | Idempotent operations: check before create, treat "already exists" as success |
| Long operations | Wait on the long-running operation object, don't sleep for a fixed time |
| Large lists | Iterate over pagers rather than reading only the first page |
| Observable | Structured JSON logs to stdout and stderr, which Cloud Logging parses |

```text
from google.cloud import compute_v1

def stop_idle_dev_vms(project: str) -> None:
    client = compute_v1.InstancesClient()   # Application Default Credentials
    for zone, scoped in client.aggregated_list(project=project):   # pager over all zones
        for vm in scoped.instances:
            if vm.labels.get("env") == "dev" and vm.status == "RUNNING":
                op = client.stop(project=project, zone=zone.split("/")[-1], instance=vm.name)
                op.result(timeout=300)   # wait for the long-running operation
```

Where to run scripts, from least to most orchestration:

| Need | Runtime |
| --- | --- |
| Run a script on a schedule (nightly cleanup, report) | **Cloud Run job** triggered by **Cloud Scheduler** |
| React to an event (new object, audit log entry, Pub/Sub message) | **Cloud Run functions** or a Cloud Run service with an **Eventarc** trigger |
| Chain API calls with retries, conditions and waits | **Workflows** |
| One-off investigation | Cloud Shell, with `gcloud --format=json` and `--filter` |

```bash
gcloud compute instances list --filter="labels.env=dev AND status=RUNNING" \
  --format="value(name,zone.basename())"
gcloud run jobs deploy cleanup-dev --image=europe-west1-docker.pkg.dev/ops-tools/tools/cleanup:1.2 \
  --region=europe-west1 --service-account=cleanup@ops-tools.iam.gserviceaccount.com
```

> **Exam trap.** A script that creates infrastructure duplicates what Terraform should own and drifts from it. Use scripts for operations on existing resources and for glue; keep the resources themselves in IaC.

<!-- section: provisioned-throughput | objectives: 1.2.4 -->
## Provisioned Throughput for agent reliability

AI agents in production call generative models on **Gemini Enterprise Agent Platform**. By default these calls use shared pay-as-you-go capacity, where heavy demand can return `429` errors. **Provisioned Throughput** is a fixed-cost, fixed-term subscription that reserves throughput for a supported model in a region, measured in **generative AI scale units (GSUs)**. Google suggests it for real-time production applications such as chatbots and agents, critical workloads that need consistently high throughput, predictable user experience and deterministic costs.

| Item | Value |
| --- | --- |
| Terms | 1 week (Google models only), 1 month, 3 months, 1 year |
| Auto-renewal | Available for 1-month, 3-month and 1-year terms, not weekly |
| Scope | One project, one model and one region per order; calls from another project or region need their own order |
| Role to manage orders | `roles/aiplatform.provisionedThroughputAdmin` |
| Order processing | From a few minutes to a few weeks, depending on size and available capacity |
| Change GSUs | Increases take effect on approval; decreases at the next renewal |
| Cancellation | Not possible mid-term; term fees aren't cancelable |

Purchase in the console (Provisioned Throughput, New order): choose the model and region, size the GSUs with the estimation tool, choose the term and renewal, confirm.

How traffic uses the order is controlled per request with the `X-Vertex-AI-LLM-Request-Type` header:

| Header value | Behavior |
| --- | --- |
| (none, default) | Uses Provisioned Throughput; traffic above the order **spills over** to pay-as-you-go and is billed at on-demand rates |
| `dedicated` | Provisioned Throughput only; traffic above the order gets `429` |
| `shared` | Bypasses Provisioned Throughput, pay-as-you-go only (experiments, development traffic) |

Monitor utilization in Cloud Monitoring (Provisioned Throughput traffic monitoring is a public **Preview** feature; metrics on the `aiplatform.googleapis.com/PublisherModel` resource, split by `request_type`: `dedicated`, `spillover`, `shared`) and the Provisioned Throughput utilization dashboard. Google recommends alerts when usage reaches the limit and when utilization exceeds 80 % and 90 %.

Reliability design for an agent: size the order for the critical path at peak; keep default spillover when availability matters more than a fixed bill, or `dedicated` when the cost must not exceed the commitment; send batch, evaluation and test traffic as `shared` so it doesn't consume reserved capacity; retry `429` with exponential backoff; alert on utilization before the order is saturated.

> **Exam trap.** Raising quota doesn't reserve capacity: quota is a ceiling on what you may request from shared capacity. Guaranteed throughput for a production agent comes from Provisioned Throughput.

<!-- section: key-points -->
## Key points

- Terraform for declarative IaC; Infrastructure Manager runs it as a managed service with revisions, previews and drift; Config Connector manages Google Cloud resources as Kubernetes objects; Config Sync, Argo CD or Flux for GitOps; Helm for Kubernetes app packages; Application Design Center for governed templates. Deployment Manager is past end of support.
- Start from Cloud Foundation Toolkit modules, the enterprise foundations blueprint or Fabric FAST.
- One directory per environment, default workspace only, under 100 resources per state, pinned providers, lock file committed, remote state in Cloud Storage; changes go pull request, plan, review, pipeline apply.
- `google_project_iam_member` is additive; `_binding` and `_policy` are authoritative.
- Scripts use client libraries, ADC, backoff, idempotency and pagers; run them as Cloud Run jobs, functions or Workflows.
- Provisioned Throughput reserves GSUs per model and region for a fixed term; default spillover to pay-as-you-go, `dedicated` returns `429` above the order, `shared` bypasses it.
