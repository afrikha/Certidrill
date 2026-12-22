Endpoint learning is how the ACI fabric finds out which MAC and IP addresses exist and behind which leaf and port they sit. This chapter covers the endpoint table, local and remote endpoints, the COOP database on the spines, aging, moves with bounce entries, the settings that restrict learning, and the protections against endpoints that move too often.

Topology for the chapter: Leaf101 and Leaf102 are a vPC pair, Leaf103 is a standalone leaf, Spine201 and Spine202 are the spines. Tenant `Prod` has the VRF `VRF1`. Host A (10.1.1.1) is in bridge domain `BD-Web` behind Leaf101, host B (10.1.2.1) is in `BD-App` behind Leaf103.

<!-- section: endpoint-basics | objectives: 2.1.1 -->
## What an endpoint is

An endpoint is **one MAC address plus zero or more IP addresses** (/32 for IPv4, /128 for IPv6). The endpoint table of an ACI leaf replaces two tables of a traditional switch:

| Table on a leaf | Content |
| --- | --- |
| Endpoint table | MAC addresses and host IP addresses, in place of the MAC table and the ARP entries for hosts |
| Routing table (RIB) | Bridge domain subnets, external prefixes, L3Out routes |
| ARP table | Only the next hops of L3Out connections |

Two consequences:

- **The data plane teaches IP addresses.** A leaf learns the source IP of a routed packet, not only the content of ARP messages.
- **L3Outs are the exception.** On an L3Out the leaf learns the MAC address from the data plane but not the IP addresses: external prefixes come from routing, and the next hop is resolved with ARP.

<!-- section: local-remote | objectives: 2.1.1 -->
## Local and remote endpoints

| | Local endpoint | Remote endpoint |
| --- | --- | --- |
| Learned from | A front-panel port of this leaf | A packet that arrives from another leaf through a spine |
| Content of the entry | One MAC and its IP addresses | One MAC **or** one IP address |
| Points to | Local interface and encapsulation VLAN | Tunnel to the TEP of the other leaf (or of the vPC pair) |
| Reported to the spines | Yes, with COOP | No: it is a cache of this leaf only |
| Default aging | 900 seconds | 300 seconds |

**Local learning.** The leaf always learns the source MAC. It learns the source IP only when unicast routing is enabled on the bridge domain, from an ARP packet or from an IP packet that the leaf **routes**. A bridged IP packet therefore teaches only the MAC.

**Remote learning** depends on the VXLAN network identifier (VNID) of the packet:

| Packet received from the fabric | VNID | The leaf learns |
| --- | --- | --- |
| Bridged traffic | Bridge domain VNID | Remote MAC |
| Routed traffic | VRF VNID | Remote IP |
| ARP request, ARP flooding enabled | Bridge domain VNID | Remote MAC and remote IP |
| ARP request, ARP flooding disabled | VRF VNID | Remote IP |

The remote entry has a purpose beyond the location: it gives the ingress leaf the EPG of the destination, so the ingress leaf can enforce the contract. Without the entry, the packet goes to the spine proxy and the **egress leaf** enforces the contract.

**vPC peers synchronize** the endpoints learned on their vPCs, and the entry points to the virtual TEP shared by the pair. For a host attached to one peer only (orphan port), the other peer also knows the endpoint through synchronization. Both peers must map the encapsulation VLAN in the same way, from the same VLAN pool.

> **Exam trap.** A missing remote endpoint is not a fault. The table is conversational: Leaf103 holds an entry for host A only after traffic from A has reached Leaf103.

<!-- section: coop-proxy | objectives: 2.1.1 -->
## COOP and the spine proxy

Leaf switches report each local endpoint to the spines with the **Council of Oracle Protocol (COOP)**. The spines keep the complete mapping database: endpoint, VNID and TEP. Leaf switches keep only their local endpoints and the remote ones they talk to.

When the ingress leaf does not know the destination, the packet can go to the **spine proxy**, an anycast TEP owned by the spines:

1. The leaf encapsulates the packet toward the proxy TEP.
2. The spine looks up the destination in its COOP database.
3. **Hit**: the spine rewrites the outer destination to the TEP of the egress leaf and forwards the packet.
4. **Miss**: the result depends on what was looked up.

| Lookup that misses in COOP | Result |
| --- | --- |
| Destination **IP** in a bridge domain subnet | **ARP glean** (silent host detection): the leafs that have the subnet send an ARP request from the bridge domain SVI. The host answers and is learned |
| Destination **MAC** (unknown unicast in hardware proxy mode) | The spine **drops** the frame |

