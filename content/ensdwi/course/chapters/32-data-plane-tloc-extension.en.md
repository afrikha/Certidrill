A WAN Edge router joins the overlay through its transport interfaces: each circuit lands on an interface in VPN 0, gets a tunnel interface with a color and an encapsulation, and becomes a TLOC. This chapter covers ENSDWI objectives 3.2.1 to 3.2.3: how circuits are terminated and shared between two routers of the same site with TLOC extension, how dynamic on-demand tunnels replace a permanent full mesh, and how the underlay (VPN 0 routing) and the overlay (OMP and IPsec tunnels) meet. Names follow the current release: SD-WAN Manager (formerly vManage), SD-WAN Controller (formerly vSmart) and SD-WAN Validator (formerly vBond). On IOS XE Catalyst SD-WAN devices, a VPN is configured as a VRF.

<!-- section: circuit-termination | objectives: 3.2.1 -->
## Circuit termination in VPN 0

Every transport circuit (MPLS, broadband internet, LTE, metro Ethernet) terminates on an interface that belongs to VPN 0, the transport VPN. The interface becomes part of the overlay when a tunnel interface is configured on it under `sdwan`:

| Element | What it does |
| --- | --- |
| Interface in VPN 0 | Holds the circuit address (static or DHCP) and the default route toward the provider |
| `tunnel-interface` | Turns the interface into a TLOC endpoint: control connections (DTLS or TLS) and data tunnels (IPsec or GRE) use it |
| `color` | Names the transport; a color can be used only once per router |
| `encapsulation` | `ipsec` or `gre`; configuring both creates two TLOCs on the same interface |
| `allow-service` | Lists the native protocols accepted on the interface in addition to DTLS, TLS and IPsec |

An IOS XE Catalyst SD-WAN device supports up to eight tunnel interfaces (TLOCs). A site with two routers for redundancy often has one circuit per router (MPLS on one, internet on the other), so each router reaches only one transport. TLOC extension solves this without adding switches or circuits.

> **Exam trap.** The circuit is never placed in a service VPN. Service VPNs face the LAN, VPN 0 faces the transports and VPN 512 is out-of-band management.

<!-- section: tloc-extension-l2 | objectives: 3.2.1 -->
## TLOC extension over a Layer 2 link

TLOC extension lets a device access the opposite WAN transport of a neighboring device at the same site through a TLOC extension interface. Each router then builds tunnels on both transports. Cisco lists the benefits as no extra switches and a lower cost.

Consider Edge1 (MPLS on GigabitEthernet1) and Edge2 (internet on GigabitEthernet1). The two routers are connected back to back on GigabitEthernet3, in the same subnet. On Edge1, GigabitEthernet3 is a normal tunnel interface with its own color, and its default route points to Edge2's address on the shared link:

```text
Edge1# config-transaction
Edge1(config)# sdwan
Edge1(config-sdwan)# interface GigabitEthernet3
Edge1(config-interface-GigabitEthernet3)# tunnel-interface
Edge1(config-tunnel-interface)# encapsulation ipsec
Edge1(config-tunnel-interface)# color biz-internet
```

```text
Edge1(config)# ip route 0.0.0.0 0.0.0.0 192.168.19.2
```

On Edge2, the interface facing Edge1 is bound to the local WAN interface that owns the circuit, with `tloc-extension` in SD-WAN interface configuration mode. No tunnel interface is needed on that LAN-side link:

```text
Edge2# config-transaction
Edge2(config)# sdwan
Edge2(config-sdwan)# interface GigabitEthernet3
Edge2(config-interface-GigabitEthernet3)# tloc-extension GigabitEthernet1
```

Return traffic must find its way back to Edge1's extension subnet:

| Transport extended | Routing needed |
| --- | --- |
| Internet | Edge1 points a default route to Edge2's TLOC extension interface; if the extension subnet is private, NAT on Edge2's internet interface translates it |
| MPLS | The extension subnet is advertised to the provider, with BGP or OSPF in VPN 0 on the router that owns the circuit, or a static route on the provider edge |

Design rules from the Cisco Catalyst SD-WAN Design Guide:

- Layer 2 TLOC extension: both routers in the same subnet, directly or through a Layer 2 switch; subinterfaces and (from 17.13.1a) port channels can be used.
- The two routers can have different site IDs.
- With NAT overload on the owner's circuit, the extended TLOC's public port can fall outside the usual 12346 range (Cisco cites 5062 to 6200), which matters for remote firewall rules.
- TLOC extension over IPv6 (from 17.11.1a) applies to the Layer 2 setup only.

> **Exam trap.** The router that owns the circuit carries `tloc-extension`; the router that borrows the circuit carries the tunnel interface and color. Reversing the two is a classic distractor.

<!-- section: tloc-extension-l3 | objectives: 3.2.1 -->
## TLOC extension over Layer 3 (GRE)

When the two routers are in different subnets, separated by a Layer 3 switch or router (for example, two buildings of a campus), Layer 3 TLOC extension carries the extended traffic in a GRE tunnel between the two routers. It is supported only on IOS XE Catalyst SD-WAN devices, not on vEdge routers.

