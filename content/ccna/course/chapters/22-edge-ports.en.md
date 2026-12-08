An edge port connects something other than another switch: a desktop, a printer, an IoT sensor, an IP phone, an access point, a hypervisor host or an appliance such as a firewall or a wireless controller. CCNA items give a device and a requirement, then ask which port mode, VLAN, PoE setting, spanning-tree option or LACP mode fits, or why a device gets no link, no power or the wrong VLAN.

<!-- section: edge-port-decisions | objectives: 2.2.1, 2.2.2, 2.2.3, 2.2.4, 2.2.5 -->
## Choosing the port type for each device

First decide: does the device send frames in **one VLAN** (access port) or in **several tagged VLANs** (802.1Q trunk)? Then power, spanning tree and link aggregation.

| Connected device | Port mode | VLANs | PoE | Spanning tree | Port channel |
| --- | --- | --- | --- | --- | --- |
| Desktop, printer | Access | One data VLAN | No (printer, desktop) | PortFast + BPDU guard | No |
| IoT appliance (camera, sensor, badge reader) | Access | One IoT VLAN | Often (class decides the budget) | PortFast + BPDU guard | No |
| IP phone with a PC behind it | Access + voice VLAN | Data VLAN untagged, voice VLAN tagged | Yes | PortFast + BPDU guard | No |
| Controller-based AP, client traffic tunneled to the controller | Access | AP management VLAN | Yes | PortFast | No |
| AP that switches client traffic locally (standalone, or FlexConnect) | Trunk | Native VLAN = AP management VLAN, plus each client VLAN | Yes | PortFast trunk | No |
| Hypervisor host | Trunk | The VM VLANs, pruned | No | PortFast trunk | Only if the host's NIC team uses LACP |
| Firewall, load balancer, wireless controller | Trunk (or access for a single VLAN) | The appliance's VLANs | No | Depends on the appliance | Usually LACP, `mode active` |

> **Exam tip.** Read the device's traffic, not its name. An AP that bridges SSIDs to several VLANs needs a trunk; an AP that tunnels everything to a controller needs an access port. A host with VMs in three VLANs needs a trunk.

<!-- section: access-hosts | objectives: 2.2.1 -->
## Desktops, printers and IoT appliances

These devices send untagged frames in one VLAN. Configure a static access port so that it never negotiates a trunk:

```text
SW1(config)# vlan 30
SW1(config-vlan)# name IOT
SW1(config-vlan)# exit
SW1(config)# interface GigabitEthernet1/0/12
SW1(config-if)# description Printer 2nd floor
SW1(config-if)# switchport mode access
SW1(config-if)# switchport access vlan 30
SW1(config-if)# switchport nonegotiate
SW1(config-if)# spanning-tree portfast
SW1(config-if)# spanning-tree bpduguard enable
SW1(config-if)# no shutdown
```

`switchport mode access` keeps the port an access port (no DTP trunk), `switchport nonegotiate` stops DTP frames, `spanning-tree portfast` forwards at link up so DHCP and PXE do not time out, and `spanning-tree bpduguard enable` err-disables the port if a switch plugged into it sends a BPDU.

Group IoT appliances in their own VLAN and subnet so that ACLs and firewall policies treat them apart from desktops. A camera with a heater or a pan-tilt motor may need PoE+ or more.

Verify the result:

```text
SW1# show interfaces GigabitEthernet1/0/12 switchport
Name: Gi1/0/12
Switchport: Enabled
Administrative Mode: static access
Operational Mode: static access
Negotiation of Trunking: Off
Access Mode VLAN: 30 (IOT)
Voice VLAN: none
```

> **Exam trap.** `switchport access vlan 30` on a port still in `dynamic auto` mode leaves it able to become a trunk if the other side asks: set `switchport mode access` explicitly.

<!-- section: poe | objectives: 2.2.1, 2.2.2, 2.2.3 -->
## Power over Ethernet

The switch is the power sourcing equipment (PSE); the phone, AP or camera is the powered device (PD). The switch detects the PD, reads its power class and allocates power from its PoE budget.

| Standard | Name | Max power per port | IEEE classes |
| --- | --- | --- | --- |
| IEEE 802.3af | PoE | 15.4 W | 0–3 (class 1 = 4 W, class 2 = 7 W, classes 0 and 3 = 15.4 W) |
| IEEE 802.3at | PoE+ | 30 W | 4 |
| IEEE 802.3bt Type 3 | 4-pair PoE (Cisco UPOE) | 60 W | 5–6 (45 W, 60 W) |
| IEEE 802.3bt Type 4 | 4-pair PoE (Cisco UPOE+) | 90 W | 7–8 (75 W, 90 W) |

