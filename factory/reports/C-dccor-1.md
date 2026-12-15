# C-dccor-1 — course chapters 00, 11, 12, 13 (dccor, English only)

Files: `content/dccor/course/chapters/00-getting-started.en.md`, `11-ospf-mp-bgp.en.md`, `12-pim-fhrp.en.md`, `13-vpc-rstp-lacp.en.md`. No `.fr.md` file. Nothing else edited (course.yaml, objectives.yaml and blueprint.yaml untouched).

Checks (2026-12-15): `npx tsx factory/check-cert.ts dccor 00-getting-started 11-ospf-mp-bgp 12-pim-fhrp 13-vpc-rstp-lacp` → "referential OK: dccor v350-601 DCCOR v1.2, 5 domains, 62 objectives / course problems (your chapters): 0". Prose words (code blocks and markup excluded): 00 = 1,520; 11 = 1,902; 12 = 1,847; 13 = 2,174.

Objective coverage: 1.1.1 (four sections of 11), 1.1.2 (two sections of 11), 1.1.3 (three sections of 12), 1.1.4 (two sections of 12), 1.2.1 (six sections of 13). Chapter 00 has no objectives.

## Sources fetched (2026-12-15)

All Nexus 9000 NX-OS 10.6(x) guides on cisco.com:

- Unicast Routing guide, OSPFv2: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m_configuring_ospfv2.html
- Unicast Routing guide, OSPFv3: …/m-n9k-configuring-ospfv3-93x.html (same folder)
- Unicast Routing guide, BGP: …/configuring-bgp.html; HSRP: …/m_configuring_hsrp.html; VRRP: …/m_configuring_vrrp.html; Layer 3 virtualization: …/m_configuring_layer_3_virtualization.html
- Multicast Routing guide, PIM and PIM6: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/multicast/cisco-nexus-9000-series-nx-os-multicast-routing-configuration-guide-106x/m-configuring-pim-and-pimm6.html; overview: …/m-overview.html
- VXLAN guide, underlay: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m_configuring_the_underlay.html; BGP EVPN: …/m_configuring_vxlan_bgp_evpn.html
- Interfaces guide, port channels: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-106x/m_configuring_port_channels_93x.html; vPCs: …/m_configuring_vpcs_9x.html
- Layer 2 Switching guide, Rapid PVST+: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/layer-2-switching/cisco-nexus-9000-series-nx-os-layer-2-switching-configuration-guide-106x/m-configuring-rapid-pvst.html; MST: …/m-configuring-mst.html; STP extensions: …/m-configuring-stp-extensions.html
- Exam facts for 00: `factory/reports/R-cisco-10.md`, `factory/profiles/dccor.md`, `factory/sources/cisco/350-601-v1.2.txt` (no refetch).

The combined NX-OS 10.6 command reference I fetched lacks most OSPF, HSRP and vPC commands, so syntax comes from the configuration guides' procedures and examples.

## Exhibits and their layouts

- `show ip ospf neighbors` (11), `show ip pim rp` and `show ip mroute` (12): layouts from the VXLAN underlay chapter.
- `show bgp l2vpn evpn summary` (11): layout from the VXLAN BGP EVPN chapter; prefix and entry counts are illustrative.
- `show vpc` (13): layout from the vPC example of the PIM chapter (multicast guide), with my domain, port-channel and VLAN numbers.
- No `show port-channel summary`, `show ip pim neighbor` or `show hsrp brief` layout seen on a fetched page: those are described in prose only.

## Doubts and choices

- **Anycast-RP example (12)**: the PIM chapter's example is inconsistent (loopback0 192.0.2.3 called "unique" but used as the RP address; loopback1 192.0.2.31 as the Anycast-RP address). The chapter follows the VXLAN underlay pattern instead (shared loopback1 as RP, one `ip pim anycast-rp` line per member, local one included).
- **`ip pim spt-threshold infinity` with vPC**: the PIM chapter says it is supported for vPC on Cloud Scale switches; the vPC chapter says it is not supported in vPC mode. Not asserted in 12.
- **PIM hello interval (12)**: the guide gives milliseconds (default 30000, range starting at 1000). The trap says 60-second hellos are `ip pim hello-interval 60000`.
- **HSRP default hello and hold timers**: not given in the 10.6 HSRP chapter (only a note on "hold timer expiry (10 seconds)"), so 12 states no default timers.
- **VRRPv3 preemption default and authentication**: not documented in the 10.6 VRRP chapter; the comparison table says only what the guide states.
- **OSPFv3 network-type keyword** printed `point-point`, NSSA keyword printed `type7` in syntax and `type 7` in an example, `area range` option printed `no-advertise`: none of these used in 11.
- **OSPF cost minimum 1**: inferred from the documented range 1–65535.
- **vPC role priority range** printed "1 to 65636" (probably 65535); the chapter gives only the default 32667 (same default as the vPC system priority, whose range is printed 1 to 65535).
- **Port-channel load balancing (13)**: the guide says the Layer 3 default is source and destination IP **and Layer 4 port** (`src-dst ip-l4port`), Layer 2 default src-dst MAC, one method for the whole device. Other writers should not shorten it to "IP only".
- **Delay-restore timers**: the chapter gives no default values in prose; the `show vpc` exhibit shows "timeout = 30s" and "timeout = 10s" as in Cisco's sample, where delay restore was not configured.
- **`no switchport` on the keepalive interface (13)**: Cisco's example goes straight to `vrf member`; I added `no switchport` so the example works whatever the platform's default interface mode. It is a valid NX-OS command but not shown in that example.
- **Keepalive down, peer link up (13)**: the guide says keepalive messages are used only when the peer link fails; the failure table derives "forwarding continues" from that sentence.
- **"RSTP+" in objective 1.2**: treated as Rapid PVST+ (R-cisco-10 note).
- **Confusing-pairs table in 00**: conceptual statements without numbers or defaults; not re-fetched for this task (UCS, ACI, MDS, telemetry and NX-API rows belong to chapters 16, 19, 23, 25, 26, 31, 32, 33, 41, 42). Writers of those chapters should keep the same wording or report a conflict.
- No question files written (the task assigns only chapters).
