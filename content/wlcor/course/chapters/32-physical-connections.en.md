Many wireless problems are wired problems: a VLAN missing on a trunk, a port without enough power, a link at the wrong speed. This chapter connects access points and controllers to the switches, for a Catalyst 9800 (IOS XE 17.18) and for the Meraki dashboard. The architectures behind these choices are in chapter 31, and the access to management in chapter 33.

<!-- section: ap-port-choice | objectives: 3.2.1 -->
## Access port or trunk for the access point?

The answer depends on the place where client traffic enters a VLAN. If that place is the access point, its port must carry the client VLANs.

| Access point | Port | VLANs on the port |
| --- | --- | --- |
| 9800, local mode | Access | Access point VLAN only |
| 9800, fabric | Access | Access point VLAN only |
| 9800, FlexConnect, all WLANs centrally switched | Access | Access point VLAN only |
| 9800, FlexConnect, local switching | **Trunk** | Native VLAN for the access point, and each client VLAN |
| 9800, root access point of a mesh | **Trunk** | Native VLAN, and the bridged VLANs |
| Dashboard, bridge mode with VLAN tags | **Trunk** | Management VLAN, and the VLAN of each SSID |
| Dashboard, all SSIDs tunneled to a Campus Gateway | Access | Management VLAN only |

Two access points on a Catalyst switch, the first in local mode, the second in FlexConnect with local switching:

```text
SW1(config)# interface TenGigabitEthernet1/0/1
SW1(config-if)# description AP1 local mode
SW1(config-if)# switchport mode access
SW1(config-if)# switchport access vlan 50
SW1(config-if)# spanning-tree portfast
SW1(config-if)# exit
SW1(config)# interface TenGigabitEthernet1/0/2
SW1(config-if)# description AP2 FlexConnect local switching
SW1(config-if)# switchport mode trunk
SW1(config-if)# switchport trunk native vlan 50
SW1(config-if)# switchport trunk allowed vlan 50,110,120
SW1(config-if)# spanning-tree portfast trunk
```

- **PortFast** brings the port up at once. A trunk needs the keyword `trunk`: plain PortFast has no effect on it.
- **Native VLAN.** `AP2` sends its own traffic without a tag. The native VLAN of the switch must be the one in the flex profile of the controller.
- **Allowed VLANs.** Allow only what the access point uses. Every extra VLAN sends it broadcasts for nothing.

> **Exam trap.** A client on a locally switched WLAN associates, passes authentication, then gets no IP address, and only in one building. Compare the allowed VLANs on the trunk before you look at DHCP: the association doesn't need the client VLAN, the DHCP request does.

<!-- section: dashboard-port | objectives: 3.2.1 -->
## The same port with a cloud-managed access point

By default, the access point sends its management traffic **untagged**, so it goes to the native VLAN of the trunk. This VLAN needs an address for the access point, by DHCP or static, and a route to the internet, because the access point must reach the dashboard. For these trunks, Meraki recommends PortFast trunk, BPDU Guard and Root Guard. An SSID in bridge mode without a VLAN tag uses this same VLAN for its clients.

You can also give the access point a tagged management VLAN. Two errors cut it from the cloud:

| Error | What happens |
| --- | --- |
| The tag is the same as the native VLAN of the trunk | The switch probably drops the tagged frames |
| A tag is set, but the port is an access port | The switch probably drops the tagged frames |

**A second trap comes from the mesh.** An access point that gets no address on its cable, or can't reach its gateway, becomes a **repeater** (chapter 31). It can remain online through a neighbor. An access point that has a cable but appears as a repeater therefore has a wired problem: VLAN, DHCP or cable.

<!-- section: poe | objectives: 3.2.1 -->
## Power over Ethernet

| Name | Standard | Maximum at the switch port |
| --- | --- | --- |
| PoE | 802.3af | 15.4 W |
| PoE+ | 802.3at | 30 W |
| PoE++ | 802.3bt | 60 W (type 3), 90 W (type 4) |
| UPOE | Cisco, before 802.3bt | 60 W |

The device receives less than the port sends, because the cable loses some power: 25.5 W for a 30 W port.

