A provider core has three kinds of neighbors: OSPF or IS-IS on the links, BGP between loopbacks and toward the customers. When one is missing, many causes are possible, but the **state** of the neighbor removes most of them. This chapter gives a method, then the causes for each protocol and the evidence that separates them. Missing routes with a healthy neighbor are the subject of chapter 211.

The case, in AS 64500. R1 and R2 run IOS XR, R3 runs IOS XE.

| Link | Protocol | Addresses |
| --- | --- | --- |
| R1 to R2 | OSPF area 0 | 10.0.12.1 and 10.0.12.2, /30 |
| R1 to R3 | IS-IS level 2 | 10.0.13.1 and 10.0.13.2, /30 |
| R1 to R3, loopbacks | iBGP | 10.0.0.1 and 10.0.0.3 |
| R1 to the customer | eBGP, AS 64505 | 192.0.2.1 and 192.0.2.2 |

<!-- section: method | objectives: 2.6.1 -->
## A method in four questions

1. **Do packets pass?** Check the interface, then a ping between the two addresses that the protocol uses.
2. **Is the protocol active there?** Right interface, right area or level, not passive, not shut down.
3. **Which state is displayed?** It tells you which step failed.
4. **What differs between the two ends?** Compare the same output on both routers. One router alone rarely shows the fault.

| What you see | Meaning |
| --- | --- |
| Nothing, or a first state such as Idle | No acceptable packet has arrived |
| An intermediate state, always the same | One precise step fails |
| Up, then down, again and again | A timer expires, or large packets are lost |

BGP depends on the IGP. If OSPF, IS-IS and iBGP fail together, repair the link and the IGP first.

<!-- section: ospf-none | objectives: 2.6.1 -->
## OSPF: no neighbor, or stuck in INIT

OSPF ignores a hello whose parameters are wrong. The neighbor then doesn't appear at all:

| Cause | Where to see it |
| --- | --- |
| Interface down, or missing from the OSPF process | `show ospf interface` |
| Interface passive | `show ospf interface`: no hello is sent |
| Different area, or different area type (stub, NSSA) | The `Area` field, and the area configuration |
| Different hello or dead interval | `Timer intervals configured` |
| Different subnet or mask on a broadcast link | `Internet Address` |
| Different authentication | Configuration of both ends |
| Same router ID on both routers | `Router ID` |

On IOS XR:

```text
RP/0/RP0/CPU0:R1#show ospf interface GigabitEthernet0/0/0/1
GigabitEthernet0/0/0/1 is up, line protocol is up
  Internet Address 10.0.12.1/30, Area 0
  Process ID CORE, Router ID 10.0.0.1, Network Type POINT_TO_POINT, Cost: 1
  Timer intervals configured, Hello 10, Dead 40, Wait 40, Retransmit 5
  Neighbor Count is 0, Adjacent neighbor count is 0
```

If R2 displays `Hello 5, Dead 20`, you have the cause. OSPF never negotiates these two values.

**INIT** is different: a hello has arrived, but it doesn't contain my router ID. The other router doesn't hear me. The traffic passes in one direction only, so look for an access list, a multicast problem or a fault of the link in the other direction.

**2-WAY** is normal between two routers that are neither DR nor BDR (chapter 23).

> **Exam trap.** The state INIT on R1 means that R1 receives. The packets lost are those that R1 **sends**.

<!-- section: ospf-exstart | objectives: 2.6.1 -->
## OSPF: stuck in EXSTART or EXCHANGE

The hellos are accepted, but the exchange of the databases doesn't finish. The first suspect is the **MTU**:

```text
RP/0/RP0/CPU0:R1#show ospf neighbor
Neighbors for OSPF CORE
Neighbor ID     Pri   State           Dead Time   Address         Interface
10.0.0.2        1     EXSTART/  -     00:00:36    10.0.12.2       GigabitEthernet0/0/0/1
```

Each router writes its MTU in its database description packets. The router with the smaller value refuses the packets of the other. The two ends can show different states, one EXSTART and the other EXCHANGE.

Compare the IP MTU, not the configured number, because the systems count differently:

