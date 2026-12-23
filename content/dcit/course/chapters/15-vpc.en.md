A vPC hides two switches behind one port channel. When it fails, the symptom depends on which of its three parts is broken: the peer link, the peer keepalive or the configuration that both peers must share. The examples use Nexus 9000 switches with NX-OS 10.6(x). Chapter 14 covers LACP, and chapter 13 the HSRP and VRRP states on a vPC pair.

<!-- section: vpc-reading | objectives: 1.2.3 -->
## Read show vpc from top to bottom

In the normal state, the two peers have formed an adjacency over the peer link, the keepalive is alive, and three consistency checks succeed (extract):

```text
N9K-2# show vpc
vPC domain id                     : 10
Peer status                       : peer adjacency formed ok
vPC keep-alive status             : peer is alive
Configuration consistency status  : success
Per-vlan consistency status       : success
Type-2 consistency status         : success
vPC role                          : secondary
```

Below these lines, tables show the peer link and each vPC. Read in this order, because each line depends on the previous ones:

| Line | Bad value | What to check next |
| --- | --- | --- |
| vPC keep-alive status | `Suspended (Destination IP not reachable)`, or `peer is not reachable through peer-keepalive` | Address, VRF, path between the peers |
| Peer status | `peer link is down` | Port channel of the peer link and its members |
| Configuration consistency status | `failed`, with a reason | `show vpc consistency-parameters global` |
| Reason of one vPC | `Compatibility check failed`, or a type 1 text | `show vpc consistency-parameters vpc 20` |
| Type-2 consistency status | `failed`, with a reason | The setting named, on both peers |

An asterisk after `down` means that the local vPC is down and that traffic is forwarded through the peer link. The other peer may be healthy: always run the command on both.

**The role line can surprise you.** `secondary, operational primary` means that the switch configured as secondary took over. After a reload of the primary, that is normal: the role is not taken back. What counts for the failures below is the **operational** role.

> **Exam trap.** The keepalive must be up before the peer link can come up the first time. If a new domain shows the peer link down **and** the keepalive suspended, with the vPC role not established, repair the keepalive first.

<!-- section: vpc-domain | objectives: 1.2.3 -->
## The vPC domain does not form

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Keepalive suspended | A ping to the peer's address works in one VRF and fails in the VRF of the keepalive | The keepalive has no `vrf` keyword, so it uses the management VRF; the addresses are elsewhere | Add the right VRF to `peer-keepalive destination` |
| Keepalive suspended, management VRF | No link between the management ports | The management ports need a common network | Connect them through a management switch |
| Peer link down, keepalive alive | Members `(D)` in `show port-channel summary` | Cable or transceiver | Repair the physical link |
| Peer link down, members bundled | The port channel is not a Layer 2 trunk | Wrong port mode | Trunk, port type network, vPC VLANs only |
| Domain formed, but one downstream switch bundles only half of its links | vPC number 20 on one peer, 21 on the other | The numbers must be the same on both peers | Correct the number |

The keepalive must not travel over the peer link, not even in a VLAN: the two would fail together, and the peers could no longer tell a dead peer from a dead link.

<!-- section: vpc-consistency | objectives: 1.2.3 -->
## Consistency checks: type 1, type 2 and VLANs

The peers compare their configuration. The type of the parameter decides what happens:

| | Type 1 | Type 2 |
| --- | --- | --- |
| Examples | Spanning tree mode, MST region, Bridge Assurance, loop guard, STP port type; speed, duplex, MTU, port mode, native VLAN and LAG ID (`lag-id`) of the vPC | SVI present and up on both peers, some QoS settings |
| Effect | vPC suspended | vPC stays up, traffic may take a wrong path or be dropped |
| Where you see it | `failed` on the domain or on one vPC | Only `Type-2 consistency status : failed` |

Two mechanisms limit the damage of a type 1 mismatch. The **graceful consistency check**, enabled by default, suspends the links of the secondary peer only. The **per-VLAN check** takes down only the inconsistent VLANs; it does not apply to MST.

**Worked case.** After a change window, a hypervisor loses half of its bandwidth, but stays reachable. On the secondary:

```text
N9K-2# show vpc
(*) - local vPC is down, forwarding via vPC peer-link
id    Port   Status Consistency Reason                      Active vlans
--    ----   ------ ----------- ------                      ------------
20    Po20   down*  failed      vPC type-1 configuration    -
                                incompatible - STP
                                interface port type
                                inconsistent

N9K-2# show vpc consistency-parameters vpc 20
Name                        Type  Local Value            Peer Value
-------------               ----  ---------------------- -----------------------
STP Port Type               1     Default                Edge Trunk Port
Port Mode                   1     trunk                  trunk
Speed                       1     25 Gb/s                25 Gb/s
```

The primary shows Po20 up. The proof is the only line where the two values differ: the primary has the type edge trunk, the secondary has the default. The physical link and LACP are not the cause, because the reason names the STP port type. The fix is `spanning-tree port type edge trunk` on port-channel 20 of N9K-2.

If the peers differ in spanning tree **mode**, the global check fails, with the reason `STP Mode inconsistent`, and the problem is not limited to one vPC.

**VLAN problems.** A VLAN allowed on the vPC but not on the peer link is suspended on the vPC. The vPC is up, and one VLAN is missing from the column `Active vlans`. Allow every vPC VLAN on the peer link, and create it on both peers.

> **Exam trap.** The 10.6(x) troubleshooting guide says not to enable Bridge Assurance on a **vPC** toward a downstream switch: BPDUs may come on one link only, and the whole vPC can be blocked. The **peer link** is the opposite case: port type network, with Bridge Assurance.