| Role | Command under the SD-WAN interface | Meaning |
| --- | --- | --- |
| Router that borrows the transport | `tloc-extension-gre-to` with the peer address, under `tunnel-interface` | GRE tunnel destination: the owner's TLOC extension interface |
| Router that owns the transport | `tloc-extension-gre-from` with the peer address and `xconnect` with the WAN interface | GRE tunnel source and the WAN interface to cross-connect to |

In the SD-WAN Manager feature templates, these are the "GRE Tunnel destination IP" field on the receiving side and "GRE tunnel source IP" plus the cross-connect interface on the provider side. The intermediate Layer 3 device needs routes to both TLOC extension subnets, typically through a routing protocol in VPN 0.

> **Exam tip.** "Different subnets", "through a Layer 3 switch" or "GRE" in a question points to Layer 3 TLOC extension. "Same subnet" or "back-to-back cable" points to Layer 2 TLOC extension.

<!-- section: verify-tloc-extension | objectives: 3.2.1 -->
## Verifying TLOC extension

The borrowing router must show control connections and BFD sessions on the extended color, as if it owned the circuit:

| Command | What to look for |
| --- | --- |
| `show sdwan control connections` | Control connections to the Validator, Manager and Controllers on the extended color |
| `show sdwan control local-properties` | The extended TLOC, its private address (the extension subnet) and its public address (after NAT on the owner's circuit) |
| `show sdwan bfd sessions` | BFD sessions up toward remote TLOCs from the extended color |
| `show sdwan omp tlocs` | The local TLOC advertised with status `C,Red,R` and the remote TLOCs learned from the Controllers |

`show sdwan bfd sessions` lists one row per tunnel. In this Cisco example, the MPLS TLOC has both GRE and IPsec encapsulation, so two sessions exist toward the same remote system:

```text
Edge_A#show sdwan bfd sessions
                             SOURCE TLOC  REMOTE TLOC              DST PUBLIC   DST PUBLIC         DETECT      TX
SYSTEM IP    SITE ID  STATE  COLOR        COLOR       SOURCE IP    IP           PORT        ENCAP  MULTIPLIER  INTERVAL(msec    UPTIME          TRANSITIONS
-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
10.4.4.4     4        up     mpls         mpls        172.16.1.30  172.16.1.32  0           gre    7           1000             11 11:11:36:55  1
10.4.4.4     4        up     mpls         mpls        172.16.1.30  172.16.1.32  12366       ipsec  7           1000             11 11:11:36:51  0
```

A GRE tunnel forms only with a remote GRE TLOC and an IPsec tunnel only with a remote IPsec TLOC.

<!-- section: dynamic-tunnels | objectives: 3.2.2 -->
## Dynamic on-demand tunnels

By default, every WAN Edge router builds a tunnel and a BFD session to every remote TLOC it may reach: a full mesh that costs memory, CPU and BFD traffic on small branches. Dynamic on-demand tunnels keep the overlay hub-and-spoke at rest and build a direct spoke-to-spoke tunnel only when traffic needs it.

How it works:

1. Spokes enabled for on-demand do not build tunnels to each other. They keep static tunnels to one or more backup nodes (hubs that are not on-demand).
2. Each remote prefix has a backup path through the hub. The first packets between two spokes follow that backup path, and this traffic triggers the direct tunnel, in both directions (which also handles NAT traversal).
3. The on-demand tunnel is either Inactive (no BFD session, the backup path is used) or Active (direct tunnel up, BFD running).
4. When no traffic uses the direct tunnel for the idle timeout (default 10 minutes, range 1 to 65535 minutes), the tunnel returns to Inactive.

Prerequisites with the control policy method:

| Where | Requirement |
| --- | --- |
| SD-WAN Controller | OMP send-path-limit higher than the default 4, so that direct and backup paths are all advertised (16 recommended; maximum 32 in any fabric from release 20.9.x; template field "Number of Paths Advertised per Prefix") |
| Hub | Traffic Engineering service in VPN 0 (`service TE vrf global` under `sdwan`) so that spokes accept the backup path through the hub |
| Spokes | OMP ECMP limit higher than the default 4 (16 recommended) |
| Control policy | Centralized control policy that accepts spoke routes and sets `tloc-action backup` with a TLOC list of the hub TLOCs, and accepts TLOC routes |

The Cisco CLI policy example on the Controller:

```text
control-policy Dynamic-Tunnel-Control-Policy
 sequence 100
  match route
   site-list Branches
  action accept
   set
    tloc-action backup
    tloc-list Hub-TLOCs
 sequence 200
  match tloc
  action accept
 default-action accept
```

On each spoke (never on the hub; on every router of a multi-homed spoke site), on-demand is enabled at the system level:

```text
Edge1(config)# system
Edge1(config-system)# on-demand enable
Edge1(config-system)# on-demand idle-timeout 10
```

In a configuration group, the On Demand Tunnel control is in the System profile, Basic feature, Advanced section; with feature templates, in the Cisco System template, Advanced section. A simpler method uses a hub configured as a transport gateway (from release 17.12.1a): no control policy is needed, and the spokes still need the ECMP limit and on-demand enabled.

Restrictions to remember:

- Unidirectional flows and multicast flows do not trigger an on-demand tunnel.
- A data policy that sets a TLOC list pointing to an on-demand TLOC is not supported.
- On-demand tunnels are not supported with Pair Wise Key, and enabling or disabling on-demand resets all TLOCs of the device.
- The transport gateway itself cannot use on-demand tunnels.

Monitoring: `show sdwan system on-demand` (with `remote-system` for the peers), the Real Time view of a device under Monitor > Devices (On Demand Local or On Demand Remote), and `show sdwan omp routes`. While the tunnel is inactive, the direct route shows status `I,U,IA` (installed, TLOC unresolved, on-demand inactive) and the backup route through the hub is `C,I,R`; once active, the direct route becomes `C,I,R` and the backup route shows `R`.

> **Exam trap.** On-demand is enabled on the spokes, never on the hub: the hub provides the always-up backup path. Every remote prefix needs a valid backup path through the hub, otherwise the first packets have no path to trigger the tunnel. A less specific aggregate from the hub does not count: the hub must also advertise the specific prefix.

<!-- section: underlay-overlay | objectives: 3.2.3 -->
## Underlay and overlay connectivity

The underlay is VPN 0 and the transport networks; the overlay is the IPsec tunnels and the OMP routes carried by the Controllers.

**Underlay routing.** Cisco recommends static default routes in VPN 0. Dynamic routing in VPN 0 (BGP, OSPF, and RIP on IOS XE) is used when a loopback TLOC or a TLOC extension subnet must be advertised to the provider. Several default routes can coexist in VPN 0. Underlay routes exist to reach remote TLOCs and the control components.

**Tunnel interface protection.** A tunnel interface accepts DTLS, TLS and IPsec, plus by default DHCP, DNS, ICMP and HTTPS. SSH, NETCONF, OSPF and BGP are off by default, so an underlay routing protocol running on a tunnel interface needs `allow-service bgp` or `allow-service ospf`.

**Loopback TLOCs.** A tunnel can be sourced from a loopback, for example when several circuits reach the same transport. In bind mode, the loopback is tied to one physical interface; in unbind mode, its traffic follows underlay routing.

**NAT and private versus public addresses.** Every TLOC is advertised with a private and a public address and port. Tunnels between two private colors (mpls, metro-ethernet, private1 to private6) use private addresses; as soon as one side is a public color, public addresses are used. Behind a firewall, one-to-one NAT is recommended; symmetric NAT on both sides prevents a direct tunnel.

**Leaking between the global VRF and service VPNs.** Route leaking replicates routes between the global (transport) VRF and a service VPN, for example to let migrated branches reach non-migrated sites directly:

```text
Edge1(config)# vrf definition 103
Edge1(config-vrf)# address-family ipv4
Edge1(config-vrf-af)# route-replicate from vrf global unicast connected
```

In the Cisco example, `global-address-family ipv4` with `route-replicate from vrf 103 unicast connected` leaks in the other direction, and leaked routes carry a `+` code in `show ip route`. OMP routes do not take part in leaking, IPv6 is not supported, and each service VRF accepts at most 1000 leaked routes.

**Transport gateways.** A transport gateway (`transport-gateway enable` under `system`) re-originates the routes it learns with its own TLOCs, so sites on different transports can communicate through it. When BGP runs both in the overlay and in the underlay, `overlay-as` under OMP, together with `propagate-aspath` under BGP, gives the overlay an AS number to prevent loops. Cisco recommends mixing underlay and overlay routing only at hubs and data centers, not at branches.

> **Exam tip.** Ask which network a route serves. Reaching a remote TLOC or a Controller is underlay (VPN 0); reaching a user subnet at another site is overlay (OMP in a service VPN).

<!-- section: key-points -->
## Key points

- Circuits terminate in VPN 0; `tunnel-interface` with a color and an encapsulation makes them TLOCs (up to eight per IOS XE device).
- TLOC extension shares a circuit between two routers of a site: the owner carries `tloc-extension` with its WAN interface, the borrower carries the tunnel interface and a default route to the owner.
- Layer 2 TLOC extension needs a shared subnet; Layer 3 TLOC extension uses GRE (`tloc-extension-gre-to` and `tloc-extension-gre-from` with `xconnect`) and is IOS XE only.
- Internet extensions need NAT on the owner when the subnet is private; MPLS extensions need the subnet advertised to the provider.
- On-demand tunnels: spokes only, backup path through a non-on-demand hub, triggered by traffic, idle timeout default 10 minutes; Controller send-path-limit and spoke ECMP limit above 4; hub runs `service TE`.
- Underlay routing stays in VPN 0 and serves TLOC reachability; route leaking, transport gateways and `overlay-as` are the controlled meeting points with the overlay.
