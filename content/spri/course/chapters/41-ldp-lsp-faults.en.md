Every service of a provider rests on one invisible object: the label-switched path (LSP) to the loopback of the remote provider edge router (PE). The IGP can be perfect and the LSP broken, because labels need their own protocol, their own sessions and their own tables. This chapter finds the broken link of the chain, first in LDP (exam objective 4.1.1), then along the LSP (4.1.2). The basic operations, push, swap and pop, are assumed. BGP labels between domains are in chapter 42, segment routing in chapter 44.

The case, on IOS XR: PE1, P1, P2 and PE2 stand in a line, with loopbacks 10.0.0.1, 10.0.0.2, 10.0.0.3 and 10.0.0.4. The IGP is OSPF and the labels come from LDP.

<!-- section: chain | objectives: 4.1.1, 4.1.2 -->
## The chain behind a label

For PE1 to send labeled packets to 10.0.0.4, five things must be true at **each** hop:

| Step | Condition | Command on IOS XR |
| --- | --- | --- |
| 1 | LDP hellos are sent and received on the link | `show mpls ldp discovery` |
| 2 | A TCP session is up with the neighbor | `show mpls ldp neighbor` |
| 3 | The neighbor has given a label for 10.0.0.4/32 | `show mpls ldp bindings` |
| 4 | The routing table contains exactly 10.0.0.4/32, through this neighbor | `show route 10.0.0.4/32` |
| 5 | The forwarding table uses the label | `show mpls forwarding` |

A router gives a label for each prefix of its IGP to all its LDP neighbors. It keeps the labels of all its neighbors too, even those that aren't on the best path. It uses only the label of the IGP next hop. After a change of path, the right label is usually there already, if the session with the new next hop is up.

An LSP has one direction. PE1 to PE2 and PE2 to PE1 are two LSPs, and only one of them can be broken.

<!-- section: ldp-sessions | objectives: 4.1.1 -->
## No session: hello, address or password

Hellos find the neighbor on the link, by UDP. Then the two routers open one TCP session between their **transport addresses**. By default, IOS XR announces the LDP router ID, so the session needs a route to the neighbor's loopback, not only to the link.

```text
RP/0/RP0/CPU0:P1# show mpls ldp discovery
Local LDP Identifier: 10.0.0.2:0
Discovery Sources:
  Interfaces:
    GigabitEthernet0/0/0/0 : xmit/recv
      LDP Id: 10.0.0.1:0, Transport address: 10.0.0.1
          Hold time: 15 sec (local:15 sec, peer:15 sec)
    GigabitEthernet0/0/0/1 : xmit
```

On the first interface, P1 sends and receives. On the second one, towards P2, it only sends. P1's side is configured, and no hello comes back.

| Evidence | Cause to check |
| --- | --- |
| The interface isn't in the list | LDP isn't enabled on it, on this router |
| `xmit` without `recv` | LDP is missing on the neighbor's interface, or a filter blocks the hellos (UDP 646) |
| `xmit/recv`, no session | No route to the transport address in one direction, TCP 646 filtered, or a different MD5 password |
| The session falls when a loopback is added or removed | Router ID not configured |

The transport address with the higher value opens the TCP connection to port 646. An access list that permits port 646 as the destination in one direction only can therefore block a session or not, depending on the addresses.

Two links between the same routers share one session, so they must announce the same transport address. The option that uses the interface address (`discovery transport-address interface`) breaks this rule on parallel links.

LDP can't be enabled on a loopback. On a `tunnel-te` interface it uses **targeted** hellos, which IOS XR refuses by default: the tail needs `discovery targeted-hello accept`.

The repair for P2:

```text
RP/0/RP0/CPU0:P2(config)# mpls ldp
RP/0/RP0/CPU0:P2(config-ldp)# router-id 10.0.0.3
RP/0/RP0/CPU0:P2(config-ldp)# interface GigabitEthernet0/0/0/0
RP/0/RP0/CPU0:P2(config-ldp-if)# commit
```

