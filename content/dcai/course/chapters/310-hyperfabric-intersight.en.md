Two Cisco services deploy AI infrastructure from the cloud, and they answer different questions. Cisco Nexus Hyperfabric designs, orders, cables and runs a network fabric, optionally with the GPU servers and storage around it. Cisco Intersight configures and maintains the compute: fabric interconnects, servers, GPUs assigned to nodes, firmware. This chapter covers objectives 3.3.3 and 3.3.4 at deployment level: the blueprint workflow of Hyperfabric, and what Intersight can and cannot do for GPU servers. The exam topics say "Hyperfabric"; the current product name is Cisco Nexus Hyperfabric. UCS policies themselves are in the previous chapters, and monitoring comes later.

<!-- section: hyperfabric-model | objectives: 3.3.3 -->
## What Hyperfabric is, and when to choose it

Hyperfabric is a cloud service operated by Cisco. The controller is not installed on site, and the switches connect to it. Cisco sells two options for AI:

| Option | What you get |
| --- | --- |
| **Cloud-managed networking** | A Hyperfabric Ethernet fabric. Servers, GPUs and storage from any vendor |
| **Full stack** | Hyperfabric network, Cisco UCS or Supermicro servers with NVIDIA GPUs, partner storage such as VAST Data, NVIDIA AI Enterprise as an option. The **Premier** license tier applies |