| Same IP MTU of 1500 | IOS XR | IOS XE |
| --- | --- | --- |
| Interface command `mtu` | 1514, with the Ethernet header | 1500, without it |
| For an IP MTU of 9000 | `mtu 9014` | `mtu 9000` |

Two other causes give the same state: a duplicate router ID, and a filter that blocks unicast packets while the multicast hellos pass.

**LOADING** is rare. The databases are being completed, but some requests get no correct answer, for example because an LSA is corrupted.

> **Exam trap.** `mtu-ignore` (IOS XR) or `ip ospf mtu-ignore` (IOS XE) makes the neighbor FULL and leaves the wrong MTU. Large packets can still be lost. The repair is the same MTU on both ends.

<!-- section: ospfv3 | objectives: 2.6.1 -->
## OSPFv3: what changes

OSPFv3 uses link-local addresses, so a different global prefix doesn't prevent the neighbor. The **instance ID** must be the same. The router ID is still a 32-bit number: a router without any IPv4 address needs a configured one. Area, timers and MTU follow the same rules as OSPFv2.

<!-- section: isis | objectives: 2.6.1 -->
## IS-IS: levels, areas and hellos

IS-IS runs directly on the link, without IP. A ping that works proves only that the link passes IP packets, not IS-IS hellos.

| Parameter | Must it match? |
| --- | --- |
| Level | Yes: at least one common level |
| Area address | For level 1 only |
| Network type (broadcast or point-to-point) | Yes |
| Hello authentication | Yes |
| IPv4 subnet of the link | On IOS XE, the same by default: the address in the hello is checked |
| MTU | Yes, in practice: the hellos are padded to the size of the MTU |
| System ID | Must be **different**: unique in the area for level 1, and in the whole backbone for level 2 |
| Hello timers | **No**, unlike OSPF |

Two routers with their type and area:

| R1 | R3 | Same area | Different areas |
| --- | --- | --- | --- |
| Level 1 | Level 1 | Level 1 | Nothing |
| Level 1 | Level 2 | Nothing | Nothing |
| Level 1-2 | Level 1 | Level 1 | Nothing |
| Level 1-2 | Level 2 | Level 2 | Level 2 |
| Level 1-2 | Level 1-2 | Levels 1 and 2 | Level 2 |

A circuit type on the interface can reduce the result again: `circuit-type level-2-only` on IOS XR sends no level 1 hello.

```text
RP/0/RP0/CPU0:R1#show isis neighbors
IS-IS CORE neighbors:
System Id      Interface        SNPA           State Holdtime Type IETF-NSF
R3             Gi0/0/0/2        *PtoP*         Init  26       L2   Capable
```

`Init` means that R1 hears R3, but R3 doesn't confirm that it hears R1. A classic cause is the MTU. By default, a router fills its hellos up to its MTU. If the MTU of R3 is smaller, R3 drops the large hellos of R1, and R1 receives the small ones of R3.

`hello-padding disable` lets the adjacency come up and hides the fault: a large link-state packet will be lost later. Correct the MTU. If you can't, `lsp-mtu` limits the size of the link-state packets to what the smallest link carries. Configure it on **every** IS-IS router, because a router doesn't fragment the packets of the others.

`show isis adjacency-log` on IOS XR keeps the past changes. `u -> d` with `Interface state` leads you to the link, not to IS-IS.

> **Exam trap.** The hello password and the password of the link-state packets are separate. If only the second is wrong, the adjacency is **Up** and the routes are missing.

<!-- section: bgp-states | objectives: 2.6.1 -->
## BGP: read the state

BGP uses TCP port 179, between two configured addresses. It discovers nobody.

| State | What is happening | First suspects |
| --- | --- | --- |
| Idle | No attempt now | Neighbor shut down, no route to it, eBGP neighbor not directly connected |
| Connect, Active | The TCP connection doesn't succeed | Wrong address or source, access list on port 179, remote side not configured, authentication |
| OpenSent, OpenConfirm | TCP works, the OPEN messages are checked | Wrong AS number, duplicate router ID, TTL security on one side |
| Established | The session is up | Look at routes and policies (chapter 211) |

