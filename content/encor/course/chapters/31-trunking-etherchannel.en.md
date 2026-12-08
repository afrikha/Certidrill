ENCOR assumes you can build a trunk or a bundle. It gives a link that should carry several VLANs or aggregate several ports, a configuration on each side and a `show` output, then asks why the trunk did not form, why a VLAN is missing, why a member is suspended or which change fixes it. This chapter covers DTP-negotiated and static 802.1Q trunks, then LACP, PAgP and static (`on`) EtherChannels, on Catalyst 9000 switches running IOS XE.

<!-- section: trunk-negotiation | objectives: 3.1.1 -->
## Static and dynamic trunks: how DTP decides

A Catalyst 9000 switch port is a Layer 2 port in `dynamic auto` mode by default. Catalyst 9000 switches tag only with 802.1Q, so there is no encapsulation to negotiate: the only question is whether the link becomes a trunk. **Static** trunking means `switchport mode trunk` (or `access`) is configured; **dynamic** trunking means DTP (Dynamic Trunking Protocol, Cisco proprietary) negotiates it.

| Mode | Command | Behaviour |
| --- | --- | --- |
| Access | `switchport mode access` | Never trunks, whatever the neighbor asks |
| Dynamic auto (default) | `switchport mode dynamic auto` | Trunks only if the neighbor is `trunk` or `dynamic desirable` |
| Dynamic desirable | `switchport mode dynamic desirable` | Actively asks to trunk; trunks with `trunk`, `desirable` or `auto` |
| Trunk | `switchport mode trunk` | Always trunks; still sends DTP frames |
| Nonegotiate | `switchport nonegotiate` | Stops DTP frames; allowed only with mode `access` or `trunk` |

| Local \ remote | `access` | `dynamic auto` | `dynamic desirable` | `trunk` |
| --- | --- | --- | --- | --- |
| `dynamic auto` | Access | **Access** | Trunk | Trunk |
| `dynamic desirable` | Access | Trunk | Trunk | Trunk |
| `trunk` | Mismatch | Trunk | Trunk | Trunk |
| `trunk` + `nonegotiate` | Mismatch | **Access on the remote side** | **Access on the remote side** | Trunk |

Two rules explain most negotiation failures:

- **Nobody initiates.** `dynamic auto` on both ends stays access. `switchport nonegotiate` on one end silences DTP, so a `dynamic` neighbor never hears a request and stays access while the local side trunks.
- **VTP domain.** Cisco's VLAN guide states that autonegotiated trunking requires both interfaces to be in the same VTP domain. Two switches with different VTP domain names, both left in a dynamic mode, do not negotiate a trunk; a static `switchport mode trunk` on both ends is not affected.

The recommended design is static: `switchport mode trunk` and `switchport nonegotiate` on both ends of every switch-to-switch trunk, and `switchport mode access` on every host port, so that no port can be talked into trunking.

```text
SW1(config)# interface TenGigabitEthernet1/1/1
SW1(config-if)# switchport mode trunk
SW1(config-if)# switchport nonegotiate
SW1(config-if)# switchport trunk native vlan 999
SW1(config-if)# switchport trunk allowed vlan 10,20,30,999
```

> **Exam trap.** `switchport nonegotiate` is a "static only" command. On the side facing a switch left at its default (`dynamic auto`), it guarantees that the link does **not** become a trunk: the local side trunks, the remote side stays an access port, and VLANs other than the remote access VLAN break.

<!-- section: trunk-troubleshooting | objectives: 3.1.1 -->
## Troubleshooting 802.1Q trunks

`show interfaces trunk` lists only ports that are trunking; a port missing from it is not a trunk.

```text
SW1# show interfaces trunk
Port        Mode             Encapsulation  Status        Native vlan
Te1/1/1     on               802.1q         trunking      999

Port        Vlans allowed on trunk
Te1/1/1     10,20,30,999

Port        Vlans allowed and active in management domain
Te1/1/1     10,20,999

Port        Vlans in spanning tree forwarding state and not pruned
Te1/1/1     10,20,999
```

Read the four blocks in order: the trunk is up (`trunking`, native VLAN 999); VLAN 30 is allowed but missing from "allowed and active", so **VLAN 30 does not exist on SW1** (create it with `vlan 30`). A VLAN that is active but missing from the last block is blocked by spanning tree on that port or pruned.

For a port that should be a trunk but is not, `show interfaces switchport` compares the configured and the negotiated result:

```text
SW2# show interfaces TenGigabitEthernet1/1/1 switchport
Name: Te1/1/1
Switchport: Enabled
Administrative Mode: dynamic auto
Operational Mode: static access
Negotiation of Trunking: On
Access Mode VLAN: 1 (default)
```

SW2 is still at the default `dynamic auto` and operates as an access port in VLAN 1: its neighbor is `dynamic auto` too, or sends no DTP (`nonegotiate`), or belongs to another VTP domain.

