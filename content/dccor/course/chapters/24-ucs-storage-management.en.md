DCCOR objective 2.2.4 covers the SAN side of a UCS domain as UCS Manager configures it: how the fabric interconnects connect to the Fibre Channel fabric, named VSANs, zoning, WWN pools, SAN policies and vHBA templates. The Fibre Channel protocol itself (FLOGI, FCID, zoning on MDS, NPV and NPIV) is taught in chapters 31 and 32; this chapter is about the UCS Manager objects and the decisions behind them. Exam items ask which Fibre Channel switching mode a design needs, why a VSAN stays down, which WWN range or pool type is valid, or what happens to vHBAs when a template or pin group changes. Facts follow the Cisco UCS Manager 4.3 Storage Management Guide (GUI and CLI). Topic 2.2 names the blade chassis; B-Series blades and the 5108 chassis are end of sale since 2025-12-31, and new blade deployments use the X-Series (chapter 26).

<!-- section: fc-switching-mode-uplinks | objectives: 2.2.4 -->
## Fibre Channel switching mode and SAN uplinks

The **Fibre Channel switching mode** is set per fabric interconnect, independently of the Ethernet mode (Equipment > Fabric Interconnects > *FI* > General > Set Fibre Channel Switching Mode / Set Fibre Channel End-Host Mode):

| | End-host mode (default) | Switch mode |
| --- | --- | --- |
| What it is | N Port Virtualization (NPV): the fabric interconnect presents the vHBAs to the SAN as N ports on its uplinks | The fabric interconnect is a Fibre Channel switch |
| Upstream | An NPIV-enabled switch (MDS or Nexus) | Storage arrays connected directly to the fabric interconnects, with or without an upstream MDS |
| Pinning | vHBAs pinned dynamically or through SAN pin groups | SAN pin groups ignored |
| UCS Manager-based zoning | Not possible | Possible (local zoning) |

Changing the Fibre Channel switching mode restarts the fabric interconnects (the guide warns of system-wide downtime of about 10 to 15 minutes): do it before servers go into production. In end-host mode, loops are avoided because uplink ports do not receive traffic from one another.

**Ports.** Unified ports carry Ethernet or Fibre Channel depending on their **port mode**, set in UCS Manager (the fabric interconnect does not discover it). Changing the port mode deletes the port configuration, including VLAN and VSAN membership, and reboots the fabric interconnect. In Fibre Channel mode a port is a **Fibre Channel uplink port** (the default type), a **Fibre Channel port channel member**, a **Fibre Channel storage port** (array connected directly, switch mode) or a SPAN source.

**Design rules from the guide.** SAN uplinks do **not** support vPC as LAN uplinks do: redundancy of storage resources is handled by the storage itself, and link redundancy by SAN port channels or trunking. Storage connected through northbound MDS or Nexus switches is the recommended design; direct attachment to the fabric interconnects suits small implementations. With 6300, 6400 and 6500 fabric interconnects, a domain supports up to **four Fibre Channel port channels** of up to **16 uplink ports** each (two port channels of up to four ports with the 9108 100G of UCS X-Series Direct). Fibre Channel port channels are not compatible with non-Cisco switches, and the upstream NPIV switch must use channel mode active:

```text
MDS1(config)# interface port-channel 114
MDS1(config-if)# channel mode active
```

> **Exam trap.** End-host mode is NPV, so the upstream MDS must have NPIV enabled (chapter 32). A design that connects an array directly to the fabric interconnects and expects UCS Manager to zone it needs Fibre Channel **switch** mode.

<!-- section: named-vsans | objectives: 2.2.4 -->
## Named VSANs and Fibre Channel uplink trunking

A **named VSAN** (SAN > SAN Cloud > VSANs) gives a name to a VSAN ID, as a named VLAN does on the LAN side: service profiles reference the name, and changing the ID updates every server. A VSAN is created **common/global** (Fibre Channel uplinks of both fabric interconnects) or for **one fabric**. Cisco's IMM quick start guide states the usual best practice: a different VSAN ID on each fabric (for example VSAN 10 on A, VSAN 20 on B).

Every named VSAN also needs an **FCoE VLAN ID**, the VLAN used to transport the VSAN and its Fibre Channel packets inside the domain. That ID must not be used by any LAN VLAN: an overlap is a critical fault that drops Ethernet traffic on the VLAN.

```text
UCS-A# scope fc-uplink
UCS-A /fc-uplink # scope fabric a
UCS-A /fc-uplink/fabric # create vsan VSAN-A 10 3010
UCS-A /fc-uplink/fabric/vsan* # commit-buffer
```

The arguments of `create vsan` are the name, the VSAN ID and the FCoE VLAN ID.

