Two hosts are learned, the contract is there, and the packets still disappear. This chapter follows a packet through the fabric and shows where the evidence of each loss is found: on the ingress leaf, on the spine, on the egress leaf, or in the flood tree. Policies that keep an endpoint from being learned at all are in chapters 17 and 18; traffic to an external router is in chapter 110.

<!-- section: path-and-proof | objectives: 1.4.5 -->
## Three places to look

The ingress leaf looks up the destination. If it knows it, it sends the packet to the tunnel endpoint (TEP) of the egress leaf. If not, the packet goes to the spine proxy or is flooded, according to the packet and the bridge domain. The egress leaf delivers it on a local port.

| Step | Command | Normal state |
| --- | --- | --- |
| Ingress leaf: source | `show endpoint ip` or `show endpoint mac` | Flag `L`, on the expected port |
| Ingress leaf: destination | Same command | A tunnel, or no entry |
| Which leaf is behind the tunnel | `show interface tunnel 4`, then `acidiag fnvread` on the APIC | The TEP of the egress leaf, or the virtual TEP of a vPC pair |
| Spine | `show coop internal info ip-db key` for an IP, `show coop internal info repo ep key` for a MAC | The same TEP |
| Egress leaf | `show endpoint` | Flag `L`, on the port of the destination |

**ELAM** captures one packet in the hardware of one switch and gives the drop reason. **fTriage**, started on the APIC, repeats ELAM along the path: `ftriage route -ii LEAF:101 -sip 10.1.1.1 -dip 10.1.2.1`. Both need live traffic.

> **Exam trap.** An empty answer for the destination on the ingress leaf is not a fault. The leaf caches a remote endpoint only after traffic from it. The spine is the one that must know every endpoint that has spoken.

<!-- section: known-unicast | objectives: 1.4.5 -->
## Unicast between two bridge domains

In routed traffic, the ingress leaf needs two things: its own gateway for the source, and a route to the destination subnet. That route is marked *pervasive* and points to the spine proxy. It appears on a leaf only when an EPG there has a contract with an EPG of the other bridge domain, or when the destination bridge domain is itself on the leaf.

| Symptom | Evidence on the ingress leaf | Cause | Fix |
| --- | --- | --- | --- |
| The host does not resolve its gateway | `show ip interface vrf` has no address for the subnet | The bridge domain is not deployed: VLAN fault on the EPG | Chapters 17 and 18 |
| The gateway answers, the other subnet does not | `show ip route` has no route for that subnet | No contract between the two bridge domains | Add the contract |
| Same | Pervasive route present, drop reason `SECURITY_GROUP_DENY` | A contract exists but does not permit this flow | Correct filter or direction |
| Same | Destination learned behind the wrong leaf | Duplicate or moving IP address | See the last sections |
| ARP table of the VRF is empty | `show ip arp vrf` returns no entry | None: ACI uses this table for L3Out next hops only | Nothing |

Forward drops have readable names in ELAM: `SECURITY_GROUP_DENY` is a missing permission, `VLAN_XLATE_MISS` a frame that arrives with a VLAN not allowed on the port, `ACL_DROP` a rule of the supervisor.

> **Exam trap.** A missing route to an internal subnet is usually a missing contract, not a routing protocol problem. Bridge domain subnets are installed by policy.

<!-- section: unknown-unicast | objectives: 1.4.5 -->
## Unknown destinations: proxy, glean or flood

| Lookup | On the spine | If COOP has no entry |
| --- | --- | --- |
| IP address in a bridge domain subnet | Sent to the TEP found in COOP | ARP glean: the leaves with this subnet send an ARP request from the gateway address |
| MAC address, hardware proxy mode | Sent to the TEP found in COOP | **Dropped** |
| MAC address, flood mode | No COOP lookup: flooded to every leaf with the bridge domain | Not applicable |

Glean needs unicast routing on the bridge domain and a destination inside one of its subnets. The spine sends it to the reserved group 239.255.255.240. In a Multi-Pod fabric, the inter-pod network must carry that group too.

On a leaf with the subnet, `show ip arp internal event-history event` shows `Received pkt Fabric-Glean: 1`, then the ARP request, then the endpoint update. The first missing line tells where the chain breaks. Glean received but no answer: look at the host.

**Worked case.** A museum runs a Layer 2-only bridge domain (unicast routing disabled, hardware proxy). A backup server still has the MAC address of a badge controller, in the same EPG, in its ARP cache. Its frames do not arrive. After somebody pings from the controller, everything works for a while, then it stops again. On the leaf of the server, `show endpoint mac` returns nothing for the controller. On the spine:

```text
Spine201# show coop internal info repo ep key 16351141 0050.56aa.0102
Key not found in repo
```

- The two hosts are in one EPG, so no contract is involved.
- The link of the controller is good: its own traffic passes and repairs the situation.
- The leaf sends an unknown MAC address to the proxy, as configured. The spine has no entry and drops the frame. Glean cannot help, because unicast routing is off.

The fix is **L2 Unknown Unicast: Flood** for a bridge domain that has silent hosts and no routing. The change interrupts traffic in the bridge domain: plan it. With unicast routing and a subnet, the fabric could glean the host, but only for a routed packet or an ARP request, not for a frame sent to an unknown MAC address.

> **Exam trap.** Hardware proxy does not flood after a miss.

<!-- section: broadcast-flood | objectives: 1.4.5 -->
## Broadcast and flooded traffic

