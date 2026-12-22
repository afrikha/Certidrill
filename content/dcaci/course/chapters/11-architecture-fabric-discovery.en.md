An ACI fabric is a leaf-and-spine network of Nexus 9000 switches that takes its whole configuration from a cluster of controllers, the APICs. Before any tenant exists, the cluster must be formed and the switches must be discovered, addressed and registered. This chapter covers the topology and hardware (1.1.1), the virtual form of the controller (1.1.2) and the discovery process (1.4.1), including the choices you can't change later and the checks to run when a switch doesn't appear.

<!-- section: leaf-spine-topology | objectives: 1.1.1 -->
## Leaf-and-spine topology

Every leaf connects to every spine. Spines don't connect to each other, and leaves of the same tier don't connect to each other: if you cable them anyway, LLDP detects the mismatch, a fault is raised and the link is disabled. Everything that isn't a spine attaches to a leaf: servers, routers, firewalls, external switches, and the APICs.

| Role | What it does |
| --- | --- |
| Leaf | Tunnel endpoint for attached devices; bridges, routes and enforces contracts. A leaf with an L3Out is a **border leaf** |
| Spine | Forwards between leaves; holds the endpoint-to-tunnel-endpoint mapping (spine proxy); acts as MP-BGP route reflector; connects to the inter-pod network in Multi-Pod |
| APIC | Policy repository, management and monitoring point. **Not in the data path** |

Traffic between two ports of one leaf stays local. Any other traffic crosses exactly one spine in a two-tier fabric, so latency is predictable, and all uplinks are active thanks to equal-cost routing.

Three protocols run inside the fabric, and questions like to swap them:

| Protocol | Job |
| --- | --- |
| IS-IS | Underlay reachability between tunnel endpoint (TEP) addresses, in VRF `overlay-1` of tenant `infra` |
| COOP | Leaves report their endpoints to the spines |
| MP-BGP | Spreads external routes from border leaves to other leaves, with spines as route reflectors |

User traffic is encapsulated in VXLAN. Bridged traffic carries the VNID of the bridge domain; routed traffic carries the VNID of the VRF.

If all APICs are lost, existing traffic keeps flowing, because policy is already programmed in the switches. You lose the ability to change the configuration.

> **Exam trap.** The APIC isn't an SDN controller that sees packets, and an APIC isn't connected to a spine. "The controller is down, so endpoints can't communicate" is wrong.

A **multi-tier** fabric adds tier-2 leaves that connect to tier-1 leaves instead of spines. The nodes have the role tier-2-leaf, and the links between tiers count as fabric links. Tier-2 leaves accept EPGs, L3Outs and APICs, but aren't supported behind remote leaves.

<!-- section: hardware-roles | objectives: 1.1.1 -->
## Switch roles, APIC hardware and cluster size

Some Nexus 9000 models work only as leaf or spine, and others support both roles with a default one. Examples from current ACI releases:

| Model | Default role |
| --- | --- |
| 9500 chassis with ACI line cards | Spine only |
| N9K-C93180YC-FX3, N9K-C9336C-FX2 | Leaf only |
| N9K-C93600CD-GX, N9K-C9364C-GX, N9K-C9332D-GX2B | Leaf, can be a spine |
| N9K-C9316D-GX, N9K-C9364D-GX2A, N9K-C9348D-GX2A, N9K-C9408 | Spine, can be a leaf |

To change the role of a switch that isn't discovered yet, run `acidiag setrole <leaf/spine>` on its console; it reboots. You can also choose the other role during registration, which also reboots the switch.

Physical APICs are servers that connect in two ways: two fabric interfaces, cabled to **two different leaves** in an active-standby bond, and out-of-band management interfaces. The fabric links are not a port channel or a vPC.

| Cluster fact | Value |
| --- | --- |
| Default and recommended minimum size | 3 |
| Supported sizes | 1, and 3 to 9 |
| Data protection | Each shard of the database has 3 replicas on 3 APICs; one replica is the leader and takes writes |
| APICs 4 to 9 | Add scale, not a fourth copy of the data |
| Minority | A replica that can't see the other two becomes **read-only** |
| Healthy state | Fully Fit |