| VSAN ID rule | Effect |
| --- | --- |
| 4079 | Reserved in both modes; UCS Manager marks the VSAN with an error and raises a fault |
| 3040 to 4078 in Fibre Channel switch mode | Not operational; also cannot be created on an upstream MDS (port VSAN mismatch) |
| 3840 to 4079 in end-host mode, when the domain uses Fibre Channel trunking or SAN port channels | Not operational; UCS Manager raises a fault and moves the VSANs and their vHBAs to the default VSAN |

**Fibre Channel uplink trunking** is enabled per fabric interconnect (`set uplink-trunking enabled` under `scope fc-uplink`, `scope fabric a`). With trunking on, all named VSANs of the domain are allowed on all Fibre Channel uplinks of that fabric interconnect.

> **Exam trap.** A VSAN that works until someone enables SAN port channels, then drops into the default VSAN with its vHBAs, has an ID in 3840 to 4079 on an end-host-mode domain. Disabling trunking and deleting the port channels makes it operational again; renumbering avoids the problem.

<!-- section: ucs-fc-zoning | objectives: 2.2.4 -->
## Fibre Channel zoning: UCS Manager-based or switch-based

Zoning decides which initiators (vHBA WWPNs) and targets (array port WWPNs) may talk inside a VSAN. A UCS domain uses **one** of two models, never both:

| | Switch-based zoning | UCS Manager-based zoning (local zoning) |
| --- | --- | --- |
| Where zones are configured | Upstream MDS or Nexus switch; the domain inherits them | UCS Manager creates and activates them |
| Visible in UCS Manager | No | Yes |
| Requirements | Zoning disabled on the VSAN in UCS Manager | Fibre Channel **switch mode**, storage directly attached to the fabric interconnects, Fibre Channel uplinks disabled |
| VSAN setting | `set fc-zoning disabled` | `set fc-zoning enabled` on each zoned VSAN |

Zoning is enabled per VSAN, never for a whole fabric. For UCS Manager-based zoning, the service profile (or its template) gets **vHBA initiator groups**: each group lists vHBAs, names a **Fibre Channel storage connection policy** (the VSAN and the WWPNs of the target ports on the array) and selects the zoning type:

- **Single initiator single target**: one zone per vHBA and storage port pair, two members per zone. Cisco recommends it unless the number of zones would exceed the maximum (a physical fabric supports 8,000 zones).
- **Single initiator multiple targets**: one zone per vHBA, for large domains that would exceed the maximum.

