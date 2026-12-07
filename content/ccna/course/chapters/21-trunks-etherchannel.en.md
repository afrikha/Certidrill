This chapter connects switches to switches and to routers: Layer 2 and Layer 3 physical interfaces, 802.1Q trunks, LACP EtherChannels and switch virtual interfaces (SVIs). Questions give a partial configuration and ask which command completes it or why a link, a bundle or an SVI is down. Examples use Catalyst 9000 switches and ISR/Catalyst 8000 routers running IOS XE.

<!-- section: physical-interfaces | objectives: 2.1.1 -->
## Layer 2 and Layer 3 physical interfaces

On a Catalyst 9000 switch every Ethernet port is a **Layer 2 switch port** by default (`switchport`), in VLAN 1, with DTP mode `dynamic auto`, speed and duplex autonegotiated and Auto-MDIX enabled. A router interface is always Layer 3.

| Interface type | Where | Configuration | Typical use |
| --- | --- | --- | --- |
| Access port | Switch | `switchport mode access`, `switchport access vlan 10` | One VLAN, end hosts |
| Trunk port | Switch | `switchport mode trunk` | Several VLANs, switch-to-switch or switch-to-router |
| Routed port | Layer 3 switch | `no switchport`, then `ip address` | Point-to-point link to a router or another Layer 3 switch |
| Router interface or subinterface | Router | `ip address` (and `encapsulation dot1Q` on a subinterface) | Gateway, WAN, router on a stick |
| SVI | Layer 3 switch | `interface vlan 10`, `ip address` | Gateway of a VLAN (see [SVIs](#svi)) |

A routed port on a Layer 3 switch:

```text
SW1(config)# ip routing
SW1(config)# interface GigabitEthernet1/0/48
SW1(config-if)# description Uplink to R1 Gi0/0/0
SW1(config-if)# no switchport
SW1(config-if)# ip address 10.0.0.1 255.255.255.252
SW1(config-if)# no shutdown
```

`no switchport` resets the interface and removes its Layer 2 settings; a routed port belongs to no VLAN. `ip routing` lets the switch route between routed ports and SVIs.

Common physical settings, applied to one interface or to a range:

```text
SW1(config)# interface range GigabitEthernet1/0/1 - 24
SW1(config-if-range)# speed 1000
SW1(config-if-range)# duplex full
SW1(config-if-range)# description Users floor 2
```

| Mismatch between two ends | Result |
| --- | --- |
| One side `duplex full` fixed, other side auto | The auto side detects the speed but falls back to half duplex: late collisions and CRC errors on the half-duplex side |
| Speed fixed differently on each end | Link down (notconnect) |
| Routed port facing a trunk port | Link up but no forwarding for the VLANs: one side expects IP, the other tagged frames |

> **Exam trap.** When autonegotiation is disabled on only one end, the other end can sense the speed but not the duplex, and it defaults to half duplex. Configure both ends the same, either both auto or both fixed.

<!-- section: trunks | objectives: 2.1.2 -->
## 802.1Q trunks

An **802.1Q** trunk inserts a 4-byte tag carrying the 12-bit VLAN ID (1–4094) into each frame, except for frames of the **native VLAN**, which cross the trunk untagged. Catalyst 9000 switches support only 802.1Q, so no encapsulation command is needed (older switches that also supported ISL required `switchport trunk encapsulation dot1q` first).

```text
SW1(config)# vlan 99
SW1(config-vlan)# name NATIVE-UNUSED
SW1(config-vlan)# exit
SW1(config)# interface GigabitEthernet1/0/49
SW1(config-if)# switchport mode trunk
SW1(config-if)# switchport nonegotiate
SW1(config-if)# switchport trunk native vlan 99
SW1(config-if)# switchport trunk allowed vlan 10,20,99
SW1(config-if)# switchport trunk allowed vlan add 30
```

| Setting | Default | Note |
| --- | --- | --- |
| Native VLAN | VLAN 1 | Must match on both ends |
| Allowed VLANs | 1–4094 | `switchport trunk allowed vlan {vlan-list \| add \| remove \| except \| all \| none}` |
| DTP mode | `dynamic auto` | DTP is Cisco proprietary |

**DTP (Dynamic Trunking Protocol)** decides whether a link becomes a trunk:

| Local \ remote | `access` | `dynamic auto` | `dynamic desirable` | `trunk` |
| --- | --- | --- | --- | --- |
| `dynamic auto` | Access | **Access** | Trunk | Trunk |
| `dynamic desirable` | Access | Trunk | Trunk | Trunk |
| `trunk` | Mismatch (avoid) | Trunk | Trunk | Trunk |

Two switches left at the default `dynamic auto` never form a trunk: neither side initiates. Best practice is a static `switchport mode trunk` with `switchport nonegotiate` (no DTP frames), required toward devices that do not run DTP; the other end must then be configured as a trunk manually.

**Router on a stick**: a router has no switch port, so it terminates the trunk with one subinterface per VLAN. The native VLAN subinterface uses the `native` keyword:

```text
R1(config)# interface GigabitEthernet0/0/1
R1(config-if)# no shutdown
R1(config-if)# interface GigabitEthernet0/0/1.10
R1(config-subif)# encapsulation dot1Q 10
R1(config-subif)# ip address 10.1.10.1 255.255.255.0
R1(config-subif)# interface GigabitEthernet0/0/1.99
R1(config-subif)# encapsulation dot1Q 99 native
R1(config-subif)# ip address 10.1.99.1 255.255.255.0
```

The switch port facing R1 is a trunk carrying VLANs 10 and 99 with native VLAN 99. The subinterface number does not have to match the VLAN ID, but `encapsulation dot1Q` must.

Verification:

```text
SW1# show interfaces trunk
Port        Mode             Encapsulation  Status        Native vlan
Gi1/0/49    on               802.1q         trunking      99

Port        Vlans allowed on trunk
Gi1/0/49    10,20,30,99

Port        Vlans allowed and active in management domain
Gi1/0/49    10,20,30,99

Port        Vlans in spanning tree forwarding state and not pruned
Gi1/0/49    10,20,30,99
```

`show interfaces GigabitEthernet1/0/49 switchport` adds the administrative and operational modes.

| Symptom | Cause |
| --- | --- |
| Hosts in VLAN 30 reach each other on SW1 but not on SW2 | VLAN 30 missing from the allowed list, or not created on SW2 ("allowed and active" column) |
| Every VLAN worked until a VLAN was added; now only the new one passes | `switchport trunk allowed vlan 30` replaced the list; should have been `add 30` |
| CDP native VLAN mismatch messages, traffic leaking between two VLANs | Different native VLANs on each end |
| Link stays access between two new switches | Both ends `dynamic auto` |
| Router subinterfaces cannot ping the switch's management SVI in the native VLAN | Missing `native` keyword on the router, or native VLAN mismatch |

> **Exam trap.** `switchport trunk allowed vlan 30` **replaces** the allowed list; `switchport trunk allowed vlan add 30` appends to it. A question that says "existing VLANs must keep working" wants `add`.

> **Exam tip.** A native VLAN mismatch does not bring the trunk down: untagged frames from VLAN 1 on one side land in VLAN 99 on the other. Look for a trunk that is up with traffic in the wrong VLAN, and spanning-tree inconsistencies.

<!-- section: etherchannel | objectives: 2.1.3 -->
## LACP EtherChannel (port channels)

An EtherChannel bundles parallel links into one logical interface (`Port-channel`): spanning tree sees one link, so all members forward, and the loss of a member does not change the topology. **LACP** (IEEE 802.1AX, originally 802.3ad) is the standard negotiation protocol; PAgP is Cisco proprietary; mode `on` forces a bundle without any negotiation.

| Mode | Protocol | Behaviour |
| --- | --- | --- |
| `active` | LACP | Sends LACP packets, starts negotiation |
| `passive` | LACP | Answers LACP packets only |
| `desirable` | PAgP | Starts PAgP negotiation |
| `auto` | PAgP | Answers PAgP only |
| `on` | None | Bundles unconditionally; the other side must also be `on` |

| Side A \ side B | `active` | `passive` | `on` |
| --- | --- | --- | --- |
| `active` | Bundle | Bundle | No bundle |
| `passive` | Bundle | **No bundle** | No bundle |
| `on` | No bundle | No bundle | Bundle (no checks) |

On Catalyst 9000 switches an LACP channel takes up to 16 ports of the same type: up to 8 active and up to 8 in hot-standby. Members must match in speed and duplex, access VLAN or trunk mode, allowed VLANs and native VLAN; a port belongs to one channel only.

Layer 2 trunk EtherChannel (configure the members; `channel-group` creates the `Port-channel` interface):

```text
SW1(config)# interface range GigabitEthernet1/0/51 - 52
SW1(config-if-range)# switchport mode trunk
SW1(config-if-range)# channel-group 1 mode active
SW1(config-if-range)# exit
SW1(config)# interface Port-channel1
SW1(config-if)# switchport trunk allowed vlan 10,20,99
SW1(config-if)# switchport trunk native vlan 99
```

After bundling, change trunk settings on the `Port-channel` interface; they apply to all members.

Layer 3 EtherChannel (between Layer 3 switches, or to a router): `no switchport` on the members, IP address on the port channel only.

```text
SW1(config)# interface Port-channel2
SW1(config-if)# no switchport
SW1(config-if)# ip address 10.0.0.5 255.255.255.252
SW1(config-if)# interface range TenGigabitEthernet1/1/1 - 2
SW1(config-if-range)# no switchport
SW1(config-if-range)# channel-group 2 mode active
```

Verification with `show etherchannel summary`:

```text
SW1# show etherchannel summary
Flags:  D - down        P - bundled in port-channel
        I - stand-alone s - suspended
        H - Hot-standby (LACP only)
        R - Layer3      S - Layer2
        U - in use
Group  Port-channel  Protocol    Ports
------+-------------+-----------+-----------------------------------------
1      Po1(SU)         LACP      Gi1/0/51(P)  Gi1/0/52(P)
2      Po2(RU)         LACP      Te1/1/1(P)   Te1/1/2(s)
```

Po1 is a Layer 2 channel in use with both members bundled. In Po2 (Layer 3), Te1/1/2 is **suspended** (`s`): its settings differ from the other members. `I` (stand-alone) means no LACP partner (the neighbor is `passive` too, or has no channel), `D` means down. Also useful: `show lacp neighbor`, `show interfaces Port-channel1`.

Traffic is spread per flow: a hash of addresses (optionally ports) picks the member, so one flow never exceeds one member's speed. The global `port-channel load-balance` command sets the hash (`src-dst-ip`, `src-dst-mac` and others; Catalyst 9300 default `src-mac`).

> **Exam trap.** `passive` with `passive` never forms a channel, and neither does LACP facing `on`. At least one LACP side must be `active`. With `on` on both sides, a cabling or configuration error is not detected and can create a loop: prefer LACP.

> **Exam tip.** In a Layer 3 EtherChannel, the IP address goes on `interface Port-channel`, never on the members, and `no switchport` is needed on both the members and the port channel.

<!-- section: svi | objectives: 2.1.4 -->
## Switch virtual interfaces

An **SVI** (`interface vlan N`) is the Layer 3 interface of a VLAN inside a switch: the default gateway of the VLAN's hosts on a Layer 3 switch, or simply the management address of a Layer 2 switch. An SVI for VLAN 1 exists by default and cannot be deleted.

Inter-VLAN routing on a Layer 3 switch:

```text
SW1(config)# ip routing
SW1(config)# vlan 10
SW1(config-vlan)# vlan 20
SW1(config-vlan)# exit
SW1(config)# interface vlan 10
SW1(config-if)# ip address 10.1.10.1 255.255.255.0
SW1(config-if)# no shutdown
SW1(config-if)# interface vlan 20
SW1(config-if)# ip address 10.1.20.1 255.255.255.0
SW1(config-if)# no shutdown
```

A management SVI on a Layer 2 switch also needs `ip default-gateway 10.1.99.1` (used when `ip routing` is off).

An SVI is **up/up** only when all of these are true (autostate):

1. The VLAN exists in the VLAN database and is active (`show vlan brief`).
2. The SVI is not administratively shut down (`no shutdown`).
3. At least one Layer 2 port in that VLAN (an access port of the VLAN, or a trunk allowing it) is up and forwarding in spanning tree.

```text
SW1# show ip interface brief | include Vlan
Vlan1                  unassigned      YES unset  administratively down down
Vlan10                 10.1.10.1       YES manual up                    up
Vlan20                 10.1.20.1       YES manual up                    down
```

Vlan20 is up/down: the VLAN has no active port yet (no host connected, or VLAN 20 not created or not allowed on any trunk). A port can be excluded from this calculation with `switchport autostate exclude`, for example a monitoring port.

| Requirement or symptom | Answer |
| --- | --- |
| Hosts in VLAN 10 and 20 on one Layer 3 switch must communicate | SVIs for both VLANs, `ip routing`, hosts use the SVI address as gateway |
| SVI `administratively down` | `no shutdown` on the SVI |
| SVI `up/down` | VLAN missing or no active port in the VLAN |
| SVIs up, hosts ping their gateway but not the other VLAN | `ip routing` disabled |
| Routing between VLANs without a Layer 3 switch | Router on a stick (trunk and subinterfaces) |

> **Exam trap.** `interface vlan 20` creates the SVI, not the VLAN. Until `vlan 20` exists and a port in it is active, the SVI stays down even with `no shutdown`.

<!-- section: key-points -->
## Key points

- Catalyst 9000 ports are Layer 2 by default; `no switchport` makes a routed port; `ip routing` enables routing between routed ports and SVIs.
- Duplex mismatch: late collisions and CRC errors on the half-duplex side; configure both ends alike.
- 802.1Q trunk: native VLAN untagged (default VLAN 1, must match), allowed list 1–4094 by default, `add` to append VLANs.
- DTP default `dynamic auto`: auto + auto stays access; use `switchport mode trunk` + `switchport nonegotiate`.
- Router on a stick: `encapsulation dot1Q vlan-id` per subinterface, `native` for the native VLAN.
- LACP: `active`/`passive`, at least one `active`; matching speed, duplex, VLANs and trunk settings; up to 8 active plus 8 standby members; `show etherchannel summary` flags P, s, I, D, SU, RU.
- Layer 3 EtherChannel: `no switchport` everywhere, IP on the port channel.
- SVI up/up needs the VLAN, `no shutdown` and an active port in the VLAN.
