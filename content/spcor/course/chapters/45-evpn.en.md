The clinics of chapter 43 have a common LAN built with pseudowires. Now the head office, CE-A, wants two active links to two different PEs, and the provider wants fewer floods in its core. This chapter explains how **EVPN** (Ethernet VPN, RFC 7432) does both by moving MAC addresses into BGP.

```text
          PE1 (10.0.0.1)
        /               \
 CE-A                    core ----- PE3 (10.0.0.3) ----- CE-B
        \               /
          PE2 (10.0.0.2)
```

<!-- section: why-evpn | objectives: 4.1.1 -->
## What changes compared with VPLS

A VPLS is a virtual switch made of pseudowires. It learns like a switch: it floods the frames for unknown addresses, and it learns the source of the frames that arrive. Between PEs, EVPN learns in the **control plane**:

| | VPLS | EVPN |
| --- | --- | --- |
| A PE learns distant MAC addresses | From the frames that arrive (data plane) | From BGP routes (control plane) |
| A PE learns the MAC addresses of its own customers | From the frames | Normally from the frames too |
| Connection between PEs | A full mesh of pseudowires | BGP sessions, often through route reflectors; no pseudowire |
| Customer connected to two PEs | One link forwards, the other waits | One or **both** links forward |
| After an access failure | Relearn and flood | One BGP withdrawal moves all the addresses |
| Carries IP information | No | Yes: host addresses and prefixes |

The frames can cross an MPLS core (LDP or segment routing), an SRv6 core, or VXLAN in a data center.

> **Exam trap.** EVPN doesn't end all flooding. Broadcast and multicast frames still go to every PE of the service, and so can unknown unicast frames. What disappears is the flood toward an address that BGP has already announced.

<!-- section: evpn-vocabulary | objectives: 4.1.1 -->
## The words of EVPN

| Term | Meaning |
| --- | --- |
| **EVI** (EVPN instance) | One EVPN service across all its PEs, as a VPN is for IP |
| **MAC-VRF** | The MAC table of this service on one PE |
| **RD** and **RT** | Same jobs as in a Layer 3 VPN (chapter 41): the RD makes the routes unique, the RT decides who imports them |
| **ES** (Ethernet segment) | The set of links that connects one customer site to one or more PEs |
| **ESI** (Ethernet segment identifier) | The 10-byte name of this set |
| **BUM** traffic | Broadcast, unknown unicast and multicast: frames that must reach several PEs |

CE-A uses one link aggregation group toward PE1 and PE2. For the provider, it is one Ethernet segment, so **PE1 and PE2 must have the same ESI** for it. CE-B has a single link: its segment has the ESI 0, reserved for single-homed sites.

With different ESIs, PE1 and PE2 don't know that they share a customer, and the protections below don't work.

<!-- section: route-types | objectives: 4.1.1 -->
## Five route types

| Type | Name | Says | Serves for |
| --- | --- | --- | --- |
| 1 | Ethernet auto-discovery (A-D) | "I am connected to this segment" | Fast convergence, use of several PEs, split horizon label |
| 2 | MAC/IP advertisement | "This MAC address, and perhaps its IP address, is behind me" | Known unicast |
| 3 | Inclusive multicast Ethernet tag | "Send me the BUM frames of this service" | The list of PEs that receive floods |
| 4 | Ethernet segment | "I share this segment" | Discovery of the PEs of one segment, election |
| 5 | IP prefix (RFC 9136) | "This subnet is behind me" | Routing between subnets, without a MAC address |

Type 1 exists in two forms:

- **per Ethernet segment**: one announcement for the whole link. Its withdrawal is the signal of a failure;
- **per EVI**: one for each service on this link. It carries the label used to reach the segment.

Follow the first exchange between CE-A and CE-B:

1. PE1, PE2 and PE3 have exchanged type 3 routes, so each one knows where to send BUM frames.
2. CE-A sends a frame, which arrives on PE1. PE1 learns the MAC address locally and announces it with a **type 2** route: address, label, and the ESI of the segment.
3. PE3 imports the route because the RT matches. It installs the address without having received any frame from CE-A.
4. CE-B answers. PE3 sends one unicast frame with the announced label: no flooding.

