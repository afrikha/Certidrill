Google Cloud offers a spectrum of compute, from virtual machines you manage to serverless platforms where you only provide code. The exam describes an organization's need (control, portability, speed, cost, no operations) and asks which product fits, or what business value a product brings. It also asks which Google Cloud products run outside Google Cloud, in hybrid and multicloud environments.

<!-- section: compute-engine | objectives: 4.2.1 -->
## Compute Engine

**Compute Engine** is Google Cloud's Infrastructure as a Service (IaaS): you create and run virtual machines on Google's infrastructure. You choose the operating system, the machine size and the disks; you manage the OS, patches and software.

| Machine family | Fits |
| --- | --- |
| **General-purpose** | Balanced CPU and memory: web servers, business applications, small and medium databases |
| **Compute-optimized** | High performance per core: high-performance computing, gaming servers, batch processing |
| **Memory-optimized** | Very large memory: in-memory databases such as SAP HANA, in-memory analytics |
| **Storage-optimized** | High local disk throughput: large databases, data warehousing |
| **Network-optimized** | Very high network bandwidth and packet processing: I/O-intensive workloads that need high network bandwidth |
| **Accelerator-optimized** | GPUs and TPUs: machine learning training and inference |

Predefined machine types come in fixed sizes; **custom machine types** let you choose the exact vCPU and memory to avoid paying for unused capacity.

Business value:

- **Lift and shift** without rewriting: existing applications, specific operating systems and licensed software run as they did on premises.
- **Full control** of the OS and configuration when an application needs it.
- **No hardware purchase**: capacity in minutes, in regions around the world.
- **Reliability**: **live migration** moves running VMs to another host during Google's maintenance, without a reboot; **managed instance groups** recreate failed VMs and **autoscale** behind a load balancer.
- **Cost options**: **sustained use discounts** apply automatically to some VMs that run a large part of the month; **committed use discounts** reward a one-year or three-year commitment; **Spot VMs** are much cheaper but can be stopped at any time.

> **Exam trap.** Compute Engine is the most flexible option but also the one with the most operations work. If the scenario stresses "no servers to manage", Compute Engine is the wrong answer; if it stresses "move as is" or "control of the OS", it is the right one.

<!-- section: modern-apps | objectives: 4.2.2 -->
## Business value of modern application development

Modern applications are built from **microservices**, packaged in **containers**, deployed through automated pipelines and run on **managed services**.

| Practice | Business value |
| --- | --- |
| Flexible architectures (microservices) | Teams update one service without redeploying the whole application; a fault stays contained in one service |
| Accelerated deployment through managed services and automation | New features reach customers in days instead of months; less time spent on infrastructure |
| Cost optimization | Pay for what runs; scale each service separately; serverless scales to zero when idle |
| Enhanced scalability and resilience | Autoscaling absorbs peaks; replicas across zones keep the service up when one fails |
| Improved operational efficiency | Google patches and operates the platform; teams focus on code that differentiates the business |

<!-- section: gke | objectives: 4.2.3 -->
## Google Kubernetes Engine (GKE)

**GKE** is Google's managed Kubernetes service. Google runs the Kubernetes control plane; you deploy containerized applications. Kubernetes started at Google, and GKE is built on the open-source project, so workloads stay portable.

| Mode | Who manages the nodes | You pay for | Choose it when |
| --- | --- | --- | --- |
| **Autopilot** (recommended) | Google: nodes, scaling, security settings | The resources your Pods request (Pods that ask for specific hardware are billed by node) | You want Kubernetes with the least operations |
| **Standard** | You: node pools and their configuration | All the nodes, used or not | You need fine control over nodes |

Business value:

- **Less operations**: automatic upgrades, node **auto-repair**, autoscaling of Pods and nodes.
- **Portability**: standard Kubernetes and containers, no lock-in to one environment.
- **Density and cost**: many containers share the nodes.
- **Large-scale management**: **fleets** group clusters so that configuration (Config Sync), policies (Policy Controller) and a service mesh apply to all of them.

