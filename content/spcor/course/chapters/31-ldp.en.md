LDP distributes the transport labels seen in chapter 11. This chapter covers its sessions, its tables, and two moments when labels are missing: a link that comes up before LDP, and a link that goes down.

The case is a square of four IOS XR routers. All run IS-IS and LDP. Router Rn has the loopback 10.0.0.n.

```text
        10          10
   R1 -------- R2 -------- R4
    |                       |
    +--------- R3 ----------+
        20          20
```

From R1, the loopback of R4 costs 10 + 10 = 20 through R2, and 20 + 20 = 40 through R3.

<!-- section: label-tables | objectives: 3.1.3 -->
## From a route to a label

A prefix that receives a label is called a **FEC** (forwarding equivalence class): all the packets that must be treated in the same way. For LDP in a core, the useful FECs are the /32 loopbacks of the PEs.

Three things happen for 10.0.0.4/32:

1. The IGP puts the route in the routing table of each router.
2. Each router chooses a **local label** for this prefix, and announces it to **all** its LDP neighbors.
3. Each router keeps all the labels received (the **remote bindings**), then uses only the one of the neighbor that is the next hop in the routing table.

```text
RP/0/RP0/CPU0:R1#show mpls ldp bindings 10.0.0.4/32
10.0.0.4/32, rev 12
        Local binding: label: 24005
        Remote bindings: (2 peers)
            Peer                Label
            -----------------   ---------
            10.0.0.2:0          24012
            10.0.0.3:0          24031

RP/0/RP0/CPU0:R1#show mpls ldp forwarding 10.0.0.4/32
Prefix          Label   Label      Outgoing     Next Hop        GR Stale
                In      Out        Interface
--------------- ------- ---------- ------------ --------------- -- -----
10.0.0.4/32     24005   24012      Gi0/0/0/0    10.0.12.2       N  N
```

R1 asks its neighbors to use 24005. R2 asked for 24012, R3 for 24031. The best path goes through R2, so R1 sends with 24012. If the link to R2 fails, the IGP chooses R3, and the label 24031 is already there. Keeping every label is **liberal retention**.

| Router | Label in | Label out | Action |
| --- | --- | --- | --- |
| R1 | none, an IP packet | 24012 | Push |
| R2 | 24012 | `ImpNull` | Pop |
| R4 | none | none | Reads the packet |

R4 announced **implicit null** for its own loopback. It is a request: "remove the label before you send me the packet". This is penultimate hop popping, and `ImpNull` in a table isn't a fault. If R4 must read the marking (EXP) of this label, it can announce **explicit null** instead: the previous router then sends a label of value 0.

Three rules follow:

- **LDP chooses no path.** The IGP does. To move the traffic, change the IGP metric.
- **The prefix must be exactly the same.** By RFC 5036, a router should use a label only if its routing table contains the same prefix and mask. Behind a summary of the loopbacks, the labels of the /32 are no longer used.
- **BGP prefixes get no LDP label by default** on IOS XR. The packet uses the label of the BGP next hop, the loopback of the PE. That is why the core needs no customer route.

<!-- section: ldp-neighbors | objectives: 3.1.3 -->
## Two steps to become neighbors

**Step 1, discovery.** On each link where LDP is enabled, the router sends **hellos** in UDP to port 646, to the multicast address of all the routers on the link. The hello contains the LDP identifier, for example 10.0.0.1:0, and a **transport address**.

**Step 2, session.** The two routers open **one TCP connection**, port 646, between their transport addresses. The router with the higher address is active: it opens the connection. They agree on the parameters, then exchange labels. For the hellos, both use the lower of the two proposed hold times.

On IOS XR, the transport address is the LDP router ID by default. A frequent fault: the hellos are exchanged, but R1 has no route to the loopback of R2, and the TCP connection can't open.

| | Link hello | Targeted hello |
| --- | --- | --- |
| Sent to | All routers of the link (multicast) | One address (unicast) |
| Neighbor | Directly connected | May be several hops away |
| Used for | Transport labels in the core | Session protection, and Layer 2 services between two PEs |
| Answered by default | Yes, if LDP is on the interface | No: it must be configured to answer |

