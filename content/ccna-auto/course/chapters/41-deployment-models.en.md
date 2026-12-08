An application has to run somewhere and be reached by someone. The exam asks you to say where it should run (private cloud, public cloud, hybrid cloud or the edge), on what (virtual machines, bare metal servers or containers) and which network services stand between the user and the code (firewalls, DNS, load balancers and reverse proxies). Questions are short situations with a requirement such as "lowest latency", "no capital expense", "data must stay on site" or "start in seconds": recognize the attribute that decides, then pick the model or the type.

<!-- section: edge-computing | objectives: 4.1.1 -->
## Edge computing and its benefits

Cisco defines edge computing as a distributed IT architecture that processes data close to its source: compute, storage, networking and security are placed at the site where the data is produced (a factory floor, a store, a branch, a vehicle, a cell tower) instead of sending every byte to a central data center or a public cloud region.

| Benefit | Why it comes from processing close to the source |
| --- | --- |
| Lower latency | The round trip to a distant data center disappears: a machine controller, a video analytics model or a point of sale reacts in real time |
| Less WAN bandwidth, lower cost | Raw data (sensor streams, video) is filtered, aggregated or analyzed locally; only results, alarms or summaries go to the center |
| Privacy and security of data in transit | Sensitive data is processed locally and fewer copies cross the network, which reduces exposure during transmission |
| Local autonomy | A site keeps working on its own processing when the WAN link is slow or down |

Typical uses: industrial IoT (machine monitoring, predictive maintenance), retail (in-store analytics, inventory), healthcare (patient monitoring) and AI inference near cameras and sensors. The costs: many small sites to deploy, patch and secure, limited power and space, little IT staff on site; central automation is what makes them manageable.

> **Exam trap.** Edge computing does not replace the cloud. Long-term storage, model training, fleet-wide analytics and management usually stay central; the edge handles the time-sensitive or bandwidth-heavy part. An answer that says "edge computing removes the need for a data center" is wrong.

| Requirement | Answer |
| --- | --- |
| A robot arm must stop within milliseconds when a sensor trips | Process at the edge (latency) |
| 200 cameras per store; the WAN link cannot carry the video | Analyze video at the edge, send only events (bandwidth) |
| Train a model on data from every store | Central cloud or data center, then deploy the model to the edge |

<!-- section: deployment-models | objectives: 4.2.1 -->
## Private, public, hybrid cloud and edge

NIST SP 800-145 defines cloud computing by five essential characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity and measured service. It names three service models (IaaS, PaaS, SaaS) and four deployment models: private, community, public and hybrid. The exam topic lists private, public, hybrid and edge.

| Model | Who owns and operates the infrastructure | Attributes the exam expects |
| --- | --- | --- |
| Private cloud | One organization (on its premises or hosted for it alone) | Full control of hardware, data location and security; capital expense (CapEx); the organization buys for peak capacity and runs everything; elasticity limited to what it owns |
| Public cloud | A provider, shared by many tenants | No hardware to buy, pay as you go (operating expense, OpEx); fast elastic scaling; global regions; the provider runs the infrastructure, the customer secures what it deploys (shared responsibility); less control over location and hardware |
| Hybrid cloud | Two or more distinct cloud infrastructures (NIST: private, community or public) bound together so that data and applications can move between them; in practice, usually private plus public | Keep sensitive data or legacy systems private, use the public cloud for bursts (cloud bursting), new services or disaster recovery; more complex networking, identity and operations |
| Edge | Compute at or near the data source, often managed centrally | Lowest latency to local devices and users, local data processing, works with intermittent connectivity; many small distributed sites |

A NIST **community cloud** is shared by organizations with common concerns. **Multicloud** means using services from several cloud providers. It is not a NIST deployment model and the two terms overlap: an exam answer of "hybrid" usually describes private plus public bound together, while several separate public providers used for different workloads are described as multicloud.

| Requirement | Model |
| --- | --- |
| Regulation requires patient records to stay in the hospital's own data center | Private cloud |
| A start-up wants no hardware purchase and capacity that follows demand | Public cloud |
| Keep the customer database on premises, run seasonal web front ends in a public cloud | Hybrid cloud |
| Process sensor data on the factory floor with minimal delay | Edge |