ARP glean needs unicast routing and a subnet on the bridge domain. It does not depend on the ARP flooding or Layer 2 unknown unicast settings. A silent host in a Layer 2-only bridge domain cannot be gleaned.

> **Exam tip.** Local endpoints on the leaf, all endpoints on the spines, remote endpoints as a cache. To check that the fabric knows a host at all, look in the COOP database on a spine.

<!-- section: aging-retention | objectives: 2.1.1 -->
## Aging and the endpoint retention policy

Timers come from the **End Point Retention** policy (**Tenants > tenant > Policies > Protocol > End Point Retention**). A bridge domain or a VRF that selects none uses the default policy of the tenant `common`.

| Parameter | Default | Taken from the policy of |
| --- | --- | --- |
| Local endpoint aging interval | 900 s | Bridge domain (MAC and IP) |
| Remote endpoint aging interval | 300 s | Bridge domain for a MAC, **VRF** for an IP |
| Bounce entry aging interval | 630 s | Bridge domain for a MAC, **VRF** for an IP |
| Hold interval | 300 s | Bridge domain |
| Move frequency | 256 moves | Bridge domain |

- The recommended bounce interval is **twice the remote aging interval plus 30 seconds** (2 × 300 + 30 = 630), so that a bounce entry outlives the stale remote entries it serves.
- For a local endpoint with an IP address, the leaf checks that the host is alive before the entry expires: at 75 % of the interval it sends **three ARP requests** (host tracking). MAC-only endpoints and remote endpoints are not tracked.
- By default the IP addresses of one MAC live together: traffic from any of them keeps all of them. A server that changed address keeps its old IP in the table. **IP Aging** (**System > System Settings > Endpoint Controls > IP Aging**, disabled by default) ages and tracks each IP address separately.

<!-- section: moves-bounce | objectives: 2.1.1 -->
## Endpoint moves and bounce entries

A virtual machine moves from Leaf101 to Leaf103. The fabric updates three places only:

1. The VM sends traffic or a gratuitous ARP. **Leaf103** learns it as a local endpoint and reports it to a spine with COOP.
2. The **spine** updates its database and tells the old leaf.
3. **Leaf101** replaces its local entry with a **bounce entry** that points to Leaf103.

The other leafs still have a remote entry that points to Leaf101. Their packets reach Leaf101, which bounces them to Leaf103. Each of these leafs corrects its entry when it receives traffic from the endpoint at its new location.

If the new leaf has learned only the MAC so far, the old leaf installs a bounce entry for the MAC and a **bounce-to-proxy** entry for the IP: packets for the IP go to the spine proxy. When an IP bounce entry ages out, the endpoint announce function removes the stale remote entries on the other leafs.

> **Exam trap.** The stale entry problem appears when an endpoint moves **behind an L3Out**. The IP is no longer learned as an endpoint, so no bounce entry is created. Traffic that comes in from the L3Out even refreshes the old remote entry, which then never ages out. Clear it on the leaf with `clear system internal epm endpoint key vrf Prod:VRF1 ip 10.1.2.1`.

<!-- section: learning-controls | objectives: 2.1.1 -->
## Settings that restrict learning

| Setting | Where, default | Effect |
| --- | --- | --- |
| **Limit IP Learning To Subnet** | Bridge domain, enabled | No local learning of an IP outside the bridge domain subnets. The MAC is still learned |
| **Enforce Subnet Check** | **System > System Settings > Fabric Wide Setting**, disabled; recommended | Fabric-wide. Local learning only if the source IP belongs to the ingress bridge domain; remote IP learning only if the IP belongs to a bridge domain subnet of the VRF that is present on this leaf. Makes the previous option unnecessary |
| **Disable Remote EP Learn** | Same page, disabled | Border leafs stop learning remote IP addresses. Historical workaround for stale entries; the current design guidance is to leave it cleared |
| IP data-plane learning, disabled | VRF, bridge domain subnet, or host address on an EPG; learning is enabled by default | IP addresses are learned from ARP, gratuitous ARP and neighbor discovery only, not from routed packets |

Limit IP Learning To Subnet does not drop the packet, and it does not prevent another leaf from learning the IP as a remote endpoint. Only Enforce Subnet Check covers both cases. Enabling Enforce Subnet Check flushes the local IP addresses outside the subnets and all remote IP addresses.

Disable IP data-plane learning when the **same IP address is legitimately sent from several places**: active/active NIC teaming without a port channel (transmit load balancing), or a mainframe virtual IP address (VIPA). For a server with two active links, a vPC is the first choice: it removes the flapping without changing the learning.