If a machine moves to another site, its new PE announces the same address with a higher **sequence number** (the MAC mobility community). A first announcement has none, which counts as 0. The other PEs prefer it, and the old PE withdraws its route.

> **Exam tip.** "MAC" → type 2. "Who receives floods" → type 3. "Who shares this customer" → type 4. "A link has failed" → type 1. "Subnet" → type 5.

<!-- section: multihoming-modes | objectives: 4.1.1 -->
## Single-active or all-active

| | Single-active | All-active |
| --- | --- | --- |
| PEs that forward for one VLAN of the segment | One | All |
| Links of the customer | No common group needed | One link aggregation group |
| Load sharing | By VLAN: PE1 for some, PE2 for others | By flow, inside one VLAN |
| After a failure | The other PE takes over | The remaining PE already forwards |
| What PE3 does | Uses the active PE, keeps a backup path | Shares the flows between PE1 and PE2 |

All-active needs a customer device that treats the two links as one group. A customer network that can't do it must use single-active.

> **Exam trap.** Single-active doesn't mean that the second link is always idle. The active PE is chosen for each VLAN or group of VLANs, so both links can work, for different VLANs.

<!-- section: loop-protection | objectives: 4.1.1 -->
## Four mechanisms that make two active PEs safe

**1. Designated forwarder (DF).** PE3 sends a broadcast frame to PE1 and to PE2. If both delivered it, CE-A would receive it twice. Only the DF delivers BUM frames to the segment. The PEs of the segment find each other with **type 4** routes, wait (3 seconds by default in RFC 7432), and calculate:

- sort the addresses of the PEs, from the lowest to the highest, and number them from 0;
- divide the VLAN number by the number of PEs: the **remainder** is the number of the DF.

| VLAN | Two PEs: 10.0.0.1 is 0, 10.0.0.2 is 1 | DF |
| --- | --- | --- |
| 100 | 100 mod 2 = 0 | PE1 |
| 101 | 101 mod 2 = 1 | PE2 |
| 102 | 102 mod 2 = 0 | PE1 |

The role is shared, VLAN by VLAN: this is **service carving**.

**2. Split horizon.** CE-A sends a broadcast frame to PE2, which isn't the DF of VLAN 100. PE2 forwards it to all PEs, including PE1. PE1 is the DF and would send it back to CE-A: a loop. To avoid this, PE1 announces an **ESI label** for the segment, with its type 1 route. PE2 puts this label under the one of PE1's type 3 route. PE1 recognizes it and doesn't send the frame to CE-A.

**3. Aliasing.** The link aggregation of CE-A may send all the frames of one machine to PE1, so only PE1 announces its MAC address. But the type 1 routes say that PE2 is on the same segment. PE3 concludes that the address is reachable through both, and shares the flows: with the label of the type 2 route toward PE1, and the one of the type 1 route per EVI toward PE2. In single-active mode, the same information gives PE3 a **backup path**.

**4. Mass withdrawal.** The link between CE-A and PE1 fails, with 5,000 addresses behind it. PE1 withdraws its type 1 route for the segment. PE3 immediately stops using PE1 for all the addresses of this ESI, and continues with PE2. It doesn't wait for 5,000 type 2 withdrawals.

If PE1 loses the **core** but not CE-A, the frames that CE-A sends it are lost. With **core isolation**, PE1 shuts its multihomed customer interfaces, and CE-A uses PE2.

| Mechanism | Avoids | Route type |
| --- | --- | --- |
| DF election | Duplicate BUM frames | 4 |
| Split horizon | A frame that returns to its own segment | 1 (ESI label) |
| Aliasing | An unused second link | 1 (per EVI) and 2 |
| Mass withdrawal | Slow convergence | 1 (per segment) |

> **Exam trap.** The DF concerns BUM frames. In all-active mode, a PE that isn't the DF still delivers known unicast frames to the customer.

