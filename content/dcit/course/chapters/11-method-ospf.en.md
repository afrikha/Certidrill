This chapter teaches the method that the whole course applies, then uses it on OSPF. An OSPF adjacency is built step by step, and the step where it stops tells you what to check. Examples use Nexus 9000 switches with NX-OS 10.6(x):

```text
LEAF-1 (lo0 10.0.0.11)  Eth1/49 10.1.1.1/31 --- 10.1.1.0/31  SPINE-1 (lo0 10.0.0.1)
LEAF-1                  Eth1/50 10.1.1.3/31 --- 10.1.1.2/31  SPINE-2 (lo0 10.0.0.2)
OSPF instance UNDERLAY, area 0.0.0.0, point-to-point links, MTU 9216
```

<!-- section: method | objectives: 1.1.1 -->
## A method that goes from symptom to proof

| Step | Question | Typical NX-OS commands |
| --- | --- | --- |
| 1. Define | Who is affected, since when, and what still works? | The topology, the ticket |
| 2. Look for a change | What was modified just before? | `show accounting log`, `show logging logfile` |
| 3. Check from the bottom up | Is the port up? Are the VLAN and MAC address there? Does the next hop answer? | `show interface brief`, `show vlan`, `show mac address-table`, `show ip arp`, `ping` |
| 4. Read the protocol state | At which step does it stop? | `show ip ospf neighbors`, `show bgp ipv4 unicast summary` |
| 5. Test one hypothesis | What must I see if I am right? | Compare both ends |
| 6. Fix and verify | Is the first symptom gone? | The command of step 4 again |

A hypothesis is proven when one line of output confirms it **and** that line would be different with the other causes.

Three checks save time on NX-OS:

- **Is the feature enabled?** Without `feature ospf`, the OSPF commands do not exist, and the CLI answers with an invalid command error.
- **Is it the right VRF?** `ping 10.1.1.0` uses the default VRF. Add `vrf <name>` for a tenant or for `management`.
- **Is the configuration identical on both ends?** `show running-config ospf` on each switch is often faster than any debug.

**Ethanalyzer** shows control-plane packets, which is what you need for a hello that disappears: `ethanalyzer local interface inband`. It doesn't show the traffic that the ASIC switches from host to host. Cisco asks you to use `debug` only with the guidance of its support; `show ip ospf event-history adjacency` gives the history of the neighbor states without a debug.

> **Exam trap.** A failed ping to a switch address is weak evidence. ICMP to the switch is subject to Control Plane Policing (CoPP) and may be dropped while the forwarded traffic is fine.

<!-- section: ospf-states | objectives: 1.1.1 -->
## Reading an OSPF neighbor state

In the normal state, each fabric link shows one neighbor in `FULL/ -`, where the dash means that a point-to-point link has no designated router. On a broadcast segment, a switch that is neither DR nor BDR is FULL with these two only.

| State | What it proves | Usual causes | Next check |
| --- | --- | --- | --- |
| No neighbor | No acceptable hello received | Link down, OSPF missing on the interface, passive interface, different area, area type, timers, authentication or subnet mask, ACL | `show ip ospf interface` on both ends |
| INIT | We receive hellos, but our router ID is not in them: the neighbor doesn't hear us | ACL or multicast problem in one direction | Follow **our** hellos to the neighbor |
| 2-WAY | Hellos pass both ways | Normal between two routers that are neither DR nor BDR. A fault if every router has priority 0 | DR and BDR in `show ip ospf interface` |
| EXSTART or EXCHANGE | Hellos work, the exchange of database descriptions fails | Different MTU, duplicate router ID, unicast blocked | MTU on both ends, then a large ping with the DF bit |
| LOADING | Requests for LSAs are not satisfied | Bad LSA, or requests that the neighbor ignores | `show ip ospf request-list`, `show ip ospf traffic` |
| FULL, then down | Hellos stopped for the dead interval (40 s by default) | Unstable link, overload, CoPP drops | `show logging logfile`, interface counters |

On a point-to-point link, OSPF ignores the subnet mask in the hello (RFC 2328). On a broadcast segment, a different mask blocks the neighbor.

Some mistakes write their name in the log:

| Message | Meaning |
| --- | --- |
| `OSPF-4-AREA_ERR` | A packet for another area arrived: the two ends are not in the same area |
| `OSPF-4-AUTH_ERR` | The authentication doesn't match |
| `OSPF-4-DUPRID` | Another router on the interface uses our router ID |
| `OSPF-4-SELF_LSA` | A newer copy of our own LSA arrived. Another router, perhaps far away, uses our router ID, or we have just rejoined the network |
| `OSPF-5-ADJCHANGE` | The adjacency was established or lost: use its time to find the change that caused it |

> **Exam trap.** INIT points to the direction you can't see from the switch where you are. If LEAF-1 shows INIT, LEAF-1 receives correctly. Look for the ACL or the fault that stops the hellos **from** LEAF-1.

<!-- section: ospf-mtu-case | objectives: 1.1.1 -->
## Worked case: a link that stays in EXCHANGE

**Symptom.** After the replacement of SPINE-1, LEAF-1 sends all its traffic to SPINE-2.

```text
LEAF-1# show ip ospf neighbors
OSPF Process ID UNDERLAY VRF default
Total number of neighbors: 2
Neighbor ID     Pri State            Up Time  Address         Interface
10.0.0.1          1 EXCHANGE/ -      00:03:12 10.1.1.0        Eth1/49
10.0.0.2          1 FULL/ -          21:40:05 10.1.1.2        Eth1/50
```

SPINE-1 shows LEAF-1 in `EXSTART/ -`.

**What the output already excludes.** The state is past INIT, so hellos pass in both directions. Area, timers, authentication and area type are therefore correct, because a mismatch would drop the hello. The neighbor IDs 10.0.0.1 and 10.0.0.2 both differ from the router ID of LEAF-1, 10.0.0.11, so this isn't a duplicate router ID. What remains is the MTU, or unicast packets that are lost.

**Test.** On NX-OS, `packet-size` is the ICMP payload. Add 28 bytes (20 for IP, 8 for ICMP) to get the size of the IP packet.

| Command on LEAF-1 | IP packet | Result |
| --- | --- | --- |
| `ping 10.1.1.0 df-bit packet-size 1472` | 1500 bytes | Replies |
| `ping 10.1.1.0 df-bit packet-size 9188` | 9216 bytes | No reply |

Unicast works, but only for small packets. The configuration gives the proof:

```text
LEAF-1# show running-config interface ethernet 1/49
interface Ethernet1/49
  no switchport
  mtu 9216
  ip address 10.1.1.1/31
  ip ospf network point-to-point
  ip router ospf UNDERLAY area 0.0.0.0

SPINE-1# show running-config interface ethernet 1/1
interface Ethernet1/1
  no switchport
  ip address 10.1.1.0/31
  ip ospf network point-to-point
  ip router ospf UNDERLAY area 0.0.0.0
```

**Cause.** The new spine has no `mtu` command, so its interface uses 1500 bytes. NX-OS doesn't build an adjacency with a neighbor whose MTU is different.

**Fix.** Enter `mtu 9216` on the interface of SPINE-1. The neighbor must become `FULL/ -`, and the 9188-byte ping must pass.

> **Exam trap.** `ip ospf mtu-ignore` also brings the adjacency up, but it only removes the check. The link still drops large packets, and VXLAN traffic would suffer from it.

Equal interface MTUs don't exclude an MTU problem: a Layer 2 switch in the path can have a lower one. The large ping fails, and `mtu-ignore` changes nothing.

A special case gives the same states with equal MTUs and good pings: a router behind a vPC that peers with the SVIs of both vPC switches while `peer-gateway` is configured. The packet for one peer can arrive on the other one, which routes it and decrements its TTL of 1. The remedy is `layer3 peer-router` (chapter 15).

<!-- section: ospf-routes | objectives: 1.1.1 -->
## The neighbor is FULL, but the route is missing

A FULL neighbor proves that the databases are synchronized. It doesn't prove what the other routers advertise. Follow the route in this order: is the prefix advertised, is it in the database, did OSPF calculate it, did the routing table accept it?

