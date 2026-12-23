The hospital of chapter 41 has its VPN. Then come three requests. It must reach an imaging archive shared with other customers. It wants Internet access through the same line. It opens a site abroad, on the network of another provider. The last section covers a provider that is itself the customer of another one.

The provider is AS 64500, the VRF is HOSPITAL, with route target 64500:10.

<!-- section: extranet | objectives: 4.3.2 -->
## Extranet: a service shared by several VPNs

An **extranet** is a VPN whose members come from different organizations. Here, the hospital and a clinic must both reach the archive, but not each other.

The tool is the route target. Give the shared service **two** of them, one for each direction:

| VRF | Exports | Imports |
| --- | --- | --- |
| ARCHIVE | 64500:900 | 64500:901 |
| HOSPITAL | 64500:10, 64500:901 | 64500:10, 64500:900 |
| CLINIC | 64500:20, 64500:901 | 64500:20, 64500:900 |

HOSPITAL and ARCHIVE import from each other, so traffic flows both ways. HOSPITAL imports neither 64500:20 nor 64500:901, so it never sees the clinic.

IOS XR, on the PE of the hospital:

```text
vrf HOSPITAL
 address-family ipv4 unicast
  import route-target
   64500:10
   64500:900
  !
  export route-target
   64500:10
   64500:901
```

On IOS XE, add the same values in the `vrf definition`:

```text
vrf definition HOSPITAL
 address-family ipv4
  route-target export 64500:901
  route-target import 64500:900
```

Three rules complete the picture:

- **Both directions.** With a route in one VRF only, the request arrives and the answer is lost.
- **No overlap where it matters.** The archive can't answer two customers that use the same addresses. Overlap is allowed only for systems that don't use the shared service (RFC 4364).
- **The same rule on one PE.** If both VRFs are on the same router, the route targets decide in the same way.

The same method gives the provider a **management VPN** to reach the CEs: only the prefix of each PE–CE link gets the second route target, not the customer's networks. On IOS XR, an export policy can choose the prefix, with `set extcommunity rt (64500:901) additive`. `additive` keeps the route targets that the route already has.

> **Exam trap.** If HOSPITAL and CLINIC used one common route target for import and export, the archive would work, and the two customers would also reach each other. "But not each other" in a stem calls for two route targets.

<!-- section: internet-access | objectives: 4.3.2 -->
## Internet access for a VPN

By default, **no route is exchanged** between a VRF and the global table. The Internet routes are usually in the global table, so something must open the door.

| Design | How it works | Price |
| --- | --- | --- |
| Separate interface | A second connection of the customer, outside any VRF, goes to the Internet. That site announces a default route into the VPN | One more interface; the two routings stay independent |
| Default route from the VRF to the global table | The VRF has a default route whose next hop is in the global table | A route back is needed in the global table |
| Internet in a VRF | The provider holds the Internet routes, or a default route, in a VRF, and shares it like an extranet | Copies of the Internet table if every VRF imports all of it |

The second design needs two halves. On IOS XE, with 192.0.2.6 as the CE and 10.0.67.1 as the address of the gateway on its Internet link:

```text
ip route vrf HOSPITAL 0.0.0.0 0.0.0.0 10.0.67.1 global
ip route 203.0.113.0 255.255.255.0 GigabitEthernet0/0/2 192.0.2.6
```

- The keyword `global` says where to resolve the **next hop**: in the global table, not in the VRF. A loopback of the gateway would be a poor choice: it stays up when the Internet link fails.
- The second line is the return path. It is in the global table and leaves through an interface of the VRF. The gateway must learn 203.0.113.0/24 too.

On IOS XR, BGP can copy selected routes between the two tables:

```text
route-policy DEFAULT-ONLY
  if destination in (0.0.0.0/0) then
    pass
  endif
end-policy
!
route-policy PUBLIC-ONLY
  if destination in (203.0.113.0/24) then
    pass
  endif
end-policy
!
vrf HOSPITAL
 address-family ipv4 unicast
  import from default-vrf route-policy DEFAULT-ONLY
  export to default-vrf route-policy PUBLIC-ONLY
```

