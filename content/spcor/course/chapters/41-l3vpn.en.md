A regional hospital has two sites and wants its own private network between them. The provider already has the core of chapter 31: an IGP, LDP, and a label for the loopback of every PE. This chapter adds the service on top, a **Layer 3 VPN** (RFC 4364): the provider routes the customer's packets, and each customer sees only its own routes. PE1 runs IOS XR and PE2 runs IOS XE, so you see both forms.

```text
 CE1 ------------ PE1 -------- P1 -------- PE2 ------------ CE2
 AS 64510      10.0.0.1                 10.0.0.2       AS 64510
 198.51.100.0/24   (IOS XR)   AS 64500   (IOS XE)   203.0.113.0/24
        192.0.2.0/30                         192.0.2.4/30
```

<!-- section: vrf-rd-rt | objectives: 4.3.1 -->
## VRF, RD and RT: three jobs

**VRF** (VPN routing and forwarding). A PE serves many customers, and two of them can use the same addresses. So the PE keeps one routing table per customer. An interface belongs to one VRF, and the VRF decides which table a packet from this interface uses. The VRF exists only on the PE: the CE and the P routers don't know it.

**RD** (route distinguisher). The PEs exchange the routes of all customers with BGP. To keep 198.51.100.0/24 of the hospital apart from 198.51.100.0/24 of a bank, the PE puts 8 bytes in front of the prefix. The result is a **VPNv4** prefix, unique in BGP.

**RT** (route target). This is a BGP extended community attached to the route. The PE adds the **export** route targets when it announces a route. A remote VRF accepts the route if one of them is in its **import** list.

| | RD | RT |
| --- | --- | --- |
| Question | Is this prefix different from that one? | Which VRFs may have this route? |
| Where it is | Part of the prefix | An attribute of the route |
| How many per route | One | One or more |
| Must match between PEs | No | Export of one side = import of the other |

> **Exam trap.** The RD doesn't decide membership. Two VRFs with different RDs exchange routes if their route targets match. Two VRFs with the same RD and different route targets exchange nothing.

**Same RD everywhere, or one per PE?** Both work for a simple customer. But if a site is connected to two PEs with the same RD, a route reflector sees two paths for **one** prefix and, by default, reflects only the best. With a different RD on each PE, it sees two prefixes and reflects both, so the remote PE can share the load or fail over faster. On IOS XR, `rd auto` builds a unique RD from the BGP router ID.

<!-- section: vrf-configuration | objectives: 4.3.1 -->
## Configure the VRF

On IOS XR, the route targets are in the VRF, and the RD is under BGP:

```text
vrf HOSPITAL
 address-family ipv4 unicast
  import route-target
   64500:10
  !
  export route-target
   64500:10
!
interface GigabitEthernet0/0/0/2
 vrf HOSPITAL
 ipv4 address 192.0.2.1 255.255.255.252
```

On IOS XE, the RD is in the VRF definition:

```text
vrf definition HOSPITAL
 rd 64500:102
 address-family ipv4
  route-target export 64500:10
  route-target import 64500:10
 exit-address-family
!
interface GigabitEthernet0/0/2
 vrf forwarding HOSPITAL
 ip address 192.0.2.5 255.255.255.252
```

The order matters on both systems. On IOS XR, remove the address before you change the VRF of an interface. On IOS XE, `vrf forwarding` deletes the address that was there: enter it again. The address is refused if its family (IPv4 or IPv6) isn't in the `vrf definition`.

IOS XE also accepts route targets directly under `vrf definition`, for all the families. If a family has its own route targets, they replace the general ones for this family.

<!-- section: mp-bgp-pe-ce | objectives: 4.3.1 -->
## MP-BGP between the PEs, eBGP toward the CE

PE1 needs the VPNv4 family toward PE2 or a route reflector, and a BGP section for the VRF:

```text
route-policy PASS
  pass
end-policy
!
router bgp 64500
 bgp router-id 10.0.0.1
 address-family vpnv4 unicast
 !
 neighbor 10.0.0.2
  remote-as 64500
  update-source Loopback0
  address-family vpnv4 unicast
 !
 vrf HOSPITAL
  rd 64500:101
  address-family ipv4 unicast
  !
  neighbor 192.0.2.2
   remote-as 64510
   address-family ipv4 unicast
    route-policy PASS in
    route-policy PASS out
    as-override
```

