Every pipeline, cluster and alert in this exam lives somewhere in a resource hierarchy, uses a network that somebody else may own, runs as an identity and is constrained by policies set above it. A DevOps engineer designs that foundation so teams can ship on their own without breaking security, cost attribution or compliance. Questions describe an organization that grows (new teams, new environments, a regulator, a central operations team) and ask how to arrange folders and projects, share networks, see logs and metrics across projects, grant access and keep data in a region.

<!-- section: hierarchy-design | objectives: 1.1.1 -->
## Organizing resources: organization, folders, projects and applications

The hierarchy has three resource levels: the **organization** (one per Cloud Identity or Google Workspace customer), **folders** (optional, nestable) and **projects** (the container of resources, the unit of API enablement, quota and billing link). IAM allow policies and organization policies set on a node are **inherited** by everything below it.

| Fact | Value |
| --- | --- |
| Folder nesting | Up to 10 levels below the organization |
| Folders per parent | Up to 300 |
| Project ID | Globally unique, immutable after creation |
| Moving a project | Possible between folders and organizations; inherited policies change at once |
| Deleted project | Recoverable for 30 days (pending deletion) |

Common designs, and what each one optimizes:

| Folder layout | Choose it when |
| --- | --- |
| By **environment** (`production`, `non-production`, `development`) with one project per application and environment | Policies differ mostly by environment: stricter org policies and fewer human roles in production. This is the layout of Google's enterprise foundations blueprint |
| By **business unit or team**, then environment | Teams have separate budgets, admins and compliance needs |
| A **common** folder for shared projects | Shared VPC host projects, the logging project, the monitoring scoping project, Artifact Registry and CI/CD projects, Cloud KMS projects |
| A **bootstrap** or seed project | The project that holds Terraform state and the pipeline identity that creates everything else |

Principles the exam rewards: **one project per application per environment** (blast radius, quotas, billing and IAM are isolated); policies at the highest folder where they apply to everything below; projects created by a pipeline (a "project factory"), never by hand; labels (`env`, `team`, `cost-center`) on every project for billing reports; tags (key-value resources bound to the hierarchy) when an IAM condition or an organization policy must depend on them.

**Application-centric organization.** The hierarchy reflects ownership and policy; an application often spans several projects. **App Hub** groups resources as **applications** made of **services** (network or API interfaces such as a load balancer) and **workloads** (compute such as a GKE Deployment or a MIG), with attributes (environment `PRODUCTION`/`STAGING`/`DEVELOPMENT`/`TEST`, criticality `MISSION_CRITICAL`/`HIGH`/`MEDIUM`/`LOW`, developer, operator and business owners). Its **application management boundary** is preferably an **app-enabled folder**; a host project with attached service projects is the legacy setup. Application Design Center, application monitoring in Google Cloud Observability and Cloud Hub use this model.

```bash
gcloud resource-manager folders create --display-name="production" --organization=123456789012
gcloud projects create payments-prod-7f3a --folder=456789012345 --labels=env=prod,team=payments
gcloud resource-manager capabilities update "folders/456789012345/capabilities/app-management" --enable
```

> **Exam trap.** IAM allow policies are additive down the hierarchy: a role granted on a folder can't be removed on a project below it. Put broad grants low (on the project or resource), and use IAM deny policies when something must be blocked everywhere below a node.

<!-- section: shared-networking | objectives: 1.1.2 -->
## Shared networking: Shared VPC, peering, Network Connectivity Center and Private Service Connect

| Requirement | Answer |
| --- | --- |
| A central network team owns subnets, routes and firewalls; application projects in the same organization deploy into them | **Shared VPC**: a host project shares its VPC networks with attached service projects |
| Connect two VPC networks (possibly in different organizations), each keeping its own administration | **VPC Network Peering** |
| Many VPC networks, and hybrid connections, need transitive connectivity managed from one place | **Network Connectivity Center** hub with VPC spokes and hybrid spokes |
| Consume a service published by another team or a SaaS producer, or reach Google APIs, through an internal IP in your own VPC, even with overlapping ranges | **Private Service Connect** endpoint (consumer) and service attachment (producer) |

