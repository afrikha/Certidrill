An L3Out can fail in four places: the adjacency with the external router, the distribution of the external routes inside the fabric, the announcement of the internal subnets, and the classification of the external prefixes. The symptom is always "the outside does not answer". This chapter reads the evidence in the direction of the packet and stops at the first place that is wrong. Contracts between internal EPGs are in chapter 18; the general OSPF and BGP method is in chapters 11 and 12.

<!-- section: read-order | objectives: 1.4.6 -->
## Four questions, one answer each

| Question | Command | Normal state |
| --- | --- | --- |
| 1. Is the neighbor up? | On the border leaf: `show ip ospf neighbors vrf`, `show bgp ipv4 unicast summary vrf` | `FULL`; a number under `State/PfxRcd` |
| 2. Does the leaf of the server have the external route? | On that leaf: `show ip route` with the prefix and VRF | An iBGP route through `overlay-1`, next hop the TEP of the border leaf |
| 3. Does the external router have the internal subnet? | On the external router, then on the border leaf | The subnet is learned from the border leaf |
| 4. Is the packet permitted? | On the non-border leaf: deny log, `show zoning-rule` | A rule between the EPG and the external EPG |

Questions 1 to 3 are routing, question 4 is policy. With the default enforcement direction (ingress), look for the rule on the leaf of the server, not on the border leaf.

> **Exam trap.** ICMP to the border leaf address proves the link, nothing more. It does not test the route on the server leaf, the return route or the contract.

<!-- section: ospf-adjacency | objectives: 1.4.6 -->
## OSPF adjacency

The APIC raises **F1385** when an OSPF adjacency is not full; the text gives the current state. The other settings are compared on both sides: `show ip ospf interface vrf` on the border leaf against the external router.

| Evidence | Cause | Fix |
| --- | --- | --- |
| No neighbor; the interface is missing from `show ip ospf interface brief vrf` | No OSPF interface profile in the logical interface profile | Add it |
| No neighbor; F0467 says that the L3Out has no domain, or a domain without this interface | Layer 3 domain, VLAN pool or AAEP | Chapter 17 |
| No neighbor; the router logs `%OSPF-4-AREA_ERR` | Different area IDs | Same area on both sides |
| No neighbor; the router logs `%OSPF-4-DUPRID` | Same router ID on both devices | Unique router ID |
| No neighbor; the router logs `%OSPF-4-AUTH_ERR` | Authentication type or key | Same type and key |
| No neighbor; hellos seen both ways, timers or area type differ | Hello and dead intervals, or stub and NSSA against a normal area | Same values |
| Neighbor in `INITIALIZING`; `BROADCAST` on the leaf, P2P on the router | Network type. An unspecified type in ACI behaves as broadcast | Point-to-point in the OSPF interface policy |
| Neighbor in `EXCHANGE` or `EXSTART`; **F3592** | MTU: 9000 by default on the L3Out, often 1500 on the router | Same MTU on both sides |

**Worked case.** A shipping company connects Leaf103 to a WAN router through an SVI. Ping between 192.0.2.1 and 192.0.2.2 works. The adjacency never completes. The APIC shows two faults:

```text
F1385  OSPF adjacency is not full, current state Exchange
F3592  OSPF interface vlan1 mtu is different than neighbor mtu
```

`show ip ospf event-history adjacency` on the leaf adds that the neighbor MTU, 1500, is smaller than the interface MTU, 9000. The neighbor is visible and past the hello stage, which excludes area, timers, authentication and network type. The ping passed because it was small.

Set the MTU of the L3Out interface to 1500. The new value is used only when the adjacency negotiates again, so an unchanged state just after the correction does not mean a wrong diagnosis: flap the link in a maintenance window. **MTU ignore** in the interface policy also brings the adjacency up, but Cisco discourages it: larger updates may be lost later.

> **Exam trap.** On NX-OS and ACI, "stuck in Exchange" means MTU first. No neighbor at all means a hello parameter, so an MTU correction changes nothing.

<!-- section: bgp-eigrp | objectives: 1.4.6 -->
## BGP, EIGRP and static routes

BGP does not start on the leaves until the fabric has a BGP route reflector policy with its AS number, applied through the pod policy group and the pod profile. Without it, a BGP L3Out has no BGP process.

| Evidence | Cause | Fix |
| --- | --- | --- |
| BGP does not run on the leaf at all | Route reflector policy missing or not applied to the pod | Complete the policy, the pod policy group and the pod profile |
| State `Idle` or `Active`, `iping` to the peer fails | No route to the peer address, frequent with loopback peering | Static route or OSPF to the peer loopback |
| `Active`, `iping` works | Wrong peer address, remote AS or source of the session | Compare the peer profile with the router |
| eBGP between loopbacks, route present, no session | TTL of 1 | Raise the EBGP multihop TTL, or select **Disable Connected Check** if the router is directly connected |
| Router on a vPC, no session with the shared secondary address | BGP sessions start only from the primary address of an interface | One session with the primary address of each leaf |
| EIGRP neighbor goes up and down | MTU mismatch: large topology packets are lost | Same MTU |
| Static route through an SVI still present after the link failed | **Auto State** is disabled by default, so the SVI stays up | Enable Auto State, or use BFD on the route |
| Router on a vPC with a static route loses the fabric when one leaf fails | Its next hop is the primary address of that leaf | Next hop: the shared secondary address |

Use `iping` with the VRF and the source address of the session: `iping 10.0.0.134 -V Prod:VRF1 -S 10.0.0.3`. A ping from another source tests another path. `tcpdump -ni kpm_inb port 179` on the leaf shows whether BGP packets arrive.