> **Exam trap.** "Private cloud" is about who uses the infrastructure, not where it is: a private cloud can be hosted in a provider's facility as long as it is dedicated to one organization. And a virtualized server room is not a cloud unless users get self-service, pooling and elasticity.

> **Exam tip.** CapEx points to private cloud, OpEx and pay-per-use to public cloud, "best of both" or "burst" to hybrid, "close to the source" or "milliseconds" to edge.

<!-- section: deployment-types | objectives: 4.3.1, 4.3.2, 4.3.3 -->
## Virtual machines, bare metal and containers

The deployment **type** is the unit that runs the application, whatever the model.

**Bare metal.** The operating system and application run directly on a physical server, with no virtualization layer: all the CPU, memory and specialized hardware (GPUs, fast NICs), no hypervisor overhead, no noisy neighbor. The price: one tenant per server, slow provisioning (racking, OS installation), often low utilization, and moving the workload means reinstalling it.

**Virtual machines.** A hypervisor divides one physical server into several VMs, each with virtual hardware and its own complete guest operating system and kernel, so Linux and Windows VMs can share a host. A **type 1** hypervisor runs directly on the hardware (VMware ESXi, KVM, Microsoft Hyper-V); a **type 2** hypervisor runs as an application on a host OS (Oracle VirtualBox), mainly for desktops and labs. VMs give strong isolation, better utilization than bare metal, snapshots and live migration, but each carries a full OS to store, boot and patch.

**Containers.** A container packages an application with its dependencies and runs as an isolated process that shares the host's **kernel** with every other container (Linux namespaces isolate what it sees, cgroups limit what it consumes). With no guest OS to boot, containers are small and start in seconds, and they run the same way on a laptop and in production. Isolation is weaker than a VM's (a kernel flaw affects every container on the host), and a Linux container needs a Linux kernel, which Docker Desktop provides on Windows and macOS through a lightweight VM.

| Attribute | Bare metal | Virtual machine | Container |
| --- | --- | --- | --- |
| What is shared | Nothing | Physical host, through the hypervisor | Host OS kernel |
| Own OS kernel | Yes | Yes (guest OS) | No |
| Typical size | Whole server | Gigabytes | Megabytes |
| Start time | Minutes to hours (provisioning, boot) | Minutes | Seconds or less |
| Isolation | Physical | Strong (hypervisor) | Process level (namespaces, cgroups) |
| Best for | Maximum performance, direct hardware access, dedicated tenancy | Different OSs on one host, legacy apps, strong multi-tenant isolation | Microservices, CI/CD, fast scaling, portable dev-to-prod |

The types combine: containers commonly run inside VMs (a Kubernetes cluster on cloud VMs) or on bare metal (to avoid the hypervisor layer).

> **Exam trap.** Containers do not each have their own operating system kernel. A stem that says "each container includes a full guest OS" describes a VM. Conversely, "run a Windows application and a Linux application on the same host with separate kernels" calls for VMs, not containers.

| Requirement | Type |
| --- | --- |
| Database needs every CPU cycle and direct access to NVMe drives | Bare metal |
| Run a legacy application that requires its own Windows Server OS next to Linux servers on one host | Virtual machines |
| Scale a microservice from 2 to 50 instances in seconds | Containers |

<!-- section: firewalls-dns | objectives: 4.9.1 -->
## Firewalls and DNS in application deployment

**Firewalls** decide which traffic may reach the application and which traffic it may send. A stateful firewall tracks connections: once an outbound or allowed inbound connection is established, its return traffic is allowed automatically. Firewalls sit at the perimeter, between tiers (web, application, database) and on hosts (Linux `iptables`/`nftables`, cloud security groups). Deploying an application means opening only what it needs:

| Flow | Typical rule |
| --- | --- |
| Internet users to the web tier | Allow TCP 443 (and TCP 80 only to redirect to HTTPS) |
| Web tier to application tier | Allow the application port only (for example TCP 8080) from the web tier's addresses |
| Application tier to database | Allow the database port only from the application tier |
| Administrators | SSH (TCP 22) or the management API only from a management network |
| Everything else | Deny (implicit or explicit) |

An application that runs locally but cannot be reached after deployment points first to a missing firewall rule. A **web application firewall (WAF)** inspects HTTP content (Layer 7) to block attacks such as SQL injection and cross-site scripting, which a port-based firewall cannot see.