**Shared VPC.**
- The Shared VPC Admin (`roles/compute.xpnAdmin`, granted at the organization or a folder) enables the host project and attaches service projects.
- A service project attaches to **one** host project, and a project can't be both a host and a service project.
- Service project admins need **Compute Network User** (`roles/compute.networkUser`), on the host project or, for least privilege, on specific subnets only.
- Firewall rules and routes stay in the host project. Resources created in service projects are billed to the service projects.
- GKE clusters in a service project need the project's GKE and Google APIs service agents granted Network User on their subnets, and the GKE service agent also needs Host Service Agent User on the host project.

```bash
gcloud compute shared-vpc enable net-host-prod
gcloud compute shared-vpc associated-projects add payments-prod-7f3a --host-project=net-host-prod
gcloud compute networks subnets add-iam-policy-binding payments-euw1 \
  --region=europe-west1 --project=net-host-prod \
  --member=group:payments-deployers@example.com --role=roles/compute.networkUser
```

**VPC Network Peering** is non-transitive: if A peers with B and B with C, A can't reach C through B. Subnet ranges must not overlap, and each side keeps its own firewall rules. **Network Connectivity Center** solves transitivity at scale: VPC spokes attached to a hub exchange subnet routes with each other (full mesh, or a star topology where edge spokes reach only center spokes; the preset topology can't be changed after the hub is created), and hybrid spokes (Cloud VPN, Cloud Interconnect VLAN attachments, router appliances) carry on-premises traffic. **Private Service Connect** is consumer-initiated and unidirectional: the consumer reaches the producer's service through an endpoint IP; the producer can't initiate connections back, and address overlap doesn't matter.

> **Exam trap.** "Each team must manage its own network, firewall and routes" rules out Shared VPC, which centralizes them. "Developers must not change firewall rules but must deploy VMs and GKE clusters" points to Shared VPC with Network User on their subnets only.

<!-- section: multi-project-observability | objectives: 1.1.3 -->
## Multi-project monitoring and logging

Operations teams need one view across dozens of projects. Two mechanisms do different things: **scopes** aggregate data at query time, **sinks** move copies of log entries.

| Need | Mechanism |
| --- | --- |
| One set of dashboards and alerting policies across production projects | **Metrics scope** of a dedicated scoping project (for example `ops-monitoring-prod`), up to 375 monitored projects |
| Search logs of several projects in Logs Explorer without copying them | **Log scope** listing projects, folders or (recommended) log views |
| Every project's logs in one place, kept centrally, controlled by the security or operations team | **Aggregated sink** at the organization or folder (`--include-children`) to a central **log bucket** in a logging project |
| Give a team access to only its own logs inside the central bucket | **Log views** with filters, and `roles/logging.viewAccessor` granted on the view |
| SQL analysis of logs, joined with other data | **Observability Analytics** on an upgraded log bucket, optionally with a linked BigQuery dataset |
| Children's own sinks must not receive the logs as well | **Intercepting** aggregated sink (`--intercept-children`); `_Required` is always kept |

```bash
gcloud logging buckets create central-prod --location=europe-west1 \
  --retention-days=365 --enable-analytics --project=logging-prod
gcloud logging sinks create prod-to-central \
  logging.googleapis.com/projects/logging-prod/locations/europe-west1/buckets/central-prod \
  --folder=456789012345 --include-children \
  --exclusion=name=no-debug,filter='severity<INFO'
# Grant the writer identity printed by the create command on the destination project:
gcloud projects add-iam-policy-binding logging-prod \
  --member="serviceAccount:SINK_WRITER_IDENTITY" --role=roles/logging.logWriter
gcloud projects add-iam-policy-binding logging-prod \
  --member="serviceAccount:SINK_WRITER_IDENTITY" --role=roles/logging.bucketWriter
```