The routes must be in the **BGP** table of their side to be copied. The policy drops everything that it doesn't pass.

Only public addresses can go to the Internet in this way. A site with private addresses needs address translation first (chapter 212).

| Symptom | Cause |
| --- | --- |
| Packets leave toward the Internet, no answer returns | The route to the customer's prefix is missing in the global table or at the gateway |
| The static default route isn't installed | `global` is missing, so the next hop is searched in the VRF |

<!-- section: inter-as-problem | objectives: 4.1.2 -->
## Inter-AS VPN: the problem

The hospital's site abroad, 192.0.2.128/25, is connected to PE3 of another provider, AS 64501. Inside one AS, the PEs exchange VPNv4 routes with iBGP, and labels lead from one PE to the other. Both stop at the border.

The routers at the border are the **ASBRs** (autonomous system boundary routers): ASBR1 in AS 64500, ASBR2 in AS 64501. RFC 4364, section 10, describes three ways: options A, B and C, or 10A, 10B and 10C.

```text
 CE1 --- PE1 ---- P1 ---- ASBR1 ======= ASBR2 ---- P3 ---- PE3 --- CE3
         |---- AS 64500 -----|             |---- AS 64501 -----|
```

**Option A: back-to-back VRFs.** Each ASBR has the VRF and treats the other as if it were a CE. There is one subinterface and one eBGP session **per VPN**, and the packets between the two are plain IP.

**Option B: VPNv4 between the ASBRs.** One eBGP session carries the labeled VPNv4 routes of all the VPNs. The ASBRs don't need the VRFs, but they hold **all** the VPNv4 routes that cross. Each ASBR that becomes the next hop also gives a new VPN label. If ASBR1 doesn't become the next hop for its own PEs, its IGP must carry a host route to ASBR2.

**Option C: VPNv4 between the route reflectors.** The ASBRs exchange only the loopbacks of the PEs, as labeled IPv4 routes. This builds one label path from PE to PE. The VPNv4 routes travel on a multihop eBGP session between the route reflectors of the two networks, which must leave the **next hop unchanged**.

<!-- section: inter-as-compared | objectives: 4.1.2 -->
## Options A, B and C compared

| | Option A | Option B | Option C |
| --- | --- | --- | --- |
| Sessions at the border | One per VPN, IPv4 | One, VPNv4 | One, labeled IPv4; plus multihop VPNv4 between route reflectors |
| An ASBR holds | The VRFs and their routes | The VPNv4 routes, without VRF | Only the loopbacks of the PEs |
| Packets on the border link | IP | One label (VPN) | Two labels (path to the PE, VPN) |
| Common route targets | Not needed: only IPv4 routes cross | To be agreed | To be agreed |
| Separation and trust | Highest: each VPN has its own interface, IP QoS and filters are possible | Medium: labeled packets are accepted from the neighbor | Lowest: the PEs' addresses are known in the other network |
| Growth | Poor: work for every new VPN | Good | Best |

Follow a packet from PE1 to PE3, which gave the VPN label 24055 to the prefix of the site abroad. *T* is the transport label of the local core.

| Link | Option A | Option B | Option C |
| --- | --- | --- | --- |
| In AS 64500 | T to ASBR1, VPN label of ASBR1 | T to ASBR1, 24310 | T toward PE3, 24055 |
| ASBR1 to ASBR2 | IP packet | 24120 | BGP label for PE3, 24055 |
| In AS 64501 | T to PE3, 24055 | T to PE3, 24055 | T to PE3, 24055 |

In option B, the VPN label changes at each ASBR, because the next hop changes there: there are three separate label paths. In option C, the VPN label is the same from end to end.

