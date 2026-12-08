# C-encor-1 — course chapters 00, 11, 12, 13 (encor, English only)

Files: `content/encor/course/chapters/00-getting-started.en.md`, `11-design-high-availability.en.md`, `12-catalyst-sd-wan.en.md`, `13-sd-access.en.md`. No `.fr.md` file. Nothing else edited.

Checks (2026-12-08): `npx tsx factory/check-cert.ts encor 00-getting-started 11-design-high-availability 12-catalyst-sd-wan 13-sd-access` → 0 problems for these chapters; `npm run -s content:validate -- --cert encor --course --chapters …` → 0 problem(s). Prose words (code and markup excluded): 00 = 1,229; 11 = 1,968; 12 = 1,787; 13 = 1,827.

## Sources fetched (2026-12-08)

- Exam facts: `factory/reports/R-cisco-6.md`, `factory/profiles/encor.md`, `factory/sources/cisco/350-401-v1.2.txt` (no refetch).
- Design Zone for Branch/WAN - Cisco Catalyst SD-WAN Design Guide: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html (planes, renames, OMP, TLOC, colors, VPNs, control connections, ports, keys, BFD, app-aware routing, NAT, redundancy, cloud-hosted vs on-premises).
- Cisco IOS XE Catalyst SD-WAN Qualified Command Reference Guide - Troubleshooting Commands: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/iosxe/qualified-cli-command-reference-guide/m-troubleshooting-commands.html (`show sdwan control connections`, `omp peers`, `omp routes`, `omp tlocs`, `bfd sessions`, privileged EXEC).
- Design Zone - Software-Defined Access (SD-Access design guide, Catalyst Center 2.3.7.10, LISP Pub/Sub): https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html
- Design Zone - Campus LAN and Wireless LAN Solution Design Guide: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html (tiers, routed access, simplified distribution, SSO/NSF, StackWise, StackWise Virtual, EtherChannel, ISSU, GIR).
- High Availability Configuration Guide, IOS XE 17.8.x (Catalyst 9400) - Configuring Nonstop Forwarding with Stateful Switchover: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9400/software/release/17-8/configuration_guide/ha/b_178_ha_9400_cg/nonstop_forwarding_with_stateful_switchover.html (`redundancy` / `mode sso`, `show redundancy states` output layout used for the exhibit, restrictions).
- IP Routing Configuration Guide, IOS XE 17.9.x (Catalyst 9500) - Configuring OSPF: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-9/configuration_guide/rtng/b_179_rtng_9500_cg/configuring_ospf.html (`nsf cisco [enforce global]`, `nsf ietf [restart-interval]` 1–1800, default 120).
- Cisco Nexus 9000 VXLAN BGP EVPN Data Center Fabrics Fundamental Design and Implementation Guide (spine-leaf 3-stage Clos): https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-vxlan-bgp-evpn-design-and-implementation-guide.html
- NIST SP 800-145 (csrc.nist.gov abstract and nvlpubs PDF): service and deployment models.

## Doubts and choices

- **`show redundancy states` exhibit (chapter 11)**: copied from the 9400 guide's sample (simplex system, `Redundancy Mode (Configured) = sso`, operational non-redundant), shortened to its first 11 lines, leading spaces dropped. I saw no duplex (`STANDBY HOT`) sample on a fetched page, so the chapter shows only the simplex case.
- **"HSRP is not supported with NSF SSO"**: stated in the restrictions of the Catalyst 9400 17.8 NSF/SSO guide; the chapter attributes it to that platform guide. Other platforms or releases may differ.
- **"Fusion router"**: the current SD-Access design guide says "VRF-aware peer" only; the term "fusion router/device" comes from a Cisco tech note found by search ("Configure Fusion Router in SDA", www.cisco.com/c/en/us/support/docs/cloud-systems-management/dna-center/213525-sda-steps-to-configure-fusion-router.html), not fetched. The chapter says "Cisco tech notes call it a fusion router".
- **SD-WAN design guide age**: it says it is based on SD-WAN Manager 20.6 and earlier. Defaults kept in the chapter (OMP graceful restart 12 h, key lifetime 24 h / rekey 12 h, BFD 1 s × 7, poll interval 10 min × 6, port 12346, AD 251 on IOS XE, `max-control-connections` and `max-omp-sessions` 2) come from that guide; not rechecked against 20.15+ configuration guides.
- **SD-WAN Manager cluster sizes** (single node, 3 or 6 nodes) and the 4 ms intra-cluster limit come from the same guide; recent releases may support other sizes.
- **vEdge**: the guide says end-of-life notices were released (20.6 last release for vEdge 100/1000, 20.9 for 2000/5000/Cloud); 00 says "End-of-life notices published". Not checked on a separate EoL page.
- **Confusing-pairs table in 00** (policing/shaping, root guard/BPDU guard, EIGRP/OSPF load balancing, SPAN family, NETCONF/RESTCONF, hypervisor types, Ansible vs Puppet/Chef): conceptual statements without numbers or defaults; not re-fetched for this task (they are the subjects of chapters 14, 21, 32, 33, 42, 45, 64). Writers of those chapters should keep the same wording or report a conflict.
- No question files written (the task assigns only chapters).
