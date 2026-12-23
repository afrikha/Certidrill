A link that is up but carries nothing is a typical Layer 2 ticket. Two protocols can hold it back: spanning tree, which blocks a port in one or more VLANs, and LACP, which refuses to bundle a member. The exam topics write "RSTP+" for what NX-OS calls Rapid PVST+. The examples use Nexus 9000 switches with NX-OS 10.6(x). Chapter 15 covers the vPC.

<!-- section: stp-evidence | objectives: 1.2.1 -->
## Is it a normal block or a fault?

Rapid PVST+ runs one instance per VLAN. In a healthy network, each VLAN has one root bridge, chosen by you, and each redundant path has one port in state `BLK` with the role alternate (`Altn`). That block is the protocol doing its job.

In a fault, the state is `BKN*` (broken) and the `Type` column names an inconsistency. The log has a message for each one:

| Mark | Log message | What happened | Recovery |
| --- | --- | --- | --- |
| `*BA_Inc` | `STP-2-BRIDGE_ASSURANCE_BLOCK` | A network port receives no BPDU | Automatic |
| `*LOOP_Inc` | `STP-2-LOOPGUARD_BLOCK` | BPDUs from the designated bridge stopped, perhaps a one-way link | Automatic |
| `*ROOT_Inc` | `STP-2-ROOTGUARD_BLOCK` | A neighbor claims to be a better root | Automatic |
| `*PVID_Inc` | `STP-2-BLOCK_PVID_PEER` or `_LOCAL` | The native VLAN differs between the ends | Automatic |
| – | `STP-2-DISPUTE_DETECTED` | The peer sends inferior BPDUs as a designated port: perhaps it does not hear us. Find why it receives no BPDU | Automatic |
| – | `STP-2-BLOCK_BPDUGUARD` | A BPDU arrived on a port with BPDU guard; the interface is shut down | **Manual** |

Work in this order:

1. `show spanning-tree vlan 10`: who is the root, and which port leads to it?
2. `show spanning-tree blockedports`, then `show spanning-tree inconsistentports`: normal block or inconsistency?
3. `show spanning-tree interface ethernet 1/47 detail`: the line `BPDU: sent …, received …` shows whether BPDUs flow in both directions.

> **Exam trap.** If a port came back without any action, BPDU guard is not the cause. The other blocks clear alone when their cause goes; BPDU guard waits for you to remove the device and put the port back in service.

<!-- section: stp-bridge-assurance-case | objectives: 1.2.1 -->
## Worked case: a new trunk that never forwards

Bridge Assurance is enabled globally by default, but acts only on point-to-point ports of type network. Such a port sends BPDUs at every hello, even when it is alternate or backup, and expects BPDUs in return. Both ends must do the same.

N9K-1 is the root for VLANs 10 and 20. An engineer changes its trunk to the access switch ACC-3. The link stays up, but the servers behind ACC-3 lose the network.

```text
%STP-2-BRIDGE_ASSURANCE_BLOCK: Bridge Assurance blocking port Ethernet1/47 VLAN0010.
%STP-2-BRIDGE_ASSURANCE_BLOCK: Bridge Assurance blocking port Ethernet1/47 VLAN0020.

N9K-1# show spanning-tree inconsistentports
Name                 Interface              Inconsistency
-------------------- ---------------------- ------------------
VLAN0010             Eth1/47                Bridge Assurance Inconsistent
VLAN0020             Eth1/47                Bridge Assurance Inconsistent

N9K-1# show running-config interface ethernet 1/47
interface Ethernet1/47
  switchport mode trunk
  switchport trunk allowed vlan 10,20
  spanning-tree port type network
```

On ACC-3, the port has no `spanning-tree port type` line, so its type is the default, normal.

Two facts make the proof. N9K-1 expects BPDUs, because its port is a network port. ACC-3 receives the root's BPDUs there, so its port is a root port, and a normal root port does not answer at each hello. N9K-1 hears nothing and blocks. Loop guard, root guard and a native VLAN mismatch are excluded: each has its own message and mark.

The fix is `spanning-tree port type network` on ACC-3, or type normal on N9K-1 if ACC-3 can't run Bridge Assurance. Don't disable Bridge Assurance globally: every other link would lose the protection.