The [FAQ](https://www.cisco.com/c/en/us/products/collateral/data-center-networking/nexus-hyperfabric/nexus-hyperfabric-ai-faq.html) states that Supermicro support starts with the NVIDIA GB300 NVL72 rack-scale system. Every switch needs a subscription, and all the switches of one fabric use the same tier.

| Requirement | Tool |
| --- | --- |
| Few network engineers, no controller to install, many similar sites | **Nexus Hyperfabric** |
| Controller on premises, full control of templates and QoS values | **Nexus Dashboard** |
| Air-gapped site | **Nexus Dashboard**. Hyperfabric has no on-premises controller |
| Application policy in an existing ACI fabric | **APIC** |
| Server profiles, firmware and GPU assignment on UCS | **Intersight** |

If the cloud is unreachable, the switches keep forwarding, and routing protocols such as BGP keep running. What stops is management: no configuration change, and telemetry is buffered on the switches until the connection returns.

> **Exam trap.** A cloud controller does not put your data in the cloud. An Internet outage does not stop a training job on a Hyperfabric fabric. It stops you from **changing** the fabric.

<!-- section: hyperfabric-blueprint | objectives: 3.3.3 -->
## The blueprint

Everything starts with a **blueprint**, the logical design of the fabric, drawn before any hardware exists. Two routes lead to it:

- **From a template**: choose **AI clusters** or **Switch fabrics**, a topology and a size, then adjust.
- **Manual**: define the switch tiers and groups, their models, then a server tier.

Topologies go from a single leaf or a pair to a small mesh of 2 to 6 leaves, a two- or three-tier spine-leaf and super spines. The blueprint then produces the **bill of materials** (switches, servers, optics, cables) and the **cabling plan**.

For GPU servers, the server tier uses **rail groups**. Their width is the number of GPU servers, and their count is 8, currently the only possible value: one rail per backend NIC of the server. A rail group 16 servers wide therefore connects 16 × 8 = 128 backend NICs.

The cabling strategy has two independent settings:

| Setting | Option | Result |
| --- | --- | --- |
| Enforcement | **Strict** | Each pair gets exactly the requested connections, or a cabling error appears |
| Enforcement | **Best effort** | Missing ports are replaced by connections to other devices of the group |
| Port assignment | **Dense** | Consecutive ports of one device to consecutive ports of its peer; used between switches |
| Port assignment | **Distributed** | NIC 1 of every server to switch 1, NIC 2 to switch 2; used for servers, required for GPU servers |

> **Exam tip.** *Distributed* is the rail-optimized pattern. If the eight backend NICs of a server all land on one switch, the cabling does not follow the rails.

<!-- section: hyperfabric-deploy | objectives: 3.3.3 -->
## Deploying: push, claim, bind

1. **Create the organization** in the Hyperfabric portal and choose its region, EU or US. The region cannot be changed, and an organization cannot be deleted.
2. **Invite users** as Administrator, Read Write or Read Only.
3. **Design the blueprint** and save it. Export the bill of materials and order.
4. **Configure the ports.** Hyperfabric does not do it by itself: set each port as *Fabric*, *Host*, *Port channel*, *Routed* or *Unused*.
5. **Review, comment and push.** Edits are staged. They change nothing until they are pushed.
6. **Install and cable** with the cabling plan. The **On-site page** opens on a phone from a link or QR code and checks each connection as it is made.
7. **Connect the exit node**, the switch whose management port reaches the Internet. The other switches reach the cloud through it.
8. **Claim** each device: it now belongs to your organization. The first switch needs the claim code of its serial console. The next ones can be claimed without a code when they are connected directly to a claimed switch. A server can't be claimed through its BMC port.
9. **Bind** each device to its position in the blueprint. The model must match. You keep the configuration of the blueprint or that of the device. In the portal, the binding is a staged change too: **review and push it**, and the device then downloads its configuration.
10. **Validate**: a green outline means no issue, yellow an unexpected condition that should not disrupt, red a problem that can disrupt operation.

| Term | Question it answers |
| --- | --- |
| Claim | Who owns this serial number? |
| Bind | Which place in the design does it take? |
| Push | Which version of the design should run? |
| **Assertion** | Does reality match the design? For example, a cable in the wrong port |

The full-stack servers are claimed and bound in the same way. They also need the **Hyperfabric agent**, and the documented procedure sets the BlueField-3 adapter to **NIC mode**, power-cycles the server and installs the agent as a pod in the `cisco-hf` namespace. The cloud controller also offers a REST API, with Ansible and Terraform providers.

Lossless transport is part of the design: the data sheet describes RoCEv2 on a lossless backend, with NVIDIA adaptive routing on backend switches. Telemetry includes PFC pauses and ECN marks. When a question requires tuning the thresholds, look for Nexus Dashboard or NX-OS.

> **Exam trap.** A claimed switch with no configuration is not faulty. It has not been **bound**, or the binding has not been pushed. The same error exists in the design: a new leaf in the blueprint that was saved but never pushed does not exist for the fabric.

<!-- section: intersight-gpu-servers | objectives: 3.3.4 -->
## Intersight: what it manages for AI

Intersight sees GPU servers through three doors, and the available functions differ:

| Server | How it is claimed | What Intersight does |
| --- | --- | --- |
| **X-Series nodes with an X580p PCIe node** | Behind fabric interconnects, Intersight Managed Mode | Everything: domain, chassis and server profiles, firmware, GPU assignment by policy |
| **C-Series rack servers**, such as C240 M8 | Behind fabric interconnects, or standalone through the Cisco IMC | Server profiles and policies, firmware, operating system installation |
| **Dense GPU servers**, C885A M8 and C845A M8 | Standalone only | Inventory, health alerts, launch of the BMC or KVM, power actions, metrics, and operating system installation on the C885A |

Support for the dense GPU servers grows with the releases. Cisco's January 2026 design guide didn't yet list operating system installation on the C885A M8; the [Help Center](https://intersight.com/help/saas/operate/servers) now does, and it also accepts server profiles for the C845A. Read the version in the question.

Consequences for a deployment plan:

- An eight-GPU C885A does not receive its backend network from a LAN Connectivity Policy or a domain profile. Its NICs connect directly to the backend leaves.
- The Kubernetes control nodes of the same cluster, often X-Series nodes, use the full profile model.
- With the Hyperfabric full stack, Hyperfabric manages the servers at a high level, and detailed server management uses Intersight, bought separately.

Intersight exists as SaaS and as a virtual appliance, Connected or Private. The **Private Virtual Appliance** answers an air-gapped requirement on the compute side.

<!-- section: pcie-connectivity-policy | objectives: 3.3.4 -->
## Assigning GPUs with the PCIe Connectivity Policy

A UCS X580p PCIe node holds up to four GPUs that belong to no server by nature. The **X9516 X-Fabric** modules connect them to compute nodes, and the **PCIe Connectivity Policy** in the server profile decides the assignment. A mapping names a CPU, a number of GPUs (1 or 2), a GPU model and an optional SmartNIC. A policy holds at most two mappings, one per CPU.

| GPUs for the server | Mappings |
| --- | --- |
| 1 | One mapping of 1 |
| 2 | One mapping of 2, or two mappings of 1 |
| 4 | Two mappings of 2 |
| 3 | **Impossible**: the second mapping copies the count and model of the first |

Rules to apply to an exhibit:

- A server uses **one GPU model** only, including a GPU in its own mezzanine slot.
- An X580p occupies slots 1-2, 3-4, 5-6 or 7-8, with at most two per chassis.
- GPUs in slots 1 to 4 serve compute nodes in slots 1 to 4, and slots 5 to 8 serve slots 5 to 8.
- GPUs linked by NVLink go to the same server.
- A mapping with only a SmartNIC is not supported.
- A change that modifies the devices **reboots the server immediately**. Redeploying an unchanged mapping has no effect.

> **Exam trap.** A chassis has free GPUs in slots 1-2 and a compute node in slot 6 that needs them. No policy can do it: the halves of the chassis are separate. Move the node to slot 3 or 4, or the PCIe node to slots 5-6 or 7-8 where there is room.

<!-- section: intersight-profile-workflow | objectives: 3.3.4 -->
## Rolling out many nodes

For AI nodes that must be identical, templates matter more than profiles:

1. Claim the fabric interconnects, then deploy the **domain profile**: ports, VLANs, NTP, System QoS. This first deployment also starts the discovery of the servers.
2. Create the policies: BIOS, boot order, storage, power, LAN connectivity, PCIe connectivity.
3. Build a **server profile template** with them.
4. Create a **resource pool**. A Server Pool Qualification Policy can fill it by hardware: minimum and maximum number of GPUs, GPU model, vendor.
5. **Derive** the profiles, up to 100 per action and 400 per template.
6. **Deploy**, then **Activate**.
7. Install the operating system, by hand or with the [Intersight wizard](https://intersight.com/help/saas/resources/installing_an_operating_system) (Advantage tier). Don't unassign the profile of a standalone server during the installation: the workflow fails.

**Deploy** stages the configuration. **Activate** reboots the server to apply it. The option **Reboot Immediately to Activate** joins the two. During a training run, deploy now and activate in the maintenance window.

| Status | Meaning |
| --- | --- |
| Not Deployed | Server assigned, nothing sent yet |
| **Inconsistent**, reason *Not Deployed* | A policy changed after the last deployment |
| **Inconsistent**, reason *Not Activated* | Staged, waiting for a reboot |
| **Inconsistent**, reason *Out of Sync* | Someone changed the server outside Intersight. Drift is checked every 30 minutes, but not for every policy |
| OK | The server matches the profile |

A profile attached to a template cannot be edited: change the template, or detach the profile first. Editing the template updates all its profiles but **reboots nothing** until each one is deployed and activated.

**Drift detection has limits.** In Intersight Managed Mode, it doesn't cover the BIOS, Boot Order, Storage, Virtual Media and Syslog policies. The profile stays *OK* after such a change.

> **Exam trap.** One of 32 **standalone** C-Series servers slows the whole job after a BIOS change made in its Cisco IMC. The template is not the culprit. The profile is *Inconsistent, Out of Sync*: view the changes, then deploy it again. With an X-Series node in Intersight Managed Mode, the same change is **not** reported.

Policy-driven configuration, templates, and Ansible or Terraform automation need the **Essentials** tier. **Advantage** adds operating system installation, Workflow Designer, tunneled vKVM and, among other functions, metrics collected every minute instead of every 10 minutes.

<!-- section: key-points -->
## Key points

- Nexus Hyperfabric: a cloud controller run by Cisco, with a network-only or a full-stack option. No on-premises controller. A cloud outage stops changes, not traffic.
- Order: organization, blueprint, bill of materials, ports, push, cabling, exit node, **claim, bind**, push the binding, assertions.
- Rail groups count 8; GPU servers use *distributed* cabling. *Strict* reports an error where *best effort* adapts.
- Intersight manages X-Series and C-Series servers with profiles. On the C885A M8 it offers inventory, health, power actions and operating system installation. Its backend NICs aren't configured by a server profile.
- The PCIe Connectivity Policy assigns 1, 2 or 4 GPUs of an X580p, of one model, within the same half of the chassis, with an immediate reboot.
- Template, derive, deploy, activate. *Not Deployed*, *Not Activated* and *Out of Sync* are three different causes of *Inconsistent*. In Intersight Managed Mode, a BIOS change at the endpoint is not detected.

Sources: [Hyperfabric Getting Started](https://www.cisco.com/c/en/us/td/docs/dcn/hyperfabric/software/cisco-nexus-hyperfabric-getting-started.html), [Hyperfabric Configure Fabrics](https://www.cisco.com/c/en/us/td/docs/dcn/hyperfabric/software/cisco-nexus-hyperfabric-configure-fabrics.html), [AI Solutions with Cisco Nexus Hyperfabric data sheet](https://www.cisco.com/c/en/us/products/collateral/data-center-networking/nexus-hyperfabric/nexus-hyperfabric-ai-ds.html) and [FAQ](https://www.cisco.com/c/en/us/products/collateral/data-center-networking/nexus-hyperfabric/nexus-hyperfabric-ai-faq.html), [Intersight Servers](https://intersight.com/help/saas/configure/servers), [Configuring UCS Server Policies](https://intersight.com/help/saas/resources/server_policies).
