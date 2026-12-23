A mobile operator (AS 64500) has thousands of small routers near its radio sites, and all of them must reach a gateway in the core over MPLS. LDP needs an IGP route to every loopback, and small routers can't hold them all. This chapter builds the answer, unified MPLS, then tests the label paths.

<!-- section: unified-mpls-design | objectives: 3.1.4 -->
## One path, several small domains

```text
PE1 ------ P1 ------ ABR1 ------ P2 ------ P3 ------ PE2 (gateway)
.11        .12        .13        .14       .15       .16      loopbacks 10.0.0.x/32
|  aggregation: IS-IS Level 1 |        core: IS-IS Level 2     |
```

Each part keeps its own IGP and LDP. **The loopbacks of the PEs don't cross the border in the IGP.** So LDP alone can't give PE1 a label path to 10.0.0.16.

BGP fills the gap. With **labeled unicast** (RFC 8277), a BGP update carries an IPv4 prefix, here the /32 loopback of a PE, and a label for it.

| Layer | Protocol | Reach | Question it answers |
| --- | --- | --- | --- |
| Local transport | IGP and LDP | One domain | How do I reach my border router? |
| End-to-end transport | iBGP labeled unicast | All domains | Through which border router do I reach PE2? |
| Service | VPN routes in BGP (chapter 41) | PE to PE | Which customer is this? |

The **area border router** (ABR) has three duties:

- **route reflector** for labeled unicast, which avoids a full mesh of iBGP sessions;
- **next hop**: it puts its own loopback in the routes that it reflects;
- **label switch**: it announces its own label with each of these routes.

> **Exam trap.** A usual route reflector leaves the next hop unchanged and can stay outside the path. The ABR of unified MPLS changes it and carries the traffic: Cisco calls it an *inline* route reflector.

<!-- section: unified-mpls-labels | objectives: 3.1.4 -->
## The labels, router by router

The route to 10.0.0.16/32 travels from PE2 toward PE1:

| BGP update | Next hop | Label |
| --- | --- | --- |
| PE2 to ABR1 | 10.0.0.16 | 3, implicit null: "remove the label before me" |
| ABR1 to PE1 | 10.0.0.13 | 24300, chosen by ABR1 |

A BGP label has a meaning only for the router in the next-hop field. ABR1 changes the next hop, so it must also give a new label.

A VPN packet then goes from PE1 to PE2. PE2 gave the service label 24050. LDP labels: 24101 leads to ABR1, 24201 and 24202 to PE2.

| Router | Action | Stack that leaves, top first |
| --- | --- | --- |
| PE1 | Pushes three labels: service, BGP, LDP | 24101, 24300, 24050 |
| P1 | Pops the LDP label (penultimate hop) | 24300, 24050 |
| ABR1 | Removes 24300, pushes the LDP label toward PE2 | 24201, 24050 |
| P2 | Swaps the LDP label | 24202, 24050 |
| P3 | Pops | 24050 |
| PE2 | Reads the service label | The customer's packet |

P1, P2 and P3 read only the top label and need no BGP. If another border router followed ABR1, ABR1 would swap 24300 for the BGP label of that router, and push the LDP label that leads to it.

> **Exam tip.** Inside one domain, a VPN packet carries two. Toward a border router it carries three, and the MTU of the links must allow for it.

<!-- section: unified-mpls-configuration | objectives: 3.1.4 -->
## Configure the PE and the border router

On PE1 (IOS XR), BGP announces the loopback, allocates labels, and has a labeled unicast session to ABR1:

```text
router bgp 64500
 address-family ipv4 unicast
  network 10.0.0.11/32
  allocate-label all
 !
 neighbor 10.0.0.13
  remote-as 64500
  update-source Loopback0
  address-family ipv4 labeled-unicast
```

On ABR1 (IOS XR), the neighbor PE2 (10.0.0.16) has the same lines as PE1:

```text
route-policy DROP-ALL
  drop
end-policy
!
router isis CORE-AGG
 address-family ipv4 unicast
  propagate level 1 into level 2 route-policy DROP-ALL
!
router bgp 64500
 ibgp policy out enforce-modifications
 address-family ipv4 unicast
  allocate-label all
 !
 neighbor 10.0.0.11
  remote-as 64500
  update-source Loopback0
  address-family ipv4 labeled-unicast
   route-reflector-client
   next-hop-self
```