**DNS** maps names to addresses so that clients and services never hard-code IP addresses. An `A` record maps a name to an IPv4 address, an `AAAA` record to an IPv6 address, a `CNAME` record makes a name an alias of another name. Each record has a **TTL** that tells resolvers how long to cache it. DNS matters for deployment because:

- clients reach the application by a stable name (`api.example.com`) while the servers behind it change;
- a migration or a failover to another site is a DNS change, delayed by long TTLs because clients keep the cached answer: lower the TTL before a planned move;
- one name can return several addresses (round-robin DNS) or location- and health-aware answers (global server load balancing);
- split DNS gives internal and external clients different addresses for the same name.

> **Exam trap.** A deployment that works by IP address but fails by name is a DNS problem (missing record, wrong record, stale cache), not a firewall problem. After a DNS change, clients that still reach the old server are using a cached answer until the TTL expires.

<!-- section: load-balancers-reverse-proxies | objectives: 4.9.1 -->
## Load balancers and reverse proxies

A **load balancer** presents one virtual IP address and name to the clients and spreads their connections or requests over a pool of servers. It brings:

- **scalability**: add servers to the pool (horizontal scaling);
- **availability**: **health checks** take a failed server out of rotation; servers can be drained for maintenance;
- **algorithms**: round robin, weighted round robin, least connections, source-IP hash;
- **session persistence** (sticky sessions) when user state lives on one server.

A **Layer 4** load balancer decides on IP addresses and TCP or UDP ports without reading the content. A **Layer 7** load balancer reads HTTP: it can route `/api/` to one pool and `/images/` to another, insert headers or route on the host name; it must terminate TLS to read encrypted HTTP.

A **reverse proxy** receives the clients' requests on behalf of one or more back-end servers and forwards them; clients only ever see the proxy. A **forward proxy** is the opposite: it acts on behalf of clients that go out to the Internet.

| Reverse proxy function | Benefit |
| --- | --- |
| TLS termination | Certificates managed in one place; back ends can be simpler |
| Hiding the back ends | Internal addresses, ports and server software are not exposed; one entry point to protect |
| Routing by path or host | One public name fronts several services (microservices) |
| Caching and compression | Static content served from the proxy, less load on the application |
| Security controls | Rate limiting, authentication, WAF rules applied before the request reaches the application |
| Load balancing | Most reverse proxies (NGINX, HAProxy, Envoy) also spread requests over several servers |

```text
Client --HTTPS 443--> api.example.com (DNS A record: 203.0.113.10)
   --> Firewall (allow TCP 443 to 203.0.113.10)
   --> Load balancer / reverse proxy 203.0.113.10 (TLS terminated, health checks)
         --> app1 10.0.1.11:8080   healthy
         --> app2 10.0.1.12:8080   healthy
         --> app3 10.0.1.13:8080   failed health check, no traffic
```

> **Exam trap.** A load balancer is a kind of reverse proxy, but a reverse proxy is not necessarily a load balancer: one in front of a single server still gives TLS termination, caching and hiding. And a forward proxy protects clients, not servers.

> **Exam tip.** Behind a reverse proxy or load balancer, the application sees the proxy's address as the source of each request. The original client address travels in a header such as `X-Forwarded-For`; logs and rate limits that use the source address must read it.

<!-- section: key-points -->
## Key points

- Edge computing processes data near its source: lower latency, less WAN bandwidth and cost, less sensitive data in transit, local autonomy. The central cloud keeps training, storage and fleet management.
- Private cloud: one organization, control, CapEx. Public cloud: shared provider infrastructure, pay as you go, elastic. Hybrid: both, connected, workloads move between them. Edge: compute at the data source.
- Bare metal: no hypervisor, full hardware, slow to provision. VM: hypervisor, own guest OS and kernel, strong isolation, minutes to boot. Container: shares the host kernel, packages dependencies, megabytes, seconds to start.
- Firewalls open only the ports each tier needs; a WAF inspects HTTP content. DNS gives stable names; TTL controls how long an old answer is cached.
- Load balancers spread traffic over a pool with health checks and algorithms (round robin, least connections); Layer 7 balancing reads HTTP. Reverse proxies front the servers: TLS termination, hiding, routing, caching; forward proxies act for clients.
