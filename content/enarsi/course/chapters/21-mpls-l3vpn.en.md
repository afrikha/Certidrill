MPLS forwards packets on short fixed-length labels instead of looking up the IP destination at every hop. ENARSI asks you to **describe** MPLS operations (LSR roles, LDP, label switching, LSPs) and MPLS Layer 3 VPNs (VRF, route distinguisher, route target, MP-BGP): expect questions on label operations, on the difference between RD and RT, and on reading LDP and VPNv4 outputs.

Topology for the chapter: CE1 (AS 65101, LAN 172.16.1.0/24) connects to PE1 on 172.16.11.0/30; PE1, P1 and PE2 form the provider core (AS 65000, OSPF, loopbacks 10.0.0.1, 10.0.0.2 and 10.0.0.3); CE2 (AS 65102, LAN 172.16.2.0/24) connects to PE2. Core links: PE1-P1 10.1.12.0/30, P1-PE2 10.1.23.0/30.

<!-- section: mpls-labels-lsr | objectives: 2.1.1 -->
## Labels and LSR roles

The ingress router analyzes the IP header **once**, assigns the packet to a forwarding equivalence class (FEC: for example "every packet towards 10.0.0.3/32") and pushes a label. Each following router forwards on the label alone. MPLS on IOS XE requires CEF.

A label stack entry is 4 bytes (RFC 3032), inserted between the Layer 2 header and the IP header:

| Field | Bits | Role |
| --- | --- | --- |
| Label | 20 | The value looked up by the next router |
| Traffic Class (formerly EXP) | 3 | QoS marking (renamed by RFC 5462) |
| S (bottom of stack) | 1 | Set on the last label of the stack |
| TTL | 8 | Decremented at each hop, like the IP TTL |

| Role | Operation | Where |
| --- | --- | --- |
| Ingress LSR (edge, LER) | **Push**: IP lookup, then imposes the label | First router of the path |
| Transit LSR | **Swap**: incoming label replaced by the label learned from the next hop | Core (P routers) |
| Penultimate LSR | **Pop** the top label (penultimate hop popping, PHP) | Hop before the egress |
| Egress LSR | IP lookup (or lookup of the remaining label) | Last router of the path |

Labels 0 to 15 are reserved for special uses: 0 IPv4 explicit null, 1 router alert, 2 IPv6 explicit null, 3 implicit null; the others are not exam material. **Implicit null (3) never appears in a packet**: an egress LSR advertises it for its connected routes and loopbacks to ask the upstream router to pop. `mpls ldp explicit-null` makes the egress advertise explicit null instead, so that the last hop still receives a label (and its Traffic Class marking).

<!-- section: mpls-ldp | objectives: 2.1.1 -->
## LDP: discovery, session and bindings

Each LSR binds a local label to every IGP prefix independently, then advertises the bindings to its neighbors with LDP (RFC 5036). On IOS XE interfaces, LDP uses downstream unsolicited distribution: bindings are sent without being requested.

| Item | Value |
| --- | --- |
| Discovery (link hellos) | UDP 646 to the all-routers multicast group, every 5 s, hold time 15 s |
| Targeted hellos (non-adjacent peers) | Unicast; interval 10 s, hold time 90 s; `mpls ldp neighbor ... targeted` |
| Session | TCP 646 between transport addresses; the LSR with the **higher** transport address opens the connection (active role) |
| Session holdtime | 180 s (`mpls ldp holdtime`) |
| LDP ID | 6 bytes: router ID plus label space, `10.0.0.1:0` (0 = platform-wide) |
| Router ID | Highest loopback address, otherwise highest operational interface address; `mpls ldp router-id Loopback0 force` |
| Transport address | The LDP router ID by default |
| Authentication | TCP MD5: `mpls ldp neighbor ip-address password string` |

```text
P1(config)# mpls label protocol ldp
P1(config)# mpls ldp router-id Loopback0 force
P1(config)# interface GigabitEthernet0/0/1
P1(config-if)# mpls ip
```

MPLS forwarding (`mpls ip`) is enabled globally by default, but no label is exchanged until `mpls ip` is configured on the core interfaces (or LDP autoconfiguration enables it, below). `force` applies the new router ID immediately and tears down the existing sessions.

```text
PE1# show mpls ldp neighbor
    Peer LDP Ident: 10.0.0.2:0; Local LDP Ident 10.0.0.1:0
        TCP connection: 10.0.0.2.38021 - 10.0.0.1.646
        State: Oper; Msgs sent/rcvd: 52/50; Downstream
        Up time: 00:35:12
        LDP discovery sources:
          GigabitEthernet0/0/1, Src IP addr: 10.1.12.2
        Addresses bound to peer LDP Ident:
          10.1.12.2       10.1.23.1       10.0.0.2
```

P1 (10.0.0.2) has the higher transport address, so it opened the TCP session towards port 646 on PE1. `Downstream` is the distribution mode; the bound addresses let PE1 map an IGP next hop (10.1.12.2) to this LDP peer. Parallel links between the same two LSRs share **one** session: each link adds a hello adjacency (another discovery source), and the session ends only when its last hello adjacency is deleted (RFC 5036).

