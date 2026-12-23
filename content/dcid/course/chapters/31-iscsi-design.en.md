iSCSI carries block storage over TCP/IP, on Ethernet switches that a data center already has. Availability must come from the design: which paths exist, who chooses between them, and which addresses keep them apart. This chapter covers objective 3.1.1. Chapter 32 gives iSCSI its share of a link, chapter 21 covers UCS Ethernet, and chapter 35 compares storage protocols.

<!-- section: path-model | objectives: 3.1.1 -->
## What makes a path

A Fibre Channel host sees two physical fabrics. With iSCSI, you create the two fabrics yourself, with vNICs, VLANs and subnets.

| Element | Role in the design |
| --- | --- |
| **Initiator** | The host. It has **one** iSCSI name, whatever the number of network adapters |
| **Portal** | On the target, an IP address and a TCP port; on the initiator, an IP address only. Each controller has several. Some arrays announce one virtual portal, which redirects the login to a physical port |
| **Session** | The relation between an initiator and a target. RFC 7143 allows several TCP connections in one session, with a default maximum of **1** |
| **Path** | One host interface to one portal. The multipathing software of the host sees each path and chooses |

The number of paths follows from the reachability, not from the cabling alone:

```text
Host: 1 interface in VLAN A, 1 interface in VLAN B
Array: 2 controllers, each with 1 portal in A and 1 portal in B

Paths in A: 1 x 2 = 2    Paths in B: 1 x 2 = 2    Total: 4

After the loss of fabric A:      2 paths, both controllers
After the loss of controller 1:  2 paths, both fabrics
After both losses together:      1 path (controller 2 on B)
```

With controller 1 on fabric A only and controller 2 on fabric B only, the loss of controller 1 **and** fabric B cuts the storage. Cisco's FlashStack guides connect each host to both controllers, and cross the links of each controller through both fabrics.

For the number of sessions per host, follow the array vendor.

<!-- section: multipathing | objectives: 3.1.1 -->
## Who provides the redundancy

| Option | Survives | Limits |
| --- | --- | --- |
| **Multipathing on the host**, two interfaces, two VLANs | The loss of an interface, a switch, a fabric or a controller | Configured on every host; two address plans |
| **One vNIC with fabric failover** | The loss of a fabric | No load sharing between fabrics, and a fault in the only VLAN stops everything |
| **Port channel from the server** | The loss of a link or, with vPC switches, of a switch | Works only between the server and its neighbors: it can't choose another controller. Impossible across two fabric interconnects (chapter 21) |
| **Two interfaces in one VLAN and one subnet** | The loss of an interface or a switch | Both paths share a broadcast domain; the routing table of the host may use only one interface |

Cisco's FlashStack designs use the first option. The multipathing software watches the **whole** path, from the host to the portal of a controller. A port channel watches only its own links.

A port channel also doesn't make one TCP connection faster, because the hash keeps a flow on one member. Multipathing with a **round robin** policy spreads the commands over several sessions. In VMware ESX, two other policies use one path at a time: after a repair, *Fixed* returns to the preferred path, and *Most Recently Used* stays on the new one.

Between switches, or from a fabric interconnect to a vPC pair, a port channel is the right tool. Ask whether the stem wants to protect a **link** or to have independent **paths to storage**.

**Port binding.** By default, a software initiator can leave the choice of the interface to the routing table of the host. The FlashStack guide for vSphere 8.0 therefore asks for iSCSI port binding, with one subnet per fabric. VMware's vSphere 9.0 documentation excludes binding when the portals or the host interfaces are in different subnets. The two pages disagree, so follow the support statement of the array and of the operating system.

> **Exam trap.** Two adapters aren't two paths. If both interfaces are in the same subnet and nothing binds the sessions, the host can send all the storage traffic through one of them.

<!-- section: vlans-subnets | objectives: 3.1.1 -->
## One VLAN and one subnet for each fabric

| | One VLAN for both fabrics | One VLAN and one subnet per fabric |
| --- | --- | --- |
| Loop or duplicate address | Can touch every path | Touches one fabric |
| Choice of interface | Ambiguous for the routing table | Obvious: each portal is on one connected subnet |

An example plan:

