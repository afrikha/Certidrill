A service label is useless without a labeled path to the router that gave it. Chapter 41 builds that path with LDP inside one IGP. This chapter treats two designs that rest on it. **Unified MPLS** joins several IGP domains into one labeled path with BGP. The **BGP-free core** removes customer and Internet routes from the routers in the middle. Both can fail while every session is up.

<!-- section: unified-design | objectives: 4.1.3 -->
## Why BGP carries the loopbacks

A provider in AS 64500 has a core and two aggregation networks. With one IGP, each access router would hold the loopback of every other one. So each part keeps its own IGP, and the loopbacks of the provider edge (PE) routers are **not** redistributed from one IGP into another.

```text
PE1 ---- P1 ---- ABR1 ---- P2 ---- ABR2 ---- P3 ---- PE2
.1       .2       .3       .4       .5       .6       .7     (loopbacks 10.0.0.x/32)
| aggregation 1  |        core         |  aggregation 2 |
```

PE1 still needs a labeled path to 10.0.0.7. BGP brings it: **labeled unicast** (IPv4 AFI 1, SAFI 4, RFC 8277) announces a prefix **with a label**. The design is also called Seamless MPLS, and the exam topics say "Unified BGP".

| Layer | Protocol | What it carries | Reach |
| --- | --- | --- | --- |
| Local transport | IGP and LDP (or segment routing) | Loopbacks of the domain, ABRs included | One domain |
| End-to-end transport | iBGP labeled unicast | PE loopbacks, one label each | All domains |
| Service | VPN or other service routes | Customer routes, with the PE loopback as next hop | PE to PE |

The area border routers (ABR) belong to two domains. For labeled unicast they are **route reflectors that stay in the forwarding path**, and that makes them different from the reflectors of chapter 14: they set the **next hop to themselves**.

The rule behind it is in RFC 8277. If a router propagates a labeled route with the next hop unchanged, it must leave the label unchanged. If it changes the next hop, it must send a label that is bound to the prefix at the new next hop. **A BGP label means something only to the router in the next-hop field.**

<!-- section: label-walk | objectives: 4.1.3 -->
## Follow the labels

The route to 10.0.0.7/32 travels from right to left, and the label changes with each next hop.

| Update | Next hop | Label |
| --- | --- | --- |
| PE2 to ABR2 | 10.0.0.7 | 3 (implicit null: "pop") |
| ABR2 to ABR1 | 10.0.0.5 | 24003 |
| ABR1 to PE1 | 10.0.0.3 | 24005 |

The service label is 24044. A packet from PE1 to PE2 looks like this, top label first:

| Router | What it does | Stack that leaves |
| --- | --- | --- |
| PE1 | Pushes the service label, the BGP label, then the LDP label towards ABR1 | 24000, 24005, 24044 |
| P1 | Pops the LDP label (penultimate hop) | 24005, 24044 |
| ABR1 | Swaps 24005 for 24003, pushes the LDP label towards ABR2 | 24010, 24003, 24044 |
| P2 | Pops | 24003, 24044 |
| ABR2 | Received label 3 for PE2: removes 24003, pushes the LDP label towards PE2 | 24020, 24044 |
| P3 | Pops | 24044 |
| PE2 | Reads the service label | The customer packet |

The last domain needs only two labels, because PE2 asked for a pop. P1, P2 and P3 look only at the top label: they need no BGP.

Two commands on IOS XR show this. The first is the BGP label table of ABR1:

```text
RP/0/RP0/CPU0:ABR1# show bgp ipv4 unicast labels
   Network            Next Hop        Rcvd Label      Local Label
*>i10.0.0.1/32        10.0.0.1        3               24006
*>i10.0.0.7/32        10.0.0.5        24003           24005
```

`Rcvd Label` comes from the next hop. `Local Label` is what ABR1 gives to its own peers. The second is the CEF entry of PE1 (shortened):

```text
RP/0/RP0/CPU0:PE1# show cef 10.0.0.7/32
   via 10.0.0.3, 3 dependencies, recursive
    next hop 10.0.0.3 via 24001/0/21
     next hop 10.1.12.2/32 Gi0/0/0/0    labels imposed {24000 24005}
```

The LDP label comes first, the BGP label second. The service label is added below them.