Each bridge domain has a multicast group address, the **GIPo** (`bcastP` in class `fvBD`). The ingress leaf puts flooded frames in one of the loop-free trees (FTAG) computed by IS-IS and sends them to that group. Every leaf with the bridge domain receives them. On a vPC pair, only the elected designated forwarder delivers a flooded frame to the vPC, so one copy arrives.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| After a cluster failover, hosts keep using the old MAC address | ARP flooding is disabled on the bridge domain | The gratuitous ARP is not delivered to every host | Enable **ARP Flooding** |
| ARP reaches all ports although ARP flooding is disabled | Unicast routing is disabled too | Without routing, ARP is always flooded | Expected |
| Flooding works in one pod, not in the other, for some bridge domains | `show ip mroute` for the GIPo differs between inter-pod routers | Routers disagree on the PIM bidirectional RP | One RP address for all, with one clear best route |
| Broadcast reaches EPGs that have no contract | Same bridge domain | Normal: contracts do not filter broadcast; flooding covers the bridge domain | Separate bridge domains, or Flood in Encapsulation |
| ELAM on one vPC member shows `vpc_df: 0x0` | Its peer shows `0x1` | Normal: this member is not the forwarder | Nothing |

<!-- section: multicast | objectives: 1.4.5 -->
## Multicast inside and between bridge domains

**In one bridge domain**, IGMP snooping is on by default. A leaf sends a group to the ports that reported it. A group without a report on the leaf is *unknown*. The bridge domain setting **Flood** or **Optimized Flood** decides which switches flood it, and the list depends on the switch hardware. It doesn't replace the querier that IGMP snooping needs: without a PIM router or a querier, the group can be discarded silently. The querier takes two settings: **Enable querier** in the IGMP snooping policy, and **Querier IP** on the bridge domain subnet. The default policy has no querier.

**Between subnets**, multicast must be enabled on the VRF first, then on each bridge domain and L3Out. It is off by default. Each border leaf needs its own loopback, reachable from outside. Once PIM is on a bridge domain, the querier is automatic: do not add the snooping querier. When source and receivers are in different VRFs, each leaf with the receiver VRF also needs the source VRF.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Receivers of the same bridge domain get nothing | `show ip igmp snooping querier` is empty | Querier missing in the policy or on the subnet | Set both |
| No group appears in `show ip igmp groups` | The bridge domain is not in the multicast interfaces of the VRF | IGMP is not enabled there | Add it |
| No external PIM neighbor | `show ip pim neighbor` lists only fabric tunnels | L3Out not in the multicast interfaces | Add it |
| PIM through a vPC to the router | The L3Out uses an SVI on a vPC | Not supported for Layer 3 multicast | Routed interface or Layer 3 port channel |
| One border leaf answers `Group not found` | The other border leaf has the route | Normal: only the elected *stripe winner* holds it | Read the other leaf |

**Worked case.** A radio station uses 239.10.10.10 between two EPGs of one bridge domain, without PIM. Unicast works between the hosts. The receiver on Leaf102 gets no stream. The administrator has already selected **Enable querier** in a new snooping policy and attached it. On Leaf102, `show ip igmp snooping querier` and `show ip igmp snooping group` are both empty, and `moquery -c fvSubnet` shows no `querier` control on the subnet. The policy alone gives no source address, so no query leaves the leaf, and the group is silently discarded. Select **Querier IP** on the subnet. A contract would change nothing: contracts do not filter multicast in a bridge domain.

<!-- section: intermittent | objectives: 1.4.5 -->
## Intermittent loss

Intermittent loss comes from an endpoint that moves, a full buffer, or one bad link among many. First capture on the destination, to know whether the request or the reply is lost. Then change one thing at a time.

| Test | Result | Suspect |
| --- | --- | --- |
| Another protocol that the contract permits | It loses packets too | Moving endpoint, or congestion |
| Same | Only the first protocol loses packets | One path: a faulty spine or uplink that only this flow uses |
| Ping with a shorter interval | The loss ratio rises | Buffers or queues: read `Tx Drop Pkts` in `show queuing interface` |
| `show endpoint ip`, several times | The port, leaf or MAC address changes | Duplicate address, or a server with two active links and no vPC |

For a moving endpoint, the cure is on the server side or the port: remove the duplicate address, use active/standby teaming, or build a vPC. With Rogue EP Control, the fabric freezes the endpoint and raises fault F3013. The cause still has to be found.

For link errors, separate local damage from imported damage. With cut-through switching, a corrupted frame is forwarded with a deliberately bad checksum (*stomped*), and every following hop counts an error.

| Counter in `show platform internal counters port` | Meaning |
| --- | --- |
| `RX_FCS_ERR` | The error was made on **this** link: optic, fiber or neighbor port |
| `RX_CRCERR` | The frame was already stomped upstream |

> **Exam trap.** CRC errors on the uplinks of many leaves do not mean many bad optics. Find the single port with `RX_FCS_ERR`. The CRC total of `show interface` mixes the two.

<!-- section: key-points -->
## Key points

- Ingress leaf, spine, egress leaf: compare the three answers for the same address. A missing remote entry on the leaf is normal. A missing COOP entry means a silent host or a learning problem.
- No route to another bridge domain subnet: suspect the contract.
- COOP miss: glean for an IP address with routing enabled, drop for a MAC address in hardware proxy.
- Broadcast follows the GIPo of the bridge domain and ignores contracts. Without unicast routing, ARP is always flooded.
- Querier: policy **and** subnet, only without PIM. Layer 3 multicast: VRF, bridge domain and L3Out.
- Intermittent: capture first, then protocol, interval and endpoint moves. `RX_FCS_ERR` marks the guilty link.