Class 0, 3 and 4 devices first get 15.4 W; a device then refines its need through CDP or LLDP power negotiation (up to 30 W for PoE+).

The interface command is `power inline {auto [max max-wattage] | never | static [max max-wattage]}`:

| Mode | Behaviour | Use it when |
| --- | --- | --- |
| `auto` (default) | Detects a PD and allocates power if the budget allows; `max` caps the port (milliwatts) | Normal case |
| `static` | Reserves power even when nothing is connected; served before `auto` ports | A critical device must always get power |
| `never` | No detection, no power | A port that must never power anything |

```text
SW1(config)# interface GigabitEthernet1/0/20
SW1(config-if)# power inline static max 30000
SW1(config-if)# power inline police
SW1(config-if)# end
SW1# show power inline GigabitEthernet1/0/20
```

`power inline police` (disabled by default) acts when a device draws more than its allocation: by default it shuts the port down and error-disables it; `action log` only logs and keeps powering the device.

`show power inline` lists, per port, the admin mode (`auto`, `static`, `off`), the operational state (`on` or `off`), the power, the device and its class. Diagnosis:

| Symptom | Likely cause |
| --- | --- |
| Port `off` while a PD is connected | `power inline never`, or the device is on an AC adapter |
| Device detected but not powered | The switch's PoE budget is exhausted (power denied), or the device's class exceeds the port's `max` |
| AP boots but disables radios or runs in reduced mode | The port delivers less power than the AP model needs (for example PoE instead of PoE+) |

> **Exam trap.** `power inline never` disables detection too: a Cisco phone connected to such a port does not power up. And `static max` lower than the device's IEEE class means the device gets no power at all, not "less power".

<!-- section: voice-vlan | objectives: 2.2.3 -->
## IP phones and the voice VLAN

The PC plugs into the phone's PC port; the phone sends the PC's frames untagged and its own voice frames tagged with the voice VLAN. The switch port stays an **access port** with two VLANs:

```text
SW1(config)# interface GigabitEthernet1/0/5
SW1(config-if)# switchport mode access
SW1(config-if)# switchport access vlan 10
SW1(config-if)# switchport voice vlan 20
SW1(config-if)# spanning-tree portfast
SW1(config-if)# spanning-tree bpduguard enable
```

| `switchport voice vlan` option | Phone behaviour |
| --- | --- |
| `vlan-id` (for example `20`) | Voice frames tagged with VLAN 20, with 802.1p priority |
| `dot1p` | Voice frames tagged with VLAN 0 (priority tag only), so voice travels in the access (native) VLAN with priority 5 |
| `untagged` | Phone sends voice untagged, in the access VLAN |
| `none` | The phone uses its own configuration and sends untagged voice traffic |

The switch tells the phone which voice VLAN to use through **CDP** (so CDP must stay enabled on the port) or through the **LLDP-MED** network-policy TLV for phones that use LLDP. The phone then takes its IP address by DHCP in VLAN 20, while the PC uses VLAN 10.

Check with `show interfaces GigabitEthernet1/0/5 switchport` (`Voice VLAN: 20`) and `show cdp neighbors` (capability `P`).

> **Exam trap.** The voice VLAN is configured on an **access** port, not a trunk: IOS XE does not support it on trunk ports. And `no cdp enable` on a port with a Cisco phone breaks the voice VLAN assignment if the phone does not use LLDP-MED.

<!-- section: access-points | objectives: 2.2.2 -->
## Wireless access points

The AP's port depends on where client traffic is switched:

| AP deployment | Where client frames are switched | Switch port |
| --- | --- | --- |
| Controller-based AP, central switching (local mode with a Catalyst 9800 controller) | At the controller: client frames travel inside the CAPWAP tunnel | Access port in the AP's VLAN, PoE |
| Controller-based AP with local switching (FlexConnect) | At the AP: each WLAN is mapped to a VLAN on the AP | Trunk, native VLAN = AP management VLAN, allowed VLANs = AP VLAN + client VLANs |
| Standalone (autonomous or cloud-managed) AP | At the AP, each SSID mapped to a VLAN | Trunk, native VLAN = AP management VLAN, allowed VLANs pruned |

```text
SW1(config)# interface GigabitEthernet1/0/40
SW1(config-if)# description AP-Lobby FlexConnect
SW1(config-if)# switchport mode trunk
SW1(config-if)# switchport trunk native vlan 50
SW1(config-if)# switchport trunk allowed vlan 50,110,120
SW1(config-if)# spanning-tree portfast trunk
SW1(config-if)# power inline auto
```

