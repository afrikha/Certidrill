The objects are right (chapter 23), the link is up, and the server still loses frames, or loses the network when one cable is cut. The answer is in the path of the frame: vNIC, virtual interface, pinned uplink, upstream switch. This chapter follows it in UCS Manager and in Intersight Managed Mode (IMM), and proves where it stops.

<!-- section: path | objectives: 2.3.1 -->
## The path of a frame, and where to look

Normal state: each vNIC has a virtual Ethernet interface (Veth) on its fabric interconnect (FI). The FI, in **end-host mode** by default, ties (pins) each Veth to one uplink or port channel. The FI runs no spanning tree and learns MAC addresses only on the server side. To the upstream network, it looks like a host.

| Segment | Question | Where to look |
| --- | --- | --- |
| Server to I/O module | Is the vNIC up in the operating system? Driver? | Host, chapter 26 |
| I/O module to FI | Are the chassis links up? | Chapter 22 |
| Veth on the FI | Up, or down with a reason? Which VLANs? | `show interface brief`, `show running-config interface` |
| Pinning | Which uplink carries this Veth? | UCS Manager: `show service-profile circuit`. NX-OS shell: `show pinning border-interfaces` |
| MAC address | Learned on the Veth, in the right VLAN? | `show mac address-table` |
| Uplink to switch | Same VLANs on both sides? Port channel up? | FI, then the upstream switch, chapters 14 and 15 |

In UCS Manager, one command shows the path of all the vNICs of a server, on both fabrics:

```text
UCS-A# show service-profile circuit server 1/6
Service Profile: test1
Server: 1/6
    Fabric ID: A
        VIF        vNIC            Link State  Oper State Prot State    Prot Role   Admin Pin  Oper Pin   Transport
               692 eth0            Up          Active     Active        Primary     0/0        1/15       Ether
    Fabric ID: B
        VIF        vNIC            Link State  Oper State Prot State    Prot Role   Admin Pin  Oper Pin   Transport
               693 eth0            Up          Active     Passive       Backup      0/0        1/15       Ether
```

(Extract.) `eth0` has fabric failover: a primary path on A, active, and a backup on B, passive. Read **Admin Pin** as the uplink that a pin group imposes (0/0: none) and **Oper Pin** as the uplink in use; the guide prints both columns without a definition.

**Worked case.** Server 1/6 loses the network. The same command now shows, for fabric A, `Error` in Link State and Oper State, and **Oper Pin** `0/0`: the Veth has no uplink. The next sections separate the reasons: uplinks down, evacuation, or a missing VLAN.

In IMM, find the Veth through its description, which contains the name of the server profile and of the vNIC, then use the NX-OS commands.

> **Exam tip.** Go from the server to the outside, and stop at the first bad segment. A MAC address on the Veth proves nothing alone: a Cisco note shows a `static` entry on a Veth that is **down** for a pinning failure. Check the state of the Veth first.

<!-- section: pinning | objectives: 2.3.1 -->
## Pinning failures

Normal state: with **dynamic** pinning, the FI chooses an uplink that carries all the VLANs of the vNIC. If this uplink fails, it chooses another one. With **static** pinning (a pin group), the administrator imposes the uplink, and the FI doesn't choose another.

In IMM, the first place where the failure is visible is the state of the Veth:

```text
FI-A(nx-os)# show interface brief
Veth800 1 virt trunk down ENM Source Pin Fail auto

FI-A(nx-os)# show running-config interface vethernet 800
interface Vethernet800
  description SP esx-07, vNIC vnic-a, Blade:FLM2402001F
  pinning server pinning-failure link-down
  switchport mode trunk
  switchport trunk allowed vlan 110,470
  bind interface port-channel1280 channel 800
  no shutdown

FI-A(nx-os)# show running-config interface ethernet 1/45
interface Ethernet1/45
  description Uplink
  pinning border
  switchport mode trunk
  switchport trunk allowed vlan 69,470
  no shutdown
```

(Extracts.) Ethernet1/46, the other uplink, has the same VLANs as Ethernet1/45.

**Worked case.** Read the exhibit above. The server `esx-07` has no network on fabric A.

- The Veth is down, but it is not shut down, and its reason is `ENM Source Pin Fail`.
- The uplinks are up: `show pinning border-interfaces` shows both `Active`, without Veth800.
- The Veth needs 110 **and** 470. The uplinks carry 69 and 470. VLAN 110 is missing.

Add VLAN 110 to the uplinks through the VLAN policy of the domain profile, and deploy it. Or remove 110 from the vNIC, if the server doesn't use it.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| vNIC down, uplinks up | `ENM Source Pin Fail`, or F0283 (VIF down) | No uplink has **all** the VLANs of the vNIC | Correct the VLANs of the uplink or of the vNIC |
| All vNICs of one fabric down | F0276 on the uplinks, or F0282 (port channel down) | No uplink left on this fabric | Repair the uplinks |
| One vNIC down, others up on the same fabric | **Admin Pin** is not 0/0, the imposed uplink is down | Static pinning, no other choice | Repair the uplink, or remove the pin group |
| One VLAN dropped, link up (UCS Manager) | F0840, "does not have all the required vlans configured" | Pin group target without this VLAN | Add the VLAN to the target |
| Hard pinning target missing (UCS Manager) | F0841 | Pin group without a valid target on this fabric | Correct the pin group |
| Appliance port down | F0277, "ENM source pinning failed" | Its VLAN is not on an uplink that is up | Add the VLAN to the LAN cloud and the uplink |
| IMM: the deployment of the profile is refused | VLAN pinning validation, even with uplinks that are down | Same rule, checked in advance | Put all the VLANs on one uplink, or remove some from the vNIC |
| Uplinks are uneven after a repair | The pinning changed after the failure | Dynamic pinning distributes vNICs, not bytes | Expected. A port channel is the better design |

