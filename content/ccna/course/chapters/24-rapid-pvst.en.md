Rapid PVST+ is Cisco's per-VLAN implementation of Rapid Spanning Tree (IEEE 802.1w) and the default spanning-tree mode on Catalyst 9000 switches. It blocks redundant Layer 2 paths so that frames cannot loop, and it reopens them within seconds when a link fails. CCNA items give a topology with priorities, MAC addresses and costs, then ask which switch is root, which port is root, designated or alternate, which command makes a switch root, or which guard protects a port.

<!-- section: root-election | objectives: 2.5.1 -->
## Bridge ID and root bridge election

Rapid PVST+ runs one spanning-tree instance per VLAN. In each VLAN, every switch has a **bridge ID** = bridge priority + MAC address. The 16-bit priority field holds a 4-bit priority value and the 12-bit **extended system ID**, which is the VLAN number: the priority is configured in steps of **4096** (0 to 61440, default **32768**) and displayed with the VLAN added (32768 + 10 = 32778 in VLAN 10).

The switch with the **lowest bridge ID** is the root bridge: lowest priority first, then lowest MAC address if priorities are equal.

| Defaults (Catalyst 9000, IOS XE) | Value |
| --- | --- |
| Mode | Rapid PVST+ (`spanning-tree mode rapid-pvst`) |
| Bridge priority | 32768 |
| Port priority | 128 (0–240, steps of 16) |
| Hello / forward delay / max age | 2 s / 15 s / 20 s |

Two ways to choose the root:

```text
DSW1(config)# spanning-tree vlan 10,20 root primary
DSW2(config)# spanning-tree vlan 10,20 root secondary
```

```text
DSW1(config)# spanning-tree vlan 10,20 priority 24576
DSW2(config)# spanning-tree vlan 10,20 priority 28672
```

`root primary` sets the priority to **24576** if that makes the switch root; if a root switch already has a priority lower than 24576, it sets 4096 less than the lowest priority (and fails if that value would be below 1). `root secondary` sets **28672**, so the switch becomes root if the primary fails, ahead of switches left at 32768. Both are one-time macros: the result is saved as `spanning-tree vlan 10 priority ...`, and the switch does not react if another switch is later configured with a lower priority.

> **Exam trap.** With all priorities left at default, the oldest switch (often the lowest MAC address) wins the election, typically an access switch with slow uplinks. Always set the root (and secondary) explicitly on the distribution switches. And `spanning-tree vlan 10 priority 30000` is rejected: the value must be a multiple of 4096.

To balance load, make DSW1 root for some VLANs and DSW2 root for others (`root primary` for VLAN 10 on DSW1 and for VLAN 20 on DSW2): each VLAN then blocks a different uplink.

<!-- section: port-roles | objectives: 2.5.1, 2.5.2 -->
## Root ports, designated ports and alternate ports

Once the root is elected, each port gets a role, in this order:

1. **Root port** (one per non-root switch): the port with the lowest **root path cost**, the sum of the costs of the ports that receive the root's BPDUs on the way. Ties: lowest neighbor bridge ID, then lowest neighbor port ID (port priority, then port number).
2. **Designated port** (one per segment): the port that offers the segment the lowest root path cost; ties broken by the bridge ID of the sending switch, then port ID. All ports of the root bridge are designated.
3. **Alternate port**: a port that receives better BPDUs from another switch but is not the root port. It is a ready replacement for the root port; it discards.
4. **Backup port**: a port that receives better BPDUs from another port of the **same** switch (two ports on one shared segment). It discards. Rare on modern networks.
5. **Disabled**: a port that is administratively down.

Default port costs depend on the path cost method; check `show spanning-tree summary` (`Pathcost method used is short` or `long`):

| Link speed | Short (16-bit) cost | Long (32-bit) cost |
| --- | --- | --- |
| 10 Mb/s | 100 | 2,000,000 |
| 100 Mb/s | 19 | 200,000 |
| 1 Gb/s | 4 | 20,000 |
| 10 Gb/s | 2 | 2,000 |

Change a cost or port priority on an interface, for all VLANs or one VLAN: `spanning-tree cost 10`, `spanning-tree vlan 10 cost 10`, `spanning-tree vlan 10 port-priority 64`.

```text
ASW1# show spanning-tree vlan 10

VLAN0010
  Spanning tree enabled protocol rstp
  Root ID    Priority    24586
             Address     0c11.2233.4401
             Cost        4
             Port        1 (GigabitEthernet1/0/1)
  Bridge ID  Priority    32778  (priority 32768 sys-id-ext 10)
             Address     0c11.2233.4410
Interface           Role Sts Cost      Prio.Nbr Type
------------------- ---- --- --------- -------- ----------------
Gi1/0/1             Root FWD 4         128.1    P2p
Gi1/0/2             Altn BLK 4         128.2    P2p
Gi1/0/10            Desg FWD 4         128.10   P2p Edge
```

Reading it: the root has priority 24576 in VLAN 10 (24586 − 10) and MAC `0c11.2233.4401`; ASW1 is not root (its bridge ID differs); its path to the root costs 4, through Gi1/0/1. Gi1/0/2 is an alternate port (discarding, shown `BLK`), and Gi1/0/10 is an edge port facing a host.

> **Exam trap.** The root path cost counts the cost of the **receiving** ports along the path, not the sending ports. On a non-root switch, compare the cost advertised by the neighbor plus the cost of the local port that receives it.

<!-- section: port-states | objectives: 2.5.2 -->
## Port states and rapid convergence

RSTP reduces the five 802.1D states to three:

| 802.1D state | RSTP state | Learns MACs | Forwards frames |
| --- | --- | --- | --- |
| Disabled, blocking, listening | Discarding | No | No |
| Learning | Learning | Yes | No |
| Forwarding | Forwarding | Yes | Yes |

Root and designated ports end up forwarding; alternate and backup ports stay discarding.

RSTP converges fast because it does not wait for timers on most links:

- Every switch sends BPDUs every hello time (2 s), and a neighbor's information is aged out after three missed hellos, instead of waiting for max age.
- On a **point-to-point** link (full duplex, the default `Type P2p`), a designated port moves to forwarding immediately after a proposal/agreement handshake with the neighbor, without the forward delay.
- When the root port fails, the alternate port becomes the root port and forwards immediately.
- **Edge** ports (PortFast) forward at once and do not cause topology changes.

On a shared (half-duplex) link, or toward a neighbor running legacy 802.1D, the port falls back to timer-based transitions (forward delay of 15 s in each of the discarding and learning phases). The link type can be forced with `spanning-tree link-type point-to-point`.

> **Exam tip.** The CCNA asks for the RSTP names: an alternate port is **discarding**, not "blocking" (even though `show spanning-tree` prints `BLK`). Listening does not exist in RSTP.

<!-- section: portfast | objectives: 2.5.3 -->
## PortFast

PortFast makes a port an **edge port**: it goes straight to forwarding when the link comes up, skipping the learning phase, so that a host gets its DHCP lease without waiting for spanning tree. It is disabled by default.

```text
SW1(config)# interface GigabitEthernet1/0/10
SW1(config-if)# spanning-tree portfast
SW1(config-if)# exit
SW1(config)# interface GigabitEthernet1/0/30
SW1(config-if)# spanning-tree portfast trunk
SW1(config-if)# exit
SW1(config)# spanning-tree portfast default
```

| Command | Where | Effect |
| --- | --- | --- |
| `spanning-tree portfast` | Interface, access port | Edge port |
| `spanning-tree portfast trunk` | Interface, trunk to a host (hypervisor, AP with local switching) | Edge port on a trunk |
| `spanning-tree portfast default` | Global | PortFast on every non-trunking port |
| `spanning-tree portfast disable` | Interface | Excludes one port from the global default |

An edge port that receives a BPDU loses its edge status and takes part in spanning tree as a normal port. That protects against a loop but still lets a rogue switch join the topology, which is why PortFast is combined with BPDU guard.

> **Exam trap.** PortFast is only for ports that connect end stations. On a port between two switches it can open a temporary loop when the link comes up, before the port realizes it receives BPDUs.

<!-- section: guards | objectives: 2.5.4 -->
## BPDU guard, root guard and loop guard

| Guard | Protects against | Configure on | Action when triggered | Recovery |
| --- | --- | --- | --- | --- |
| BPDU guard | Any switch (or BPDU source) on a host port | PortFast access ports | Port **err-disabled** (shut down) | Manual `shutdown` / `no shutdown`, or `errdisable recovery cause bpduguard` |
| Root guard | A downstream switch becoming root (superior BPDU) | Designated ports toward switches that must never be root, for example distribution downlinks | Port **root-inconsistent** (blocked) for that VLAN | Automatic once superior BPDUs stop |
| Loop guard | A unidirectional link: BPDUs stop arriving on a root or alternate port, which would become designated and forward | Root and alternate ports on point-to-point links (uplinks) | Port **loop-inconsistent** (blocked) | Automatic when BPDUs are received again |

```text
SW1(config)# spanning-tree portfast bpduguard default
SW1(config)# interface GigabitEthernet1/0/11
SW1(config-if)# spanning-tree bpduguard enable
SW1(config-if)# exit
DSW1(config)# interface GigabitEthernet1/0/24
DSW1(config-if)# spanning-tree guard root
DSW1(config-if)# exit
ASW1(config)# spanning-tree loopguard default
ASW1(config)# interface GigabitEthernet1/0/49
ASW1(config-if)# spanning-tree guard loop
```

- `spanning-tree portfast bpduguard default` (global) enables BPDU guard on every PortFast port; `spanning-tree bpduguard enable` (interface) enables it on one port, with or without PortFast.
- `spanning-tree guard root` and `spanning-tree guard loop` are interface commands; `spanning-tree loopguard default` enables loop guard globally on point-to-point ports. Root guard and loop guard cannot be enabled on the same port.
- Verify with `show spanning-tree summary` (global PortFast, BPDU guard and loop guard defaults), `show spanning-tree interface GigabitEthernet1/0/11 detail` and `show interfaces status err-disabled`.

> **Exam trap.** Match the guard to the symptom. "A user plugged in a small switch and the port went down" is BPDU guard (err-disabled). "A new access switch configured with priority 0 did not become root, and the distribution port facing it is blocked" is root guard (root-inconsistent, recovers by itself). "A fiber transmits in one direction only" is loop guard. BPDU guard does not block a VLAN, it shuts down the whole port.

<!-- section: key-points -->
## Key points

- Root bridge = lowest bridge ID (priority in steps of 4096, default 32768, plus VLAN ID; then lowest MAC).
- `root primary` = 24576 (or 4096 below the current root), `root secondary` = 28672; one-time macros.
- Root port: lowest root path cost, then neighbor bridge ID, then neighbor port ID. One designated port per segment; alternate = backup for the root port; backup = second port on the same segment.
- RSTP states: discarding, learning, forwarding. Fast convergence on point-to-point and edge ports.
- PortFast for end stations only (`portfast trunk` for host trunks); pair it with BPDU guard.
- BPDU guard → err-disabled; root guard → root-inconsistent; loop guard → loop-inconsistent.