GKE is now a single offering: the former **GKE Enterprise** edition's features are part of GKE or are products used alongside it.

<!-- section: serverless | objectives: 4.2.4 -->
## Serverless computing: Cloud Run and Cloud Run functions

**Cloud Run** is a fully managed platform that runs containers, source code or functions without clusters or servers to manage. Any language works if it fits in a container.

| Cloud Run resource | For |
| --- | --- |
| **Services** | Web apps and APIs that answer HTTP requests at a stable URL, with autoscaling, including **to zero** |
| **Jobs** | Tasks that run to completion, on demand or on a schedule, possibly in parallel |
| **Worker pools** | Always-on background work that does not receive HTTP requests, such as consuming messages |
| **Cloud Run functions** | Small pieces of code that respond to **events**: a Pub/Sub message, a file added to Cloud Storage, an HTTP call. Not a separate resource: deploying a function creates a Cloud Run service from source |

Business value: no infrastructure to provision or patch, deployment in minutes, automatic scaling with traffic, and payment for resources only while they are used (with request-based billing, idle instances cost nothing).

| Need | Product |
| --- | --- |
| Move a VM as is, full OS control, specific licensing | Compute Engine |
| Many containerized microservices, Kubernetes skills, portability across environments | GKE |
| A containerized web app or API, no infrastructure management, variable traffic | Cloud Run |
| Run code when an event happens, such as resizing each uploaded image | Cloud Run functions |

> **Exam trap.** Cloud Run functions is the current name of the former Cloud Functions. Both Cloud Run and GKE run containers: choose GKE when the scenario needs Kubernetes itself (control, existing Kubernetes tooling, hybrid fleets), Cloud Run when it stresses "no infrastructure to manage" and "pay only when used".

<!-- section: hybrid-multicloud | objectives: 4.2.5 -->
## Products for hybrid and multicloud environments

| Product | What runs where | Business value |
| --- | --- | --- |
| **AlloyDB Omni** | Downloadable edition of AlloyDB for PostgreSQL that runs in your data center, in any public cloud, on VMs, on Kubernetes or on a laptop | The same PostgreSQL-compatible database, with its fast analytics, wherever data must stay |
| **BigQuery Omni** | BigQuery analytics running next to data stored in **Amazon S3** and **Azure Blob Storage** | Query data in other clouds with BigQuery, without copying it into Google Cloud first |
| **GKE** (formerly GKE Enterprise) | **Attached clusters** register Kubernetes clusters running elsewhere, such as Amazon EKS or Azure AKS; Google Distributed Cloud runs GKE on premises | One console and one set of policies and configurations for clusters in every environment |
| **Cloud SQL** | Managed MySQL, PostgreSQL and SQL Server; can replicate from a database running on premises or in another cloud | Standard engines and replication ease hybrid operation and migration |
| **Looker** | Connects to dozens of SQL databases, in Google Cloud, other clouds or on premises, such as Amazon Redshift, Snowflake or Azure Synapse | One semantic layer and one BI platform over data that stays in place |

> **Exam tip.** The word "Omni" signals "runs outside Google Cloud". BigQuery Omni moves the **query engine** to the data's cloud; AlloyDB Omni is the **database software** you run yourself, whereas AlloyDB is the fully managed service in Google Cloud.

<!-- section: key-points -->
## Key points

- Compute Engine: IaaS VMs, full control, lift and shift; live migration, managed instance groups, custom machine types, sustained use and committed use discounts, Spot VMs.
- Modern application development: microservices, managed services and automation bring speed, cost optimization, scalability, resilience and efficiency.
- GKE: managed Kubernetes; Autopilot (Google manages nodes, pay per Pod request) or Standard (you manage nodes); fleets for many clusters.
- Cloud Run: serverless containers, scale to zero, pay per use; services, jobs, worker pools; Cloud Run functions for event-driven code.
- Hybrid and multicloud: AlloyDB Omni, BigQuery Omni, GKE attached clusters and Google Distributed Cloud, Cloud SQL replication, Looker connections.