<!-- section: vpc-failures | objectives: 1.2.3 -->
## Peer link and keepalive failures

What the secondary does depends on one question: is the primary still alive? Only the keepalive can answer when the peer link is down.

| Event | `show vpc` on the secondary | What forwards |
| --- | --- | --- |
| Keepalive lost, peer link up | Keepalive error; vPCs up | Everything. No impact, but the next failure is dangerous |
| Peer link lost, keepalive alive | `peer link is down`, `peer is alive`, vPCs down | The primary only |
| Keepalive lost **first**, then peer link | `peer link is down`, keepalive suspended, role `secondary, operational primary`, vPCs **up** | Both peers: dual-active |
| Primary switch dead | Peer link down, keepalive lost, role becomes operational primary | The surviving peer |

**Peer link lost, primary alive.** The operational secondary shuts its vPC member ports and the SVIs of the vPC VLANs, so that no traffic arrives on a switch with no way out. This protection is normal: repair the peer link, and don't try to bring up the ports of the secondary. The dual-active detection status of `show vpc role` depends on the release. Before NX-OS 10.5(5), 1 on the secondary means that it has shut its ports. Since then, 1 means a dual-active state, and 2 is normal.

**Dual-active.** The secondary hears nothing on either path and assumes that the primary is dead. Both peers forward. Existing flows can continue, but MAC and ARP information is no longer synchronized: new hosts, and single-attached hosts, may be unreachable.

**Worked case.** Users report random failures toward servers added this morning, while old servers work. N9K-2 shows:

```text
N9K-2# show vpc
Peer status             : peer link is down
vPC keep-alive status   : Suspended (Destination IP not reachable)
vPC role                : secondary, operational primary

id    Port   Status Consistency Reason     Active vlans
20    Po20   up     success     success    10-20
```

A dead primary would give the same output, so one switch is not enough. N9K-1 answers on its console and shows the role `primary`, the peer link down and Po20 up. Both peers are alive and both forward: dual-active. The log shows that the keepalive failed two days earlier. Restore the keepalive first, on a path of its own, then the peer link.

| After a power failure or a reload | Cause | Setting |
| --- | --- | --- |
| Only one peer returns, and its vPCs stay down | It waits for its peer | `auto-recovery`: the vPCs come up alone after the reload delay, 240 seconds by default |
| The peer link fails, then the primary dies, and the secondary keeps its vPCs down | It shut them when the primary was alive | `auto-recovery`: it takes over after three lost keepalives |
| The returning peer drops traffic for some seconds | Its vPCs are up before its routing has converged | `delay restore`, longer than the routing convergence. `show vpc` prints the value in use |

`auto-recovery` is **not** enabled by default on Nexus 9000 switches.

**One module for everything.** If the peer link and the core uplinks of the primary are on the same module, its failure leaves the primary with vPCs up on other modules and no path, while the secondary has shut its own. A `track` object in the vPC domain prevents this: the primary brings down its vPCs and stops its keepalives, so the secondary takes over.

<!-- section: vpc-orphan-gateway | objectives: 1.2.3 -->
## All vPCs are up, but some hosts fail

An **orphan port** belongs to a vPC VLAN but is attached to one peer only. In normal operation, its traffic may cross the peer link. If the peer link fails, the secondary closes its vPC ports and SVIs, but by default leaves its orphan ports up. The host keeps its link and loses its path.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| After a peer link failure, an active/standby server on N9K-2 is isolated and does not fail over | Its port is in `show vpc orphan-ports` and still up | The server sees no reason to change NIC | `vpc orphan-ports suspend` on the port, or on the port channel but not on a member: the secondary shuts it with its vPCs |
| Hosts reach their own VLAN, but not the other subnets | Their ARP entry for the gateway holds the physical MAC address of one peer, not the HSRP one | Frames arrive on the other peer, cross the peer link and are dropped by the vPC loop prevention | Make the host use the HSRP MAC address; `peer-gateway` on both peers as the workaround, for a storage array for example |
| A router behind a vPC is FULL with one peer and stays in EXSTART with the other | `Operational Layer3 Peer-router : Disabled`, equal MTUs | With `peer-gateway`, the wrong peer routes the unicast packets, whose TTL is 1, and drops them | `layer3 peer-router` on **both** peers, after `peer-gateway`. PIM stays unsupported: use routed links |
| After `peer-switch`, a second trunk for the non-vPC VLANs is blocked | Same priority on both peers for these VLANs | Each peer receives BPDUs that look like its own | A different priority on each peer for the non-vPC VLANs only |

The rule behind the second row: a frame that crossed the peer link is not sent out of a vPC member port when that vPC is up on both peers. With `peer-gateway`, each peer routes the frames sent to the MAC address of the other, so they no longer cross the peer link.

> **Exam trap.** `peer-gateway` does not change HSRP. The virtual MAC address already works on both peers. The feature only helps devices that use the **physical** MAC address of one peer.

<!-- section: key-points -->
## Key points

- Order: keepalive, peer link, global consistency, vPC consistency, VLANs. Run each command on both peers.
- No keepalive, no first formation of the peer link; its default VRF is management.
- Type 1 suspends, on the secondary only with the graceful check; type 2 only warns. The differing line of `show vpc consistency-parameters` is the proof.
- Peer link lost with the keepalive alive: the operational secondary shuts its vPCs and vPC SVIs. This is expected.
- Keepalive lost first, then the peer link: dual-active, with vPCs up on both peers.
- `auto-recovery`, off by default, brings up a lone peer; `delay restore` waits for routing.
- Orphan ports stay up on the secondary unless `vpc orphan-ports suspend` is set.
