Chapter 21 sized the fabric for bandwidth and latency. This chapter evaluates the three requirements that decide whether the design survives: what happens when a link or a switch fails, how the cluster grows without being rebuilt, and how tenants, workloads and management are kept apart. The answers differ between the frontend and the backend fabric, and most exam questions turn on that difference. The main sources are the Cisco AI POD design guides and Cisco's white paper [Addressing the Challenges of AI/ML Infrastructure](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-addressing-ai-ml-network-challenges.html).

<!-- section: failure-impact | objectives: 2.1.2 -->
## What each failure costs

Synchronous training makes every GPU wait for the slowest one. The effect of a failure therefore depends on **where** it happens, not only on how much bandwidth disappears.

| Failure | Effect on a training job | What limits the damage |
| --- | --- | --- |
| Backend link between a NIC and its leaf | One GPU is disconnected, so the **whole job halts** | Reliable optics, checkpoints, spare nodes, a multi-plane design if the servers support it |
| Backend leaf switch | Every GPU attached to that leaf loses backend connectivity; jobs that use them stop | Same, plus placing small jobs so that they do not all depend on one leaf |
| Leaf-to-spine link | The job **continues, slower**: a spine can receive more traffic than its remaining links can carry | More spines, weighted ECMP, dynamic load balancing |
| Spine switch | Same, on a larger scale | More spines |
| Frontend link or leaf | None, if the server is dual-homed and the surviving link is large enough | Two ports to two switches |
| Out-of-band switch | Traffic continues, but operators lose access to consoles and controllers | A pair of management switches |

Classic redundancy does not carry over to the backend. Cisco states that link aggregation and similar mechanisms are ineffective for GPU-to-GPU traffic, for two reasons: the server maps each GPU to one NIC, and the collective communication libraries limit what can be done in software. Bonding two of the eight backend NICs would also take away the bandwidth that the 1:1 GPU-to-NIC ratio was bought for.

> **Exam trap.** "Dual-home every NIC with a port channel" is right for the frontend and wrong for the backend. A backend with one 400 Gb/s port per GPU has no second path from the GPU to the fabric. Its protection is a clean physical layer, a restart from a checkpoint and spare capacity (chapter 24).

A **multi-plane** backend is the exception. The GPU traffic is spread over several independent fabrics that are not connected to each other. If one plane fails, the others still carry traffic. Cisco presents this as a way to gain both availability and scale, on condition that it is correctly implemented and supported by the GPU nodes. Without that support in the NICs and the libraries, a second plane is only a second network.

**Planned maintenance** follows the same logic. Graceful Insertion and Removal (GIR) [isolates a switch before its upgrade](https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-743245.html). Spines can be isolated one at a time while a job runs, at reduced capacity. A backend leaf cannot, because its GPUs have no other path: upgrade it between two jobs.

<!-- section: spine-capacity | objectives: 2.1.2 -->
## Capacity after a failure

Two spines are the minimum for redundancy, but they leave only half the capacity when one fails. In its [networking blueprint](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-data-center-networking-blueprint-for-ai-ml-applications.html), Cisco chooses four spines for this reason in an example where two would have been enough for simple redundancy.

| Spines, equal links to each | Fabric capacity left after one spine fails |
| --- | --- |
| 2 | 50 % |
| 4 | 75 % |
| 8 | 87.5 % |

A fabric that is non-blocking with all its spines becomes oversubscribed as soon as one is lost. If the requirement says "no more than 25 % degradation with one spine down", two spines fail the requirement whatever their speed, and four meet it exactly.

**Partial failures** are harder to handle than complete ones. Assume Leaf-1 reaches Leaf-2 through two spines, with two 400 Gb/s links from each spine to Leaf-2. One of the two links between Spine-2 and Leaf-2 fails:

- Spine-1 still offers 800 Gb/s towards Leaf-2, and Spine-2 only 400 Gb/s.
- Plain ECMP sees two valid next hops and still sends half of the traffic to each. At full load, Spine-2 receives 800 Gb/s for a 400 Gb/s exit, and congestion appears there.
- **Weighted ECMP (WCMP)** advertises the link bandwidth in BGP. Leaf-1 learns that the paths are now worth 2 to 1 and moves traffic towards Spine-1.

WCMP does not bring the lost 400 Gb/s back. It prevents the reduced path from being overloaded. Chapter 34 covers how load is distributed in detail.

The frontend is evaluated the same way: a redundant pair must carry the load **on one member**. Cisco's 2-8-9-400 design notes that NVIDIA recommends at least 12.5 Gb/s per GPU for storage and 25 Gb/s per GPU for user traffic. An eight-GPU server then needs 100 + 200 = 300 Gb/s. Two 200 Gb/s ports in an active/active port channel give 400 Gb/s in normal operation, but only 200 Gb/s after a failure. The server stays connected, with less than its target. If the requirement is full performance during a failure, two 200 Gb/s ports are not enough.