To avoid a forgotten interface, `mpls ldp auto-config` under `router ospf` enables LDP wherever the IGP runs. On IOS XE, LDP starts with `mpls ip` on the interface, and `mpls ldp autoconfig` under `router ospf` does the same work.

> **Exam trap.** `show mpls ldp discovery` shows the neighbor, `show mpls ldp neighbor` doesn't: the link and the hellos are good. Look for the route to the transport address, then for the password. Enabling LDP on the interface isn't the answer: it already runs there.

<!-- section: ldp-bindings | objectives: 4.1.1 -->
## The session is up, the label is missing

By default, IOS XR gives a label to every IGP prefix, announces all of them and accepts all of them. Three filters can change this, and each leaves its own trace.

| Filter on IOS XR, under `mpls ldp`, `address-family ipv4` | Configured on | Trace for the prefix |
| --- | --- | --- |
| `label local allocate for` | The router that should give the label | **No local binding** on that router |
| `label local advertise` | The router that should give the label | Local binding there, no remote binding on the neighbor |
| `label remote accept` | The router that receives | The same trace: compare the two configurations |

The command reference calls them `label allocate`, `label advertise` and `label accept`. There, `label advertise disable` stops the labels of every prefix that no other `label advertise` line covers. After a change that accepts a prefix refused before, reset the session with `clear mpls ldp neighbor`.

A typical story: an access list permits the loopbacks of the existing PEs, to keep the tables small. A new PE has a loopback outside the list. The IGP knows it, no router gives a label for it, and only the services of the new PE fail.

P1's table for PE2's loopback, while P2 gives no label:

```text
10.0.0.4/32 , rev 18
        local binding: label:24003
        remote bindings :
            lsr:10.0.0.1:0, label:24005
```

P1 has the label of PE1, but PE1 isn't the next hop. The label of 10.0.0.3:0 is missing, and it is the only one that would help.

`IMP-NULL` as a label isn't a fault. PE2 announces this implicit null for its own loopback to ask P2 to remove the label: this is penultimate hop popping. If the last router must receive a label, `label local advertise explicit-null` changes the announcement.

<!-- section: ldp-igp-sync | objectives: 4.1.1 -->
## The IGP is faster than LDP

A link returns after a repair. OSPF is ready first and moves the traffic to it. The LDP session isn't up yet, so the labeled traffic is lost, for a few seconds, or for good if LDP is broken on this link.

**LDP–IGP synchronization** makes the IGP wait. While LDP isn't ready, the IGP announces the link with the maximum metric: 65535 in OSPF, 16777214 in IS-IS with wide metrics. The traffic keeps the other path.

```text
router ospf 1
 mpls ldp sync
```

The command belongs to the IGP, for the whole process, an area or an interface in OSPF, and under the interface's address family in IS-IS. The check is on the LDP side:

| `show mpls ldp igp sync` | Meaning |
| --- | --- |
| `Ready` | LDP has converged; the IGP announces the normal metric |
| `Not Ready` | The session isn't up or complete; the link has the maximum metric |
| `Not Ready` with `Deferred` | The session is up; a configured delay is still running |

Without another path, the link is still used, even at the maximum metric: a worse link is better for IP than no link. The labeled traffic is still lost there. Synchronization avoids a bad link; it doesn't repair LDP.

**Session protection** answers another need. With `session protection` under `mpls ldp`, targeted hellos keep the session alive through another path while the link is down. The labels are still there when it returns, so LDP converges sooner. A configured `duration` limits this protection: after a longer failure, the session is closed.

> **Exam trap.** A link that suddenly has a metric of 65535 isn't an OSPF fault, and changing the OSPF cost isn't the repair. Look at `show mpls ldp igp sync`, then find out why the session isn't up.

<!-- section: broken-lsp | objectives: 4.1.2 -->
## Ping works, the service doesn't

LDP is still missing on the link between P1 and P2. The customers behind PE2 can't be reached from PE1, but a ping from PE1 to 10.0.0.4 succeeds. The table of P1 shows why:

```text
RP/0/RP0/CPU0:P1# show mpls forwarding
Local  Outgoing    Prefix             Outgoing     Next Hop        Bytes
Label  Label       or ID              Interface                    Switched
------ ----------- ------------------ ------------ --------------- ----------
24001  Pop         10.0.0.1/32        Gi0/0/0/0    10.1.12.1       694765
24002  Unlabelled  10.0.0.3/32        Gi0/0/0/1    10.1.23.3       0
24003  Unlabelled  10.0.0.4/32        Gi0/0/0/1    10.1.23.3       48210
```

| Outgoing label | Meaning | Good or bad? |
| --- | --- | --- |
| A number | Swap | Good, if it is the next hop's label for this prefix |
| `Pop` | The next hop asked for the removal | Good on the penultimate router |
| `Unlabelled` | The next hop gave no label, or label switching isn't enabled on the interface | Bad between two core routers |

Both prefixes behind this interface are `Unlabelled`, so the fault is the link, not one prefix. The ping passes because P1 and P2 have an IP route to 10.0.0.4. A VPN packet has a second label that only PE2 understands, and it is lost.

| Symptom | Cause | Repair |
| --- | --- | --- |
| All prefixes behind one interface are `Unlabelled` | No LDP session on this link | Previous sections |
| One prefix is `Unlabelled`, the others have labels | Label filter, or no exact route | Correct the filter or the route |
| The service fails in one direction only | The other LSP is good | Test from the other PE |
| Small packets pass, large ones are lost | MTU: each label adds 4 bytes | Raise the MPLS MTU on the core links |

For the MTU, count: a customer packet of 1500 bytes with two labels needs 1508 bytes on the core link, Ethernet header not included.

**Summaries break LSPs.** LDP uses a label only if the routing table contains exactly the same prefix. Suppose that an area border router summarizes the PE loopbacks as 10.0.0.0/24. The routers behind it have the /24, not the /32. The labels for 10.0.0.4/32 aren't used there, and the LSP that they do use, for the /24, ends on the router that made the summary. That router removes the label and finds the service label, which it doesn't know. IP pings still work. Keep the /32 loopbacks out of the summary, or carry them with BGP labels (chapter 42).

> **Exam trap.** A ping between loopbacks tests the IGP in both directions and proves nothing about the labels.

<!-- section: lsp-tools | objectives: 4.1.2 -->
## Test the LSP itself

`ping mpls ipv4 10.0.0.4/32` sends an MPLS echo request **with the label** of the LSP. Its destination address is in 127.0.0.0/8, so a router that loses the label can't forward it as IP: the test fails where a normal ping succeeds. The reply returns as an IP packet. `traceroute mpls ipv4 10.0.0.4/32` finds the hop.

| Code | Meaning |
| --- | --- |
| `!` | Success |
| `L` | The hop forwards with a label |
| `B` | The outgoing interface is unlabeled: the LSP is broken here |
| `Q` | The request wasn't sent: look at the first router |
| `.` | No reply in time |

In the case, the traceroute from PE1 gives `B` at P1. The routers need the function: on IOS XR, `mpls oam` in the global configuration enables it, and it is disabled by default. A timeout can therefore also mean "OAM isn't enabled on that router".

A failure at the first hop with a good core often has a simple reason: PE1 itself has no label for 10.0.0.4/32.

<!-- section: key-points -->
## Key points

- The chain: hello, session, binding, exact route, forwarding entry, at every hop and in each direction.
- `xmit` alone: the neighbor doesn't send. `xmit/recv` without a session: transport address, TCP 646 or password.
- No local binding points to the allocation; a local binding without a remote one points to the advertisement or acceptance filter.
- Synchronization raises the metric to the maximum until LDP is ready; it repairs nothing.
- `Unlabelled` in the core is a fault, `Pop` before the last router is normal.
- LDP needs the exact prefix: don't summarize the PE loopbacks.
- `ping` tests IP; `ping mpls` and `traceroute mpls` test the LSP, and need `mpls oam` on IOS XR.
