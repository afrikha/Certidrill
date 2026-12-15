Once the shared responsibility model says which layers are yours, the cloud workloads themselves need protection: the network paths into, out of and between them, the applications they expose, the data they hold, and the processes running inside them. SCOR names two Cisco products for that job (objective 3.4): **Cisco Multicloud Defense**, inline network security for public clouds, and **Cisco Secure Workload**, microsegmentation and workload visibility wherever the workload runs. Objective 3.6 adds the concepts of application and workload security, including **eBPF**, the Linux kernel technology behind a new generation of workload sensors.

<!-- section: cloud-security-layers | objectives: 3.4.1 -->
## Network, application and data security in the cloud

| Layer | Threat examples | Controls |
| --- | --- | --- |
| Network | Exposed management ports, lateral movement between workloads, data sent to attacker-controlled hosts | Cloud-native security groups, ingress and egress inspection, east-west segmentation, FQDN filtering |
| Application | Injection and other web attacks, Layer 7 DoS, abuse of exposed APIs | Web application firewall (WAF), IPS, TLS inspection with a reverse proxy, API security |
| Data | Public storage, exfiltration, unencrypted data | Encryption at rest and in transit, key management, data loss prevention (DLP), CASB for SaaS data |
| Workload | Vulnerable packages, malicious processes, compromised containers | Hardening, vulnerability management, runtime protection, microsegmentation |

Traffic directions matter in every cloud design:

- **Ingress**: from the internet or users to applications (WAF, IPS, TLS decryption).
- **Egress**: from workloads to the internet (FQDN and URL filtering, antimalware, DLP), the path an attacker uses for command and control and exfiltration.
- **East-west**: between workloads, subnets, VPCs or VNets (segmentation, IPS), the path of lateral movement.

> **Exam trap.** Security groups and network ACLs filter on addresses and ports; they do not decrypt TLS, inspect payloads for exploits or filter by FQDN. A requirement such as "allow outbound updates only to `updates.example.com`" or "block SQL injection to the web tier" needs an inspecting gateway or WAF, not a security group.

<!-- section: multicloud-defense | objectives: 3.4.1 -->
## Cisco Multicloud Defense

Multicloud Defense is security delivered as a service for AWS, Azure, Google Cloud and Oracle Cloud Infrastructure. It has two components:

| Component | Role |
| --- | --- |
| Multicloud Defense Controller | The SaaS control plane, opened from Cisco Security Cloud Control (formerly Cisco Defense Orchestrator): onboards cloud accounts, discovers assets, holds the policy, orchestrates gateways, logs and alerts |
| Multicloud Defense Gateway | The data plane, deployed as a PaaS component inside the customer's cloud account: a cloud-native load balancer in front of gateway instances, with built-in self-healing and auto-scaling |

**Gateway roles**

| Gateway | Protects | Typical engines |
| --- | --- | --- |
| Ingress | Inbound traffic to applications and workloads | Reverse proxy with TLS decryption, WAF, Layer 7 DoS protection, IPS |
| Egress | Outbound and east-west traffic | Forward proxy with TLS decryption, FQDN and URL filtering, antimalware, IPS, DLP |

A gateway in **forwarding mode** allows or denies traffic without inspecting its contents; Cisco says it is typically used for east-west flows and for egress filtering by IP address, Layer 4, tags and FQDN. **Proxy mode** (forward proxy for outbound clients, reverse proxy for inbound applications) is required to inspect encrypted traffic, and IDS/IPS, DLP, antivirus and antimalware, the Layer 7 firewall and the WAF depend on it.

**Deployment models**

| Model | Where gateways run | Use |
| --- | --- | --- |
| Centralized (hub) | In a service VPC/VNet (security VPC) used as a hub; traffic from application VPCs is routed through it | One inspection point for many VPCs, east-west between VPCs |
| Distributed | In each VPC/VNet/VCN | Ingress and egress stay local to each VPC |
| Combined | Both: some flows go through gateways in the central security VPC/VNet/VCN, others through gateways in the application VPCs | Mix of the two: each flow is sent to the central gateways or to the local ones, as the design requires |

In every model the gateways run in the customer's own cloud accounts, so the customer's traffic stays within its cloud account boundaries.