Facts to know: alerting policies, dashboards and uptime checks live in the scoping project; **Monitoring Viewer** on the scoping project shows the metrics of every project in the scope, and adding a project needs **Monitoring Admin** on both projects. Each project still has its `_Required` (400 days, can't be changed or excluded) and `_Default` (30 days by default) buckets. Exclusion filters belong to **one sink**: excluding debug logs from `_Default` doesn't exclude them from your aggregated sink, and vice versa.

> **Exam trap.** Adding projects to a metrics scope doesn't move or copy any metric, and doesn't apply to logs. A central team that must keep logs after a project is deleted, or apply one retention policy, needs an aggregated sink to a central bucket, not a scope.

<!-- section: iam-org-policies | objectives: 1.1.4 -->
## IAM roles and organization policies

**IAM** answers "who can do what on which resource". Grant **predefined roles** to **groups** (not individuals) on the **narrowest resource**; create a **custom role** (at the organization or project level, not on a folder) only when no predefined role fits. Basic roles (Admin, Writer, Reader, `roles/admin`, `roles/writer`, `roles/reader`; legacy Owner, Editor, Viewer, which don't accept IAM Conditions) are far too broad for production.

| Requirement | Control |
| --- | --- |
| Grant access only to resources tagged `env=dev`, or only until a date | IAM Conditions on the allow binding |
| Block a permission everywhere below a folder, whatever roles grant it | IAM **deny policy** (deny is evaluated before allow) |
| Limit which resources a principal can ever access, whatever its roles | Principal access boundary policy |
| Temporary, approved elevation for on-call engineers | Privileged Access Manager entitlements (just-in-time grants with approval and expiry; legacy basic roles can't be granted through them) |
| Find and remove unused permissions | Role recommendations (IAM recommender) |

**Organization policies** answer "which configurations are allowed", for everyone, including Owners. They are set on the organization, a folder or a project and inherited.

| Constraint | Effect |
| --- | --- |
| `gcp.resourceLocations` (list) | Allowed locations for new resources |
| `iam.allowedPolicyMemberDomains` (list) | Only principals of your Cloud Identity customer IDs can be granted roles |
| `iam.disableServiceAccountKeyCreation` (boolean; managed version `iam.managed.disableServiceAccountKeyCreation`) | No service account keys |
| `iam.automaticIamGrantsForDefaultServiceAccounts` (boolean) | Default service accounts don't get Editor automatically |
| `compute.vmExternalIpAccess` (list) | Which VMs may have external IPs |
| `storage.uniformBucketLevelAccess` (boolean) | Buckets must use IAM only, no ACLs |

Organizations created on or after May 3, 2024 get a secure-by-default baseline that enforces key creation blocking, no automatic Editor grants, domain-restricted sharing and uniform bucket-level access. **Custom constraints** (CEL conditions on resource fields, for supported services such as GKE and Compute Engine) cover rules no predefined constraint expresses. Roll out a new policy safely with a **dry-run** policy (violations are logged, nothing is blocked) and test it with Policy Simulator. Dry run works only with custom constraints, managed constraints and four legacy constraints (restrict service usage, endpoint usage, TLS versions, TLS cipher suites); a dry-run policy on another legacy constraint such as `compute.vmExternalIpAccess` returns an error. Conditional enforcement on **tags** applies a policy only to resources carrying a tag value, for example to exempt a sandbox folder.

```yaml
name: folders/456789012345/policies/custom.disableGkeAutoUpgrade
dryRunSpec:
  rules:
  - enforce: true
```

```bash
gcloud org-policies set-policy dry-run-policy.yaml --update-mask=policy.dry_run_spec
gcloud org-policies describe gcp.resourceLocations --project=payments-prod-7f3a --effective
```

> **Exam trap.** An organization policy is not retroactive: enforcing `vmExternalIpAccess` or `resourceLocations` blocks new non-compliant resources and changes, but existing ones keep running until you fix them.

<!-- section: service-accounts | objectives: 1.1.5 -->
## Creating and managing service accounts

A service account is the identity of a workload: a pipeline, a VM, a Cloud Run service, a GKE workload, an external CI system. DevOps rules for them:

| Practice | Why |
| --- | --- |
| One user-managed service account per workload and environment (`deployer-prod`, `orders-run-prod`) | Least privilege, clear audit logs, small blast radius |
| Don't run workloads as the Compute Engine default service account | Shared by every resource that didn't choose an account, possibly with Editor |
| Grant Service Account User or Token Creator **on the service account**, not on the project | A project-level grant lets the principal act as every service account of the project |
| No keys: attach the account to the resource, use impersonation for humans and Workload Identity Federation for external systems and GKE Pods | Keys are long-lived secrets that leak through repositories and laptops |
| Disable before deleting; deleted accounts can be undeleted for 30 days by unique ID | A new account with the same name is a different identity |

```bash
gcloud iam service-accounts create deployer-prod --project=cicd-prod \
  --display-name="Cloud Deploy execution, production"
gcloud iam service-accounts add-iam-policy-binding \
  deployer-prod@cicd-prod.iam.gserviceaccount.com \
  --member=serviceAccount:build-runner@cicd-prod.iam.gserviceaccount.com \
  --role=roles/iam.serviceAccountUser
gcloud storage ls gs://payments-releases \
  --impersonate-service-account=deployer-prod@cicd-prod.iam.gserviceaccount.com
```

**Workload Identity Federation** lets GitHub Actions, GitLab CI, AWS or Azure workloads exchange their own token for short-lived Google credentials. Create a pool and a provider, map attributes, and always restrict with an **attribute condition** (for example only one GitHub organization), then grant the federated principal either roles directly or Workload Identity User on a service account to impersonate.

```bash
gcloud iam workload-identity-pools create cicd-pool --location=global --project=cicd-prod
gcloud iam workload-identity-pools providers create-oidc github \
  --location=global --workload-identity-pool=cicd-pool --project=cicd-prod \
  --issuer-uri="https://token.actions.githubusercontent.com" \
  --attribute-mapping="google.subject=assertion.sub,attribute.repository=assertion.repository" \
  --attribute-condition="assertion.repository_owner=='example-org'"
```

Attaching a service account from another project is blocked by `iam.disableCrossProjectServiceAccountUsage`, enforced by default; keep runtime service accounts in the project of the workload unless you deliberately centralize them. To centralize them, relax the constraint on the project that **owns the service account**, grant the deployer Service Account User on the account, and grant the target service's service agent Service Account Token Creator on the account.

> **Exam trap.** "Store the service account key as a CI secret and rotate it every 90 days" is never the best answer when Workload Identity Federation is possible: rotation reduces the exposure of a key, federation removes the key.

<!-- section: data-residency | objectives: 1.1.6 -->
## Data residency

Data residency is about **where data is stored and processed**. The DevOps engineer applies it to workloads and to the tooling around them: logs, artifacts, build workers, backups.

| Requirement | Control |
| --- | --- |
| New resources only in EU locations | Organization policy `gcp.resourceLocations` with `in:eu-locations` (or a specific region group) on the folder |
| Logs stored in a region, including new projects' `_Default` and `_Required` buckets | Organization or folder Logging settings `--storage-location` (applies to buckets created afterwards); regional custom log buckets; optionally `--disable-default-sink` and route through your own sinks |
| Images and packages in-region | Regional Artifact Registry repositories (the location can't be changed after creation) |
| Builds and deployments run in-region | Regional Cloud Build triggers and private pools; Cloud Deploy pipelines in the same region |
| Residency plus personnel restrictions and key controls for a regulated workload | **Assured Workloads** folder with the matching control package |
| Keys under customer control in the same location | CMEK with Cloud KMS keys in the same location as the data |

```yaml
name: folders/456789012345/policies/gcp.resourceLocations
spec:
  rules:
  - values:
      allowedValues:
      - in:eu-locations
```

```bash
gcloud logging settings update --organization=123456789012 --storage-location=europe-west1
```

The locations constraint doesn't move or delete existing resources and doesn't apply to global resources. Some services store data globally by design; check each product's location options before choosing it for regulated data. Gemini Cloud Assist, for example, can process data in any location and shouldn't be enabled for projects with residency requirements.

> **Exam trap.** A regional GKE cluster or Cloud Run service in `europe-west1` doesn't make its logs EU-resident: by default log buckets are `global`. Set the Logging storage location (before projects create their buckets) or route logs to regional buckets.

<!-- section: key-points -->
## Key points

- One project per application and environment; folders carry policies; projects come from a pipeline; App Hub adds the application view on top of the hierarchy.
- Shared VPC centralizes network administration (Network User on subnets); peering is non-transitive; Network Connectivity Center gives transitive hub-and-spoke; Private Service Connect publishes and consumes services through endpoint IPs.
- Metrics scopes (up to 375 projects) and log scopes aggregate at query time; aggregated sinks to a central bucket copy logs; exclusions are per sink.
- IAM: groups, predefined roles, narrowest resource, conditions, deny policies; organization policies restrict configurations, are inherited, can be dry-run and aren't retroactive.
- Service accounts per workload, roles on the account itself, no keys: attach, impersonate, federate with an attribute condition.
- Residency: `gcp.resourceLocations`, Logging storage location, regional repositories, pools and pipelines, Assured Workloads for regulated workloads.
