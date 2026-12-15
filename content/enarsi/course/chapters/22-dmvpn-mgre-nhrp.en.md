Dynamic Multipoint VPN (DMVPN) connects many branch routers to a hub with a single tunnel interface per router, and lets spokes build direct tunnels on demand. It combines three pieces: **multipoint GRE** (one tunnel interface, many destinations), **NHRP** (which tells a router the underlay address behind a tunnel address) and IPsec (protection, covered in the next chapter with dynamic neighbors and spoke-to-spoke operation). This chapter covers GRE and mGRE, NHRP and the single-hub configuration; ENARSI questions are mostly "why does this spoke not register" and "which command is missing".

Topology for the chapter: hub R1 has the NBMA (underlay) address 192.0.2.1 on GigabitEthernet0/0/0; spokes R2 and R3 use 198.51.100.2 and 203.0.113.3. The DMVPN tunnel subnet is 10.0.0.0/24: R1 is 10.0.0.1, R2 10.0.0.2, R3 10.0.0.3. Tunnel key 100, NHRP network ID 1.

<!-- section: gre-mgre | objectives: 2.3.1 -->
## GRE and multipoint GRE

GRE (IP protocol 47) wraps a packet in a new IP header plus a GRE header: 24 bytes of overhead, so a tunnel on a 1500-byte link carries 1476-byte packets before any IPsec overhead. The underlay addresses (tunnel source and destination) are called **NBMA addresses** in DMVPN; the tunnel interface addresses are the **tunnel** (overlay) addresses.

| Item | Point-to-point GRE | Multipoint GRE (mGRE) |
| --- | --- | --- |
| Mode | `tunnel mode gre ip` (default) | `tunnel mode gre multipoint` |
| Destination | `tunnel destination` configured | None: resolved per packet by NHRP |
| Interfaces needed on a hub with 100 spokes | 100 tunnels, 100 subnets | 1 tunnel, 1 subnet |
| Multicast (IGP hellos) | Sent to the single destination | Replicated only to NBMA addresses listed for multicast |

DMVPN-specific rules from the IOS XE configuration guide:

- All hubs and spokes of one DMVPN use addresses in the **same IP subnet** on their tunnel interfaces.
- `tunnel key` (0 to 4294967295) is carried in every GRE header and must be the **same on all hubs and spokes**. Several tunnels sharing one tunnel source need different keys (or different sources). The key is not a security feature.
- GRE **keepalives are not supported** on point-to-point or mGRE tunnels in a DMVPN network.
- `ip mtu 1400` and `ip tcp adjust-mss 1360` avoid fragmentation once IPsec is added.
- The tunnel `bandwidth` does not follow the physical interface. The DMVPN guide gives a default of 9 kbps, while a GRE tunnel in Cisco's interface command reference shows `BW 100 Kbit/sec`: do not rely on the default, set 1000 or more, which is critical with EIGRP.

> **Exam trap.** A route to the remote NBMA address learned **through the tunnel itself** makes the tunnel flap (recursive routing). The underlay route to the tunnel destination must use the physical interface, never the tunnel.

<!-- section: dmvpn-phases | objectives: 2.3.1 -->
## DMVPN phases

| Phase | Spoke tunnel | Spoke-to-spoke traffic | Routing over the tunnel |
| --- | --- | --- | --- |
| 1 | Point-to-point GRE (`tunnel destination` = hub) | Never: everything crosses the hub | The hub can summarize or send a default route |
| 2 | mGRE | Direct tunnel, triggered when the routing next hop of a packet is a remote spoke | Spokes need specific routes whose next hop is the remote spoke: no summarization on the hub |
| 3 | mGRE, `ip nhrp shortcut` on spokes, `ip nhrp redirect` on the hub | Direct tunnel, triggered by an NHRP redirect from the hub | The hub can summarize; NHRP installs the shortcut |

In phase 3, the hub sends an NHRP redirect (traffic indication) when a packet enters and leaves the same DMVPN interface; the spoke then resolves the destination and installs an NHRP route (code `H`, administrative distance 250) or overrides the next hop of the existing route. `ip nhrp redirect` is disabled by default and is not meant for a full-mesh network.

> **Exam tip.** A spoke configured with `tunnel destination` instead of `tunnel mode gre multipoint` can only talk to the hub: it is phase 1, whatever the hub supports.

<!-- section: nhrp-operation | objectives: 2.3.2 -->
## NHRP: registration and resolution