<!-- section: external-routes-inside | objectives: 1.4.6 -->
## The external route is on the border leaf only

The border leaf redistributes external routes into MP-BGP, and the spines reflect them to the leaves. Follow the prefix one hop at a time.

| Evidence | Cause | Fix |
| --- | --- | --- |
| Route on the border leaf, on no other leaf, for every L3Out | Route reflector policy | As above |
| Route on most leaves, missing on one; `show vrf` on that leaf does not list the VRF | The VRF is not deployed there, so nothing is imported | Deploy an EPG or another resource of the VRF on it |
| Prefix in the OSPF database of the border leaf, not in its routing table | **Import** route control enforcement without a matching prefix | Mark the prefix **Import Route Control Subnet** |
| Only some OSPF routes reach the other leaves | An interleak route profile filters the redistribution | Add the prefixes to the profile |

On the server leaf, the healthy route has distance 200 and names the fabric AS:

```text
Leaf101# show ip route 172.16.20.1 vrf Prod:VRF1
172.16.20.1/32, ubest/mbest: 1/0
    *via 10.0.72.64%overlay-1, [200/20], 00:21:24, bgp-65001, internal, tag 65001
```

`acidiag fnvread` on the APIC turns 10.0.72.64 into a node name. If it is not the expected border leaf, another L3Out announces the prefix.

<!-- section: internal-subnet-outside | objectives: 1.4.6 -->
## The internal subnet is not announced

Check four conditions: a contract between the EPG and the external EPG, the L3Out associated with the bridge domain, the subnet **Advertised Externally**, and an adjacency up.

| Evidence on the border leaf | Cause | Fix |
| --- | --- | --- |
| `show ip route` has no route for the subnet | No contract with the external EPG, or the bridge domain is deployed nowhere: On Demand without a VM, no static port | Contract; deploy the EPG |
| Route present with `tag 4294967294` | The subnet is not Advertised Externally | Change the scope |
| Route present without that tag, absent from the route map | No L3Out association, or a deny in the `default-export` route profile | Associate the L3Out; correct the profile |
| Route map good, OSPF area is a stub | External LSAs do not enter a stub area | NSSA or regular area |
| Same, area is an NSSA; the router gets only a default route | **Send Redistributed LSAs into NSSA Area** is not selected | Select it |
| Other subnets leave, over the same L3Out | The adjacency and the area are good | Compare the two bridge domains |

The tag 4294967294 is the quickest proof of this chapter. It separates a wrong scope from a missing association without opening the APIC.

**Transit routes** have another tag, 4294967295 by default: the route tag of the VRF. ACI discards a route that comes back with its own tag. Two fabrics that exchange transit routes through routers that keep the tags therefore need different route tag policies.

> **Exam trap.** A contract looks like a policy matter, but here it moves a route: without it, the border leaf may never receive the bridge domain subnet, so it has nothing to announce.

<!-- section: external-epg | objectives: 1.4.6 -->
## Routes are good, packets are dropped

An external EPG classifies addresses by its subnets with the scope **External Subnets for the External EPG**. The longest prefix wins, for the whole VRF, whatever the L3Out.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| One external network is dropped, the others pass | Deny log with its addresses; no prefix covers it in `show system internal policy-mgr prefix` | The prefix is in no external EPG | Add it with the classification scope |
| All external networks are dropped, routes present | The subnets have only route control scopes | These scopes never classify packets | Add External Subnets for the External EPG |
| Traffic is matched by the contract of another L3Out | A more specific prefix exists in another external EPG of the VRF | Longest match per VRF | Correct the prefixes |
| F0467 when a prefix is added | `prefix-entry-already-in-use`: another external EPG of the VRF has the prefix | One owner per prefix. Exception: 0.0.0.0/0 is accepted in several | Remove one |
| The router itself reaches a server, the networks behind it don't | Source address in the subnet of the L3Out interface | This subnet has class 1, which bypasses contracts | Test from a network behind the router |
| L3Out shared with another VRF: no route or no policy there | The prefix has only the classification scope | Two scopes missing | **Shared Route Control Subnet** for the route, **Shared Security Import Subnet** for the class |
| An external network reaches an EPG without a contract | 0.0.0.0/0 in two external EPGs | See the case | Specific prefixes |

**Worked case.** In `Prod:VRF1`, `Ext-Partner` (10.60.0.0/16 behind it) has a contract with `App2` only, and `Ext-WAN` with `App1` only. A partner host pings `App1` with success. Both external EPGs contain only 0.0.0.0/0. On the leaf, `contract_parser.py --vrf Prod:VRF1` shows that the rule with hits permits traffic from the VRF itself, class 49153, to `App1`.

Traffic that enters under 0.0.0.0/0 takes the class of the VRF, not of its external EPG (toward the outside, class 15). The two external EPGs are thus one source, and each uses the contracts of the other. The routes are irrelevant, and removing a contract would cut the legitimate users. Put 10.60.0.0/16 in `Ext-Partner` in place of the default prefix, and keep 0.0.0.0/0 in one external EPG at most.

<!-- section: key-points -->
## Key points

- Neighbor, route on the server leaf, subnet on the router, contract: in this order.
- F1385 gives the OSPF state. Exchange with F3592 is the MTU; no neighbor is a hello parameter or a missing interface profile.
- BGP on the leaves, and external routes on the other leaves, need the route reflector policy through the pod profile.
- A leaf without the VRF imports no route for it.
- `tag 4294967294` on a bridge domain route: not Advertised Externally. No route at all: no contract, or a bridge domain that is not deployed.
- Route control scopes move routes; only External Subnets for the External EPG classifies packets.
- 0.0.0.0/0 in two external EPGs of a VRF merges their contracts.