| LDP symptom | Likely cause |
| --- | --- |
| No hellos sent on a link (`show mpls interfaces`: not `Yes (ldp)`) | `mpls ip` missing on the interface |
| Hellos exchanged, no session | Transport address (router ID loopback) not reachable: loopback missing from the IGP |
| Session up, label missing for a prefix | Prefix not in the routing table |
| `%TCP-6-BADAUTH` messages | LDP MD5 password mismatch |

Other LDP commands that troubleshooting questions name:

| LDP feature | Effect |
| --- | --- |
| `mpls ldp autoconfig [area n]` under `router ospf` | Enables LDP on every interface of the OSPF process (or area); `no mpls ldp igp autoconfig` excludes one interface |
| `mpls ldp sync` under `router ospf` | LDP-IGP synchronization (OSPF and IS-IS only): the IGP advertises the maximum metric on a link until LDP is synchronized on it |
| `mpls ldp session protection` | Targeted hellos keep the session and its bindings while the link is down, so labels need not be relearned when it recovers. Default duration: indefinite per the configuration guide, 86400 s per the command reference |
| `no mpls ip propagate-ttl [forwarded \| local]` | The IP TTL is not copied into the label (copying is the default), so traceroute does not show the core hops |

> **Exam trap.** LDP hellos are multicast, but the session is unicast TCP between **router IDs** (transport addresses), not between interface addresses. A neighbor visible in `show mpls ldp discovery` but absent from `show mpls ldp neighbor` points to routing to the peer's loopback.

<!-- section: mpls-lsp-forwarding | objectives: 2.1.1 -->
## LSPs and the forwarding table

An LSP is the **unidirectional** sequence of labels from the ingress to the egress for one FEC; the return traffic uses another LSP. The control plane keeps every binding learned in the LIB (`show mpls ldp bindings`); the data plane uses the LFIB (`show mpls forwarding-table`), built from the bindings of the IGP next hop only. Because the local label is bound to the prefix and the outgoing label comes from each IGP next hop, equal-cost paths give one local label with one outgoing label per next hop.

```text
PE1# show mpls forwarding-table
Local      Outgoing   Prefix           Bytes Label   Outgoing   Next Hop    
Label      Label      or Tunnel Id     Switched      interface              
16         Pop Label  10.0.0.2/32      0             Gi0/0/1    10.1.12.2   
17         18         10.0.0.3/32      0             Gi0/0/1    10.1.12.2   
18         Pop Label  10.1.23.0/30     0             Gi0/0/1    10.1.12.2   
19         No Label   172.16.1.0/24[V] 12938         Gi0/0/2    172.16.11.2 
```

| Entry | Reading |
| --- | --- |
| `17  18  10.0.0.3/32` | PE1 advertised label 17 for PE2's loopback; it forwards with label 18, learned from P1 |
| `Pop Label` | The next hop advertised implicit null: PE1 is the penultimate hop for P1's networks |
| `No Label` | No label from the next hop for this prefix: the whole label stack is removed and the packet leaves as IP (normal towards a CE; in the core, VPN traffic loses its VPN label) |
| `[V]` | A VPN prefix: label 19 is the VPN label PE1 allocated for CE1's LAN |

On P1, the entry for 10.0.0.3/32 shows local label 18 and outgoing `Pop Label`: P1 is the penultimate hop for PE2's loopback.

```text
P1# show mpls ldp bindings 10.0.0.3 32
  lib entry: 10.0.0.3/32, rev 12
        local binding:  label: 18
        remote binding: lsr: 10.0.0.3:0, label: imp-null
        remote binding: lsr: 10.0.0.1:0, label: 17
```

<!-- section: mpls-l3vpn-architecture | objectives: 2.2.1 -->
## MPLS Layer 3 VPN architecture

| Device | Role | Knows customer routes |
| --- | --- | --- |
| CE | Customer router; runs IP only, peers with its PE | Its own |
| PE | Holds one VRF per customer, exchanges VPN routes with other PEs over MP-BGP, imposes two labels | Yes, in VRFs |
| P | Core LSR: swaps the transport label | No: only the provider IGP and LDP |

A **VRF** is a separate routing and forwarding table on the PE, attached to the customer interfaces with `vrf forwarding`. The PE learns the customer routes from the CE (static, RIPv2, EIGRP, OSPF or BGP), then exports them to MP-BGP.

| Concept | What it is | What it does |
| --- | --- | --- |
| Route distinguisher (RD) | 8 bytes, written ASN:nn or IP:nn (`rd 65000:1`) | Prepended to the IPv4 prefix to form a 12-byte VPNv4 prefix: makes overlapping customer prefixes unique. It says nothing about VPN membership |
| Route target (RT) | BGP extended community (`route-target export` / `import`) | Controls which VRFs import a route: a route is imported if one of its RTs matches an import RT of the VRF |
| VPNv4 address family | MP-BGP (SAFI 128) between PE loopbacks | Carries VPNv4 prefixes, RTs and the VPN label |