> **Exam trap.** The message alone does not prove a missing configuration. A network port also blocks when the fiber works in one direction only. The configuration of the far end decides.

<!-- section: stp-symptoms | objectives: 1.2.1 -->
## Rapid PVST+ symptoms and causes

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Slow path after a switch was added | `Root ID` shows the new switch | Priorities left at the default; the lowest MAC address won | `spanning-tree vlan 10,20 root primary` on the right switch; root guard toward the access |
| Server port down after a patching job | `STP-2-BLOCK_BPDUGUARD` | A switch is plugged into an edge port | Remove it, then `shutdown` and `no shutdown` |
| Some VLANs blocked on a trunk, others work | `*PVID_Inc`, `BLOCK_PVID` messages | Native VLAN 1 on one side, 99 on the other | Same native VLAN on both ends |
| Loop between two switches that run spanning tree | `BPDU: sent 0, received 0` on their link | BPDU filter set on the interface | Remove the filter |
| Flooding and short interruptions | Topology change counter grows | A link flaps, or a host port is not an edge port | Go back to the origin (below) |
| MST switch blocks its port to a Rapid PVST+ switch | `STP-2-PVSTSIM_FAIL` with a VLAN and a root | The roots are not all on the same side | Align the priorities |
| Same, as soon as Rapid PVST+ BPDUs arrive | `no spanning-tree mst simulate pvst global` in the configuration | PVST simulation, on by default, was disabled | Enable it again, globally or on the port |
| A whole port channel blocked by loop guard, all its members up | `STP-2-LOOPGUARD_BLOCK` for the port channel | BPDUs use only the first operational member, and this link works in one direction only | Repair this link |

**Root guard or loop guard?** Root guard protects against a better root, loop guard against silence. One port can't have both.

**BPDU filter.** The global form covers only edge ports, and a received BPDU returns the port to the normal type. The form set on an interface has no safety net: the port sends no BPDU and drops all it receives, so a loop goes unseen.

**Topology changes.** Rapid PVST+ flushes the learned MAC addresses at each change, so frames to known hosts are flooded for a moment. The detail output shows where the last change came from (extract):

```text
N9K-1# show spanning-tree vlan 10 detail
  Number of topology changes 412 last change occurred 0:00:08 ago
          from port-channel20
```

The culprit is behind port-channel 20. Repeat the command on the switch at the other end, until you reach the device with the flapping link. Changing timers only hides the cause.

**Active loop.** Links near 100 %, high CPU and MAC addresses that jump between ports are the signs. If a MAC address moves in less than one second, ten times in a row, the switch stops learning in the VLAN on one of the ports for 120 seconds, then starts again. A loop can therefore look like a fault that comes and goes.

<!-- section: lacp-evidence | objectives: 1.2.2 -->
## Reading an LACP port channel

In `show port-channel summary`, a healthy member shows `(P)` and a healthy Layer 2 port channel `(SU)`. The other flags tell you where to look:

| Flag | Meaning | First question |
| --- | --- | --- |
| `s` | Suspended | No LACPDU received, or a setting that differs from the bundle? |
| `I` | Individual: a normal port, outside the bundle | Is `no lacp suspend-individual` configured? |
| `H` | Hot standby (LACP only) | Is there a `lacp max-bundle` limit? |
| `D` | Down | Cable, transceiver or shutdown: not an LACP problem |
| `M` | Not in use, minimum links not met | How many members are up, against `lacp min-links`? |

**Suspended or individual?** By default (`lacp suspend-individual`), a member that receives no LACPDU is **suspended** and carries nothing. With `no lacp suspend-individual`, it becomes **individual** and forwards as a single port, under spanning tree. The cause is identical; only the setting differs. The individual state helps a server that boots from the network before its LACP driver starts. `lacp mode delay` is the other solution; Cisco does not recommend both on one port channel. Keep the default between switches.

Then ask for the reason:

- `show interface ethernet 1/12` prints it, for example `suspended(no LACP PDUs)`.
- `show lacp counters interface port-channel 30` compares sent and received. Clear the counters first. The normal rate is one LACPDU every 30 seconds.
- `show lacp neighbor` names the partner behind each member.
- `show lacp interface ethernet 1/12` gives the state bits and the LAG ID, which all members of a bundle share.