An access point starts with a small amount of power, then asks for more with **CDP or LLDP**. If both are disabled on the port, it doesn't get more than the basic 15.4 W, even on a switch that could give 60 W. Above 30 W, Meraki's guide asks for CDP **and** LLDP: most Catalyst switches run only CDP by default, so enable LLDP. Wi-Fi 7 access points use the standard, not Cisco's older UPOE: a 60 W UPOE port without 802.3bt can leave them short of power.

**What an access point does without enough power.** It doesn't always stop. It turns functions off:

| Power given to a recent tri-band access point | Typical result |
| --- | --- |
| What it asks for (802.3bt) | All functions |
| 30 W | Fewer spatial streams on some radios, or one radio off; USB off; slower Ethernet port |
| 15.4 W | The access point answers, but **all its radios are off** |

The controller shows it with *Low Power* or *Medium Power* in the web interface, and the dashboard says that it runs in **low power mode**. On some models, the dashboard lets you choose what is sacrificed: for example, keep 5 and 6 GHz, and reduce 2.4 GHz.

```text
SW1# show power inline
Module   Available     Used     Remaining
          (Watts)     (Watts)    (Watts)
------   ---------   --------   ---------
1           740.0       600.0       140.0
```

**Worked case.** This switch feeds 20 access points at 30 W: 20 × 30 = 600 W. The new model needs 60 W ports. If all are replaced, 20 × 60 = 1,200 W are needed for 740 W: 12 access points (720 W) can have full power. The solutions are a larger power supply, or the access points divided between several switches. Changing the radio settings solves nothing.

> **Exam trap.** Two limits exist: the power of **one port**, and the power **budget of the switch**. One degraded access point points to its port, CDP or LLDP. If the last ones to start stay without power, look at the budget. A port in `power inline static` mode reserves its power even without a device; in `auto` mode, the default, it doesn't.

With a power injector, turn off PoE on the switch port that feeds the injector if the access point behaves badly (`power inline never`). There is no negotiation with an injector.

**Perpetual PoE** (`power inline port perpetual-poe-ha`) keeps access points powered while a Catalyst 9300 reloads. Configure it before you connect them.

<!-- section: multigigabit | objectives: 3.2.1 -->
## Multigigabit and cables

A Wi-Fi 6E or Wi-Fi 7 access point can carry more than 1 Gbps of client traffic. A 1 Gbps port then becomes the narrow point. Multigigabit ports negotiate 100 Mbps, 1, 2.5, 5 or 10 Gbps on copper. The cable decides the speed that it really reaches:

| Speed | Cable, according to the Catalyst 9300 guide |
| --- | --- |
| 2.5 Gbps | Cat5e |
| 5 Gbps | Cat5e with a limit on bundled cables (45 m in a bundle); Cat6a recommended for 100 m |
| 10 Gbps | Cat6 up to 55 m, Cat6a up to 100 m |

Many buildings are wired with Cat5e: 2.5 Gbps works there without new cables.

**Don't forget the uplink of the switch.** Twenty access points at 2.5 Gbps can offer 50 Gbps to a switch. They never do it all at the same time, but a single 1 Gbps uplink is clearly too small.

**Two cables for one access point.** Some models have two Ethernet ports. Under the dashboard, the models that support aggregation wait for LACP from the switch (*passive* mode). The switch must therefore be in *active* mode. Without LACP, the access point closes its second port to avoid a loop. Both switch ports need the same native VLAN, or the group doesn't form. If both ports supply power, the Meraki MR57 has two modes: *power sharing*, the default, draws from both; *high availability* counts only one source and survives the loss of a port without a restart, but the switch allocates power to both.

<!-- section: controller-uplink | objectives: 3.2.1 -->
## The uplinks of the controller

In local mode, all client traffic crosses these links. Use a **port channel** of several ports, as an 802.1Q trunk:

```text
WLC-1(config)# port-channel load-balance src-dst-mixed-ip-port
WLC-1(config)# interface range TenGigabitEthernet0/0/0 - 1
WLC-1(config-if-range)# switchport mode trunk
WLC-1(config-if-range)# switchport trunk allowed vlan 201,210,211
WLC-1(config-if-range)# channel-group 1 mode active
WLC-1(config-if-range)# exit
WLC-1(config)# interface Port-channel1
WLC-1(config-if)# switchport mode trunk
WLC-1(config-if)# switchport trunk allowed vlan 201,210,211
WLC-1(config-if)# end
WLC-1# show etherchannel summary
```