<!-- section: unified-configuration | objectives: 4.1.3 -->
## The configuration that decides

On IOS XR, PE1 originates its loopback and asks BGP to give labels:

```text
router bgp 64500
 address-family ipv4 unicast
  network 10.0.0.1/32
  allocate-label all
 !
 neighbor 10.0.0.3
  remote-as 64500
  update-source Loopback0
  address-family ipv4 labeled-unicast
```

ABR1 reflects towards PE1 and exchanges routes with ABR2:

```text
router bgp 64500
 ibgp policy out enforce-modifications
 address-family ipv4 unicast
  allocate-label all
 !
 neighbor 10.0.0.1
  remote-as 64500
  update-source Loopback0
  address-family ipv4 labeled-unicast
   route-reflector-client
   next-hop-self
 !
 neighbor 10.0.0.5
  remote-as 64500
  update-source Loopback0
  address-family ipv4 labeled-unicast
   next-hop-self
```

Three lines of the ABR work together, and each has its own fault:

| Line on the ABR (IOS XR) | Role | Without it |
| --- | --- | --- |
| `allocate-label all` (or with a route policy) | Gives a local label to the prefixes in BGP | The reflected routes get no local label |
| `next-hop-self` (or an outbound policy that sets the next hop) | Puts the ABR in the path | The next hop stays that of the other domain |
| `ibgp policy out enforce-modifications` | Applies the change to routes learned from iBGP and sent to iBGP | `next-hop-self` is configured and changes nothing on the reflected routes |

The ABR's own loopback must be known in the IGP and in LDP of **each** domain that it serves. In Cisco's example, a policy that matches this one /32 redistributes it into the aggregation IGP. That is not a redistribution of the PE loopbacks.

On IOS XE the same three ideas have other names:

| Need | IOS XR | IOS XE |
| --- | --- | --- |
| Send labels with IPv4 routes | `address-family ipv4 labeled-unicast` on the neighbor, and `allocate-label` | `neighbor 10.0.0.3 send-label` in `address-family ipv4` |
| Change the next hop of reflected iBGP routes | `next-hop-self` and `ibgp policy out enforce-modifications` | `neighbor 10.0.0.1 next-hop-self all`, or an outbound route map with `set ip next-hop` |

> **Exam trap.** On an IOS XE reflector, `next-hop-self` without `all` doesn't change the reflected routes. On IOS XR, `next-hop-self` alone does nothing to the reflected labeled routes.

<!-- section: unified-faults | objectives: 4.1.3 -->
## Locate the fault: where does the route stop?

Look for the PE loopback, hop by hop, starting at the router that originates it. The next hop tells you which ABR forgot to change it.

| Evidence | Cause |
| --- | --- |
| 10.0.0.7/32 is missing from BGP on ABR2 too | PE2 doesn't originate it, or the session doesn't carry labeled unicast |
| ABR1 has 10.0.0.7/32 with next hop **10.0.0.7**, inaccessible; PE1 has nothing | **ABR2** didn't change the next hop. ABR1 has no best path, so it reflects nothing |
| PE1 has 10.0.0.7/32 with next hop **10.0.0.5**, inaccessible | **ABR1** didn't change the next hop |
| On ABR1, the route has a `Rcvd Label` but no `Local Label` | `allocate-label` is missing on ABR1, or its policy doesn't match the prefix |
| PE1 has the route, next hop 10.0.0.3, but this address is unknown | The loopback of ABR1 isn't in the aggregation IGP |
| Every BGP route and label is correct, traffic stops in the core | The LDP path ABR1 to ABR2 is broken: go back to chapter 41 |

Take the third row. PE1 has no route to 10.0.0.5, and it shouldn't have one: this is the loopback of an ABR of another domain. An engineer proposes to redistribute 10.0.0.5/32 into the aggregation IGP. Each new domain would need the same exception. The fix is on ABR1: change the next hop, and enforce the change.

> **Exam trap.** "Redistribute the PE loopbacks into the other IGP" is the attractive wrong answer. It removes the reason for unified MPLS.

The service sessions follow another rule. A reflector for VPN routes must **not** change the next hop: it stays the loopback of the egress PE, because that PE gave the service label. The ABR changes the next hop of the **transport** route only.

