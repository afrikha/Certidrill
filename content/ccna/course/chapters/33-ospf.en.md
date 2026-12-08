OSPF is the link-state routing protocol of the CCNA: every router of an area builds the same map of the network and computes its best paths with the SPF algorithm. The exam stays inside a single area (area 0) and tests four things: forming neighbor adjacencies, the point-to-point and broadcast network types, the DR/BDR election and the router ID, for OSPFv2 (IPv4) and OSPFv3 (IPv6). Expect `show ip ospf neighbor` exhibits and "why is the adjacency not forming?" questions.

<!-- section: ospfv2-configuration | objectives: 3.3.1 -->
## Enabling OSPFv2 in a single area

Topology used in this chapter:

```text
             LAN segment 10.1.0.0/24 (broadcast)
   R1 .1        R2 .2          R3 .3          R4 .4
   |            |              |              |
 ===================== switch SW1 =====================
 R1 G0/0/1 10.0.15.1/30 ---- R5 10.0.15.2 (point-to-point)
 R1 Loopback0 10.255.0.1/32, R1 G0/0/2 10.10.1.1/24 (users)
```

OSPFv2 runs as a numbered process; interfaces join an area either with `network` statements under the process or directly on the interface.

```text
R1(config)# router ospf 1
R1(config-router)# router-id 1.1.1.1
R1(config-router)# network 10.1.0.0 0.0.0.255 area 0
R1(config-router)# network 10.0.15.0 0.0.0.3 area 0
R1(config-router)# network 10.255.0.1 0.0.0.0 area 0
R1(config-router)# passive-interface GigabitEthernet0/0/2
R1(config-router)# exit
R1(config)# interface GigabitEthernet0/0/2
R1(config-if)# ip ospf 1 area 0
```

| Element | Rule |
| --- | --- |
| Process ID (`router ospf 1`) | Local to the router; neighbors do **not** need the same number |
| `network address wildcard area id` | Enables OSPF on every interface whose address matches; the wildcard is an inverse mask (`0.0.0.255` for a /24, `0.0.0.3` for a /30, `0.0.0.0` for one address) |
| `ip ospf process-id area area-id` (interface) | Enables OSPF on that interface only; no wildcard to get wrong |
| `passive-interface` | Advertises the interface's subnet but sends no hellos on it, so no neighbor forms there (user LANs) |
| `passive-interface default` + `no passive-interface x` | Passive everywhere except the listed links |
| `default-information originate` | Advertises the router's default route into OSPF (disabled by default) |

The `network` command does not set what is advertised: it selects interfaces. The advertised prefix is always the interface's real subnet.

OSPF cost = reference bandwidth / interface bandwidth, with a default reference of **100 Mbps** (`auto-cost reference-bandwidth`, in Mbps). FastEthernet, GigabitEthernet and faster links all get cost 1, so set the same higher reference (for example `auto-cost reference-bandwidth 100000`) on every router, or set `ip ospf cost` per interface. OSPF routes appear with AD 110: `O 10.20.1.0/24 [110/2] via 10.1.0.2`.

> **Exam trap.** The wildcard decides which interfaces join. `network 10.1.0.0 0.0.0.255 area 0` does not enable an interface addressed `10.1.1.1/24`, so no hello is sent there and no neighbor appears although area and timers are correct. `show ip ospf interface brief` lists only the interfaces actually running OSPF.

<!-- section: router-id | objectives: 3.3.4 -->
## Router ID

Every OSPF router is identified by a 32-bit **router ID** written like an IPv4 address. It appears as the `Neighbor ID` in neighbor tables and in every LSA the router originates. Selection order when the process starts:

| Order | Source | Example |
| --- | --- | --- |
| 1 | `router-id` command under the process | `router-id 1.1.1.1` |
| 2 | Highest IPv4 address of an up loopback interface | `10.255.0.1` (Loopback0), even if a physical interface has a higher address |
| 3 | Highest IPv4 address of an active physical interface | used only without loopback |

```text
R1# show ip ospf | include ID
 Routing Process "ospf 1" with ID 1.1.1.1
```

The router ID is chosen once. A new `router-id` command or a new loopback does not change it until the process restarts:

```text
R1# clear ip ospf process
Reset ALL OSPF processes? [no]: yes
```

Two routers with the same router ID cannot become neighbors, and duplicate IDs in an area corrupt the database: the router logs a duplicate router ID message. Router IDs do not need to be reachable or advertised.

> **Exam trap.** Copying a configuration from one router to another copies its `router-id` line too. The neighbor never appears, although area, subnet and timers all match.

<!-- section: neighbor-adjacencies | objectives: 3.3.1 -->
## Neighbor adjacencies