NHRP (RFC 2332) works like ARP for a non-broadcast network: it maps a tunnel address to an NBMA address. The hub is the **next hop server (NHS)**; spokes are **next hop clients (NHC)**.

| Message | Sent by, when | Result |
| --- | --- | --- |
| Registration request and reply | Spoke to its NHS, at startup and then periodically | The hub learns a dynamic entry: tunnel 10.0.0.2 is at NBMA 198.51.100.2 |
| Resolution request and reply | A spoke that needs the NBMA address of another spoke | Spoke-to-spoke tunnel can be built |
| Redirect (traffic indication) | Hub, phase 3, when traffic hairpins through it | Spoke sends a resolution request |
| Purge request and reply | When a mapping is no longer valid | Stale entries are removed |
| Error indication | On a failure | Logged; counted in `show ip nhrp traffic` |

| Parameter | Behavior |
| --- | --- |
| `ip nhrp network-id` | Enables NHRP on the interface (enabled by default since IOS XE 16.3, per the DMVPN guide). Locally significant, **never transmitted** in NHRP packets: the values need not match between routers, although Cisco recommends the same ID on every router of the DMVPN |
| `ip nhrp authentication string` | Up to 8 characters, sent in clear text; must be identical on every router of the DMVPN. No string configured by default |
| `ip nhrp holdtime seconds` | How long other routers keep the mappings this router advertises; recommended 300 to 600 s, not below 300. Cisco pages give different defaults (7200, 600 or 2400 s): configure it |
| `ip nhrp map multicast dynamic` (hub) | Replicates multicast to every spoke that registers. The DMVPN guide says it is enabled by default since IOS XE 16.3, the command reference says it is not: configure it on the hub |
| `ip nhrp map multicast hub-nbma` (spoke) | Sends multicast, such as IGP hellos, to the hub |
| `ip nhrp registration timeout seconds` | Overrides the registration interval |

If an NHS does not answer, the spoke retransmits after 1, 2 and 4 s: after three retransmissions (7 s) the NHS is declared down, and registrations continue at 1, 2, 4, 8, 16 and 32 s until a reply arrives. Static cache entries never expire; dynamic entries expire with their holdtime. Cache entries always use a /32 mask.

> **Exam trap.** The tunnel key **must** match (it is in every GRE header) while the network ID **need not** (it never leaves the router), even though using the same ID everywhere is the recommended practice. The NHRP authentication string must match, but it protects nothing: it is clear text.

<!-- section: dmvpn-single-hub-config | objectives: 2.3.1, 2.3.2 -->
## Single-hub configuration

Hub:

```text
R1(config)# interface Tunnel0
R1(config-if)# ip address 10.0.0.1 255.255.255.0
R1(config-if)# no ip redirects
R1(config-if)# ip mtu 1400
R1(config-if)# ip tcp adjust-mss 1360
R1(config-if)# bandwidth 1000
R1(config-if)# ip nhrp authentication DMVPN1
R1(config-if)# ip nhrp map multicast dynamic
R1(config-if)# ip nhrp network-id 1
R1(config-if)# ip nhrp holdtime 300
R1(config-if)# tunnel source GigabitEthernet0/0/0
R1(config-if)# tunnel mode gre multipoint
R1(config-if)# tunnel key 100
```

Spoke R2 (R3 is identical except its tunnel address):

```text
R2(config)# interface Tunnel0
R2(config-if)# ip address 10.0.0.2 255.255.255.0
R2(config-if)# no ip redirects
R2(config-if)# ip mtu 1400
R2(config-if)# ip tcp adjust-mss 1360
R2(config-if)# bandwidth 1000
R2(config-if)# ip nhrp authentication DMVPN1
R2(config-if)# ip nhrp map 10.0.0.1 192.0.2.1
R2(config-if)# ip nhrp map multicast 192.0.2.1
R2(config-if)# ip nhrp network-id 1
R2(config-if)# ip nhrp nhs 10.0.0.1
R2(config-if)# ip nhrp holdtime 300
R2(config-if)# tunnel source GigabitEthernet0/0/0
R2(config-if)# tunnel mode gre multipoint
R2(config-if)# tunnel key 100
```

`ip nhrp map 10.0.0.1 192.0.2.1` is the static mapping "hub tunnel address is at hub NBMA address"; `ip nhrp nhs 10.0.0.1` names the NHS by its **tunnel** address. Recent releases accept the same information on one line: `ip nhrp nhs 10.0.0.1 nbma 192.0.2.1 multicast`. The hub has no static mapping and no NHS: it learns every spoke from its registration.