Two parallel links between R1 and R2 give two discovery sources and **one** session. So one link can fail without closing it.

Configuration on IOS XR:

```text
mpls ldp
 router-id 10.0.0.1
 interface GigabitEthernet0/0/0/0
 !
 interface GigabitEthernet0/0/0/1
 !
!
```

On IOS XE:

```text
mpls label protocol ldp
mpls ldp router-id Loopback0 force
!
interface GigabitEthernet0/0/1
 mpls ip
```

Configure the router ID, and take a loopback that the IGP announces. Without it, IOS XE takes the highest loopback address, and a new loopback can change the choice later. IOS XR takes the global router ID first, then a loopback address. On IOS XE, `force` applies the new ID at once and tears down the existing sessions: use it before the network carries traffic.

Both systems can also enable LDP on all the interfaces of an IGP: `mpls ldp auto-config` under `router ospf` on IOS XR, `mpls ldp autoconfig` on IOS XE, where `no mpls ldp igp autoconfig` excludes an interface.

<!-- section: read-neighbor | objectives: 3.1.3 -->
## Read the neighbor

```text
RP/0/RP0/CPU0:R1#show mpls ldp neighbor 10.0.0.2
Peer LDP Identifier: 10.0.0.2:0
  TCP connection: 10.0.0.2:38022 - 10.0.0.1:646
  Graceful Restart: No
  Session Holdtime: 180 sec
  State: Oper; Msgs sent/rcvd: 512/498; Downstream-Unsolicited
  Up time: 06:12:40
  LDP Discovery Sources:
    IPv4: (1)
      GigabitEthernet0/0/0/0
```

- `State: Oper`: the session works. R2 opened it: its address is higher, and R1 listens on port 646.
- `Downstream-Unsolicited`: labels are sent without a request.
- `LDP Discovery Sources`: the hellos that keep the session. If the last source disappears, the session closes.

| Evidence | Look for |
| --- | --- |
| `show mpls ldp discovery` doesn't list the interface | LDP isn't enabled on it |
| `xmit` only on the interface, never `xmit/recv` | LDP missing on the neighbor's side, or UDP 646 filtered |
| `xmit/recv`, but no session | Route to the transport address, TCP 646 filtered, different authentication (chapter 16) |
| Neighbor listed in `show mpls ldp backoff` | Incompatible settings: each new try waits longer, from 15 to 120 seconds |
| Session `Oper`, one prefix without a label | A label filter, or a route with another mask |
| Session `Oper`, but closed and opened again after a new loopback | No configured router ID |

Three filters exist on IOS XR: `label local allocate`, `label local advertise` and `label remote accept` (chapter 16).

> **Exam trap.** An IS-IS or OSPF adjacency that is up says nothing about LDP. IP traffic crosses the link, a ping between loopbacks succeeds, and VPN traffic is lost, because it needs a label at every hop of the core.

<!-- section: ldp-igp-sync | objectives: 3.1.1 -->
## LDP-IGP synchronization: when the link comes up

The link between R1 and R2 returns after a repair. IS-IS quickly moves the traffic back to R2. The LDP session isn't ready yet: R1 has no label from R2, and the VPN packets are lost, although the path through R3 was perfect.

**Synchronization** ties the two protocols together. While LDP isn't ready on a link, the IGP announces it with the **maximum metric**: 16777214 in IS-IS with wide metrics, 65535 in OSPF (RFC 5443). R1 compares 16777214 + 10 through R2 with 40 through R3, and stays on R3. When LDP is ready, the metric returns to 10.

The command belongs to the IGP. Configure it at both ends: each router announces only the metric of its own side. On IOS XR:

```text
router isis CORE
 interface GigabitEthernet0/0/0/0
  address-family ipv4 unicast
   mpls ldp sync
!
router ospf REGION
 mpls ldp sync
```

On IOS XE, the same words go under `router isis` or `router ospf`, for all the interfaces, and `no mpls ldp igp sync` on an interface makes an exception.

`show mpls ldp igp sync` gives the state of each link on IOS XR:

| Sync status | Meaning |
| --- | --- |
| `Ready` | LDP has converged; the IGP announces the normal metric |
| `Not Ready` | No complete session; the IGP announces the maximum metric |
| `Not Ready`, with `Deferred` | The session is complete, a configured delay is running |

Without another path, the link stays in the topology as a last resort for IP. Only the labeled traffic suffers.

On IOS XR:

- One working LDP session is enough to call a link converged. On a LAN with several neighbors, one missing session doesn't raise the metric.
- A separate delay, `igp sync delay on-proc-restart`, holds back the reports to the IGP after a restart of the LDP process.

**A difference on IOS XE.** When the link comes up, the IGP can wait for LDP **before it forms the adjacency**. By default, it waits without limit if a route to the LDP peer exists, even a default route or a summary. If this route doesn't lead to the peer, LDP can't start, and the IGP waits for nothing. The global command `mpls ldp igp sync holddown` limits the wait, in milliseconds. A session that graceful restart protects still counts as synchronized. Tunnel interfaces and targeted sessions aren't supported.

> **Exam trap.** A metric of 16777214 on a link isn't an IS-IS fault. Repair the LDP session, and keep the synchronization.

<!-- section: session-protection | objectives: 3.1.2 -->
## Session protection: when the link goes down

Now the link between R1 and R2 fails. Normally, the hellos stop, the session closes, and both routers forget the labels of the other. After the repair, they exchange every label again.

With **session protection**, R1 also sends **targeted hellos** to R2. When the link fails, these hellos take the other way, R1, R3, R4, R2. The session stays up, and so do the labels. When the link returns, only the link hello is missing, and the labels are ready at once.

```text
mpls ldp
 session protection for LDP-PEERS duration 3600
```

`for` names an access list that selects the peers; without it, all are protected. `duration` limits the time, in seconds. On IOS XE, the command is `mpls ldp session protection`, in global configuration, with the same two options. It has no time limit by default there: when a link is moved to another neighbor for good, end the old session with `clear mpls ldp neighbor`.

Two conditions:

- **Another IP path to the peer.** Without one, the session closes.
- **A neighbor that answers.** Configure the protection on both routers, or let the other one accept targeted hellos: `discovery targeted-hello accept` under `mpls ldp` on IOS XR, `mpls ldp discovery targeted-hello accept` on IOS XE.

`show mpls ldp neighbor 10.0.0.2 detail` shows the state:

| State | Link hello | Targeted hello |
| --- | --- | --- |
| `Ready` | Up | Up |
| `Protecting` | **Down** | Up: the session lives through the other path |
| `Incomplete` | Usually up | Requested, not up: check the second condition |

<!-- section: compare | objectives: 3.1.1, 3.1.2 -->
## Two tools, two moments

| | LDP-IGP synchronization | Session protection |
| --- | --- | --- |
| Acts when | The link is up, LDP isn't | The link is down |
| Means | Maximum metric in the IGP | Targeted hellos through another path |
| Prevents | Labeled traffic lost on a link without labels | The loss of the session and its labels |
| Moves traffic | Yes, it keeps it away | No, the IGP does that |
| Configured under | The IGP | LDP |

With protection, the labels are present when the link returns: the synchronization ends sooner.

Neither replaces **graceful restart** or **NSR**, which cover a restart of the control plane, not a link (chapter 213).

> **Exam trap.** "Traffic is lost for a few seconds each time the link **returns**" leads to synchronization. "The labels must be kept while the link is **down**" leads to session protection. Neither is a fast reroute (chapters 33 and 36).

<!-- section: key-points -->
## Key points

- Each router gives a label to each IGP prefix and announces it to all its neighbors; it uses the label of the IGP next hop.
- Hello in UDP 646, session in TCP 646, between transport addresses: the loopbacks must be reachable.
- `xmit/recv` without a session: look at the route to the loopback, the filters, the authentication.
- LDP follows the IGP and needs exactly the same prefix.
- Synchronization: maximum metric until LDP is ready, configured in the IGP at both ends.
- Session protection: targeted hellos keep the session while the link is down; it needs another path and a neighbor that answers.