```text
RP/0/RP0/CPU0:R1#show bgp summary
Neighbor        Spk    AS MsgRcvd MsgSent   TblVer  InQ OutQ  Up/Down  St/PfxRcd
10.0.0.3          0 64500       0       0        0    0    0 00:00:00 Active
192.0.2.2         0 64505     812     809       41    0    0 13:20:11         12
```

The last column shows a **number** when the session is established, and a word when it isn't. The number 0 is an established session without accepted prefixes. `Idle (Admin)` is a neighbor that somebody shut down.

After a refusal, the session goes back to Idle and tries again, so the state changes quickly. Read the log too.

> **Exam trap.** "Active" sounds healthy, but the session is down: the router is still trying to open the TCP connection.

<!-- section: bgp-causes | objectives: 2.6.1 -->
## BGP: the usual causes

**The source address.** R1 and R3 build iBGP between loopbacks. R3 accepts a connection only from an address that it has configured as a neighbor. Without a source command, R1 uses the address of its outgoing interface, 10.0.13.1, which R3 doesn't know:

```text
router bgp 64500
 neighbor 10.0.0.3
  remote-as 64500
  update-source Loopback0
```

On IOS XE: `neighbor 10.0.0.1 update-source Loopback0`. Test with a ping **from** loopback **to** loopback. The IGP must know both.

**The TTL.** An eBGP neighbor must be directly connected by default.

| eBGP between | IOS XR | IOS XE |
| --- | --- | --- |
| Loopbacks of two directly connected routers | `ignore-connected-check` | `neighbor ... disable-connected-check` |
| Routers separated by other routers | `ebgp-multihop 2`, for example | `neighbor ... ebgp-multihop 2` |

iBGP doesn't need these commands.

**The messages.** When a router refuses a session, it sends a notification with a code. These lines come from IOS XE:

| Log | Cause |
| --- | --- |
| `%BGP-3-NOTIFICATION: ... 2/2 (peer in wrong AS)` | The `remote-as` of one side is wrong |
| `... 2/3 (BGP identifier wrong)` | Both routers have the same router ID |
| `... 2/8 (no supported AFI/SAFI)` | No common address family |
| `... 4/0 (hold time expired)` | No message received during the hold time |
| `%TCP-6-BADAUTH: No MD5 digest from ...` | Authentication on one side only |
| `%TCP-6-BADAUTH: Invalid MD5 digest from ...` | The keys are different |

On IOS XR, `show bgp neighbors 10.0.0.3` gives the same kind of information in the line `Last reset ..., due to ...`.

**The timers.** The defaults are 60 seconds for the keepalive and 180 for the hold time. The routers use the **smaller** hold time of the two. With 180 on R1 and 90 on R3, the session comes up with 90. Different timers aren't a cause.

**Up, then down.** The session is established, then falls with `hold time expired`, always when the table is sent. The small OPEN and keepalive messages pass, the large UPDATE messages don't. Test with a large ping that forbids fragmentation, and look for an MTU that is too small on the way.

> **Exam tip.** An IOS XR eBGP session without a route policy is established, with 0 prefixes and a `!` in the summary. It is a policy fault, not a neighbor fault (chapter 25).

<!-- section: compare | objectives: 2.6.1 -->
## The three protocols side by side

| Difference between the ends | OSPF | IS-IS | BGP |
| --- | --- | --- | --- |
| Timers | No neighbor | No effect | Smaller hold time used |
| Area | No neighbor | Blocks level 1 only | – |
| MTU | EXSTART or EXCHANGE | Init or no neighbor | Session up, then down |
| Authentication | No neighbor | No neighbor (hello) | No TCP connection |

<!-- section: key-points -->
## Key points

- Read the state first, then compare the same output on both ends.
- OSPF INIT: the other side doesn't hear me. EXSTART or EXCHANGE: check the MTU.
- IOS XR counts 14 bytes more than IOS XE in the command `mtu` of an Ethernet interface.
- IS-IS: a common level, the same area for level 1, no need for equal timers.
- BGP Idle: no route or shut down. Active: no TCP connection. OpenSent or OpenConfirm: the OPEN content.
- iBGP between loopbacks needs `update-source` on the routers and both loopbacks in the IGP.
- Ignoring the MTU check or removing the padding hides a fault and doesn't repair it.