Routers discover each other with **hello** packets sent to `224.0.0.5` (all OSPF routers) every 10 seconds on broadcast and point-to-point links. A neighbor is declared down after the **dead interval** (default 4 × hello = 40 seconds) without a hello. Neighbor states:

| State | Meaning |
| --- | --- |
| Down | No hello received |
| Init | A hello was received, but it does not list this router's ID yet |
| 2-Way | Each router sees its own ID in the other's hello; the DR/BDR election happens here |
| ExStart | Primary/secondary roles and the first sequence number of the database exchange |
| Exchange | Database description packets (LSA headers) are exchanged |
| Loading | Missing LSAs are requested and received |
| Full | Databases are synchronized: the normal end state |

Hello fields that must agree before two routers become neighbors, and the classic mismatches:

| Item | Must match? | Symptom when it doesn't |
| --- | --- | --- |
| Area ID | Yes | No neighbor; mismatch message in the log |
| Subnet and mask (OSPFv2) | Yes | No neighbor |
| Hello and dead intervals | Yes | No neighbor |
| Router ID | Must be **different** | No neighbor; duplicate router ID message |
| Passive interface | Neither side passive | No hellos, no neighbor |
| Interface MTU | Yes | Neighbor stuck in ExStart/Exchange (database packets too large are dropped) |
| Network type | Same on both sides | Timer mismatch, or adjacency up but routes missing |
| Process ID, cost, priority | No | Nothing |

```text
R1(config-if)# ip ospf hello-interval 5
R1(config-if)# ip ospf dead-interval 20
R1(config-if)# ip mtu 1500
```

Change timers on both ends of a link. `show ip ospf interface GigabitEthernet0/0/0` displays the timers, network type, cost, priority and the DR/BDR of the segment.

> **Exam tip.** Read the state: no entry at all points to area, subnet, timers, passive interface or duplicate ID; ExStart/Exchange points to MTU; 2WAY/DROTHER on a broadcast segment is **normal** between two non-DR routers.

<!-- section: point-to-point | objectives: 3.3.2 -->
## Point-to-point network type

The network type decides whether a DR is elected and how hellos are timed:

| Network type | Default on | Hello/dead | DR/BDR | Neighbors |
| --- | --- | --- | --- | --- |
| Broadcast | Ethernet | 10/40 s | Elected | Full with DR and BDR, 2-Way with the others |
| Point-to-point | Serial (HDLC, PPP), set manually on Ethernet | 10/40 s | None | Full with the single neighbor |

An Ethernet link that connects exactly two routers keeps the broadcast type by default, with a useless election and its wait time. Set point-to-point on **both** ends:

```text
R1(config)# interface GigabitEthernet0/0/1
R1(config-if)# ip ospf network point-to-point
```

On a point-to-point link, the neighbor table shows `FULL/  -` (no DR role) and priority 0, and `show ip ospf interface brief` shows the state `P2P`.

> **Exam trap.** If only one end is point-to-point, the timers still match (10/40 s), so the neighbors can reach Full, yet routes through that link are missing: one side describes a transit network with a DR, the other a point-to-point link. Configure the network type on both ends.

<!-- section: dr-bdr | objectives: 3.3.3 -->
## Broadcast segments: DR and BDR election

On a multi-access segment, each router would otherwise form a full adjacency with every other router. OSPF elects a **designated router** (DR) and a **backup DR** (BDR): every router becomes Full with both, and stays 2-Way with the other routers (DROTHERs). Routers send their updates to `224.0.0.6` (DR and BDR); the DR floods them back to `224.0.0.5`.

Election rules, per segment (per interface, not per router):

1. Highest interface **priority** wins (`ip ospf priority`, 0 to 255, default 1).
2. Tie: highest **router ID**.
3. Priority **0** = never DR or BDR.
4. The election is **not preemptive**: once a DR is elected, a router that boots later or gets a higher priority does not take over. If the DR fails, the BDR becomes DR and a new BDR is elected.

```text
R2(config)# interface GigabitEthernet0/0/0
R2(config-if)# ip ospf priority 100
R4(config)# interface GigabitEthernet0/0/0
R4(config-if)# ip ospf priority 0
```