In UCS Manager, an uplink that is assigned to one or more VLANs is removed from **all the other VLANs**. A VLAN that loses its last assigned uplink returns to all of them. Configure both FIs at the same time.

> **Exam trap.** Two uplinks with one half of the VLANs each don't help a vNIC that needs both halves.

<!-- section: forwarding-rules | objectives: 2.3.1 -->
## End-host mode: what the FI drops on purpose

Normal state: two servers on the same FI and in the same VLAN talk through this FI, without the upstream switch. Traffic is never forwarded from one uplink to another. A unicast frame from the network is accepted only on the uplink where its destination server is pinned. An unknown unicast frame is not flooded.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Two servers in one VLAN talk when both use fabric A, not when one uses B | The VLAN is missing on the upstream switch or on one uplink | Between A and B, frames go through the **upstream switch** | Allow the VLAN on the whole upstream path |
| Unicast frames for a server are dropped by the FI | They arrive on an uplink that is not the pinned one | The upstream switch uses the wrong link | Correct the upstream MAC entry or port channel |
| A silent device behind the FI is unreachable | Its MAC address is absent from the table | Unknown unicast is not flooded | Make the device send traffic |
| Microsoft NLB in unicast mode fails | The design depends on unicast flooding | End-host mode | Switch mode, according to Cisco's white paper |

**Worked case.** A hospital has two application servers in VLAN 30. `app-1` uses fabric A, `app-2` fabric B. Each reaches its gateway. They don't reach each other. With `app-2` on fabric A, everything works.

- The vNICs, the VLAN on the FIs and the pinning are good: both servers reach the gateway.
- The path from A to B crosses the upstream switches. FI A is connected to `N9K-1`, FI B to `N9K-2`, and VLAN 30 is not allowed on the trunk between the two switches. In this VLAN, each switch is HSRP active (chapter 13), so both gateway tests succeeded and hid the fault.

The fix is upstream: allow VLAN 30 between the two switches.

> **Exam trap.** Apart from a need for unicast flooding, switch mode is rarely the right answer. The change restarts the FI, removes pinning and fabric failover, and brings spanning tree.

<!-- section: failover | objectives: 2.3.1 -->
## Uplink loss, fabric failover and maintenance

Normal state: a server survives the loss of a fabric in one of two ways. Either it has two vNICs, one on each fabric, and its operating system does the teaming. Or it has one vNIC with **fabric failover**, and the FIs do the work: the vNIC moves to the other fabric, and the new FI sends gratuitous ARP messages so that the upstream network learns the new location. Don't combine the two methods on the same vNICs.

Teaming must keep one MAC address on one fabric. Supported: originating port ID or source MAC hash (ESXi), modes 1, 5, 6, and 2 with `vlan+srcmac` (Linux). IP hash and LACP are not: the MAC address flaps between the fabrics, and an ACI fabric can disable learning in the bridge domain.

When does the failover start?

| Pinning | Event | Result |
| --- | --- | --- |
| Dynamic | One uplink of A fails, others remain | New uplink on A. **No** fabric failover |
| Dynamic | All uplinks of A fail | Failover to B |
| Static | The imposed uplink of A fails | Failover to B, even if other uplinks of A are up |
| Static, without fabric failover | The imposed uplink fails | The vNIC stays down |

The **Action on Uplink Fail** option decides what the vNIC does without an uplink. With **Link Down** (default), it goes down: the host or the FI can react. With **Warning**, it stays up: servers on the same FI still talk, but the host sees no failure and fabric failover is disabled.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| All uplinks of A are down, the host keeps sending on A | vNIC up, **Action on Uplink Fail** is **Warning** | The loss is hidden | Set **Link Down** |
| No failover, one uplink of A is down | Other uplinks of A are up, **Oper Pin** has changed | Dynamic pinning did its job | None |
| Failover done, traffic toward the server is lost | The upstream switches of B don't carry the VLAN | The backup path was never complete | Allow the VLAN on B |
| All vNICs of one fabric down, uplinks healthy | An alarm says that evacuation is enabled | Fabric evacuation left on after maintenance | Disable the evacuation |

**Worked case.** An insurer (IMM) upgrades its switches of fabric A. The uplinks of A go down as planned. Servers with one vNIC and fabric failover lose the network for two hours. Others, with two teamed vNICs, lose it too.

- **Failover** is enabled on the single vNICs, and all the uplinks of A were down: the condition for a failover was met.
- All the vNICs that failed share one **Ethernet Network Control** policy, with **Action on Uplink Fail** set to **Warning**. So failover was disabled for the first group, and the teaming of the second saw no failure.

Set **Link Down**, then deploy the server profiles.

Before maintenance, **fabric evacuation** moves the traffic away. It must be disabled by hand afterwards. In IMM, it is refused if a chassis has links to one FI only, unless you force it: that chassis would lose everything. It isn't possible at all while the peer FI is disconnected, or during a firmware upgrade or a domain profile deployment.

> **Exam trap.** Cisco's text for F0283 suggests **Warning** to clear the fault. It hides the loss of the uplinks.

<!-- section: key-points -->
## Key points

- **Oper Pin** 0/0 or `ENM Source Pin Fail`: the vNIC has no uplink.
- One uplink must carry all the VLANs of the vNIC. One missing VLAN stops them all.
- Dynamic pinning: another uplink first, failover only when none is left. Static pinning: immediate failover, or link down.
- Same FI, same VLAN: switched locally. Fabric A to B: through the upstream switches.
- **Warning** hides an uplink failure and disables fabric failover.
- Evacuation stays on until you disable it.