**Discovery and dynamic policy.** After a cloud account is onboarded, the controller continuously discovers networks and workloads (virtualized, containerized, serverless) and builds an **inventory** of resources and their relationships. Policies refer to **tags** and dynamic address objects rather than fixed IP addresses, so a new instance tagged `app=web` is protected the moment it appears. Rule sets group the rules applied to traffic. Customers can drive the whole setup from Terraform in their DevOps pipelines.

> **Exam tip.** Multicloud Defense answers network questions in public clouds: inbound WAF and IPS, outbound FQDN filtering and DLP, east-west inspection, across several clouds from one SaaS controller. It does not put an agent on the workload; that is Secure Workload's approach.

> **Exam trap.** FQDN filtering works in forwarding mode, without decryption; IPS and DLP do not. A requirement to inspect outbound or east-west HTTPS for exploits or sensitive data needs a gateway in proxy mode.

<!-- section: secure-workload | objectives: 3.4.1 -->
## Cisco Secure Workload

Cisco Secure Workload (formerly Tetration) delivers **zero-trust microsegmentation** for workloads in any location and form factor (bare-metal servers, virtual machines, containers in Kubernetes and OpenShift, on premises or in public clouds), to contain lateral movement. It is offered as SaaS or on premises (hardware appliances or a virtual appliance on VMware).

**Telemetry**

| Source | What it gives |
| --- | --- |
| Software agents on the workloads | Network flows, network interfaces, the process tree, installed packages and their vulnerabilities (CVEs), unused open ports |
| Agentless: NetFlow, IPFIX, ERSPAN (through an ingest appliance), firewalls and load balancers | Flows where agents cannot be installed |
| Public cloud flow logs (VPC flow logs) | Cloud workload flows |
| Connectors (Cisco ISE, ServiceNow, cloud connectors) | Context and labels: user, asset owner, cloud tags |

**Policy model**

1. **Labels**: key-value pairs that describe each workload (environment, application, tier).
2. **Scopes**: groups of workloads defined by labels, arranged in a **hierarchical scope tree**; a policy created in a scope applies to the workloads of its descendant scopes.
3. **Policy discovery**: from the observed flows, Secure Workload suggests an allow-list policy for the application in a workspace.
4. **Policy analysis**: review, analyze and approve the policy, then **enforce** it. Agents do not enforce anything until you tell them to.
5. **Policy decommissioning**: policy insights such as hit count, usage pattern and last-used information show which rules are no longer used, so they can be removed.

**Enforcement** uses the operating system's own filtering: the Windows Filtering Platform on Windows, IP filters on Linux. Where no agent runs, Secure Workload can push policy to cloud-native security groups and network security groups, Cisco firewalls and load balancers. Because policies are written against labels, they automatically apply to labeled workloads added to inventory and stop applying when workloads are removed.

> **Exam trap.** Secure Workload's microsegmentation is an **allow list**: the goal is to permit only the flows the application needs and deny the rest. Enforcing a policy before policy discovery has seen all legitimate flows (monthly batch jobs, backups) breaks the application; that is why the workflow is discover, analyze, approve, then enforce.

| Requirement | Product |
| --- | --- |
| Block exploits in inbound HTTPS to an AWS web tier | Multicloud Defense ingress gateway |
| Allow outbound traffic from Azure VMs only to approved FQDNs | Multicloud Defense egress gateway |
| Restrict which processes and ports on-premises and cloud servers can talk to each other | Secure Workload |
| List servers running a package with a known CVE | Secure Workload (agent inventory) |

<!-- section: workload-security-concepts | objectives: 3.6.1 -->
## Application and workload security concepts

A **workload** is any unit of compute that runs an application: a bare-metal server, a virtual machine, a container, or a serverless function. A **cloud workload protection platform (CWPP)** protects those workloads, typically with an agent on the physical or virtual machine and on containers. A **cloud-native application protection platform (CNAPP)** consolidates these tools: in the analyst paper Cisco publishes on CNAPP, CWPP functionality is the foundation, cloud security posture management (CSPM) and cloud infrastructure entitlement management (CIEM) are added, and the platform spans the application lifecycle from development and testing to production. The concepts the exam expects:

| Concept | What it means for a workload |
| --- | --- |
| Hardening | Remove unneeded services, packages and open ports; apply a configuration baseline such as a CIS Benchmark |
| Vulnerability management | Inventory packages, match them to CVEs, prioritize with CVSS and exposure, patch or rebuild |
| Least privilege | Minimal permissions for the workload's identity, processes and service accounts |
| Microsegmentation | Allow only the required flows between workloads (zero trust applied east-west) |
| Runtime protection | Watch process behavior, file and network activity while the workload runs, and alert or block on deviation |
| Immutable workloads | Fix by rebuilding from a scanned image instead of patching a running container |
| Application security | WAF and API protection in front, secure coding and dependency scanning behind (DevSecOps, chapter 34) |

Containers change the picture: they are short-lived, share the host kernel, and are replaced rather than patched. Security moves to the image (scan before deployment), to the orchestrator (who may deploy what), and to the **kernel** of the host, the one place that sees every process, file and connection of every container. That is where eBPF comes in.

<!-- section: ebpf | objectives: 3.6.1 -->
## eBPF for workload visibility and enforcement

**eBPF** runs sandboxed programs in a privileged context such as the operating system kernel, without changing kernel source code or loading kernel modules. BPF originally stood for Berkeley Packet Filter; eBPF is now a standalone term.

| Element | What to know |
| --- | --- |
| Hooks | eBPF programs are event-driven: they attach to predefined hooks (system calls, function entry and exit, kernel tracepoints, network events) or to kernel probes (kprobes) and user probes (uprobes) placed almost anywhere |
| Verifier | Before loading, checks that the loading process holds the required privileges (unless unprivileged eBPF is enabled, only privileged processes can load programs) and that the program is safe: it always runs to completion, uses no uninitialized variables, does not access memory out of bounds |
| JIT compiler | Translates the bytecode into the machine's instruction set, so programs run efficiently |
| Maps | Data structures (hash tables, arrays, ring buffers, LRU, longest prefix match...) shared between eBPF programs and user-space applications |
| Helper functions | A stable kernel API: eBPF programs cannot call arbitrary kernel functions or read arbitrary kernel memory |

Why security teams use it:

- **Security observability at low overhead**: fine-grained data on process execution, file access and network connections, collected in the kernel, for every container on the host, without changing the applications.
- **Runtime enforcement**: preventive policy for applications and containers, applied in the kernel where the event happens instead of after a log has been analyzed.
- **High-performance networking and load balancing**, including network policy between Kubernetes workloads.

The alternative to eBPF was a **kernel module**: code that must be rewritten as kernels change and that can crash or corrupt the kernel, because it runs with no security boundary. eBPF trades that for verified, sandboxed programs.

Projects listed on ebpf.io show the security uses: **Cilium** (eBPF-based networking, security and observability), **Tetragon** (eBPF-based security observability and runtime enforcement), **Falco** (cloud-native runtime security), **Tracee** (Linux runtime security and forensics). On the Cisco side, Cisco Isovalent Runtime Security is among the products the Cisco Security Cloud app sends to Splunk.

> **Exam trap.** eBPF is not a firewall product or a Cisco feature: it is a Linux kernel capability that security tools use as a sensor and enforcement point. The verifier checks that a program is safe to run, not that what it does is benign, which is why loading eBPF programs is restricted to privileged processes.

<!-- section: key-points -->
## Key points

- Cloud traffic directions: ingress (WAF, IPS), egress (FQDN filtering, DLP, antimalware), east-west (segmentation).
- Multicloud Defense: SaaS controller (from Security Cloud Control) plus PaaS gateways in the customer's AWS, Azure, Google Cloud and OCI accounts; ingress and egress gateways; forwarding mode (no content inspection) versus proxy mode (needed for decryption, IPS, DLP, antimalware, WAF); centralized, distributed or combined models; tag-based policy from continuous discovery; Terraform.
- Secure Workload: zero-trust microsegmentation; agents (flows, processes, packages, CVEs) or agentless telemetry; labels, scopes; policy discovery, analysis, enforcement (OS filtering or cloud security groups) and decommissioning.
- Workload security: hardening, vulnerability management, least privilege, microsegmentation, runtime protection, immutable images; CWPP protects workloads, CNAPP builds on it with CSPM and CIEM across the lifecycle.
- eBPF: verified, sandboxed kernel programs on hooks, with maps and helpers; low-overhead security observability and runtime enforcement (Cilium, Tetragon, Falco).
