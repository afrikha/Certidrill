Network security is built from zones and from devices that sit between them. The exam asks you to place a server in the right zone, describe what a DMZ, a honeypot or a proxy server does, name the risks that virtualization and cloud bring, and tell an IDS from an IPS.

<!-- section: security-architecture | objectives: 2.3.1 -->
## Network security architecture

A **network security architecture** arranges the network in **zones of different trust** and forces the traffic between them through **control points** (firewalls, ACLs, proxies, IPS) where a policy is applied and logged.

| Zone | Trust | Contents |
| --- | --- | --- |
| **Inside** (internal network) | High | Users, internal servers, databases |
| **DMZ** (screened subnet) | Medium | Servers that the internet must reach |
| **Outside** (internet) | None | Everything the organization does not control |

Principles that the exam expects:

- **Defense in depth**: several independent layers (perimeter firewall, segmentation, IPS, host firewall, antivirus, MFA, encryption), so that one failed control does not expose everything.
- **Least privilege** between zones: deny by default, then allow only the flows needed.
- **Zero trust**: no implicit trust based on location. Every access request is authenticated and authorized, whether it comes from inside or outside the network.

<!-- section: dmz | objectives: 2.3.1 -->
## DMZ

A **DMZ** (demilitarized zone, or screened subnet) is a separate network segment for the servers that must accept connections from the internet: public web server, reverse proxy, email gateway, public DNS, VPN gateway. If one of them is compromised, the attacker is still outside the internal network.

| Flow | Policy |
| --- | --- |
| Internet to DMZ | Allowed only to the published services (for example TCP 443 to the web server) |
| Internet to inside | Denied |
| DMZ to inside | Denied, or only the few flows a service needs (for example the web server to one database port) |
| Inside to DMZ | Allowed for users and administration, as needed |

Two common designs: one firewall with three interfaces (inside, outside, DMZ), or two firewalls in series with the DMZ between them, so an attacker has to defeat both.

> **Exam trap.** Only the systems that the internet must reach go in the DMZ. The database behind a public website stays on the inside (or in its own protected zone), and the DMZ web server reaches it through one narrowly allowed flow.

<!-- section: virtualization-cloud | objectives: 2.3.1 -->
## Virtualization and cloud

**Virtualization** runs several virtual machines (VMs) on one physical host. The **hypervisor** isolates them: **type 1** (bare metal) runs directly on the hardware, as in data centers; **type 2** (hosted) runs as an application on a desktop operating system. **Containers** share the host's kernel, so their isolation is lighter than a VM's.

| Risk | Description |
| --- | --- |
| **VM escape** | Code in a VM breaks out to the hypervisor and reaches other VMs: patch the hypervisor |
| **VM sprawl** | Forgotten, unpatched VMs multiply: keep an inventory |
| **Invisible traffic** | VMs on the same host talk through a **virtual switch** that physical firewalls never see: filter with virtual firewalls or host firewalls |
| **Snapshots and images** | Copies of whole disks, with their data and credentials: protect and delete them like the original |

**Cloud computing** delivers resources on demand over the network. Service models: **IaaS** (virtual machines, networks), **PaaS** (a platform to run your code), **SaaS** (a finished application). Deployment models: **public**, **private**, **hybrid** and **community** cloud. Security follows the **shared responsibility model**:

| Who secures | IaaS | PaaS | SaaS |
| --- | --- | --- | --- |
| Physical data center, hardware, hypervisor | Provider | Provider | Provider |
| Operating system, patches | Customer | Provider | Provider |
| Application | Customer | Customer | Provider |
| Data, user accounts and access | Customer | Customer | Customer |

The most frequent cloud incidents come from the customer's side: storage left publicly readable, administrator accounts without MFA, overly open network rules.

> **Exam trap.** Moving to the cloud never transfers responsibility for your data and your user accounts. Even with SaaS, the customer decides who has access and with which authentication.

<!-- section: honeypot | objectives: 2.3.1 -->
## Honeypots

A **honeypot** is a decoy system that looks valuable (a fake server, fake credentials, fake files) but has **no legitimate use**. Any connection to it is therefore suspicious, which gives very reliable alerts. It is used to **detect** intruders early, to **study** their tools and techniques, and to divert them from real systems. A **honeynet** is a network of honeypots.

A honeypot must be **isolated and monitored**: if attackers take control of it, they must not be able to use it to reach production systems. It does not prevent attacks; it is a detection and research tool.

<!-- section: proxy | objectives: 2.3.1 -->
## Proxy servers

A **proxy server** receives a request, applies a policy and makes the request in place of the original party.

| Type | Placed in front of | Uses |
| --- | --- | --- |
| **Forward proxy** | The **clients** going to the internet | URL and content filtering, malware scanning, caching, logging of web use; hides the clients' addresses |
| **Reverse proxy** | The **servers** reached from the internet | Hides and protects the servers, TLS termination, load balancing, often with a web application firewall |
| **Transparent proxy** | Clients, without any setting on them | Traffic is redirected by the network; useful for guest networks |

> **Exam tip.** Ask in which direction the connections go. Employees' browsing that must be filtered and logged points to a forward proxy; a public website that must hide its servers points to a reverse proxy, usually in the DMZ.

<!-- section: ids-ips | objectives: 2.3.1 -->
## IDS and IPS

| | **IDS** (intrusion detection system) | **IPS** (intrusion prevention system) |
| --- | --- | --- |
| Placement | **Out of band**: receives a **copy** of the traffic (SPAN port, network TAP) | **Inline**: the traffic passes through it |
| Action | **Detects and alerts** | **Detects and blocks** (drops packets, resets connections) |
| Effect on traffic | None; it cannot stop the first malicious packet | Adds latency; a false positive blocks legitimate traffic; its failure can cut the link |

Detection methods:

- **Signature-based**: compares traffic with patterns of known attacks. Accurate and fast, but blind to new (zero-day) attacks until a signature exists.
- **Anomaly-based (behavior-based)**: learns a baseline of normal traffic and alerts on deviations. Can catch unknown attacks, with more false positives.

A **NIDS/NIPS** watches a network segment; a **HIDS/HIPS** runs on one host and sees its files, processes and decrypted traffic. **Snort** is a widely used open-source IPS; Cisco owns it and Cisco Talos writes its subscriber ruleset.

| Outcome | Meaning |
| --- | --- |
| **True positive** | Real attack, alert raised |
| **False positive** | Harmless traffic, alert raised (or blocked by an IPS) |
| **False negative** | Real attack, **no** alert: the most dangerous outcome |
| **True negative** | Harmless traffic, no alert |

> **Exam trap.** An IDS cannot block anything: if the requirement is to stop the attack automatically, the answer is an IPS (inline). If the requirement is no impact on production traffic, the answer is an IDS.

<!-- section: key-points -->
## Key points

- Zones of trust (inside, DMZ, outside) with control points between them; defense in depth, least privilege, zero trust.
- DMZ: only internet-facing servers; internet to inside denied; DMZ to inside denied or narrowly allowed.
- Virtualization: hypervisor type 1 or 2; risks of VM escape, sprawl, unseen inter-VM traffic, snapshots.
- Cloud: IaaS, PaaS, SaaS; the customer always secures its data and accounts.
- Honeypot: decoy with no legitimate use, every hit is suspicious; isolate it.
- Forward proxy protects clients; reverse proxy protects servers.
- IDS: copy of traffic, alerts. IPS: inline, blocks. Signature vs anomaly; a false negative is the worst outcome.