In a cluster of three, losing one APIC leaves every shard writable. Losing two makes the last one read-only: the fabric forwards, but you can't change policy. APICs find each other over the **infra** network, not over out-of-band management.

A **standby APIC** (IDs 21 to 29) holds no active role until you use it to replace a failed controller. A failed or removed controller must be decommissioned before its replacement is commissioned.

> **Exam trap.** Going from 3 to 5 APICs doesn't let you lose three controllers safely. A shard still has three replicas, so losing the three APICs that hold them loses that shard.

<!-- section: virtual-apic | objectives: 1.1.2 -->
## Virtual APIC

A virtual APIC runs the same controller software as a virtual machine. It is available on **VMware ESXi**, deployed from an OVF or OVA template in vCenter, and on **AWS**, deployed from a CloudFormation template.

| Connectivity | Who connects this way | Consequences |
| --- | --- | --- |
| Layer 2, directly attached | ESXi host cabled to leaves, with no intermediate switch or fabric interconnect | Works like a physical APIC: LLDP discovers the leaf, the infra VLAN reaches the VM |
| Layer 3, remotely attached | ESXi host elsewhere; **always** the case in AWS | APICs reach the fabric through an inter-pod network (IPN); their pod ID is 0; the round-trip time must be 50 ms or less |

Rules that turn into questions:

- With direct attachment, the port group must carry the infra VLAN, the in-band VLAN, and VLAN 0 for LLDP. LLDP must be **disabled on the VDS itself** so that the frames reach the VM.
- All virtual APICs of a cluster use the same size, and Cisco recommends one per host, with host clocks synchronized by NTP.
- vMotion is supported. vSphere HA and Fault Tolerance aren't: the cluster protects itself.
- A virtual cluster can't be moved between ESXi and AWS.
- With remote attachment, the IPN must provide routing (OSPF or BGP) to the spines and DHCP relay toward the APICs. Multicast (PIM Bidir) is needed only between pods, not for a single-pod fabric.

> **Exam tip.** "Controllers in AWS" implies remote attachment through a Layer 3 network and pod ID 0. An answer that mentions LLDP between the leaf and that controller is wrong.

<!-- section: cluster-bringup | objectives: 1.4.1 -->
## Bringing up the cluster

After you give the first APIC an out-of-band address, you browse to it and run the **APIC Cluster Bringup GUI**: choose the workflow (new cluster), the connection type, the cluster details, register the controllers, check the summary and deploy.

| Cluster detail | Default and rule | Change later? |
| --- | --- | --- |
| Cluster size | 3 | Yes, by expansion or reduction |
| Pod ID | 1 for the first pod (0 for remotely attached APICs) | – |
| TEP pool | /16 or /17 recommended; mustn't overlap any network the fabric reaches | **No**, wipe the fabric |
| Infrastructure VLAN | 3914 | **No**, wipe the fabric |
| GiPo pool | 225.0.0.0/15, prefix length must be 15 | **No**, wipe the fabric |

The TEP pool gives addresses to switches, APICs and vPC pairs. Its size limits growth, and each pod needs its own non-overlapping pool. Choose an infra VLAN that isn't reserved on devices that must carry it: Nexus switches running NX-OS reserve 3968 to 4095, and some UCS fabric interconnects reserve a range from 3915, so stay below 3915.

> **Exam trap.** A TEP pool that overlaps a corporate subnet can't be edited: the fabric must be wiped. Ask for a dedicated range before you type it.

<!-- section: discovery-sequence | objectives: 1.4.1 -->
## How a switch is discovered

Discovery is a cascade that starts at the leaf attached to APIC 1:

1. The APIC sends **LLDP** frames that carry the infra VLAN and its controller role.
2. The leaf learns the infra VLAN, programs it, and sends a **DHCP** request in it.
3. The switch appears in **Fabric > Inventory > Fabric Membership**, tab **Nodes Pending Registration**, with its serial number and node ID 0.
4. You **register** it with a node ID, a name and a pod.
5. The APIC assigns its TEP address; the switch downloads its policy and becomes active.
6. The registered leaf relays the DHCP requests of the **spines** behind it. You register them.
7. The spines do the same for the **other leaves**, and then for the other APICs attached to them. The cluster becomes Fully Fit.