```text
                 Fabric A (VLAN 3110)    Fabric B (VLAN 3120)
Subnet           192.168.110.0/24        192.168.120.0/24
Controller 1     192.168.110.11          192.168.120.11
Controller 2     192.168.110.12          192.168.120.12
Host addresses   192.168.110.50-.250     192.168.120.50-.250
Gateway          none                    none
MTU              9000                    9000
```

**No routing.** Cisco's guides recommend few network hops and no routing for the iSCSI LAN: routing adds latency, complexity and exposure. With a route between the two VLANs, an interface can also open sessions to the portals of the other fabric. The cost of no routing: initiators and targets must share the VLAN, so it must reach every rack that needs the storage.

**Static addresses, pools or DHCP.** With static addresses or pools, the storage doesn't depend on a DHCP server. Pools avoid manual entry: one per fabric.

**Size the subnet for the final number of hosts.** Add the portals, and a second address for each host if the boot configuration and the running system use different ones.

```text
120 hosts x 2 addresses + 4 portals = 244 addresses per VLAN
/25 = 126 usable   too small
/24 = 254 usable   fits, 10 free
/23 = 510 usable   fits, with growth
```

<!-- section: ucs-iscsi | objectives: 3.1.1 -->
## iSCSI in a UCS domain

| Design element | Choice | Reason |
| --- | --- | --- |
| vNICs | Two for iSCSI, one on fabric A and one on fabric B | One path per fabric |
| Fabric failover | **Off** on these vNICs | The host must see the failure and use its other path (chapter 23) |
| VLANs | VLAN A on the first vNIC only, VLAN B on the second only | A and B stay separate |
| Initiator name | One per host, from an IQN pool | The name follows the service profile to another server |
| Addresses | One IP pool per fabric | A pool can't serve two subnets |
| MTU | 9000 on the vNIC, 9216 on the switches | Every hop must accept the frame |

**Boot from iSCSI** makes a server stateless: the service profile holds the initiator name, the addresses and the targets. Give both boot interfaces a target on **each** controller. In Intersight, these elements are in the LAN connectivity, iSCSI boot and boot order policies of the server profile.

Keep iSCSI on its own vNICs. On a vNIC shared with virtual machines, one policy decides failover, VLANs and priority for both.

<!-- section: switch-side | objectives: 3.1.1 -->
## On the switches

| Design | How | When |
| --- | --- | --- |
| **Dedicated switches** | Two switches for storage only | Strict separation; one more network to buy and operate |
| **Shared switches, separate VLANs** | VLAN A and VLAN B on the data center switches | The usual choice; needs QoS (chapter 32) |
| **Array on the fabric interconnects** | Appliance ports | One small domain (chapter 22) |

**vPC pair.** Fabric interconnects usually connect to a vPC pair, with one port channel each. A frame of VLAN A can then arrive on switch 2, while the array port that it needs is on switch 1. It crosses the **peer link**. The FlashStack design allows both iSCSI VLANs on the peer link and on both port channels. Plan bandwidth there.

**Cross the array ports.** Each switch gets a port of each controller **and** a port in each VLAN: controller 1 in A and controller 2 in B on switch 1, the opposite on switch 2. After the loss of a switch, both controllers and both VLANs remain.

This is a compromise: A and B now share switches, and one wrong change can touch both. "The two storage networks must have no switch in common" calls for a separate switch for each VLAN.

**MTU.** Jumbo frames must be accepted end to end: host, vNIC, virtual switch, every Ethernet switch, array port. With one hop at 1500 bytes, the login works, because its packets are small, and the large transfers fail. If one hop can't be changed, use 1500 everywhere.

> **Exam trap.** Switches at 9216 and hosts at 9000 aren't a mismatch: the switches must accept **at least** what the hosts send.

<!-- section: bandwidth-failure | objectives: 3.1.1 -->
## Bandwidth when a fabric is lost

Multipathing uses all the paths in normal time, which hides a lack of capacity until the first failure. Size each fabric for the whole critical load:

```text
90 hosts x 2 Gbps of storage at peak = 180 Gbps

Array ports                       Normal     One fabric lost
2 controllers x 1 x 100G per fabric   400        200 Gbps  -> enough
2 controllers x 2 x 25G per fabric    200        100 Gbps  -> too small
```

