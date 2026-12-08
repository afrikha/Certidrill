Virtualization separates a logical function from the hardware that runs it. ENCOR covers it at two levels. **Device virtualization** (objective 2.1) runs many virtual machines on one server, with a hypervisor sharing out the hardware and a virtual switch connecting the machines. **Network virtualization** (objective 2.3) builds overlays on top of a routed underlay: LISP separates an endpoint's identity from its location, and VXLAN carries Layer 2 frames across a Layer 3 network. Both objectives are "Describe": expect role, component and comparison questions, not configuration.

<!-- section: hypervisors | objectives: 2.1.1 -->
## Hypervisors: type 1 and type 2

A hypervisor lets several operating systems share one host machine. It gives each virtual machine a slice of the CPU, memory, storage and network, and isolates the machines from one another.

| | Type 1 (native, bare metal) | Type 2 (hosted) |
| --- | --- | --- |
| Runs on | Directly on the server hardware | As an application on top of a host operating system (Windows, macOS, Linux) |
| Layers between VM and hardware | Hypervisor only | Hypervisor and host OS |
| Performance and overhead | Better: no general-purpose OS in the path | Lower: the host OS also consumes resources and schedules the hypervisor |
| Typical use | Data centers, private clouds, network functions virtualization (NFV) at branches | Labs, testing, a desktop that needs another OS |
| Examples | VMware ESXi | VMware Fusion, VMware Player, Oracle VirtualBox |

Cisco's virtual routers follow this split: the Cisco IOS XRv 9000 installation guide supports selected Type 1 hypervisors and states that installation on Type 2 hosted hypervisors (VMware Fusion, VMware Player, VirtualBox) is not supported. The Cisco Catalyst 8000V (the virtual IOS XE router) installs on VMware ESXi, KVM, Nutanix AHV and Cisco NFVIS (Enterprise Network Function Virtualization Infrastructure Software, Cisco's hosting platform for branch virtual network functions), and in public clouds.

> **Exam trap.** "Type 1" is not about the number of VMs or about the vendor: it is about **where the hypervisor runs**. If a host operating system sits between the hypervisor and the hardware, it is type 2.

<!-- section: virtual-machines | objectives: 2.1.2 -->
## Virtual machines

A virtual machine (VM) is a software implementation of a computer in which an operating system and its applications are installed and run as if on physical hardware. Each VM has:

| Virtual resource | Backed by |
| --- | --- |
| vCPUs | Time on the physical cores, scheduled by the hypervisor |
| Virtual memory (RAM) | A share of the host's memory |
| Virtual disks | Files on local or shared storage (datastore) |
| Virtual NICs (vNICs) | Ports on a virtual switch, or a direct path to a physical NIC |

The guest operating system is unchanged: it boots, has its own kernel, its own IP addresses and its own failures. A crash in one VM does not affect the others.

| Benefit | Why |
| --- | --- |
| Consolidation | Many lightly loaded servers become VMs on fewer hosts |
| Isolation | Separate OS instances: a fault or compromise stays in one VM |
| Fast provisioning | A VM is deployed from an image or template: for example an OVA package on ESXi or a qcow2 image on KVM for the Catalyst 8000V |
| Mobility | Some platforms move a running VM between hosts (VMware vMotion) |
| Snapshots and recovery | A VM is a set of files that can be copied and restored |

The cost: VMs on one host compete for the same physical resources, and the hypervisor adds a software layer to every I/O. Network appliances such as virtual routers and firewalls are usually sized with dedicated vCPUs and use the fastest available vNIC type.

> **Exam tip.** NFV is the network case of device virtualization: the router, firewall or WAN optimizer becomes a VM (a virtual network function) on a standard x86 server running a type 1 hypervisor.

<!-- section: virtual-switching | objectives: 2.1.3 -->
## Virtual switching

A **virtual switch** (vSwitch) is a software version of a Layer 2 physical switch, inside the hypervisor. VMs connect their vNICs to its ports; its **uplinks** are the server's physical NICs, which connect to the physical access or top-of-rack switches.

```text
  VM1 vNIC     VM2 vNIC     VM3 vNIC
      \           |           /
   [ virtual switch in the hypervisor ]
           |               |
      physical NIC 1  physical NIC 2   (uplinks, often 802.1Q trunks)
           |               |
         SW1             SW2           (physical access or top-of-rack switches)
```

