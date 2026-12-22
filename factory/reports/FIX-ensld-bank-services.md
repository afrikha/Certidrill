# FIX-ensld-bank-services — question bank, ENSLD (300-420 v1.1), domain `services`

Date: 2026-12-22. All 137 questions read (4a 46, 4b 36, 4c 55). 26 files changed: 7 for content or an added source, 2 for a newer source, 17 for the reference title only. Ids, objectives, types, difficulty, answers and `status: draft` unchanged; no file created or deleted in the bank. `content:validate -- --cert ensld`: 0 problem(s), 0 warning(s).

Sources read with WebFetch (extracts made by a small model, long pages partly read), one www.cisco.com call per message. No page refused access.

## Changed files: content and sources

- `ensld-4c-reflection-two-borders`: explanation of option a corrected (point raised by the quiz agent). With one shared source address, the application receives a single copy, from the nearest border router, and packets are lost until routing leads to the other one. RFC 9856 added as reference. https://www.rfc-editor.org/rfc/rfc9856.html
- `ensld-4c-rp-failover-proposals`: the "minutes" of BSR came from a 2002 paper. The explanation now uses the timers of RFC 5059 (announcements every 60 s, holdtime 2.5 times the interval), which replaces the paper as reference. https://www.rfc-editor.org/rfc/rfc5059.html
- `ensld-4c-dr-follows-gateway`: the deduction "HSRP has no influence on the DR" is confirmed, but only by default, because the HSRP Aware PIM feature exists. Explanation corrected, reference added. Option c: D1 is already the IGMP querier (lowest address). https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-multicast/b-ip-multicast/m_imc_hsrp_aware.html and https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_igmp.html
- `ensld-4c-requirements-for-ssm`: requirement P5 now speaks of what the routers forward. "A receiver never gets packets from a source that it didn't ask for" was too absolute: IGMP snooping filters by group, so two channels of one group can mix inside a VLAN. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_ssm.html
- `ensld-4c-ssm-townhall`: same correction in the stem. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_ssm.html
- `ensld-4b-oob-order-independence`: near-duplicate of `ensld-4b-oob-dd-remaining-path` (three of four failures were the same). Failures 3 and 4 replaced (circuits filled by an attack, SSH service that no longer starts); same order. https://www.cisco.com/c/en/us/solutions/collateral/service-provider/out-of-band-best-practices-wp.html
- `ensld-4b-seg-flow-outside-vrf`: the cited page doesn't show the syslog and NTP commands with a VRF. A page that shows them was added; the syntax of `snmp-server host ... vrf` was checked in the command reference. https://www.cisco.com/c/en/us/td/docs/routers/asr1000/software/configuration/xe-17/asr1000-sw-config-xe-17/mgmt-ether-asr.html and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/snmp/command/nm-snmp-cr-book/nm-snmp-cr-s5.html
- `ensld-4a-nbar-placement`, `ensld-4a-dd-classification-method`: the NBAR reference moves from the 16 guide to the 17.x guide, which has the same restriction on asymmetric flows. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_clsfy-traffic-nbar-0.html

## Changed files: reference titles only

" - Cisco" added at the end; seen on the PIM, IGMP and technology overview pages, added by analogy for the SSM page.

- `ensld-4c-backup-path-without-pim`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_pim.html
- `ensld-4c-bidir-many-senders`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_pim.html
- `ensld-4c-dd-tree-properties`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_pim.html
- `ensld-4c-delay-budget-per-site`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_pim.html
- `ensld-4c-merge-autorp-and-bsr`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_pim.html
- `ensld-4c-rp-place-shared-only`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_pim.html
- `ensld-4c-shared-tree-consequences`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_pim.html
- `ensld-4c-shared-tree-rpf-root`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_pim.html
- `ensld-4c-spt-threshold-by-group`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_pim.html
- `ensld-4c-state-budget`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_pim.html
- `ensld-4c-legacy-app-in-ssm-range`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_ssm.html
- `ensld-4c-ssm-in-sparse-network`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_ssm.html
- `ensld-4c-ssm-pilot-inventory`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_ssm.html
- `ensld-4c-ssm-two-studios`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_ssm.html
- `ensld-4c-camera-vlan-no-router`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_igmp.html
- `ensld-4c-local-scope-per-site`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/ip_multicast_routing___technology_overview.html
- `ensld-4c-uplink-load-live-channels`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/ip_multicast_routing___technology_overview.html