| Symptom | Cause | Fix |
| --- | --- | --- |
| Port absent from `show interfaces trunk`, operational mode `static access` | Both ends `dynamic auto`, or one end `nonegotiate` facing a dynamic port, or different VTP domains with dynamic modes | `switchport mode trunk` on both ends |
| VLAN in "allowed" but not in "allowed and active" | VLAN not created on this switch | `vlan 30` |
| VLAN missing from "allowed" | Excluded from the allowed list, often by a list replaced instead of extended | `switchport trunk allowed vlan add 30` |
| VLAN active but missing from the last block | Spanning tree blocks it on this port, or VTP pruning | Check `show spanning-tree vlan 30` |
| Trunk up, but the two native VLANs fail; with Rapid PVST+ the port is PVID-inconsistent | Different native VLANs on each end | Same `switchport trunk native vlan` on both ends |
| Several members of a trunk EtherChannel do not bundle | Allowed VLANs or native VLAN differ between members | Configure the `Port-channel` interface, not individual members |

Native VLAN details that the exam likes:

- Frames in the native VLAN cross the trunk **untagged**; the default native VLAN is VLAN 1. A native VLAN mismatch does not bring the trunk down, and Cisco warns that spanning-tree loops might result. With PVST+ or Rapid PVST+, a BPDU received in a different VLAN than the one it was sent in puts the port in the **PVID-inconsistent** state, and both VLANs are blocked on that port.
- Removing VLAN 1 from the allowed list stops user traffic in VLAN 1 only: CDP, DTP, VTP, PAgP and LACP still use VLAN 1 on the trunk.
- `switchport trunk allowed vlan 30` **replaces** the list; `add`, `remove`, `except`, `all` and `none` edit it. The pruning-eligible list (`switchport trunk pruning vlan`) matters only when VTP pruning is enabled, and covers VLANs 2 to 1001.

> **Exam tip.** In a trunk exhibit, compare the four blocks of `show interfaces trunk` from top to bottom. The first block where a VLAN disappears names the cause: not allowed, not created, or blocked by spanning tree.

<!-- section: etherchannel-negotiation | objectives: 3.1.2 -->
## Static and dynamic EtherChannels: LACP, PAgP and on

A **static** EtherChannel uses mode `on`: no protocol, the ports bundle as soon as they are compatible. A **dynamic** EtherChannel negotiates with **LACP** (IEEE 802.1AX, open standard) or **PAgP** (Cisco proprietary). The mode is set on each member with `channel-group N mode`, which also creates `interface Port-channelN`.

| Mode | Protocol | Bundles with |
| --- | --- | --- |
| `active` | LACP | `active`, `passive` |
| `passive` | LACP | `active` only |
| `desirable` | PAgP | `desirable`, `auto` |
| `auto` | PAgP | `desirable` only |
| `on` | None | `on` only |

- LACP and PAgP do not talk to each other, and neither talks to `on`: `active` facing `desirable`, or `active` facing `on`, never bundles. PAgP and LACP cannot be mixed in one channel group.
- PAgP modes accept `non-silent` (`mode desirable non-silent`); without it, silent operation is assumed.

LACP settings and their defaults on Catalyst 9000 (Layer 2 configuration guide):

| Setting | Command | Default and range |
| --- | --- | --- |
| System priority | `lacp system-priority` (global) | 32768 (1–65535) |
| Port priority | `lacp port-priority` (interface) | 32768 (1–65535) |
| LACPDU rate | `lacp rate {normal \| fast}` (interface) | `normal` (30-second timing); `fast` sets 1 second |
| Maximum active members | `lacp max-bundle` (port channel) | 1–8; extra compatible ports become hot-standby |
| Minimum members for the channel to stay up | `port-channel min-links` (port channel) | 2–8 |
| PAgP port priority | `pagp port-priority` (interface) | 128 (0–255) |

An LACP channel on Catalyst 9000 takes up to 16 ports: up to 8 bundled, the others in hot-standby. Traffic is spread by a hash, set globally with `port-channel load-balance` (default `src-mac`; options such as `src-dst-ip`, `src-dst-mac`, `src-dst-mixed-ip-port`); one flow always uses one member. Check the method with `show etherchannel load-balance`.

```text
SW1(config)# interface range TenGigabitEthernet1/1/1 - 2
SW1(config-if-range)# switchport mode trunk
SW1(config-if-range)# switchport nonegotiate
SW1(config-if-range)# channel-group 1 mode active
SW1(config-if-range)# lacp rate fast
SW1(config-if-range)# exit
SW1(config)# interface Port-channel1
SW1(config-if)# switchport trunk allowed vlan 10,20,30,999
SW1(config-if)# port-channel min-links 2
```

> **Exam trap.** "Use an industry standard" means LACP. "Negotiate, and let the neighbor start the negotiation" means `passive` (or `auto` for PAgP) on one side and `active` (`desirable`) on the other. `passive` + `passive` and `auto` + `auto` never form a channel.