PE2, on IOS XE:

```text
router bgp 64500
 neighbor 10.0.0.1 remote-as 64500
 neighbor 10.0.0.1 update-source Loopback0
 address-family vpnv4
  neighbor 10.0.0.1 activate
  neighbor 10.0.0.1 send-community extended
 exit-address-family
 address-family ipv4 vrf HOSPITAL
  neighbor 192.0.2.6 remote-as 64510
  neighbor 192.0.2.6 activate
  neighbor 192.0.2.6 as-override
```

| Point | IOS XR | IOS XE |
| --- | --- | --- |
| eBGP toward the CE | Exchanges nothing without a route policy in **each** direction | Works without a filter |
| Route targets sent to the other PE | No line needed for iBGP | `send-community extended` or `both` |
| VPN family | `address-family vpnv4 unicast` for BGP **and** for the neighbor | `activate` under `address-family vpnv4` |

**The same AS at both sites.** The hospital uses AS 64510 twice. CE2 receives a route whose AS path contains 64510, its own number, and rejects it as a loop. Two solutions exist:

- `as-override` on the PE: it replaces the customer's AS number with the provider's in the path sent to the CE.
- `allowas-in` on the router that rejects the route: it accepts its own number a limited number of times.

The normal loop check is then weakened. If a site has two connections, the PEs mark its routes with a **site of origin** (SoO), another extended community. A route is never sent back to the site that it names.

A **route reflector** for VPNv4 needs no VRF and no customer interface. It must keep and reflect the extended communities. An ordinary PE discards the VPNv4 routes that none of its VRFs imports. After a new import route target, it asks for them again with a **route refresh**.

<!-- section: pe-ce-protocols | objectives: 4.3.1 -->
## Other protocols between the PE and the CE

| Protocol | What the PE needs | Watch for |
| --- | --- | --- |
| eBGP | A neighbor in the VRF; no redistribution | AS number, route policy on IOS XR |
| Static | A static route in the VRF, redistributed into BGP | The CE needs its own route back |
| OSPF | Redistribution in **both** directions | Route type, loops |
| EIGRP, RIPv2 | Redistribution in both directions | Loops if a site has two connections |

With OSPF on IOS XR, the two directions are in two places:

```text
router ospf CE
 vrf HOSPITAL
  redistribute bgp 64500
  area 0
   interface GigabitEthernet0/0/0/2
!
router bgp 64500
 vrf HOSPITAL
  address-family ipv4 unicast
   redistribute ospf CE
```

Forget the first `redistribute`, and CE1 learns nothing about site 2. Forget the second, and site 2 learns nothing about site 1.

On IOS XE, the same two lines are under `router ospf 10 vrf HOSPITAL` and under `address-family ipv4 vrf HOSPITAL` in BGP.

OSPF has special rules here (RFC 4577). The VPN acts as a level above area 0:

- **Domain identifier.** If the two PEs have the same one, a route from one site arrives at the other as an **inter-area** route (type 3). If it differs, the route arrives as **external** (type 5).
- **DN bit.** A PE sets it in the LSAs that it creates from VPN routes. Another PE that receives such an LSA from the site ignores it. This stops loops through a site with two PEs.
- **Sham link.** Suppose that the two sites also have a private line, in the same area. OSPF prefers this intra-area route to the inter-area one of the VPN, whatever the cost. A sham link between the PEs makes the VPN path intra-area too, and the costs decide. Its two ends are /32 addresses of the VRF, announced by BGP and not by OSPF.

<!-- section: forwarding-labels | objectives: 4.3.1 -->
## Follow the packet: two labels

PE2 allocates label 33 for 203.0.113.0/24 and announces it with the VPNv4 route. PE1 knows the way to PE2's loopback through P1, with the LDP label 24021.

| Router | Receives | Does |
| --- | --- | --- |
| PE1 | IP packet from CE1 | Looks in the VRF: next hop 10.0.0.2. Pushes 33, then 24021 |
| P1 | 24021, 33 | Pops 24021: next to last router |
| PE2 | 33 | The label gives the VRF and the route. Removes it, sends to CE2 |