| Behavior | Consequence |
| --- | --- |
| VM-to-VM traffic on the same host and VLAN | Switched inside the vSwitch: it never reaches a physical switch, so SPAN or an ACL on the physical switch does not see it |
| VMs in different VLANs | The uplink carries several VLANs, so the physical switch port is usually an 802.1Q trunk |
| Several uplinks | Redundancy and load sharing toward one or two physical switches |
| VM moves to another host | Its VLAN must exist on the destination host's uplinks and on the physical switches |

Examples: VMware ESXi has its vSwitches; Cisco NFVIS uses Open vSwitch bridges, with the default `lan-br` and `wan-br` bridges connecting VMs to the physical ports. Performance options bypass the software switch: **SR-IOV** gives a VM a virtual function of a physical NIC, and **PCI pass-through** gives a VM a whole physical NIC; the Catalyst 8000V supports both, besides paravirtual vNICs such as VirtIO and VMXNET3.

> **Exam trap.** The virtual switch, not the physical access switch, is the first switching hop of a VM. A question asking why two VMs on the same host communicate although the physical switch port is shut down, or why the physical switch never learns traffic between them, is about the vSwitch.

<!-- section: lisp | objectives: 2.3.1 -->
## LISP: separating identity from location

In a classic IP network, an address is both **who** a host is and **where** it is attached; if a host moves, its address or the routing tables must change. LISP (Locator/ID Separation Protocol, RFC 9300 data plane and RFC 9301 control plane) splits these two roles into two address spaces and maps one to the other on demand.

| Term | Meaning |
| --- | --- |
| EID (endpoint identifier) | The host's address (IPv4 /32 or IPv6 /128, or an EID prefix of a site); routable only inside its site |
| RLOC (routing locator) | The address of the LISP router (xTR) behind which the EID sits; routed by the underlay |
| ITR (ingress tunnel router) | Receives a packet for a remote EID, looks up the RLOC and encapsulates the packet toward it |
| ETR (egress tunnel router) | Receives LISP-encapsulated packets for its RLOC, removes the outer header and delivers the inner packet; registers its EIDs |
| xTR | A router that is both ITR and ETR (the usual case) |
| Map-Server (MS) | Learns EID-to-RLOC mappings from ETRs (Map-Register) |
| Map-Resolver (MR) | Receives Map-Requests from ITRs and forwards them into the mapping system; MS and MR are often the same node |
| PITR / PETR (proxy ITR / proxy ETR) | Connect LISP sites with non-LISP sites (RFC 6832): a PITR advertises highly aggregated EID prefixes into the non-LISP network and attracts that traffic toward LISP EIDs; a PETR receives LISP sites' traffic to non-LISP destinations, for example when the access provider's strict uRPF would drop packets sourced from EID addresses, or to cross a network that lacks IPv4 or IPv6; a router doing both is a PxTR |
| Map-cache | The ITR's local, on-demand table of mappings learned from Map-Replies; entries time out |

LISP uses **UDP 4341** for encapsulated data packets (outer IP header, UDP, 8-byte LISP header) and **UDP 4342** for control messages.

How a packet gets from host A (EID behind xTR1) to host B (EID behind xTR2):

1. xTR2 sends a **Map-Register** for its EIDs to the Map-Server and repeats it periodically (RFC 9301 suggests one minute); the Map-Server confirms with a **Map-Notify** when asked.
2. Host A sends a packet to host B. xTR1, acting as ITR, has no map-cache entry for B.
3. xTR1 sends an Encapsulated **Map-Request** to the Map-Resolver, which forwards it into the mapping system; the Map-Server forwards it to xTR2 (or answers itself if xTR2 asked for proxy reply).
4. xTR2 sends a **Map-Reply** directly to xTR1, not through the Map-Server, with its RLOC.
5. xTR1 caches the mapping and encapsulates the packet to xTR2's RLOC; xTR2, acting as ETR, de-encapsulates it and delivers it to B.

If the EID is not registered, the reply is a **negative Map-Reply** (empty locator set), and the ITR forwards natively, for example to a PETR.

LISP is a **pull** (on-demand) control plane, like DNS: routers hold only the mappings they use, and a host that moves only needs a new registration, not a routing change. Cisco SD-Access uses LISP as its control plane: the control plane node combines map-server and map-resolver, fabric edge nodes are xTRs, and external border nodes act as proxy tunnel routers.

> **Exam trap.** The ETR, not the Map-Server, normally answers a Map-Request, and it answers the ITR directly. The Map-Server answers only as a proxy. And EIDs are not advertised into the underlay: only RLOCs are routed there.

