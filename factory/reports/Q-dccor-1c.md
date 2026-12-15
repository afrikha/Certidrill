# Q-dccor-1c — questions, dccor, objectives 1.5.1, 1.6.1, 1.7.1

59 standalone questions in `content/dccor/questions/network/`, prefix `dccor-1c-`, English only (`{ en: … }`, no `fr` key), all `status: draft`.

- Per objective: 25 for 1.5.1 (packet flow: L2, vPC, PIM, IGMP snooping, VXLAN EVPN, ACI forwarding; prefix `dccor-1c-pf-`), 25 for 1.6.1 (NIST SP 800-145 cloud models; prefix `dccor-1c-cl-`), 9 for 1.7.1 (NX-OS software upgrades and ISSU; prefix `dccor-1c-up-`).
- Types: single 43, multi 10 ("(Choose two.)" with 5 options, no scoring NOTE), dragdrop 4, ordering 2.
  - 1.5.1: single 17, multi 5, dragdrop 2, ordering 1.
  - 1.6.1: single 19, multi 4, dragdrop 2.
  - 1.7.1: single 7, multi 1, ordering 1.
- Difficulty: 15 easy, 30 medium, 14 hard. Per objective: 1.5.1 is 6/13/6, 1.6.1 is 7/12/6, 1.7.1 is 2/5/2.
- Correct option of the singles: a 12, b 10, c 11, d 10. After a length check (and shortening ten correct options), the correct option is still the longest in 13 of the 43 singles: in five of them the options are short term names (for example "On-demand self-service"), and in the others the gap is a few characters.
- 11 questions have an exhibit (about 19 %, below the one-third target). 1.6.1 is a definition objective based on NIST SP 800-145, which has no command output or configuration to show, so its 25 questions are in prose. Exhibits:
  - Output layouts seen on the fetched pages: `show l2route evpn mac all` and `show ip arp suppression-cache detail` (VXLAN BGP EVPN page), the `%L2FM-2-L2FM_MAC_FLAP_DISABLE_LEARN` syslog (Layer 2 Switching page), the installer compatibility table and the "Additional info" vPC line (Examples of upgrade types page), and the host kernel message (In-service software upgrade page).
  - Configurations built from the commands in the guide examples: SVI routing (`pf-routed-hop-rewrite`), `vpc domain` with `peer-gateway`, a PIM ASM configuration, `vlan configuration` with `ip igmp snooping querier`, and the EVPN L3VNI configuration of `pf-symmetric-irb`.
- Checks: `CERT=dccor npx tsx factory/validate.ts --prefix dccor-1c-` gives 59 files, 0 problem(s). `npm run content:validate -- --cert dccor --prefix dccor-1c-` gives 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-15)

The pages were downloaded in full from www.cisco.com and read as text.

- Cisco Nexus 9000 Series NX-OS Interfaces Configuration Guide, Release 10.6(x): Configuring vPCs
- Cisco Nexus 9000 Series NX-OS Multicast Routing Configuration Guide, Release 10.6(x): Configuring PIM and PIM6, Configuring IGMP Snooping
- Cisco Nexus 9000 Series NX-OS Layer 2 Switching Configuration Guide, Release 10.6(x): Configuring Layer 2 Switching
- Cisco Nexus 9000 Series NX-OS VXLAN Configuration Guide, Release 10.6(x): Overview, Configure VXLAN, Configure VXLAN BGP EVPN
- Cisco APIC Layer 2 Networking Configuration Guide, Release 6.1(x): Cisco ACI Forwarding, Bridging
- Cisco ACI Fabric Endpoint Learning White Paper
- Cisco Nexus 9000 Series NX-OS Software Upgrade and Downgrade Guide, Release 10.6(x): Upgrade the NX-OS software, In-service software upgrade, NX-OS software upgrade guidelines, Examples of upgrade types, NX-OS software downgrade guidelines, ISSU platform support, Upgrade process for a vPC topology on the primary switch
- RFC 1812 (IPv4 router forwarding), RFC 7761 (PIM-SM), RFC 9135 (EVPN IRB)
- NIST SP 800-145, "The NIST Definition of Cloud Computing" (PDF on nvlpubs.nist.gov)

## Doubts and choices

- **NIST source.** The csrc.nist.gov landing page returned HTTP 503 several times. All 1.6.1 questions cite the PDF on nvlpubs.nist.gov (a Cisco-family accepted host), read in full. The answers rely only on the wording of the definitions and footnotes (cloud infrastructure layers, PaaS compatible tools footnote, "simple taxonomy" purpose).
- **1.6.1 with 25 questions on one short document.** To avoid repeats, each question tests a different sentence of the definition or applies it to a distinct scenario (on-premises UCS/ACI private IaaS, cloud bursting, a portal missing elasticity and metering, a ticket-based service). Two pairs are close but test opposite directions: `cl-paas-scenario` (choose the model) and `cl-paas-consumer-tasks` (what the consumer manages).
- **Symmetric IRB.** The NX-OS VXLAN guide configures the L3VNI but does not describe the symmetric data path. `pf-symmetric-irb` takes the behavior (IP-VRF VNI, egress NVE MAC as inner destination) from RFC 9135, cited next to the NX-OS guide.
- **ACI endpoint retention timers.** The 900 s local, 300 s remote and 630 s bounce defaults are not on the APIC 6.1 guides; they come from the Endpoint Learning White Paper.
- **`ip pim pre-build-spt`.** The PIM page names the command and its effect in vPC but the configuration mode was not confirmed, so `pf-pre-build-spt` has no exhibit and only names the command.
- **Peer-gateway TTL.** `pf-peer-gateway-ttl` builds its scenario from the guide caution that packets routed by peer-gateway have their TTL decremented, which can break TTL-1 traffic. The application symptom is inferred from that caution.
- **Contradictory facts avoided.** No answer depends on whether enhanced ISSU is the default, on the EPLD impact command, on `feature vn-segment` versus `vn-segment-vlan-based`, or on the PIM Anycast-RP example. `up-standard-vs-enhanced` asks only for the outage durations and the container design, which the ISSU page states plainly.
- **No `show mac address-table` or `show ip mroute` exhibits.** None of the fetched pages prints their output layout, so the related questions (`pf-unknown-unicast-flood`, `pf-rpf-failure`, `pf-spt-switchover`) describe the state in prose.
- **MAC move detection.** The guide gives the 120-second learning stop and the syslog; the move threshold depends on the platform and is not used in any answer.
- **Overlap with dccor-1a/1b.** Topics already covered there (peer-gateway NAS fix, orphan suspend, peer-link failure, ARP suppression rules, `show nve vni`, ingress replication, UDP port, PIM RP methods, PIM dense mode) were not repeated; a planned `show nve vni` exhibit was dropped for that reason.