If you register nothing, you see only the first leaf. That is normal, not a cabling fault.

| Registration field | Rule |
| --- | --- |
| Serial number | Identity of the switch, learned at discovery |
| Node ID | Above 100, because 1 to 100 are reserved for APICs. **Can't be changed** once assigned |
| Node name | Can be changed |
| Role | Spine, leaf, remote leaf, tier-2-leaf… |

You can prepare a switch before it arrives: in Fabric Membership, use **Actions > Create Fabric Node Member** with the serial number. The node stays Undiscovered until it is cabled, and the APIC matches it by **serial number**: a switch with another serial number appears as a new, unregistered node with node ID 0. The REST equivalent creates one `fabricNodeIdentP` object (POST to `/api/policymgr/mo/uni.json`):

```json
{ "polUni": { "children": [
  { "ctrlrInst": { "children": [
    { "fabricNodeIdentPol": { "children": [
      { "fabricNodeIdentP": { "attributes": {
          "serial": "FDO00000101", "name": "Leaf101",
          "nodeId": "101", "podId": "1" } } }
    ] } }
  ] } }
] } }
```

If the switch runs a release different from the target, the option for automatic firmware update at discovery upgrades it before it joins.

> **Exam tip.** Know the order: LLDP, infra VLAN, DHCP, registration, TEP address, policy download. And know the cascade: first leaf, spines, other leaves.

<!-- section: discovery-troubleshooting | objectives: 1.4.1 -->
## When a switch doesn't join

On the switch, `show discoveryissues` runs the checks in the order of the process. This leaf sees its neighbors but was never registered:

```text
Leaf102# show discoveryissues
Check02 - DHCP status                [FAIL]
    ERROR: node Id not configured
    ERROR: IP not assigned by dhcp server
    TEP IP: unknown Node Id: unknown Name: unknown
```

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| "node Id not configured" | The switch isn't registered | Register the serial number in Fabric Membership |
| No LLDP adjacency | Cable, transceiver, port, or switch running NX-OS software | Check the link and `show version` |
| Wiring issue `infra-vlan-mismatch` on `lldpIf` | The switch received or kept the infra VLAN of another fabric | Isolate it, then clean it with `acidiag touch clean` and `reload` |
| DHCP fails, node registered | The infra VLAN or the path to the APIC is broken upstream | Check the leaf or spine that relays |
| Policy download or SSL check fails | Certificate or clock problem | Fix the time, check the certificate |

On the APIC, `acidiag fnvread` lists the registered nodes. The columns are node ID, pod, name, serial number, TEP address, role, state and last update:

```text
101  1  Leaf101  FDO00000101  10.0.88.95/32  leaf  active  0
```

A state other than `active` means that the APIC doesn't currently reach the node over the infra network. For the controllers, `acidiag avread` shows what each APIC knows of the cluster. If APIC 2 doesn't join, compare fabric name, TEP pool, infra VLAN, GiPo pool, cluster size and firmware with APIC 1: one difference is enough.

To take a working switch out of traffic for hardware work, use maintenance mode (GIR) from Fabric Membership, then commission it back. Decommissioning removes it from the fabric.

<!-- section: key-points -->
## Key points

- Every leaf connects to every spine; everything else, APICs included, connects to leaves. APICs aren't in the data path.
- IS-IS for the underlay, COOP for endpoints, MP-BGP for external routes, VXLAN for user traffic.
- Cluster: 3 by default, up to 9, always three replicas per shard; a minority is read-only.
- Virtual APIC: ESXi (direct or remote) or AWS (always remote, pod ID 0); 50 ms maximum round trip; no vSphere HA or FT.
- TEP pool, infra VLAN and GiPo pool are permanent without a wipe.
- LLDP gives the infra VLAN, DHCP gives the TEP address after registration; discovery cascades from the first leaf to the spines to the other leaves.
- Node IDs start above 100 and don't change; `show discoveryissues` on the switch and `acidiag fnvread` show where the process stopped.