<!-- section: etherchannel-troubleshooting | objectives: 3.1.2 -->
## Troubleshooting EtherChannels

A port joins a bundle only if it matches the others. Cisco's list: same speed and duplex, same access VLAN or trunking status, same native VLAN and allowed VLAN range, port enabled, one channel group per port, one protocol per group. Different spanning-tree port costs do **not** prevent bundling. A port whose mode or VLANs differ is **suspended**, even in mode `on`.

```text
SW1# show etherchannel summary
Flags:  D - down        P - bundled in port-channel
        I - stand-alone s - suspended
        H - Hot-standby (LACP only)
        R - Layer3      S - Layer2
        U - in use
Group  Port-channel  Protocol    Ports
------+-------------+-----------+-----------------------------------------
1      Po1(SU)         LACP      Te1/1/1(P)   Te1/1/2(P)
2      Po2(SU)         LACP      Gi1/0/47(P)  Gi1/0/48(s)
3      Po3(SD)         LACP      Gi1/0/45(s)  Gi1/0/46(s)
```

| Flag on a member | Meaning | Typical cause |
| --- | --- | --- |
| `P` | Bundled | Normal |
| `s` | Suspended | Settings differ from the other members (VLANs, trunk mode, speed), or no LACP response from the neighbor |
| `I` | Stand-alone | The port is not bundled and works as an individual port (BPDUs and data); for LACP, only once standalone mode is enabled with `no port-channel standalone-disable` |
| `H` | Hot-standby | More compatible ports than `lacp max-bundle` |
| `D` | Down | Physical link down |

Po2: Gi1/0/48 carries different settings (for example a different allowed VLAN list configured directly on the member). Po3: no partner answers LACP. The Catalyst 9300 guide says that LACP standalone mode is disabled by default and that ports receiving no response from an LACP peer are moved to the suspended state; `no port-channel standalone-disable` on the port channel lets them run as stand-alone (`I`) ports instead. `show lacp neighbor` (or `show pagp neighbor`) shows whether a partner is seen; `show lacp internal` shows each member's state (`bndl`, `hot-sby`), its mode (active or passive) and its LACPDU rate (slow or fast).

**Mode `on` facing a negotiating side** does not bundle and can create a loop: the `on` side forwards on one logical link while the other side treats the ports separately. **EtherChannel guard** detects this:

```text
SW1(config)# spanning-tree etherchannel guard misconfig
```

When it detects the misconfiguration, it error-disables the interfaces. Find them with `show interfaces status err-disabled`; after fixing the configuration, `shutdown` then `no shutdown` the port-channel interface.

| Requirement or symptom | Answer |
| --- | --- |
| Channel to a non-Cisco switch or server | LACP (`active`), not PAgP |
| Bundle must fail as a whole when only one of four links survives | `port-channel min-links 2` (or more) on the port channel |
| Faster detection of a failed member through the protocol | `lacp rate fast` on the members |
| Only four of six compatible links may carry traffic | `lacp max-bundle 4`; the other two become hot-standby |
| One member `s` after a VLAN change on that member only | Configure VLANs on `interface Port-channel`, then align the member |
| All LACP members `s`, `show lacp neighbor` empty | Partner missing or incompatible mode (`passive`/`passive`, LACP versus PAgP or `on`) |
| Bundle up but one flow never exceeds one link's speed | Expected: per-flow hashing |

> **Exam trap.** On a Catalyst 9000 LACP channel, `s` has two causes: a local compatibility problem among members, or no LACP partner (standalone mode is disabled by default). `show lacp neighbor` tells them apart: a partner listed points to member settings (VLANs, mode, speed), no partner points to the protocol and mode combination on the neighbor.

<!-- section: key-points -->
## Key points

- Default DTP mode `dynamic auto`: auto + auto stays access; `nonegotiate` (only with `access` or `trunk`) silences DTP, so a dynamic neighbor stays access.
- Dynamic trunking requires the same VTP domain; static trunks do not.
- `show interfaces trunk`: allowed, allowed and active (VLAN exists), forwarding and not pruned (spanning tree). `show interfaces switchport`: administrative versus operational mode.
- Native VLAN default 1, untagged, must match; a mismatch keeps the trunk up, and with Rapid PVST+ the port becomes PVID-inconsistent and both VLANs are blocked on it. Control protocols still use VLAN 1.
- LACP `active`/`passive`, PAgP `desirable`/`auto`, `on` with `on` only; no mixing.
- LACP defaults: priorities 32768, rate normal (30 s); `max-bundle` 1–8, `min-links` 2–8; load balancing default `src-mac`.
- Members must match speed, duplex, VLANs, native VLAN and trunk mode; mismatch = `s`; no LACP partner = `s` too (standalone mode disabled by default), `I` only with `no port-channel standalone-disable`.
- `spanning-tree etherchannel guard misconfig` err-disables ports when one side is `on` and the other is not.
