Modernizing infrastructure starts with vocabulary. The exam gives you a short scenario (an old application, a deadline, a budget, a wish to innovate) and asks which migration approach, which compute term or which API benefit it describes.

<!-- section: migration-terms | objectives: 4.1.1 -->
## Cloud migration terms

A **workload** is an application or a set of related services, with its data and infrastructure, that the organization moves or modernizes as one unit. A migration is planned workload by workload, in waves.

**Discovery and assessment** comes first: inventory the servers, databases and applications, map their dependencies, measure their performance and estimate the total cost of ownership (TCO) in Google Cloud. Google's assessment hub is **Migration Center** (automatic discovery or imported inventories, TCO reports, dependency mapping, product recommendations). Google's migration framework then continues with **plan** (landing zone: identity, project structure, networking), **deploy** (move the workloads) and **optimize** (improve cost, performance and resilience once in the cloud).

For each workload, the assessment chooses one path:

| Path | Also called | What happens | Choose it when |
| --- | --- | --- | --- |
| **Retire** | | Switch the workload off | It is no longer used or is duplicated by another system |
| **Retain** | | Keep it where it is, for now | Regulation, latency, a recent hardware investment or a dependency blocks the move |
| **Rehost** | Lift and shift | Move it as is, usually as virtual machines on Compute Engine | A data center contract ends soon; speed and low risk matter more than cloud benefits |
| **Replatform** | Move and improve | Move it with a few changes that bring managed services, such as a self-managed database moved to Cloud SQL or an application packaged in containers | The team wants some cloud benefits (less administration, autoscaling) without rewriting the code |
| **Refactor** | | Change the code and architecture to use cloud-native services, for example splitting a monolith into microservices | The application is strategic and must scale, ship features faster or cost less to run |
| **Reimagine** | Rebuild, rip and replace | Replace the application with a new cloud-native one or with a SaaS product | The legacy application cannot meet business needs at all |

Effort, cost and risk grow from rehost to reimagine, and so do the cloud benefits. Rehosted workloads are not optimized for the cloud, so legacy applications often move in several steps: rehost first to leave a data center quickly, then modernize.

> **Exam trap.** Labels vary between sources. The exam guide pairs **replatform** with "move and improve"; Google's Architecture Center calls replatform "lift and optimize" and uses "move and improve" for refactor; it also names splitting a monolith into microservices **re-architect**, a path the exam guide does not list (count it as refactor). Answer by **how much changes**: nothing (rehost), the platform under the code (replatform), the code itself (refactor), everything (reimagine).

<!-- section: compute-terms | objectives: 4.1.2 -->
## Cloud compute terms

| Term | Meaning |
| --- | --- |
| **Virtual machine (VM)** | A software computer with its own operating system, running on a physical host shared with other VMs. You manage the OS and everything above it |
| **Container** | A package of an application with its libraries and dependencies, sharing the host's OS kernel. Lighter and faster to start than a VM, and it runs the same way on a laptop, on premises or in any cloud |
| **Containerization** | Packaging applications as containers, often the first modernization step |
| **Application, microservices** | A monolithic application is one deployable unit; a microservices architecture splits it into small independent services that each do one job and talk through APIs, so each can be updated and scaled separately |
| **Serverless computing** | The provider runs and scales the servers; you deploy code or a container, it scales to zero when idle and you pay only while it runs |
| **Spot VMs** | VMs that use spare Compute Engine capacity at a deep discount, but Google can stop them at any time and they have no SLA. Fit for fault-tolerant batch jobs, rendering, CI tests |
| **Kubernetes** | Open-source system that deploys, scales and heals containers across a cluster of machines (orchestration) |
| **Autoscaling** | Automatically adding or removing resources (VMs, containers) as demand changes |
| **Load balancing** | Distributing incoming traffic across several instances, so no single one is overloaded and a failed one is bypassed |
| **Managed services** | Services whose infrastructure, patching, backups and scaling are operated by Google, such as Cloud SQL or BigQuery, so teams focus on the application |

> **Exam trap.** Spot VMs are the cheapest compute, but never the answer for a workload that cannot be interrupted, such as a production database or a checkout service. Autoscaling adds capacity; load balancing spreads traffic over it. They work together but are different terms.

<!-- section: api-definition | objectives: 4.3.1 -->
## What an API is

An **application programming interface (API)** is a set of rules and a published contract that lets one piece of software request data or a service from another, without knowing how the other is built. The caller sends a request (for example "price of product 42"), the API returns a structured response, usually JSON over HTTPS.

APIs **decouple** systems: the backend can be rewritten, moved to the cloud or replaced while the API contract stays the same, so the applications that call it keep working. Microservices talk to each other through APIs, and modernizing a legacy system often starts by placing APIs in front of it.

<!-- section: api-opportunities | objectives: 4.3.2 -->
## Business opportunities of public APIs

Exposing APIs to partners and outside developers turns internal data and services into **digital products**:

| Opportunity | Example |
| --- | --- |
| **New channels** | A retailer's catalog and ordering API lets marketplaces and partner apps sell its products |
| **Ecosystems** | An airline publishes flight status and booking APIs that travel apps build on |
| **Direct monetization** | A weather company charges developers per API call, by subscription tier, or with a free tier then paid usage |
| **Revenue sharing** | A payment provider shares revenue with the developers whose apps bring transactions |
| **Faster innovation** | Partners create services the company would not have built itself |

A public API is a product: it needs documentation, onboarding, security, usage limits, pricing and analytics. That is what API management provides.

<!-- section: apigee | objectives: 4.3.3 -->
## Apigee API Management

**Apigee** is Google Cloud's API management platform. It places an **API proxy** between clients and the backend services: clients call the proxy, never the backend directly. Policies applied in the proxy add capabilities without changing the backend code.

| Capability | Business value |
| --- | --- |
| **Security policies**: API keys, OAuth, threat protection | Only registered, authorized apps reach the backends |
| **Traffic management**: quotas, rate limiting, caching | Backends are protected from spikes; heavy users are limited by their plan |
| **Developer portal** | Developers discover the APIs, read the documentation and register apps on their own |
| **Analytics and monitoring** | See who uses which API, traffic, errors and latency; alert on anomalies |
| **API products and monetization** | Bundle APIs into products, attach **rate plans** (setup, recurring and consumption-based fees, prepaid or postpaid; with postpaid, the API provider bills its customers, Apigee does not issue invoices), share revenue with developers |
| **Backend decoupling** | Legacy systems, microservices and SaaS backends are exposed through one consistent interface and can change behind it |

Apigee runs as a managed Google Cloud service; **Apigee hybrid** runs the runtime in the organization's own Kubernetes clusters, on premises or in another cloud, while Google manages the control plane.

> **Exam tip.** "Expose legacy systems as secure, documented, monetized APIs to partners, with usage analytics" is Apigee. Apigee manages APIs; it does not host the backend code (Cloud Run, GKE or Compute Engine do).

<!-- section: key-points -->
## Key points

- Workload: the unit of migration. Discovery and assessment (Migration Center) comes first, then plan, deploy, optimize.
- Retire (switch off), retain (keep), rehost (lift and shift, no change), replatform (move and improve, managed services), refactor (change the code), reimagine (rebuild or replace).
- VMs virtualize hardware; containers package an app and share the kernel; Kubernetes orchestrates containers; serverless hides servers and scales to zero.
- Spot VMs: cheapest, can be stopped at any time, no SLA, for fault-tolerant work.
- An API is a contract between programs; it decouples consumers from the backend.
- Public APIs create channels, ecosystems and revenue; Apigee adds security, quotas, a developer portal, analytics and monetization.