In the second design, the load is 90 % in normal time, and only 100 of 180 Gbps can pass after a failure. Check the host link, the uplinks and the peer link in the same way.

<!-- section: decision | objectives: 3.1.1 -->
## Decision table

| Requirement in the stem | Choice |
| --- | --- |
| Storage survives the loss of a fabric or a controller | Two interfaces, multipathing, each controller in both fabrics |
| A fault in one VLAN must leave a working path | One VLAN and one subnet per fabric |
| Storage can't be reached from other networks | iSCSI VLANs without routing |
| Diskless servers, quick replacement | iSCSI boot, identities in the service profile |
| One hop can't carry jumbo frames | MTU 1500 on the whole path |

<!-- section: worked-example | objectives: 3.1.1 -->
## Worked example: a regional hospital

**Requirements.**

- (a) 120 diskless hosts at the end of the project. In each iSCSI VLAN, a host uses one address to boot and one for the running hypervisor.
- (b) A duplicate address or a loop in one VLAN must leave a working path.
- (c) During the upgrade of a controller, the loss of a switch or of a fabric interconnect must not cut the storage.
- (d) The storage network isn't routed.
- (e) After one failure, 1.5 Gbps per host.

**Calculation.** Addresses: 120 × 2 = 240, plus 2 portals per VLAN = 242. Bandwidth: 120 × 1.5 = 180 Gbps.

| Option | a | b | c | d | e |
| --- | --- | --- | --- | --- | --- |
| 1. One iSCSI vNIC with fabric failover, one /24 | Yes | **No** | Yes | Yes | Yes |
| 2. Two vNICs, one VLAN, one /23 | Yes | **No** | Yes | Yes | Yes |
| 3. Two VLANs, two /24, controller 1 on A only, controller 2 on B only, 2 × 100G each | Yes | Yes | **No** | Yes | Yes |
| 4. Two VLANs, two /25, each controller on both | **No**: 126 addresses | Yes | Yes | Yes | Yes |
| 5. Two VLANs, two /24, portals reached through a gateway | Yes | Yes | Yes | **No** | Yes |
| **6. Two VLANs, two /24, no gateway, each controller on both with 1 × 100G per fabric** | Yes | Yes | Yes | Yes | Yes |

**Failure test of option 6.** Four array ports of 100G. The loss of a fabric or of a controller leaves 200 Gbps, more than 180. During an upgrade of controller 1, the loss of fabric A leaves one port of 100 Gbps: the storage stays online, as (c) asks. Requirement (e) covers **one** failure only.

**Cost.** Two VLANs in every rack, and multipathing on 120 hosts. Each /24 has only 12 free addresses: for more hosts, take a /23 now.

<!-- section: key-points -->
## Key points

- A path is one host interface to one portal. Count the paths after each failure.
- Redundancy for iSCSI comes from multipathing on the host. A port channel protects links and doesn't choose a controller.
- One vNIC, one VLAN and one subnet per fabric, with fabric failover off. Each controller has a portal in both.
- No routing for the iSCSI VLANs, and as few hops as possible.
- Size subnets for the final number of hosts, with boot addresses and portals.
- Jumbo frames: from end to end or not at all.
- With a vPC pair, iSCSI traffic can cross the peer link.
- Each fabric must carry the whole critical load.

Sources: [RFC 7143, iSCSI](https://www.rfc-editor.org/rfc/rfc7143), [FlashStack with vSphere 8.0 and UCS M7, design](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_m7_vmware_8_ufs_fc.html), [FlashStack with UCS X-Series, design](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_vsi_xseries_70u2_design.html), [FlashStack with iSCSI, deployment](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_vsi_vmware_vsphere_70.html), [FlashStack with ACI Multi-Pod](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/ucs_flashstack_vsi_m5_multipod.html), [VMware path selection policies](https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/9-0/vsphere-storage/understanding-multipathing-and-failover-in-the-esxi-environment/vmware-psps.html), [VMware iSCSI port binding](https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/9-0/vsphere-storage/configuring-iscsi-and-iser-adapters-and-storage-with-esxi/setting-up-network-for-iscsi-and-iser-with-esxi/multiple-network-adapters-in-iscsi-or-iser-configuration.html).