<!-- section: evpn-services | objectives: 4.1.1 -->
## One control plane, several services

| Need | EVPN service | How |
| --- | --- | --- |
| Common LAN (E-LAN) | EVPN multipoint | Types 1 to 4, as above |
| Line between two points (E-Line) | **EVPN-VPWS** (virtual private wire service, RFC 8214) | Each PE announces its end of the line with a type 1 route per EVI. No MAC address is learned |
| Root and leaves (E-Tree) | **EVPN E-Tree** (RFC 8317) | Leaves are marked in the routes |
| Routing between subnets | **EVPN IRB** (integrated routing and bridging) | Types 2 and 5, with a gateway on the PEs |

**EVPN-VPWS.** The two ends have service identifiers. Each PE is configured with its own and with the distant one. The benefit over a pseudowire signaled with LDP is multihoming, even all-active. In all-active mode, VPWS has no DF election: every active PE says that it is ready, and the distant PE shares the flows.

**EVPN E-Tree.** Two methods stop leaf-to-leaf traffic:

- **with route targets**, when a PE has only roots or only leaves for the service. The root PEs import both route targets, the leaf PEs import only that of the roots. Two leaf PEs never learn each other's addresses;
- **with a leaf mark** on the MAC routes, when one PE has both. A frame from a leaf to a known leaf address is dropped by the **ingress** PE, before the core. A BUM frame is filtered by the **egress** PE, because it also has to reach the roots.

**EVPN IRB.** Each PE is a switch and the default gateway of the subnets. With a **distributed anycast gateway**, all the PEs use the same gateway IP address and the same MAC address. A machine that changes site keeps its gateway. A type 2 route with an IP address announces a host; a type 5 route announces the whole subnet, and so also reaches a silent host that no type 2 route announces yet.

<!-- section: evpn-extract | objectives: 4.1.1 -->
## Reading an extract

This is PE1 on IOS XR, to recognize the elements, not to remember them:

```text
router bgp 64500
 address-family l2vpn evpn
 !
 neighbor 10.0.0.3
  remote-as 64500
  update-source Loopback0
  address-family l2vpn evpn
!
evpn
 evi 100
  advertise-mac
 !
 interface Bundle-Ether1
  ethernet-segment
   identifier type 0 00.11.22.33.44.55.66.77.01
!
l2vpn
 bridge group CLINICS
  bridge-domain COMMON-LAN
   interface Bundle-Ether1.100
   !
   evi 100
```

- BGP carries a specific address family, `l2vpn evpn`.
- The bridge domain has an attachment circuit and an EVI, and **no pseudowire**.
- The identifier must be the same on PE2. Nothing selects single-active here, so the segment is all-active.

<!-- section: evpn-reasoning | objectives: 4.1.1 -->
## From a symptom to the mechanism

| Symptom | Mechanism to question |
| --- | --- |
| CE-A receives each broadcast twice, unicast is correct | DF election: PE1 and PE2 don't see each other's type 4 route, or the ESIs differ |
| PE3 sends everything to PE1, although the segment is all-active | Aliasing: the type 1 routes of PE2 are missing |
| PE3 knows no address of a service, but others work | RT: the import doesn't match the export |
| Known addresses work, ARP requests don't pass | Type 3 routes missing |
| Two leaves exchange unicast traffic | Leaf mark, or a leaf PE that imports the route target of the leaves |

<!-- section: key-points -->
## Key points

- EVPN announces MAC addresses in BGP; VPLS learns them from frames.
- Types: 1 segment, 2 MAC and IP, 3 flood list, 4 election, 5 prefix.
- The same ESI on all the PEs of one customer segment.
- Single-active: one PE per VLAN. All-active: all PEs, with link aggregation at the customer.
- DF = VLAN modulo number of PEs, for BUM frames only.
- ESI label: no return to the segment. Aliasing: load sharing. Type 1 withdrawal: all addresses at once.
- VPWS uses type 1 routes and no MAC address. IRB uses types 2 and 5.