UCS Manager builds one zone set per zoning-enabled VSAN from those pairs and activates it automatically. The high-level order: disconnect the fabric interconnects from external Fibre Channel switches; if zones learned from the old upstream switch remain, run `clear-unmanaged-fc-zones-all` in VSAN mode on each affected VSAN (CLI only; this is the form of the guide's procedure steps and examples, while one prose sentence writes it without the s); set both fabric interconnects to Fibre Channel switch mode; configure the Fibre Channel storage ports; create the VSANs with zoning enabled; create storage connection policies; add initiator groups to the service profiles.

> **Exam trap.** With switch-based zoning, UCS Manager neither shows nor edits zones: the domain inherits them from the upstream switch, and you zone the vHBA WWPNs there. UCS Manager-based zoning is impossible on a VSAN that also communicates with a VSAN on an upstream switch through Fibre Channel uplinks.

<!-- section: wwn-pools | objectives: 2.2.4 -->
## WWNN, WWPN and WWxN pools

WWN pools (SAN > Pools > *organization*) give vHBAs portable identities, so a service profile keeps the WWPNs that the array's LUN masking and the SAN zoning expect when it moves to another blade.

| Pool | Contains | Used by |
| --- | --- | --- |
| WWNN pool | Node names only | The server (one WWNN per service profile) |
| WWPN pool | Port names only | Each vHBA (one WWPN per vHBA) |
| WWxN pool | Node and port names | Either: shown under WWNN Assignment, or **Derived** under WWPN Assignment; size a multiple of ports-per-node + 1 (7 ports per node: multiple of 8) |

| Rule | Value |
| --- | --- |
| Valid ranges | 20:00:00:00:00:00:00:00 to 20:FF:00:FF:FF:FF:FF:FF, or 50:00:00:00:00:00:00:00 to 5F:FF:00:FF:FF:FF:FF:FF; all other ranges are reserved |
| Recommended prefix | 20:00:00:25:B5:XX:XX:XX |
| Block size | 1 to 1,000 WWNs |
| Assignment order | Default (random) or Sequential (lowest available) |
| Restriction | No WWPN that would translate to a multicast source MAC address |

```text
UCS-A# scope org /
UCS-A /org # create wwn-pool WWPN-A port-wwn-assignment
UCS-A /org/wwn-pool* # set assignmentorder sequential
UCS-A /org/wwn-pool* # create block 20:00:00:25:B5:0A:00:00 20:00:00:25:B5:0A:00:FF
UCS-A /org/wwn-pool/block* # commit-buffer
```

The keyword after the pool name sets its type: `node-wwn-assignment` (WWNN), `port-wwn-assignment` (WWPN) or `node-and-port-wwn-assignment` (WWxN, with `set max-ports-per-node`). As for MAC pools, Cisco recommends fabric-specific WWPN pools and embedded domain IDs, and deleting a pool does not take back WWNs already assigned.

<!-- section: vhba-templates-san-policies | objectives: 2.2.4 -->
## vHBA templates, SAN connectivity policies and SAN pin groups

A **vHBA template** (SAN > Policies > *organization* > vHBA Templates) defines how a vHBA connects to the SAN:

| Field | Meaning |
| --- | --- |
| Fabric ID | A or B; unlike the vNIC template, no failover option: SAN redundancy is two vHBAs, one per fabric (fc0-A, fc1-B) |
| VSAN | The named VSAN of the vHBA |
| Template Type | **Initial Template** (vHBAs not updated when the template changes) or **Updating Template** (updated) |
| Max Data Field Size | Fibre Channel frame payload, 256 to 2112 bytes, default 2048 |
| WWPN Pool | Source of the vHBA's WWPN |
| QoS Policy | A policy whose priority is fc (the Fibre Channel system class) |
| Pin Group | SAN pin group (end-host mode only) |
| Stats Threshold Policy | Statistics collection thresholds |

```text
UCS-A# scope org /
UCS-A /org # create vhba-templ HBA-A fabric a fc-if VSAN-A
UCS-A /org/vhba-templ* # set wwpn-pool WWPN-A
UCS-A /org/vhba-templ* # set type updating-template
UCS-A /org/vhba-templ* # commit-buffer
```

Binding an existing vHBA to a template reconfigures it to match and, if anything changes, **reboots the server**; a bound vHBA can then be changed only through the template.

A **SAN connectivity policy** packages the server's SAN identity: the **WWNN assignment** (default pool, a named pool or a manual WWNN) and the list of vHBAs with fabric, VSAN, pin group, persistent binding, maximum data field size, adapter policy and QoS policy. As with the LAN connectivity policy, a service profile uses either the policy or local vHBAs: adding the policy erases existing vHBA configuration. A user with `ls-storage` can create SAN connectivity policies; a user with only `ls-compute` can attach them. **Fibre Channel adapter policies** tune queues, interrupt handling and performance on the host side, and the **default vHBA behavior policy** is None or HW Inherit.

**SAN pin groups** (SAN > SAN Cloud > SAN Pin Groups) pin a vHBA's traffic to a Fibre Channel uplink of each fabric. Changing the target of an existing pin group disrupts every vHBA that uses it, because the fabric interconnect logs the vHBAs out and back in to repin them. In Fibre Channel switch mode, pin groups are ignored.

Cisco's suggested configuration sequence for storage, a classic ordering item:

1. Configure and enable server ports, uplink ports and Fibre Channel ports.
2. Create the management IP pool.
3. Create UUID, MAC, WWNN and WWPN pools (fabric-specific MAC and WWPN pools).
4. For SAN boot, create a boot policy per storage array boot target.
5. Create vNIC templates (for example eth0-A, eth1-B) from the MAC pools.
6. Create vHBA templates (fc0-A, fc1-B) from the WWPN pools.
7. Create service profile templates from these pools, policies and templates.
8. Instantiate service profiles and associate them with blades or a server pool.

> **Exam tip.** Identity decides whether a SAN-booted server survives a blade swap. With WWNN and WWPN pools, the WWPNs move with the service profile, so zoning and LUN masking still match on the new blade. A service profile that inherits the server's burned-in identity is tied to that server and cannot be migrated.

<!-- section: key-points -->
## Key points

- Fibre Channel end-host mode (default) is NPV toward an NPIV upstream switch, with pinning; switch mode is needed for directly attached storage and UCS Manager-based zoning, and ignores SAN pin groups. Changing the mode reboots both fabric interconnects.
- SAN uplinks: no vPC; separate fabrics A and B, Fibre Channel port channels (up to 4 per domain, 16 members each on 6300, 6400 and 6500) with channel mode active upstream, and optional uplink trunking per fabric interconnect.
- Named VSANs need an FCoE VLAN ID distinct from all LAN VLANs; 4079 is reserved; avoid 3040-4078 in switch mode and 3840-4079 in end-host mode with trunking or port channels.
- Zoning is either switch-based (zones on MDS, disabled on the VSAN in UCS Manager) or UCS Manager-based (switch mode, no Fibre Channel uplinks, initiator groups and storage connection policies, single initiator single target recommended).
- WWN pools: WWNN, WWPN, WWxN; valid ranges 20:xx and 5x:xx; prefix 20:00:00:25:B5; blocks up to 1,000; Default or Sequential assignment.
- vHBA templates: fabric, VSAN, initial or updating, max data field size 2048 by default, WWPN pool, fc QoS policy, SAN pin group; no fabric failover for vHBAs.
- SAN connectivity policies and local vHBAs are mutually exclusive; binding a vHBA to a template can reboot the server; changing a SAN pin group target makes its vHBAs log in again.