| Line on ABR1 | Why it is there | Without it |
| --- | --- | --- |
| `propagate … DROP-ALL` | A Level 1-2 router copies Level 1 prefixes into Level 2 by default | The loopbacks of the aggregation fill the core IGP |
| `route-reflector-client` | An iBGP route isn't sent to another iBGP neighbor | PE1 never learns 10.0.0.16/32 |
| `allocate-label all` | ABR1 needs a label of its own for each reflected route | No local label for these routes |
| `next-hop-self` | Puts ABR1 in the path | The next hop stays in the other domain |
| `ibgp policy out enforce-modifications` | Lets IOS XR change attributes of routes that it reflects between iBGP neighbors | `next-hop-self` has no effect on the reflected routes |

With OSPF, the ABR runs one process per domain. Its own loopback must be in the IGP and in LDP of **each** domain.

**Access routers without labels.** Small cell site routers may run only OSPF. The gateways mark their loopbacks with a BGP community, and the pre-aggregation routers redistribute only these prefixes into OSPF, with a tag. Each one refuses the routes that carry this tag: otherwise, OSPF (distance 110) would win against the labeled iBGP route (200).

On IOS XE, a PE sends labels with `send-label`:

```text
router bgp 64500
 neighbor 10.0.0.13 remote-as 64500
 neighbor 10.0.0.13 update-source Loopback0
 address-family ipv4
  network 10.0.0.11 mask 255.255.255.255
  neighbor 10.0.0.13 activate
  neighbor 10.0.0.13 send-label
```

An ABR on IOS XE adds, for each client, `neighbor 10.0.0.11 route-reflector-client` and `neighbor 10.0.0.11 next-hop-self all`.

> **Exam trap.** `next-hop-self` alone isn't enough on a reflecting ABR. IOS XE needs the keyword `all`, for routes learned from iBGP; IOS XR needs `ibgp policy out enforce-modifications`.

<!-- section: unified-mpls-verification | objectives: 3.1.4 -->
## Verify, and read the evidence

On ABR1 (IOS XR):

```text
RP/0/RP0/CPU0:ABR1#show bgp ipv4 unicast labels
   Network            Next Hop        Rcvd Label      Local Label
*>i10.0.0.11/32       10.0.0.11       3               24301
*>i10.0.0.16/32       10.0.0.16       3               24300
```

`Rcvd Label` comes from the next hop. `Local Label` is the one that ABR1 announces. On PE1, the forwarding table must show both transport labels (shortened):

```text
RP/0/RP0/CPU0:PE1#show cef 10.0.0.16/32
   via 10.0.0.13, 3 dependencies, recursive
     next hop 10.1.12.2/32 Gi0/0/0/0    labels imposed {24101 24300}
```

| Evidence | Cause |
| --- | --- |
| PE1 has the route with next hop 10.0.0.16, inaccessible | ABR1 didn't change the next hop |
| On ABR1, the route has a received label and no local label | `allocate-label` is missing, or its policy doesn't match the prefix |
| PE1 has the route with next hop 10.0.0.13, inaccessible | The loopback of ABR1 isn't in the aggregation IGP |
| Routes and labels are correct, traffic is lost | An LDP path inside one domain: test each half as below |

> **Exam trap.** "Redistribute the PE loopbacks into the other IGP" restores reachability and destroys the design. Correct the ABR.

<!-- section: why-lsp-ping | objectives: 3.1.5 -->
## MPLS OAM: why an ordinary ping lies

**OAM** means operations, administration and maintenance: here, the tools that test a label switched path (LSP). After a change, LDP is missing on the link P2–P3. IS-IS still works there.

| Test from ABR1 | Result | What it proves |
| --- | --- | --- |
| `ping 10.0.0.16` | Success | Only that IP reaches PE2 |
| VPN traffic | Lost | The service needs a complete label path |
| `ping mpls ipv4 10.0.0.16/32` | Failure | The label path is broken |

**LSP ping** (RFC 8029) tests the data plane against the control plane. The echo request is a UDP packet, destination port 3503, and two details make it honest:

- it receives the **same labels** as the traffic of the tested FEC (forwarding equivalence class: here, the prefix 10.0.0.16/32);
- its IP destination is in **127.0.0.0/8**. A router must not forward such an address, so a packet that loses its label too early isn't routed to PE2 as IP.

The packet also names the FEC, and the router that receives it checks that it is the end of the path. The answer returns as an ordinary UDP packet.

> **Exam trap.** A timeout can come from the **return** path, which isn't the tested LSP. And an LSP goes one way: test it from both ends.

**What a success doesn't prove.**

- *The last label hop.* P3 normally removes the label. If it loses LDP toward PE2, the request can still arrive, but VPN packets are lost on P3. On IOS XR, `force-explicit-null` adds a label to the request and detects this break.
- *The VPN.* The test covers neither the VRF, nor its routes, nor the service label.