A route has one RD but can carry several RTs: that is how extranets and hub-and-spoke VPNs are built.

> **Exam trap.** Two VRFs with the same RD do not exchange routes, and two VRFs with different RDs can: membership is decided by **RT** import and export only. A missing `route-target import` is the classic cause of a VPNv4 route present on the PE but absent from the VRF routing table.

<!-- section: mpls-l3vpn-operation | objectives: 2.2.1 -->
## Control plane and forwarding in an L3VPN

```text
PE1(config)# vrf definition CUST-A
PE1(config-vrf)# rd 65000:1
PE1(config-vrf)# route-target export 65000:1
PE1(config-vrf)# route-target import 65000:1
PE1(config-vrf)# address-family ipv4
PE1(config-vrf-af)# exit-address-family
PE1(config-vrf)# exit
PE1(config)# interface GigabitEthernet0/0/2
PE1(config-if)# vrf forwarding CUST-A
PE1(config-if)# ip address 172.16.11.1 255.255.255.252
PE1(config-if)# exit
PE1(config)# router bgp 65000
PE1(config-router)# no bgp default ipv4-unicast
PE1(config-router)# neighbor 10.0.0.3 remote-as 65000
PE1(config-router)# neighbor 10.0.0.3 update-source Loopback0
PE1(config-router)# address-family vpnv4
PE1(config-router-af)# neighbor 10.0.0.3 activate
PE1(config-router-af)# neighbor 10.0.0.3 send-community extended
PE1(config-router-af)# exit-address-family
PE1(config-router)# address-family ipv4 vrf CUST-A
PE1(config-router-af)# neighbor 172.16.11.2 remote-as 65101
PE1(config-router-af)# neighbor 172.16.11.2 activate
```

`send-community extended` (or `both`) is required: without it, the RTs are not sent and PE2 imports nothing. Output of PE1 (legend lines omitted):

```text
PE1# show bgp vpnv4 unicast all
BGP table version is 9, local router ID is 10.0.0.1
     Network          Next Hop            Metric LocPrf Weight Path
Route Distinguisher: 65000:1 (default for vrf CUST-A)
 *>   172.16.1.0/24    172.16.11.2              0             0 65101 i
 *>i  172.16.2.0/24    10.0.0.3                 0    100      0 65102 i
```

Forwarding from CE1 to 172.16.2.10:

1. PE1 looks up 172.16.2.10 in VRF CUST-A: BGP next hop 10.0.0.3, VPN label learned from PE2.
2. PE1 pushes **two** labels: the inner VPN label (from MP-BGP) and the outer transport label 18 (from LDP, for 10.0.0.3/32).
3. P1 is the penultimate hop for 10.0.0.3/32: it pops the transport label without looking at the VPN label.
4. PE2 receives only the VPN label, which identifies the VRF (and the prefix), removes it and forwards the IP packet to CE2.

P routers never look at the VPN label; they only need a label for each PE loopback. `show bgp vpnv4 unicast vrf CUST-A 172.16.1.0` shows the labels of a prefix on the line `mpls labels in/out`: for CE1's LAN it reads `19/nolabel` (PE1 allocated VPN label 19, no label towards the CE). For a remote prefix, the out value is the VPN label allocated by the remote PE.

| L3VPN symptom | Likely cause |
| --- | --- |
| VPNv4 session up, no prefixes | `activate` missing under `address-family vpnv4`, or no extended communities sent |
| VPNv4 route on the PE, not in `show ip route vrf CUST-A` | RT import does not match the RT exported by the remote PE |
| Route in the VRF, traffic dropped in the core | No LSP to the remote PE loopback: LDP down, or the loopback not advertised as a /32 in the IGP |
| CE does not learn remote routes | PE-CE protocol or redistribution into the PE-CE protocol |

> **Exam tip.** Remember the label split: **LDP** builds the outer label to reach the egress **PE**; **MP-BGP** carries the inner label that reaches the **VRF**. Two labels add 8 bytes to every packet: the core MTU must allow it.

<!-- section: key-points -->
## Key points

- Label stack entry 4 bytes: label 20 bits, Traffic Class 3, S 1, TTL 8.
- Ingress pushes, transit swaps, penultimate pops (PHP, implicit null label 3), egress performs the IP or VPN lookup.
- LDP: hellos UDP 646 (5 s/15 s), session TCP 646, higher transport address is active, LDP ID `router-id:0`, transport address = router ID by default; `mpls ip` per interface.
- LIB = all bindings; LFIB = bindings of the IGP next hop. `Pop Label`, `No Label`, `[V]` in `show mpls forwarding-table`.
- LSPs are unidirectional.
- L3VPN: CE (IP only), PE (VRFs, MP-BGP, two labels), P (transport label only).
- RD makes prefixes unique (VPNv4 = RD + IPv4, 12 bytes); RT decides import and export.
- VPNv4 between PE loopbacks with `send-community extended`; the egress PE receives only the VPN label after PHP.