> **Exam tip.** Separate two requirements: *stay connected* after a failure and *keep the performance* after a failure. Two active/active links always meet the first. They meet the second only if the load fits on one of them.

<!-- section: scalability | objectives: 2.1.2 -->
## Growing the backend with scale units

The Cisco AI POD backend is a two-tier, non-blocking spine-leaf fabric built from **scale units**: a repeatable block made of a pair of leaf switches and as many GPU servers as the pair can hold. The [training design guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html) defines three types. The C885A gives each GPU its own 400 Gb/s port. In the C845A, two GPUs share one 400 Gb/s port, so the same switches hold twice as many GPUs at half the bandwidth each.

| Scale unit | Leaf pair | GPUs per unit, C885A / C845A | Maximum with 2 spines, C885A / C845A | Maximum with 4 spines, C885A / C845A |
| --- | --- | --- | --- | --- |
| Type 1 | N9K-C9332D-GX2B | 32 / 64 | 128 / 256 | 256 / 512 |
| Type 2 | N9K-C9364D-GX2A | 64 / 128 | 128 / 256 | 256 / 512 |
| Type 3 | N9364E-SG2 | 128 / 256 | 256 / 512 | 512 / 1024 |

Types 1 and 2 use N9K-C9364D-GX2A spines and Type 3 uses N9364E-SG2 spines. Three lessons for an evaluation:

- **The spine sets the ceiling.** Types 1 and 2 stop at the same size because they share the same spine. A bigger leaf only means fewer leaves.
- **Adding a scale unit is easy, adding spines is not.** A new unit needs free spine ports. A new spine pair needs **re-cabling**, because the uplinks of every leaf must be spread again over all spines. If the plan is 128 GPUs now and 256 next year, install the four spines from the start or accept a cabling outage.
- **Non-blocking has a radix limit.** With switches of R ports at one speed, a two-tier non-blocking fabric connects at most R² / 2 endpoints: 2,048 with 64 ports and 8,192 with 128 ports. Beyond that, the choices are a third tier (super spine), which adds switches on the path and latency, or several planes. Reserve spine ports for a future super spine from the start: they can no longer serve leaves, so the maximum size of the two-tier fabric is smaller.

| Requirement | Better choice |
| --- | --- |
| Add 32 GPUs per quarter up to a known maximum | Scale units, with the spine layer sized for the maximum on day one |
| Connect several finished non-blocking fabrics | Super-spine tier |
| More GPUs, less backend bandwidth accepted per GPU | 2:1 GPU-to-NIC servers on the same switches |
| Frontend growth at moderate cost | Start at 4:1 oversubscription, watch the utilization, add uplinks |

The 4:1 value is the design guide's safe starting point for the **frontend**. It would ruin a training backend. Plan addresses and VXLAN network identifiers for the final size too: renumbering GPU NICs in production is as disruptive as moving cables.

> **Exam trap.** A fabric that is "non-blocking today" may have no growth path. Check the free spine ports, not only the oversubscription ratio.

<!-- section: tenant-isolation | objectives: 2.1.2 -->
## Isolating tenants

A single-tenant training cluster works well on a simple routed underlay. When several departments or customers share the GPUs, the validated answer is an **MP-BGP EVPN VXLAN** fabric: a VNI isolates each tenant at Layer 2 and a VRF gives it a separate routing table. Each VRF has [its own address space](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/105x/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m_configuring_layer_3_virtualization.html), so two tenants can use the same prefix. To reach common storage, the training design guide leaks routes between each tenant VRF and a shared storage VRF. The white paper [on GPU as a service](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/building-aiml-dc-fabric-using-vxlan-evpn-for-gpuaas.html) gives customer A two servers (16 GPUs) in one VRF and customer B four servers (32 GPUs) in another.

The unit of allocation matters as much as the VRF:

| Allocation | Isolation | Use of the GPUs |
| --- | --- | --- |
| Whole servers per tenant | Strong and simple: no shared memory, NVLink or host | Wasteful if a tenant needs one or two GPUs |
| GPUs of the same server split between tenants | Needs more than the network | Better |

The design guide is explicit on the second row: putting the GPU NICs into different VRFs **is not sufficient** when the GPUs of one server can reach each other over NVLink. That traffic never enters the fabric, so no switch can filter it. Host-level partitioning is also needed (chapter 24).

> **Exam trap.** VRF and VNI isolation stop at the server's NIC. For two tenants who do not trust each other, the safest unit is the whole server. If a server is shared, the GPU interconnect must be partitioned as well.