<!-- section: vxlan | objectives: 2.3.2 -->
## VXLAN: Layer 2 segments over a Layer 3 network

VXLAN (Virtual Extensible LAN, RFC 7348) is a MAC-in-UDP encapsulation: the whole Ethernet frame is placed in a UDP datagram and routed across an IP underlay to the device that unwraps it. It answers two limits of VLANs: only 4094 VLAN IDs, and Layer 2 domains that depend on spanning tree instead of a routed, ECMP-capable fabric.

| Element | Detail |
| --- | --- |
| VNI (VXLAN network identifier) | 24 bits, up to 16 million segments (versus 4094 VLANs) |
| VTEP (VXLAN tunnel endpoint) | Device that encapsulates and de-encapsulates: a switch, a router or a hypervisor; on Cisco switches the VTEP is the NVE (network virtualization edge) interface |
| Transport | UDP destination port **4789** (IANA); the source port is a hash of the inner headers, so the underlay's ECMP spreads flows |
| Header | 8 bytes: flags (the I flag set to 1 means the VNI is valid), reserved bits, the 24-bit VNI |
| Overhead | 50 bytes with an IPv4 underlay (outer Ethernet 14, IPv4 20, UDP 8, VXLAN 8) |
| Fragmentation | VTEPs must not fragment VXLAN packets: raise the underlay MTU instead |

```text
[Outer Ethernet][Outer IP: VTEP1 -> VTEP2][UDP dst 4789][VXLAN: VNI 10100][Original Ethernet frame]
```

**Underlay and overlay.** The underlay is the physical routed network that only needs to reach the VTEPs' loopbacks; the overlay is the set of virtual Layer 2 (or Layer 3) segments built over it.

**Learning remote MAC addresses.** VXLAN itself defines only the encapsulation; the control plane is a choice:

| Approach | How VTEPs learn | BUM traffic (broadcast, unknown unicast, multicast) |
| --- | --- | --- |
| Flood and learn (RFC 7348 default) | Data plane: source MAC to VTEP IP, as a switch learns MACs | Each VNI mapped to an underlay IP multicast group |
| BGP EVPN | MP-BGP advertises MAC and IP of endpoints (route type 2), VNI membership for ingress replication (type 3), IP prefixes (type 5) | Underlay multicast or ingress replication (unicast copies to each VTEP) |
| LISP (Cisco SD-Access) | VTEPs query the LISP control plane node | Reduced: on-demand lookups replace most flooding |

Flood and learn does not scale; BGP EVPN is the common data center and Catalyst 9000 control plane. With EVPN, a **Layer 2 VNI** is a bridged segment (one VLAN), and a **Layer 3 VNI** provides routing between segments for one VRF.

| | LISP | VXLAN |
| --- | --- | --- |
| Plane | Control plane (mapping system); also has its own data-plane encapsulation | Data plane only |
| Carries | IP packets (Layer 3) in its own encapsulation | Ethernet frames (Layer 2) |
| UDP port | 4341 data, 4342 control | 4789 |
| Identifier | EID-to-RLOC mapping | 24-bit VNI |
| In SD-Access | Control plane | Data plane, carrying the VN and the SGT in the header |

> **Exam trap.** VXLAN is not a routing protocol and does not discover endpoints: something else (flooding, BGP EVPN or LISP) tells a VTEP where a MAC address is. And VXLAN extends Layer 2 **over** Layer 3; the underlay itself is routed.

<!-- section: key-points -->
## Key points

- Type 1 hypervisor: on the hardware (ESXi; data centers, NFV). Type 2: on a host OS (VMware Fusion, VMware Player, VirtualBox; labs).
- A VM has vCPUs, memory, virtual disks and vNICs, its own OS and isolation from other VMs; it is deployed from an image (OVA, qcow2).
- The vSwitch is the first switching hop of a VM; VM-to-VM traffic on one host stays inside it; uplinks to physical switches are usually 802.1Q trunks; SR-IOV and PCI pass-through bypass it.
- LISP: EID (who) and RLOC (where); ETR registers to the Map-Server, ITR asks the Map-Resolver, the ETR replies directly; UDP 4341 data, 4342 control; pull model.
- VXLAN: MAC-in-UDP, UDP 4789, 24-bit VNI (16 million segments), VTEPs, 50 bytes of overhead, no fragmentation; control plane by flood and learn, BGP EVPN or LISP.