VLAN 201 is the wireless management VLAN, and 210 and 211 are client VLANs. Cisco's advice for the 9800:

- **Same mode logic on both sides.** `active` (LACP) with `active` or `passive`; `desirable` (PAgP) with `desirable` or `auto`; `on` only with `on`.
- **Same VLAN settings on all members.** A port with other allowed VLANs or another native VLAN isn't bundled.
- **Tag the management VLAN.** The wireless management interface is normally a VLAN interface (SVI). Don't make its VLAN the native one.
- **Prune.** Allow only the management VLAN and the VLANs of centrally switched clients. Locally switched VLANs have no reason to be here.
- **PortFast trunk on the switch ports.** The controller doesn't take part in spanning tree.
- **Same load balancing** on the switch. A Catalyst 9300 uses `src-mac` by default: access points behind a router all arrive with the router's MAC address, so their tunnels take one link. With addresses and ports, they spread over all links.
- **No SVI for client VLANs** in general, but the Layer 2 VLAN must exist on the controller (`vlan 210`). The gateway of the clients is on the core switch. DHCP relay on the controller is one of the exceptions.

Several port channels to different switches are possible, but one VLAN can't be on two of them, and one doesn't take over for the other. In a high-availability pair, each controller has its own port channel, so the switch needs two.

> **Exam trap.** `show etherchannel summary` shows `SU` for a Layer 2 channel in use and `P` for each bundled member. A member without `P` isn't carrying traffic, even if its link is up.

<!-- section: other-controller-ports | objectives: 3.2.1 -->
## Service port, redundancy port, Campus Gateway

| Port of a physical 9800 | Role | Rule |
| --- | --- | --- |
| Data ports | Management VLAN, CAPWAP, clients | Trunk, port channel |
| **Service port** (GigabitEthernet0) | Out-of-band administration | In its own VRF, `Mgmt-intf`: it needs its own default route there |
| **Redundancy port (RP)** | Synchronization between the two controllers of a high-availability pair | At most 80 ms round trip, at least 60 Mbps, MTU of at least 1,500 bytes. RJ-45 or SFP, never both: an SFP inserted while RJ-45 is active restarts the pair |

Access points never join through the service port. Connect the two redundancy ports directly (copper up to 30 m, fiber beyond), or through a dedicated Layer 2 network.

On a **9800-CL**, these ports are virtual. The virtual switch must carry the same VLANs as a trunk, and the redundancy port has its own dedicated network. On VMware, the port group of the trunk must accept **promiscuous mode** and **forged transmits**, because the frames of the clients carry their own MAC addresses.

A **Campus Gateway** has one logical link: all its data ports form one LACP port channel by default. The switch needs an LACP port channel even for a single cable; otherwise the port doesn't come up. In a cluster of two, each gateway has its own port channel on the switches. If its links are split between two switches that act as one, it survives the loss of a switch with less throughput. The client VLANs, including those that RADIUS returns, must be in the cluster's list of uplink client VLANs, or their traffic is dropped. A firewall between access points and gateway must allow UDP 16674 (QUIC, control) and 16675 (VXLAN, data).

<!-- section: symptoms | objectives: 3.2.1 -->
## Symptoms on the wire

| Symptom | Cause | Check |
| --- | --- | --- |
| Access point online, no SSID in the air | 15.4 W only | Power state, `show power inline` |
| It works in local mode, clients lose their VLAN in FlexConnect | Port still in access mode | Trunk, native VLAN, flex profile |
| All clients of one central WLAN get no address, other WLANs work | Client VLAN missing on the controller's uplink | Allowed VLANs on both ends |
| Fast clients never exceed about 900 Mbps in total | Port at 1 Gbps | Port speed, cable |
| Cloud access point works, but as a repeater | No address or gateway on the cable | Native VLAN, DHCP |

<!-- section: key-points -->
## Key points

- Client VLANs go on the access point's port only if the access point switches traffic locally: trunk. Otherwise: access port.
- The access point's own traffic uses the native VLAN; it must match the flex profile or reach the dashboard.
- Without CDP or LLDP, an access point stays at low power. At 15.4 W, recent models turn all radios off.
- 2.5 Gbps works on Cat5e; 10 Gbps at 100 m needs Cat6a.
- Controller: LACP trunk, tagged management VLAN, only the necessary VLANs, PortFast trunk on the switch.