<!-- section: lsp-ping | objectives: 3.1.5 -->
## LSP ping: is the path alive?

On IOS XR, MPLS OAM is disabled by default. Enable it with the global command `mpls oam`. On ABR1:

```text
RP/0/RP0/CPU0:ABR1#ping mpls ipv4 10.0.0.16/32 verbose
Sending 5, 100-byte MPLS Echos to 10.0.0.16/32,
timeout is 2 seconds, send interval is 0 msec:
!      size 100, reply addr 10.1.56.2, return code 3
!      size 100, reply addr 10.1.56.2, return code 3
(three identical lines removed)
Success rate is 100 percent (5/5), round-trip min/avg/max = 3/4/6 ms
```

Return code 3 is the good one: the replying router is the egress for the FEC. Each reply prints a character:

| Character | Meaning | Look at |
| --- | --- | --- |
| `!` | Success | Nothing |
| `Q` | Request not sent | The local router: it has no label path for this FEC |
| `.` | Timeout | A loss on the way, or the return path |
| `B` (IOS XR) | Unlabeled output interface | The router that replied: no label toward its next hop |
| `F` (IOS XR) | No FEC mapping | The label led to a router that doesn't know this FEC |

Here, `B` names the fault on P2. If the replies seem to be lost, `reply mode router-alert` lets them bypass an error in the hardware tables on the way back.

| To test | Command |
| --- | --- |
| An LDP prefix, both systems | `ping mpls ipv4 10.0.0.16/32` |
| The BGP label path of unified MPLS, from PE1 on IOS XR | `ping mpls ipv4 10.0.0.16/32 fec-type bgp` |
| A traffic engineering tunnel, IOS XR | `ping mpls traffic-eng tunnel-te 1` |
| A pseudowire (chapter 43), IOS XE | `ping mpls pseudowire`, with the peer address and the VC ID |

**MTU.** The echo request has the "don't fragment" bit. On IOS XE, `ping mpls ipv4 10.0.0.16/32 sweep 1492 1500 1 repeat 1` finds the largest size, labels included, that crosses the LSP.

<!-- section: lsp-traceroute | objectives: 3.1.5 -->
## LSP traceroute: where does it stop?

`traceroute mpls` sends the same packet with an MPLS TTL of 1, then 2, then 3. Each router where the TTL expires answers for itself. When the path is healthy:

```text
RP/0/RP0/CPU0:ABR1#traceroute mpls ipv4 10.0.0.16/32
Tracing MPLS Label Switched Path to 10.0.0.16/32, timeout is 2 seconds
  0 10.1.34.1 MRU 1500 [Labels: 24201 Exp: 0]
L 1 10.1.34.2 MRU 1500 [Labels: 24202 Exp: 0] 4 ms
  2 10.1.45.2 MRU 1500 [Labels: implicit-null Exp: 0] 5 ms
! 3 10.1.56.2 6 ms
```

Each line names a router and the label with which **it sends** the packet on. Line 0 is ABR1 itself. `L`, labeled output interface, is normal for a transit router. On line 2, P3 removes the label. The MRU is the largest packet, labels included, that fits the next link: one lower value shows where large packets are lost. On IOS XE, the normal transit line begins with `R`.

**Equal-cost paths.** One ping may test only one of several equal paths. Another destination in 127.0.0.0/8 can lead to another one.

- `traceroute mpls multipath ipv4 10.0.0.16/32` (IOS XR) counts the paths found, broken and unexplored. Use it when only some flows are lost.
- `ping mpls ipv4 10.0.0.16/32 destination 127.0.0.1 127.0.0.6 1` tries a range of destinations.

<!-- section: key-points -->
## Key points

- Unified MPLS keeps one IGP and LDP per domain; BGP labeled unicast carries the PE loopbacks between domains.
- The ABR reflects, sets itself as next hop and gives a new label. PE loopbacks aren't redistributed.
- IOS XR: `labeled-unicast`, `allocate-label`, `next-hop-self`, `ibgp policy out enforce-modifications`. IOS XE: `send-label`, `next-hop-self all`.
- Three labels leave the PE: LDP, BGP, service.
- An IP ping proves the IGP. LSP ping uses the labels of the FEC and a destination in 127.0.0.0/8. It doesn't test the VPN.
- IOS XR needs `mpls oam`. `!` is success, `Q` a local fault, `B` a missing outgoing label.
- The reply returns by IP; equal paths need the multipath form.