<!-- section: nhrp-verification | objectives: 2.3.2 -->
## Verification and troubleshooting

```text
R2# show dmvpn
Legend: Attrb --> S - Static, D - Dynamic, I - Incomplete
        N - NATed, L - Local, X - No Socket
        # Ent --> Number of NHRP entries with same NBMA peer
Tunnel0, Type: Spoke, NBMA Peers: 1,
 # Ent  Peer NBMA Addr Peer Tunnel Add State  UpDn Tm Attrb
 ----- --------------- --------------- ----- -------- -----
     1       192.0.2.1        10.0.0.1    UP 01:42:00 S    
```

The hub entry is `S` (static, from `ip nhrp map`); a spoke-to-spoke entry would appear as `D` (dynamic). On the hub, `show ip nhrp` lists the registered spokes:

```text
R1# show ip nhrp
10.0.0.2/32 via 10.0.0.2, Tunnel0 created 01:25:18, expire 00:03:51
  Type: dynamic, Flags: authoritative unique registered 
  NBMA address: 198.51.100.2 
10.0.0.3/32 via 10.0.0.3, Tunnel0 created 01:20:02, expire 00:04:40
  Type: dynamic, Flags: authoritative unique registered 
  NBMA address: 203.0.113.3 
```

On a spoke, `show ip nhrp nhs detail` shows the state of each NHS: `RE` (responding, expecting replies) with `repl-recv` increasing is healthy; `E` alone with `req-failed` increasing means registrations get no reply. `show ip nhrp traffic` counts each NHRP message type sent and received per tunnel. Syslog messages such as `%DMVPN-5-NHRP_NHS: Tunnel0 10.0.0.1 is UP` and `%DMVPN-3-NHRP_ERROR: Registration Request failed for 10.0.0.1 on Tunnel0` give the same information; `debug nhrp error` and `debug dmvpn error all` go further.

| Symptom | Likely cause |
| --- | --- |
| NHS stays `E`, `req-failed` increases | `ip nhrp nhs` points to the hub **NBMA** address instead of its tunnel address, wrong `ip nhrp map`, or no underlay route to 192.0.2.1 |
| Registration rejected | NHRP authentication string mismatch |
| Nothing received over the tunnel at all | `tunnel key` mismatch, or tunnel mode mismatch |
| Spoke registered, no IGP neighbor | `ip nhrp map multicast` missing (spoke) or `ip nhrp map multicast dynamic` removed (hub) |
| Small pings work, large transfers stall | MTU and MSS: `ip mtu 1400`, `ip tcp adjust-mss 1360` |
| Tunnel flaps | Recursive routing: the NBMA address learned through the tunnel |

`clear dmvpn session interface tunnel 0` resets the sessions of a tunnel (add `static` to also clear static entries).

> **Exam trap.** In `ip nhrp map 10.0.0.1 192.0.2.1` the order is **tunnel address first, NBMA address second**, and `ip nhrp nhs` takes the **tunnel** address. Swapping them is the most common DMVPN registration failure.

<!-- section: key-points -->
## Key points

- DMVPN = mGRE + NHRP (+ IPsec). One tunnel interface and one subnet on the hub for all spokes.
- GRE: protocol 47, 24 bytes; mGRE has no `tunnel destination`; `tunnel key` identical everywhere; no GRE keepalives in DMVPN.
- `ip mtu 1400`, `ip tcp adjust-mss 1360`, `bandwidth 1000` on tunnels; underlay route to NBMA addresses never through the tunnel.
- Phase 1 hub-and-spoke (p2p GRE spokes); phase 2 spoke-to-spoke driven by the routing next hop, no summarization; phase 3 redirect on the hub plus shortcut on spokes, summarization allowed, NHRP routes `H` AD 250.
- NHRP: spokes (NHC) register tunnel-to-NBMA mappings with the hub (NHS); resolution finds other spokes.
- Network ID local only (same value recommended); authentication string must match, clear text, 8 characters maximum; holdtime 300 to 600 s recommended.
- Hub: `ip nhrp map multicast dynamic`. Spoke: `ip nhrp map hub-tunnel hub-nbma`, `ip nhrp map multicast hub-nbma`, `ip nhrp nhs hub-tunnel`.
- Verify with `show dmvpn`, `show ip nhrp`, `show ip nhrp nhs detail`, `show ip nhrp traffic`.