When the option is disabled **per subnet or per host**, the bridge domain needs L2 Unknown Unicast set to Flood and ARP Flooding enabled, or ARP between its hosts fails. A gratuitous ARP then teaches an address only if **GARP based detection** is also enabled on the bridge domain (chapter 22). The VRF option enables this detection by itself.

<!-- section: move-protection | objectives: 2.1.1 -->
## Rogue endpoints, loop protection and dampening

Three features react to an endpoint that moves too often. They differ in the scope of the action:

| Feature | Trigger (default values) | Action |
| --- | --- | --- |
| **Rogue EP Control** | 6 moves of a MAC or an IP in 60 s | Freezes **the endpoint only** (static entry) for 1800 s and raises fault F3013 |
| **EP Loop Protection** | 4 moves of a MAC in 60 s | Disables **a port** (default) or learning in **the whole bridge domain** |
| Endpoint move dampening | Move frequency 256, all endpoints of the bridge domain together (retention policy) | Stops learning in **the whole bridge domain** during the hold interval |

Dampening also reacts to a mass failover. If the old path goes down, its endpoints are flushed and nothing is counted. If the old link stays up, every endpoint counts as a move: tune Move Frequency to the number of endpoints on one path, up to 1024.

The first two are under **System > System Settings > Endpoint Controls** and are **disabled by default**. When Rogue EP Control is enabled, the other two no longer take effect. Rogue EP Control is usually preferred because one faulty server does not affect its neighbors. To release an endpoint before the hold time ends, fix the cause, then right-click the leaf in **Fabric > Inventory** and choose **Clear Rogue Endpoints**.

<!-- section: verify | objectives: 2.1.1 -->
## Verification

In the GUI, open the EPG, then **Operational > Client End-Points**. The learning source shows `learn` for ARP or data-plane learning, `vmm` when only the VMM domain reported the virtual machine, and `vmm, learn` for both. On a leaf:

```text
Leaf101# show endpoint ip 10.1.1.1
+-----------------------------------+---------------+-----------------+--------------+-------------+
     VLAN/                           Encap           MAC Address       MAC Info/       Interface
     Domain                          VLAN            IP Address        IP Info
+-----------------------------------+---------------+-----------------+--------------+-------------+
46                                        vlan-2501    0000.1001.0101 L                      eth1/3
Prod:VRF1                                 vlan-2501          10.1.1.1 L                      eth1/3
```

The number 46 is the internal VLAN of the leaf, not the VLAN on the wire. Useful flags: `L` local, `V` vPC-attached, `O` peer-attached, `B` bounce, `D` bounce-to-proxy, `S` static, `H` VTEP. A remote entry shows a `tunnel` interface instead of a port.

| Question | Check |
| --- | --- |
| Is the host known on its leaf? | `show endpoint ip 10.1.1.1` or `show endpoint mac` with the address |
| Which leaf does `tunnel4` lead to? | `show interface tunnel 4` for the destination TEP, then `acidiag fnvread` on the APIC |
| Does the spine know the host? | `show coop internal info ip-db` on a spine, or **Protocols > COOP > End Point Database** of the spine in **Fabric > Inventory** |
| Is an endpoint quarantined? | `moquery -c faultInst -f 'fault.Inst.code=="F3013"'` on the APIC |

How to read the result:

- MAC present, no IP: check unicast routing, the subnet and the learning limits.
- Endpoint on the leaf but not on the spine: check COOP.
- Local entry on two leafs that are not vPC peers: suspect a move or a duplicate address.

<!-- section: key-points -->
## Key points

- An endpoint is one MAC with zero or more IP addresses. IP learning requires unicast routing on the bridge domain.
- Local endpoints: learned on front-panel ports, reported with COOP, 900 s. Remote endpoints: cached from fabric traffic, MAC or IP, 300 s.
- Bridge domain VNID teaches a remote MAC; VRF VNID teaches a remote IP.
- The spines hold all endpoints. A COOP miss triggers ARP glean for an IP and a drop for a MAC.
- After a move, COOP, the new leaf and the old leaf are updated. The old leaf keeps a bounce entry for 630 s.
- Limit IP Learning To Subnet is a local, per bridge domain control. Enforce Subnet Check is fabric-wide and also covers remote learning.
- Rogue EP Control acts on the endpoint, EP Loop Protection on the port or bridge domain. Both are disabled by default.
- Same IP address from several locations: use a vPC, or disable IP data-plane learning at VRF, subnet or host level.