The AP sends its management traffic untagged, so the trunk's **native VLAN** is the AP's management VLAN, whose DHCP scope gives it an address (and, for a controller-based AP, a way to find the controller). Unused client VLANs are pruned. Cisco's Catalyst 9800 best practices recommend PortFast on AP ports.

> **Exam trap.** A FlexConnect AP on an access port can locally switch only WLANs mapped to its native (management) VLAN; a WLAN mapped to any other VLAN needs a trunk that carries that VLAN. A local-mode AP needs no client VLANs on its port: its clients exit at the controller, whose uplink is the trunk that must carry them.

<!-- section: virtualized-hosts | objectives: 2.2.4 -->
## Virtualized hosts

A hypervisor's virtual switch tags each VM's frames with its VLAN (port group), so the port facing the host is a **trunk** limited to the VMs' VLANs:

```text
SW1(config)# interface range GigabitEthernet1/0/1 - 2
SW1(config-if-range)# switchport mode trunk
SW1(config-if-range)# switchport trunk allowed vlan 100,110,120
SW1(config-if-range)# switchport nonegotiate
SW1(config-if-range)# spanning-tree portfast trunk
SW1(config-if-range)# channel-group 1 mode active
```

- `spanning-tree portfast trunk`: the host is an end station on a trunk; plain `spanning-tree portfast` applies to access ports only.
- The port learns one MAC address per vNIC; a port-security maximum sized for one host would err-disable it.
- The allowed VLANs and the port groups' VLAN IDs must match: a VM in a VLAN not allowed on the trunk is isolated.

**NIC teaming and LACP.** A host with two uplinks uses either independent teaming (active/standby or load sharing: two separate trunks, no `channel-group`) or a link aggregation team, bundled with LACP. LACP needs at least one `active` side (`passive` with `passive` never bundles), and `on` sends no LACP, so an LACP host finds no partner. In `show etherchannel summary`, `Po1(SU)` with members `(P)` is bundled; `(I)` is stand-alone (no LACP partner), `(s)` suspended.

> **Exam trap.** Configuring a `channel-group` on the switch while the host teams its NICs independently creates a mismatch: LACP finds no partner and the members stay stand-alone or suspended. Match the teaming mode first, then bundle.

<!-- section: network-appliances | objectives: 2.2.5 -->
## Network appliances

Firewalls, load balancers and wireless controllers carry several VLANs and need more than one link: the switch side is a trunk, often an LACP port channel.

```text
SW1(config)# interface range TenGigabitEthernet1/1/1 - 2
SW1(config-if-range)# switchport mode trunk
SW1(config-if-range)# switchport trunk allowed vlan 10,20,50,999
SW1(config-if-range)# switchport trunk native vlan 999
SW1(config-if-range)# channel-group 2 mode active
SW1(config-if-range)# exit
SW1(config)# interface Port-channel2
SW1(config-if)# description WLC1 uplink
```

Settings to align with the appliance:

| Item | Rule |
| --- | --- |
| Allowed VLANs | Only the VLANs the appliance uses (firewall subinterfaces, client VLANs of a Catalyst 9800 controller) |
| Native VLAN | The same on both sides; an unused VLAN if the appliance tags everything |
| Port channel | LACP on both sides; same speed, duplex, mode and VLANs on every member |
| Spanning tree | PortFast trunk only for an appliance that does not bridge between its ports; a bridging appliance (a transparent firewall) can forward BPDUs, and BPDU guard would err-disable the port |

> **Exam tip.** Configure member settings in an `interface range` before `channel-group`, or on the `Port-channel` interface afterwards: a member whose settings differ is suspended, not bundled.

<!-- section: key-points -->
## Key points

- One VLAN → access port (`switchport mode access`, `switchport access vlan`); several VLANs → trunk with pruned `allowed vlan`.
- Host ports: PortFast and BPDU guard; host trunks (hypervisors, APs with local switching): `spanning-tree portfast trunk`.
- PoE: 802.3af 15.4 W, 802.3at (PoE+) 30 W, 802.3bt 60 W / 90 W at the PSE; `power inline auto` is the default, `static` reserves, `never` disables detection; `show power inline`.
- IP phone: access port + `switchport voice vlan`, voice VLAN learned through CDP or LLDP-MED; not on trunks.
- Local-mode (central switching) AP → access port; FlexConnect or standalone AP → trunk with native VLAN = AP management VLAN.
- LACP: at least one side `active`; `on` never talks to LACP; members must match.