<!-- section: bgp-free-core | objectives: 4.1.4 -->
## The core without BGP

In a BGP-free core, only the edge routers run BGP. PE1 learns the customer prefix 203.0.113.0/24 from PE2, with next hop 10.0.0.7. In this section PE1 and PE2 are in one IGP domain, joined by P1 and P2.

| Router | What it must know |
| --- | --- |
| Ingress PE | 203.0.113.0/24 through 10.0.0.7 (BGP), and a label for 10.0.0.7 |
| P1, P2 | 10.0.0.7/32 in the IGP and a label for it. **Not** 203.0.113.0/24 |
| Egress PE | 203.0.113.0/24, and what to do with the packet that arrives |

PE1 looks up the destination, finds the BGP next hop, resolves it in the IGP and pushes the label of **10.0.0.7**, not a label for the customer prefix. The core forwards on this label. P2, the penultimate hop, removes it and sends plain IP to PE2. It needs no route for the destination: its decision came from the label.

Core routers hold a few loopbacks instead of the Internet table, and need no iBGP session. RFC 4364 applies the same idea to VPNs: core routers don't need any VPN route.

The conditions are strict:

1. **Every** packet that crosses the core must be in a tunnel: LDP, RSVP-TE, segment routing, or labeled BGP above one of them.
2. The next hop of the BGP routes must be the egress PE's loopback, a /32 in the IGP. With `next-hop-self` on the PE, it is.
3. The labeled path must exist in **both** directions. An LSP is unidirectional.

<!-- section: bgp-free-faults | objectives: 4.1.4 -->
## When the core drops what it should not see

With BGP on every router, a packet that loses its label can continue as IP. Without BGP in the core, it is lost.

Case: a technician adds a second link between P1 and P2 with a better IGP metric, and forgets LDP on it. No adjacency fails.

| Check | Result |
| --- | --- |
| Ping from PE1 (loopback) to 10.0.0.7 | Works: P1 and P2 have an **IGP route** for it |
| iBGP session PE1–PE2 | Established: it also runs between loopbacks |
| `show cef 203.0.113.0/24` on PE1 | Correct next hop, label imposed |
| `show mpls forwarding` on P1, entry 10.0.0.7/32 | Outgoing label `Unlabelled` |
| Traffic to 203.0.113.0/24 | Lost |

On IOS XR, `Unlabelled` means that the next hop gave no label for the destination, or that label switching isn't enabled on the outgoing interface. `Pop` is different: the next hop asked for it. On IOS XE, the words are `No Label` and `Pop Label`. Even if P1 sends the packet as plain IP, P2 has no route to 203.0.113.0/24.

The fix is to enable LDP on the link.

| Symptom in a BGP-free core | Look first at |
| --- | --- |
| Loopbacks answer, all customer prefixes behind one PE fail | The LSP to that PE's loopback, router by router |
| One prefix fails, the others behind the same PE work | BGP, not the core: the route or its next hop |
| Prefixes with one next hop fail, and this address is an external link | `next-hop-self` missing on the egress PE |
| Only a new PE fails, and the core gives labels to a list of loopbacks | The BGP next hop: with `next-hop-self`, it is the source address of the session. It must be in the list |
| Failure begins the day that BGP is removed from the core | A hop that was forwarding on IP, without anyone noticing |

The last line gives the order of a migration: check the labels of each PE loopback on each core router first, then remove BGP.

> **Exam trap.** "Add the customer route or an iBGP session on P1" makes the traffic pass and answers the wrong question. The core lacks a **label**, not a route.

<!-- section: key-points -->
## Key points

- Unified MPLS: one IGP and LDP per domain, PE loopbacks in iBGP labeled unicast (SAFI 4), no redistribution between IGPs.
- A label belongs to the next hop. New next hop, new label.
- The ABR reflects **and** sets itself as next hop. IOS XR: `allocate-label`, `next-hop-self`, `ibgp policy out enforce-modifications`. IOS XE: `send-label`, `next-hop-self all`.
- The unexpected next hop names the ABR that didn't change it.
- BGP-free core: P routers need the PE loopbacks and their labels, never the customer routes.
- Ping between loopbacks proves the IGP, not the LSP. Look for `Unlabelled` (IOS XR) or `No Label` (IOS XE) in the core.