If the P routers of AS 64500 don't know PE3's loopback, PE1 pushes **three** labels in option C: the path to ASBR1, the BGP label for PE3, then the VPN label. It is the stack of unified MPLS (chapter 32).

> **Exam trap.** In option C, if a route reflector sets itself as next hop, the traffic is drawn through it, and the single path from PE to PE is lost.

**Why option B often fails at first.** An ASBR normally discards a VPNv4 route when no local VRF imports its route target. An option B ASBR has no VRF, so it would discard everything. It must be told to keep the routes. On IOS XR, it also needs a host route to the neighbor's address, or the session is up and no labeled packet passes:

```text
router static
 address-family ipv4 unicast
  192.0.2.10/32 GigabitEthernet0/0/0/0
!
router bgp 64500
 address-family vpnv4 unicast
  retain route-target all
```

| Requirement | Option |
| --- | --- |
| A few VPNs with a partner that you don't fully trust; QoS per customer at the border | A |
| Many VPNs, one session, ASBRs able to hold the VPN routes | B |
| Very many VPNs, both networks under one authority, no VPN route on the ASBRs | C |

In option B, RFC 4364 asks for a trusted, private interconnection: an ASBR should refuse a labeled packet whose label it never gave to this neighbor. IOS XE also has a hybrid, option AB: one VPNv4 session, but one interface per VRF. The packets cross as IP by default, so IP QoS stays possible.

<!-- section: csc | objectives: 4.1.3 -->
## Carrier supporting carrier

A small provider, AS 64505, has networks in two cities and no fiber between them. It buys the transport from AS 64500. This is **carrier supporting carrier** (CSC).

| Name | Meaning here |
| --- | --- |
| Backbone carrier | AS 64500, which sells the transport |
| Customer carrier | AS 64505, which buys it and has its own customers |
| CSC-PE, CSC-CE | The two routers on the link between them |

An ordinary VPN would force the backbone to hold all the routes of the small provider's customers in one VRF. CSC avoids this with two ideas:

1. **Only internal routes.** The CSC-CE gives the CSC-PE only the routes of its own network, mainly the loopbacks. External routes (Internet or customer VPN routes) go **directly** between the customer carrier's sites, in its own BGP sessions, through the backbone.
2. **Labels on the CE link.** The backbone doesn't know the final destination, so it can't look it up. The CSC-CE sends a **labeled** packet, and the CSC-PE forwards on this label. The labels come from an IGP with LDP, or from eBGP that carries IPv4 routes with labels.

| The customer carrier is | External routes, unknown to the backbone | What runs in its sites |
| --- | --- | --- |
| An Internet provider | Internet routes, in iBGP between its sites | IP is enough inside the site; MPLS on the CSC link. The CSC-CE knows the Internet routes and doesn't have to give labels itself |
| A provider of MPLS VPNs | VPNv4 routes, between its own PEs | MPLS everywhere in the site: the CSC-CE gives a label with each internal route |

In the second case, a packet in the middle of the backbone has three labels, from top to bottom: the transport label of the backbone, the VPN label of the backbone for the VRF of AS 64505, and the VPN label that AS 64505 gave to its own customer.

> **Exam trap.** Inter-AS and CSC both involve two providers. Inter-AS: the two are **neighbors**, and one customer has sites on both. CSC: one provider is the **customer** of the other, whose backbone joins its sites.

<!-- section: key-points -->
## Key points

- Extranet: two route targets for the shared service, one per direction, and no overlapping addresses among its users.
- Internet: no exchange between VRF and global table by default. A default route goes out; a return route for the public prefix must exist.
- Option A: one VRF, interface and session per VPN; IP at the border.
- Option B: one VPNv4 session; the ASBRs hold the VPN routes and change the VPN label.
- Option C: ASBRs exchange labeled loopbacks; route reflectors exchange VPNv4 with the next hop unchanged.
- CSC: the backbone carrier knows only the customer carrier's internal routes, and the CE link carries labels.