<!-- section: security-controls | objectives: 2.1.2 -->
## Placing the security controls

RDMA transfers bypass the CPU and the kernel networking stack. That is why they are fast, and why host controls must be checked interface by interface: Cisco's [FlashStack AI POD guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_aipod_secure_enterprise_ai_factories_design_guide.html) warns that Cilium policies on the primary interface of a pod do not automatically protect its secondary interface, for example an SR-IOV virtual function used for RDMA. An inline firewall in the backend would add latency and become the slowest path that every GPU waits for. The backend is therefore protected by **isolation**: a dedicated fabric, no external connectivity, per-tenant VRFs. Inspection takes place in the frontend, where users, applications and data arrive.

| Requirement | Control | Where |
| --- | --- | --- |
| Separate tenants on shared switches | VRF and VNI with EVPN VXLAN | Fabric |
| Protect the perimeter of the AI environment | Cisco Secure Firewall | Frontend border |
| Stateful Layer 4 segmentation between servers | Cisco Hypershield on Smart Switches | Frontend access layer |
| Limit lateral movement between pods, see container traffic | Isovalent (Cilium, eBPF), default-deny policy with explicit allow rules | Kubernetes hosts, primary pod interface |
| Block prompt injection and unsafe model output | Cisco AI Defense | Application and model |
| Shield a switch from a known vulnerability before the upgrade | Cisco Live Protect | Supported Nexus switches |
| Encrypt the links between two buildings | MACsec at line rate | Switch ports of links that do not use PFC |
| Protect switch, server and BMC management | Separate out-of-band network, never used for inference or storage traffic | Management |
| Limit who can mount a dataset | Subnet-scoped access to the exports | Storage and its VLAN |

Two layers are easily confused. AI Defense works on **prompts, models and responses**. It does not segment a network. Isovalent and Hypershield segment **traffic**. They do not judge whether a prompt is malicious. A question that mentions "lateral movement" points to segmentation, and one that mentions "guardrails" or "red teaming of the model" points to AI Defense.

Live Protect is an interim control. A shield in monitor mode only records the activity that matches it, and protect mode blocks this activity. Start with monitor mode, review the results, then change to protect mode. The software update is still needed.

MACsec protects frames hop by hop on a physical link. VXLAN isolates but **does not encrypt**: a requirement for confidentiality on a link outside the data center is not met by adding a VNI.

> **Exam trap.** The [NX-OS 10.6(x) security guide](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m-configuring-macsec.html) states that priority flow control (PFC) and link-level flow control are not supported with MACsec. A lossless RoCEv2 link that relies on PFC cannot use MACsec, whatever its speed.

<!-- section: evaluation-method | objectives: 2.1.2 -->
## Evaluating a proposal

Read the requirements table first, then check the design in this order:

1. **Which fabric?** Backend, frontend, storage and management have different failure rules.
2. **Which failure must it survive?** Compute the capacity left, in the same units as the load.
3. **What size next?** Count free spine ports and look for re-cabling.
4. **Who shares it?** One team, several tenants per cluster, or several tenants per server.
5. **Where does untrusted traffic enter?** Inspection belongs there, not between GPUs.

Example: a design for 128 GPUs in C885A servers proposes Type 1 units, two N9K-C9364D-GX2A spines and one VRF. The requirements are growth to 256 GPUs without re-cabling, at least 70 % of fabric capacity with one spine down, and two tenants on separate servers. The first two requirements both reject the two spines: the maximum is 128 GPUs and only 50 % remains. Four spines give a maximum of 256 GPUs and leave 75 %. The third needs a second VRF, not a second fabric.

<!-- section: key-points -->
## Key points

- A failed NIC-to-leaf link halts the whole training job. A failed leaf-to-spine link slows it down.
- Link aggregation protects the frontend. It is ineffective for GPU-to-GPU traffic on the backend, where each GPU has its own NIC.
- Capacity left after losing one spine: 50 % with two, 75 % with four, 87.5 % with eight.
- WCMP advertises link bandwidth so that a partly failed spine receives less traffic. It does not restore capacity.
- A redundant pair keeps the performance only if one member can carry the whole load.
- Scale units grow the cluster in blocks. The spine layer sets the maximum, and adding a spine pair means re-cabling.
- 4:1 oversubscription is a starting point for the frontend, never for a training backend.
- EVPN VXLAN with a VRF per tenant isolates the fabric, but not GPUs of one server connected by NVLink.
- Inspect in the frontend and isolate the backend. AI Defense protects models, Isovalent and Hypershield segment traffic, MACsec encrypts links but does not work with PFC.