The **next hop of the VPN route joins the two worlds**: it must be an address for which PE1 has a label. That is why PEs use a loopback that is a /32 in the IGP. If the core has no label for it, the control plane looks perfect and the traffic is lost. Between two sites of a VRF on the **same** PE, the packet doesn't cross the core and gets no label.

How many VPN labels does a PE use? By default, IOS XR gives one to each prefix. `label mode per-ce` uses one for each CE, and `label mode per-vrf` one for the whole VRF. The last one saves the most labels, and the PE then looks up the IP address in the VRF.

```text
RP/0/RP0/CPU0:PE1#show bgp vpnv4 unicast labels
   Network            Next Hop        Rcvd Label      Local Label
Route Distinguisher: 64500:101 (default for vrf HOSPITAL)
*> 198.51.100.0/24    192.0.2.2       nolabel         24010
*>i203.0.113.0/24     10.0.0.2        33              nolabel
```

This output is shortened. *Local* is the label that PE1 gave, *Rcvd* the one that it received and will push.

<!-- section: hub-and-spoke | objectives: 4.3.1 -->
## Route targets draw the topology

With one route target, imported and exported everywhere, all sites talk directly: a **full mesh**. With two, you get a **hub and spoke**, for example to pass all traffic through a firewall at the head office:

| VRF | Exports | Imports | Knows |
| --- | --- | --- | --- |
| Hub | 64500:100 | 64500:200 | All the spokes |
| Spoke | 64500:200 | 64500:100 | The hub only |

Spokes don't import 64500:200, so they have no route to each other. To talk through the hub, they need a route that the hub announces, for example a default route. If the hub site sends the spokes' routes back in eBGP, they already contain the provider's AS: the hub PE needs `allowas-in`.

On IOS XR, a VRF can also have an `import route-policy`, for example to accept only some prefixes. The import route target is the first filter and the policy the second: without an import route target, the policy has no effect.

<!-- section: l3vpn-faults | objectives: 4.3.1 -->
## Find the fault

Go in the order of the route: CE, VRF, VPNv4, remote VRF, remote CE. Then check the labels.

| Evidence | Cause |
| --- | --- |
| PE1 (IOS XR) has the CE session up, but no prefix from CE1 | No route policy on the neighbor |
| The route is in the VRF of PE1, not in VPNv4 on PE2 | VPNv4 family not active, or route not redistributed into BGP |
| PE2 (IOS XE) sends routes without route targets | `send-community extended` is missing |
| PE2 exports 64500:10, the VRF of PE1 imports 64500:11 | Route target mismatch: the route never enters the VRF |
| The route is in the VRF of PE2, not on CE2; AS 64510 is in the path | `as-override` or `allowas-in` missing |
| Routes are right at both sites, ping fails | No label toward the PE loopback, or a missing return route |

| To check | IOS XR | IOS XE |
| --- | --- | --- |
| Table of the customer | `show route vrf HOSPITAL` | `show ip route vrf HOSPITAL` |
| VPN route, route targets and label | `show bgp vpnv4 unicast vrf HOSPITAL 203.0.113.0/24` | Same command |
| Labels really pushed | `show cef vrf HOSPITAL 203.0.113.10` | `show ip cef vrf HOSPITAL 203.0.113.10` |

> **Exam tip.** A `ping` from a PE without the VRF uses the global table, and fails even when the VPN works.

<!-- section: key-points -->
## Key points

- VRF separates tables, RD makes prefixes unique, RT decides who imports.
- IOS XR: RD under BGP, route targets under `vrf`, a policy for every eBGP CE. IOS XE: RD and route targets in `vrf definition`, extended communities to send.
- P routers know neither VRF nor customer route.
- Two labels: LDP or segment routing leads to the egress PE, BGP gives the VPN label.
- Same customer AS at several sites: `as-override` or `allowas-in`, with site of origin if a site has two connections.
- OSPF: same domain identifier gives inter-area routes; the DN bit stops loops.
- One route target makes a full mesh, two make a hub and spoke.