<!-- section: lacp-case | objectives: 1.2.2 -->
## Worked case: a server at half speed

A backup server has two 25 Gb/s links to N9K-1, in port-channel 30. It never exceeds the speed of one link.

```text
N9K-1# show port-channel summary interface port-channel 30
Group Port-       Type     Protocol  Member Ports
      Channel
--------------------------------------------------------------------------------
30    Po30(SU)    Eth      LACP      Eth1/11(P)   Eth1/12(s)

N9K-1# show lacp counters interface port-channel 30
                    LACPDUs         Markers/Resp LACPDUs
Port              Sent   Recv       Recv  Sent   Pkts Err
port-channel30
Ethernet1/11       240    239        0     0      0
Ethernet1/12       240    0          0     0      0
```

1. Eth1/12 is `(s)`, not `(D)`: the link itself is up.
2. Eth1/11 is bundled, so LACP runs on both systems and the modes are compatible.
3. On Eth1/12, the switch sent 240 LACPDUs and received none. A speed or VLAN difference would not stop them from arriving.

So nothing answers on this link: the server administrator confirms that only the first NIC is in the team. The fix is on the server. `no lacp suspend-individual` is the wrong fix: Eth1/12 would come up alone, outside the bundle.

<!-- section: lacp-symptoms | objectives: 1.2.2 -->
## LACP symptoms and causes

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| No member bundled, no LACPDU received | Neighbor has `channel-group 20` alone | The default mode is `on`, static | `mode active` on both sides |
| No member bundled, LACP on both sides | Both are `passive` | Nobody starts | One side `active` |
| One member suspended, but LACPDUs arrive | Speed, duplex, MTU, port mode, VLANs, flow control, storm control, SPAN use or media type differ from the bundle | Incompatible member | Correct it; `show port-channel compatibility-parameters` lists the checks |
| Only some members bundle | `show lacp neighbor` prints two system IDs; the LAG IDs differ | Cables go to two switches that don't act as one system | Recable, or build a vPC pair (chapter 15) |
| Port channel down, one member still has link | Flag `M`, `lacp min-links 2` | Fewer active members than the minimum | Repair the other link |
| The fifth cable carries nothing | Flag `H`, `lacp max-bundle 4` | Normal: hot standby | None, or raise the limit |
| The wrong links are in standby | Their `lacp port-priority` is above the default, 32768 | A **higher** value is a lower priority | A lower value on the preferred links |
| Short loss when a member is shut down, neighbor not a Nexus switch | `lacp graceful-convergence`, on by default | It can delay the shutdown of the port and lose traffic from this neighbor | `no lacp graceful-convergence` |

The port channel must be shut down before you change `lacp graceful-convergence` or `lacp suspend-individual`.

**State bits.** The state is a sum: active mode 0x01, short timeout 0x02, aggregatable 0x04, synchronization 0x08, collecting 0x10, distributing 0x20, defaulted 0x40, expired 0x80. A bundled port in active mode shows `0x3d`: 0x01 + 0x04 + 0x08 + 0x10 + 0x20. Defaulted means that the partner values are defaults, not received. If the partner's synchronization bit stays at 0, LACPDUs arrive but the partner doesn't accept the bundle. Look at the partner's configuration.

> **Exam trap.** `channel-group 20 force` does not repair everything. Speed, duplex and flow control must still match, and it doesn't make a silent neighbor send LACPDUs.

> **Exam trap.** Mode `on` checks nothing. A static port channel can look healthy on its side while the LACP side has suspended every member. Look at both ends.

<!-- section: key-points -->
## Key points

- `BLK` with role `Altn` is normal; `BKN*` is a fault, and its mark names it.
- Only BPDU guard needs a manual recovery.
- Bridge Assurance is on by default, for network ports only; both ends must be network ports.
- A BPDU filter set on an interface can hide a loop.
- Topology changes: read the counter and the `from` interface, then move to the next switch.
- `(s)` and `(I)` can have the same cause, no LACPDU; `lacp suspend-individual`, the default, decides which one you see.
- LACP counters separate a silent partner (received 0) from an incompatible member (LACPDUs arrive).
- Two system IDs behind one port channel mean wrong cabling, or a vPC that doesn't work.