```text
R1# show ip ospf neighbor

Neighbor ID     Pri   State           Dead Time   Address         Interface
2.2.2.2         100   FULL/DR         00:00:35    10.1.0.2        GigabitEthernet0/0/0
3.3.3.3           1   FULL/BDR        00:00:38    10.1.0.3        GigabitEthernet0/0/0
4.4.4.4           0   2WAY/DROTHER    00:00:31    10.1.0.4        GigabitEthernet0/0/0
5.5.5.5           0   FULL/  -        00:00:39    10.0.15.2       GigabitEthernet0/0/1

R1# show ip ospf interface brief
Interface    PID   Area            IP Address/Mask    Cost  State Nbrs F/C
Lo0          1     0               10.255.0.1/32      1     LOOP  0/0
Gi0/0/1      1     0               10.0.15.1/30       1     P2P   1/1
Gi0/0/0      1     0               10.1.0.1/24        1     DROTH 2/3
Gi0/0/2      1     0               10.10.1.1/24       1     DR    0/0
```

Reading the exhibit: R2 is DR because of priority 100; R3 (priority 1, router ID 3.3.3.3) beats R1 (priority 1, 1.1.1.1) for BDR; R4 can never be elected. R1 is a DROTHER: Full with the DR and BDR, 2-Way with R4, hence `2/3` (2 full out of 3 neighbors) on Gi0/0/0. On the passive user LAN, R1 is alone and elects itself DR (`DR 0/0`). The `State` column of the neighbor table shows the **neighbor's** role; the interface table shows **R1's** own role.

To move the DR role after changing priorities, restart the election: `clear ip ospf process` on the current DR and BDR (or shut and re-enable their segment interfaces).

> **Exam trap.** "R3 now has priority 200 but R2 is still DR": expected behavior, not a fault. Non-preemption also means the DR is often the router that booted first, not the one with the highest priority.

<!-- section: ospfv3 | objectives: 3.3.1, 3.3.2, 3.3.3, 3.3.4 -->
## OSPFv3 for IPv6

OSPFv3 keeps the same areas, states, network types, timers, DR/BDR election and 32-bit router ID. What changes:

| Topic | OSPFv2 | OSPFv3 |
| --- | --- | --- |
| Enabling interfaces | `network` statements or `ip ospf ... area` | Interface command only, no `network` statement |
| Hello source / neighbor address | Interface IPv4 address | Link-local address |
| Multicast groups | `224.0.0.5`, `224.0.0.6` | `FF02::5`, `FF02::6` |
| Same subnet required | Yes | No: neighbors talk over link-local addresses |
| Router ID | Chosen from IPv4 addresses | Same 32-bit ID, same rule; on a router with no IPv4 address, set it with `router-id` |
| Prerequisite | none | `ipv6 unicast-routing` and IPv6 enabled on the interfaces |

Classic syntax, still the one most CCNA material shows:

```text
R1(config)# ipv6 unicast-routing
R1(config)# ipv6 router ospf 1
R1(config-rtr)# router-id 1.1.1.1
R1(config-rtr)# passive-interface GigabitEthernet0/0/2
R1(config-rtr)# exit
R1(config)# interface GigabitEthernet0/0/0
R1(config-if)# ipv6 ospf 1 area 0
R1(config-if)# ipv6 ospf priority 100
R1(config)# interface GigabitEthernet0/0/1
R1(config-if)# ipv6 ospf network point-to-point
```

Cisco's IOS XE guides now recommend `router ospfv3 1`; entering it converts the existing `ipv6 router ospf` and `ipv6 ospf` interface commands to the new form (interface: `ospfv3 1 ipv6 area 0`). Verify with `show ospfv3 neighbor` or the classic `show ipv6 ospf neighbor`: the table has the same `Neighbor ID`, `Pri` and `State` columns, but lists the neighbor's interface ID instead of an IPv4 address.

> **Exam trap.** The OSPFv3 router ID is not an IPv6 address: it is the same 32-bit value as in OSPFv2, written `router-id 1.1.1.1`, and two OSPFv3 routers with the same ID cannot become neighbors. Set it by hand on IPv6-only routers, which have no IPv4 address to take it from.

<!-- section: key-points -->
## Key points

- OSPFv2: `router ospf id`, `network address wildcard area 0` or `ip ospf id area 0`; OSPFv3: `ipv6 ospf id area 0` on interfaces; AD 110; reference bandwidth 100 Mbps.
- Router ID: `router-id`, else highest up loopback, else highest active interface; changes need `clear ip ospf process`; must be unique.
- Adjacency: same area, subnet (OSPFv2), hello/dead (10/40), MTU, network type; not passive; process ID irrelevant.
- ExStart/Exchange = MTU; 2WAY/DROTHER = normal on broadcast segments.
- Point-to-point: no DR/BDR, `FULL/  -`; set on both ends of a two-router Ethernet link.
- DR/BDR: highest priority (default 1), then highest router ID; 0 = never; no preemption.
- OSPFv3: link-local neighbors, `FF02::5`/`FF02::6`, 32-bit router ID set by hand on IPv6-only routers.