| Finding | Cause | Fix |
| --- | --- | --- |
| No LSA contains the prefix. On its router, `show ip ospf interface` doesn't list the loopback | OSPF not enabled on that interface | `ip router ospf UNDERLAY area 0.0.0.0` on the loopback |
| Static or direct routes missing on all other routers | No redistribution, or a route map that doesn't permit the prefix | Correct the route map, which NX-OS requires |
| Log `OSPF-4-REDIST_MAX_PFX` | The redistribution limit is reached | Check whether so many prefixes are expected, then change the limit |
| External routes missing in one area only, default route present | Stub area: no type 5 LSAs | Normal. Use an NSSA if the area must contain an ASBR |
| LSA present, no route, and the two ends of a link show different network types | One end is point-to-point, the other broadcast | Same `ip ospf network` on both ends |
| Route in `show ip ospf route`, not in `show ip route` | A `table-map` filters it | Correct the route map of the table map |
| `show ip route` shows the prefix with a static route | The static route has a lower administrative distance than OSPF (110) | Remove it if it is a leftover |
| Neighbors FULL on both uplinks, but one next hop only | Different costs, or a spine that advertises `max-metric router-lsa` | Align the costs, or end the maintenance state |

**Short case.** After a maintenance window, LEAF-1 is FULL with both spines, but every remote leaf loopback has a single next hop, SPINE-2. `show running-config ospf` on SPINE-1 contains `max-metric router-lsa`. The command advertises the links of SPINE-1 with the maximum cost, so other routers avoid it for transit. The FULL state excludes an MTU or hello problem. The fix is `no max-metric router-lsa` on SPINE-1.

> **Exam tip.** `restart ospf UNDERLAY` removes **all** neighbors of the instance. Don't choose it when a single neighbor or prefix is affected.

<!-- section: ospfv3 | objectives: 1.1.1 -->
## What changes with OSPFv3

The states and their meaning are the same. The evidence is read with `show ipv6 ospfv3 neighbors` and `show ipv6 ospfv3 interface`. Four differences create specific faults:

| OSPFv3 rule | Fault it creates | Evidence and fix |
| --- | --- | --- |
| The interface needs a valid IPv6 address before OSPFv3 starts on it | No neighbor on a link where OSPFv2 is FULL | No IPv6 address in the interface configuration. Add it |
| Packets carry an instance ID (0 by default), and a different value is dropped | No neighbor, although the link-local ping works | `ospfv3 instance` on one end only. Use the same value |
| The hello has no subnet mask, and neighbors talk over link-local addresses | None: two ends with different global prefixes can be neighbors | Don't look for the cause of a missing neighbor in the global prefix |
| Authentication and encryption use IPsec, set on the process, the area or the interface. The interface setting wins over the area, and the area over the process | No neighbor after security was enabled on one end | `show ospfv3 interface`, `show ospfv3 process`: compare the SPI, the algorithm and the key |

An MTU mismatch also blocks the adjacency, and `ospfv3 mtu-ignore` skips the check. Redistribution, default route and summaries are under `address-family ipv6 unicast`: look there when an external IPv6 route is missing.

**Short case.** On the link between LEAF-1 and SPINE-2, OSPFv2 is FULL and OSPFv3 shows no neighbor on either end. `ping6` to the link-local address of the other end works. Both ends are in area 0.0.0.0 with default timers and no IPsec.

```text
LEAF-1                                          SPINE-2
interface Ethernet1/50                          interface Ethernet1/1
  ipv6 address 2001:db8:0:2::1/64                 ipv6 address 2001:db8:0:2::2/64
  ospfv3 instance 10                              ipv6 router ospfv3 UNDERLAY area 0.0.0.0
  ipv6 router ospfv3 UNDERLAY area 0.0.0.0
```

The OSPFv2 adjacency proves the link, not OSPFv3: they are separate processes. LEAF-1 uses instance ID 10 and SPINE-2 uses the default, 0, so each switch drops the packets of the other. Configure the same value on both ends.

> **Exam trap.** The instance **tag** (`UNDERLAY`) is local and may differ between neighbors. The instance **ID** (`ospfv3 instance`) is in every packet and must match.

<!-- section: key-points -->
## Key points

- A proof confirms one cause and excludes the others. Always note what still works.
- No neighbor: hello parameters. INIT: one direction. 2-WAY: normal between non-DR routers. EXSTART or EXCHANGE: MTU, duplicate router ID, unicast.
- `packet-size` on NX-OS is the ICMP payload: 1472 for 1500 bytes, 9188 for 9216 bytes.
- Fix the MTU; `mtu-ignore` only hides the mismatch.
- FULL proves the exchange, not the content. Then check: advertised, in the database, calculated, accepted by the routing table.
- OSPFv3: IPv6 address on the interface, same instance ID, IPsec on both ends, no subnet check.