## Doubts of the Q reports, settled without a change

- 4a, `clinic-backup-admission`, `rsvp-gap-hop`: RFC 2998 (3.1.5, 3.1.6) says that devices without RSVP pass its messages transparently. The exact topology of the clinics remains an application of this principle.
- 4a, `rsvp-pool-mismatch`, `rsvp-admission-only`: the bandwidth of the interface "must match" that of the priority queue. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_rsvp/configuration/xe-17/qos-rsvp-xe-17-book/rsvp-scalability-xe.html
- 4a, `one-template-many-rates`: `shape average percent` refers to the interface or parent shaper; the question names no command, so nothing depends on `bandwidth percent`. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-scheduling.html
- 4a, `shaper-overhead`: the 14, 4 and 20 bytes of the exhibit are those of the same scheduling page.
- 4a, `policer-burst-too-small`: burst values can throttle TCP flows (the page doesn't say "too small"); the calculation is given in the explanation. https://www.cisco.com/c/en/us/support/docs/quality-of-service-qos/qos-policing/19645-policevsshape.html
- 4a, `switch-refresh-default`: "the default trust mode for a port is DSCP based". https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-14/configuration_guide/qos/b_1714_qos_9300_cg/configuring_qos.html
- 4a, `explicit-priority-policer` and 4b, `q-voice-borrows-idle`: opposite answers, both right for their stems (always-on policer against conditional policer). https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-scheduling.html
- 4b, `q-greedy-flow`: `fair-queue` is made for a class configured as a bandwidth queue, against "a single greedy flow". Same page.
- 4b, `prio-switch-fixed-copp`: Telnet, ICMP, SSH, FTP and SNMP share one class; the policy can't be modified, only the rates. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/sec/b_1718_sec_9300_cg/configuring_control_plane_policing.html
- 4b, `prio-copp-management-port`: the management interface bypasses CoPP, and `match input-interface` isn't supported. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-plcshp-ctrl-pln-plc-0.html
- 4b, `seg-mpp-ipv6-gap`: IPv4 only, IPv6 neither blocked nor denied; syntax confirmed. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-plcshp-mgt-plane-prt.html
- 4b, `oob-port-limited-mibs`: "SNMP (only ENTITY-MIB and IF-MIB)". https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9600/software/release/17-14/configuration_guide/int_hw/b_1714_int_and_hw_9600_cg/configuring_ethernet_management_port.html
- 4c, `bidir-traffic-to-rp`, `bidir-rp-redundancy`: traffic is "unconditionally sent up the shared tree toward the RP"; the unassigned address is the preferred redundant design. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/ipmulti_pim/configuration/xe-3s/asr903/17-1-1/b-imc-pim-xe-17-1-asr900/m-bidirectional-pim.html
- 4c, `msdp-without-bgp`: without a prefix list, only the first default peer is active, and the second takes over if it fails. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-multicast/b-ip-multicast/m_imc_msdp_im_pim_sim.html
- 4c, `anycast-msdp-addresses`, `anycast-router-id`: confirmed by RFC 3446. https://www.rfc-editor.org/rfc/rfc3446.html
- 4c, `reflection-completes`: PIM and IGMP aren't translated, static membership on the Vif, Vif subnet in the IGP. `reflection-two-borders`: identical feeds from two ingress points. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-multicast/b-ip-multicast/m_imc_service_reflect-0.html
- 4c, `ssm-in-sparse-network`, `ssm-pilot-inventory`, `ssm-two-studios`: only last-hop routers need SSM; older snooping devices might not recognize IGMPv3; no SA message in the SSM range. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_ssm.html
- 4c, `merge-autorp-and-bsr`: Auto-RP and BSR together aren't supported. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_pim.html

Arithmetic and exhibits checked again (shaper overhead, queue depth, burst, two-rate policer, RSVP pool, queue shares, provider classes, multicast state, delays, MAC mapping, uplink load): no error. No retired product is a correct answer. The CS3/CS5 difference is used in one question only, whose exhibit gives both plans.

## Near-duplicates

- `ensld-4a-one-template-many-rates` (4.2.2) and `ensld-4b-q-one-template-many-rates` (4.2.4): different objectives and decisions (parent shaper and percentages against a share of the remaining bandwidth). Kept.
- `ensld-4b-oob-order-independence` and `ensld-4b-oob-dd-remaining-path` (4.3.1): first one rewritten in part, see above.
- Overlaps listed in `Q-ensld-4c.md` with routing and wan questions: other objectives and other decisions. Kept.

## Chapter to complete / correct

- Chapter 44, "Two reflectors that send the same addresses only create duplicates or RPF drops.": wrong as written. Each router normally receives one copy, from the nearest reflector: a warm standby, with a loss during the failover. Source: https://www.rfc-editor.org/rfc/rfc9856.html (section 1)
- Chapter 44, "protection against unwanted sources, because nobody receives a source that it didn't request": add that IGMP snooping filters by group, so receivers of two channels with the same group in one VLAN can get both; use different groups. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip_mcast_rtng/b_1715_ip_mcast_rtng_9300_cg/configuring_ssm.html
- Chapter 44, table row "Bootstrap router (BSR)", "RP announcements cannot be scoped; failover depends on timers": "cannot be scoped by TTL"; give the default timers (60 s, holdtime 2.5 times the interval). Sources: https://www.cisco.com/c/en/us/td/docs/ios/solutions_docs/ip_multicast/White_papers/rps.html and https://www.rfc-editor.org/rfc/rfc5059.html
- Chapter 44: add the PIM designated router (DR priority, then highest address), independent of HSRP by default, and HSRP Aware PIM. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-multicast/b-ip-multicast/m_imc_hsrp_aware.html
- Chapter 44, "A stub site with one peer, or a default peer, avoids that dependency.": add that several default peers without a prefix list work one at a time, in order. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-multicast/b-ip-multicast/m_imc_msdp_im_pim_sim.html
- Chapter 43, "On a router, define separate classes: routing, interactive management from known addresses, monitoring, ICMP, everything else.": add that CoPP doesn't see the dedicated management interface. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-plcshp-ctrl-pln-plc-0.html
- Chapter 42, "The router's scheduler counts the Layer 2 header but not the frame check sequence or the gap between frames.": correct; add the figures (14 bytes counted, 4 and 20 not counted on Gigabit Ethernet) and an example. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-scheduling.html
- Chapter 42: add fair queuing inside a bandwidth class (one FIFO queue by default, 16 flow queues with `fair-queue`, not on a tunnel interface). Same source.
- The other additions listed in `Q-ensld-4a.md`, `Q-ensld-4b.md`, `Q-ensld-4c.md` and in the four quiz reports of chapters 41 to 44 remain valid.

## Not confirmed / left as is

- `ensld-4b-prio-copp-class-split`, `ensld-4b-seg-lateral-movement`, `ensld-4b-prio-image-distribution`: engineering reasoning from general rules; no page shows these exact designs. The stems give all the deciding facts.
- `ensld-4b-seg-infrastructure-acl`: the hardening guide describes infrastructure access lists and distinct addressing for IPv4 only. The IPv6 half follows from the requirement in the stem.
- `ensld-4a-outer-dscp-only`: the marking page confirms the copy to the outer header and the separate marking of the tunnel header; its extract doesn't name IPsec. The stem says GRE over IPsec and names no command.
- `ensld-4a-switch-refresh-default`: that the previous switches reset the markings is a fact of the scenario, not read on a page.
- The EasyQoS guide and the Collaboration 10.x SRND are old PDF files, cited for principles only. They were not read again, and their titles are left as they are.
- Pages not fetched again, because no doubt remained on the questions that cite them: packet policing, class-based shaping and hierarchical scheduling (17.x), tech note 10106, SSM mapping, Catalyst 9000 basic multicast routing, RFC 2475.
