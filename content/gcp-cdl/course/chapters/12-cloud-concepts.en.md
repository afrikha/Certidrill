This chapter covers the concepts every later chapter builds on: where workloads run (private, hybrid or multicloud), the networking words a business leader must understand, how Google's regions, zones and edge locations fit together, and how much the customer manages in each service model. The exam asks you to match a business situation to one of these concepts.

<!-- section: cloud-architectures | objectives: 1.2.1 -->
## Cloud architectures and their use cases

| Architecture | What it is | Business use case and benefit |
| --- | --- | --- |
| **Public cloud** | Resources run by a third-party provider and shared on demand over the internet | Fast start, no hardware to buy, global reach, pay as you go |
| **Private cloud** | Infrastructure built, owned and managed by one organization, usually in its own data centers (on premises) | Maximum control over data and hardware; strict regulation; investments not yet depreciated |
| **Hybrid cloud** | Private infrastructure (or on premises) combined with a public cloud, working together | Keep sensitive or latency-critical systems on premises while using the cloud for new applications, analytics or peaks; migrate step by step |
| **Multicloud** | Services from two or more public cloud providers | Pick the best service of each provider, meet a regulation or a customer requirement, reduce dependence on one vendor, integrate an acquired company that uses another cloud |

Google Cloud supports these architectures with products that run outside its own regions: Google Distributed Cloud extends Google Cloud infrastructure and services to customer data centers and edge locations, GKE manages Kubernetes clusters on Google Cloud, on premises and on other clouds, and BigQuery Omni, AlloyDB Omni and Looker work with data that lives elsewhere (chapter 42).

> **Exam trap.** Hybrid is about **on premises plus cloud**; multicloud is about **several public clouds**. A company that uses Google Cloud and another public cloud, with no data center of its own, is multicloud, not hybrid. An organization can be both.

<!-- section: networking-basics | objectives: 1.2.2 -->
## Networking basics and Google's global network

| Concept | Definition |
| --- | --- |
| **IP address** | A numeric address that identifies a device or resource on a network. IPv4 addresses have 32 bits (for example 203.0.113.10); IPv6 addresses have 128 bits and exist because IPv4 addresses are running out |
| **Public and private IP addresses** | A public (external) address is reachable from the internet; a private (internal) address is reachable only inside a network, such as a Virtual Private Cloud (VPC) |
| **Static and ephemeral IP addresses** | A static address is reserved and stays the same; an ephemeral address can change when the resource stops or is recreated |
| **DNS** (Domain Name System) | The internet's directory: it translates a name such as `www.example.com` into an IP address, so users never type addresses |
| **Latency** | The time data takes to travel from one point to another, in milliseconds. Distance and the number of network hops increase it |
| **Bandwidth** | The maximum amount of data a connection can carry per second, for example in gigabits per second |

How Google's network supports digital transformation:

- **Private global backbone.** With the default Premium Tier, traffic enters Google's network at the point of presence closest to the user and stays on it until it is near its destination, instead of crossing the public internet: lower latency, more consistent performance and better security.
- **Cloud DNS** is a managed, global DNS service that uses anycast to answer from locations around the world, so the company doesn't run its own DNS servers.
- **Cloud CDN** caches web and video content close to users.
- **Cloud Interconnect** links a company's network to Google's through a private, high-bandwidth connection instead of the internet.

> **Exam trap.** Latency and bandwidth are different problems. Users far away who see slow page loads have a **latency** problem, solved by bringing content closer (another region, a CDN). A nightly transfer of terabytes that doesn't finish in time has a **bandwidth** problem, solved by a bigger connection, such as Cloud Interconnect between the data center and Google Cloud.

<!-- section: regions-zones-edge | objectives: 1.2.3 -->
## Regions, zones and edge locations

| Component | What it is | Why it matters |
| --- | --- | --- |
| **Region** | An independent geographic area, such as `europe-west1` | Proximity to users (latency), data residency, disaster recovery in another region |
| **Zone** | A deployment area within a region, a single failure domain; regions generally have three or more zones | High availability: spread resources across zones to survive the loss of one |
| **Multi-region** | A large geographic area containing several regions, used by some managed services such as Cloud Storage, BigQuery and Spanner | Data stays available if one region is lost, managed by Google |
| **Edge location** (point of presence) | One of more than 200 sites where traffic enters and leaves Google's network, close to users | Fast entry onto the backbone, cached content, private connections |

How they work together: a user's request reaches the nearest edge location, travels on Google's backbone to the region that hosts the application, and is served by resources spread across several zones of that region. Resources have a scope: **zonal** (a Compute Engine virtual machine), **regional** (replicated across zones of one region), **multi-regional** or **global** (the network, load balancing, IAM).

| Requirement | Answer |
| --- | --- |
| Survive the failure of one data center | Deploy across several **zones** of a region |
| Survive the loss of a whole region | Replicate to **another region** or use a **multi-region** service |
| Keep data in one country or area | Choose a **region** in that area |
| Reduce latency for users worldwide | Deploy in regions near them and use **edge** caching |

> **Exam tip.** "High availability" in a stem usually means **multiple zones**; "disaster recovery" usually means **multiple regions**.

<!-- section: service-models | objectives: 1.2.4 -->
## Service models: IaaS, PaaS and SaaS

| Model | The provider manages | The customer manages | Google example | Benefits | Tradeoffs |
| --- | --- | --- | --- | --- | --- |
| **IaaS** | Data centers, hardware, network, virtualization | Operating system, middleware, runtime, application, data | Compute Engine | Most control and flexibility; closest to on premises, so easiest for moving existing applications | Most management work: patching, scaling, availability |
| **PaaS** | Everything up to the runtime | Application code and data | App Engine, Cloud Run | Developers focus on code; built-in scaling; faster delivery | Less control over the environment; must fit the platform's supported languages and limits |
| **SaaS** | The whole application stack, including updates | Using the application, its data and its user access | Google Workspace | Ready to use, no maintenance, predictable subscription | Least control and customization; dependence on the vendor's features |

Moving from IaaS to SaaS, the customer gives up control in exchange for less operational work. **Serverless** products such as Cloud Run and Cloud Run functions go furthest among developer platforms: no servers to manage, automatic scaling (including to zero) and payment only while code runs. In every model, the customer remains responsible for its data and for who can access it.

> **Exam trap.** "Most control over the operating system" points to **IaaS**; "focus only on code" points to **PaaS** or serverless; "use the software, no development" points to **SaaS**. Don't pick IaaS just because the company is moving an application: the stem decides by what the company wants to manage.

<!-- section: key-points -->
## Key points

- Private = one organization's own infrastructure; hybrid = on premises plus public cloud; multicloud = several public clouds.
- DNS turns names into IP addresses; latency is delay, bandwidth is capacity.
- Google's private backbone, Premium Tier, Cloud DNS, Cloud CDN and Cloud Interconnect make the network an asset for transformation.
- Zones → high availability; regions → proximity, residency and disaster recovery; edge locations → entry onto Google's network near users.
- IaaS gives the most control and the most work; SaaS the least of both; PaaS and serverless let teams focus on code.
