# FIX-dcid-course-2: correction pass, chapters 110 to 113 and 21 to 26, and their quizzes (2026-12-23)

10 chapters and 3 quizzes changed. No bank question changed: no correction makes one wrong.
Checks: `check-cert.ts dcid` 0 problem; `check-quiz.ts dcid` 31 files, 0 problem, 0 warning; `content:validate -- --cert dcid` 0 problem, 0 warning.

## Changed chapters

- `110-interconnection-vxlan-evpn`
  - "The two types can't coexist in one site" is now attributed to the limits of tenant routed multicast; one vPC pair per site. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m_configuring_multisite_93x.html
  - HSRP beside the anycast gateway: excluded by both papers, described by the 10.6(x) guide for a migration on border nodes. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m-default-gateway-coexistence-of-hsrp-and-vxlan-evpn.html
  - Failure table limited to anycast border gateways; vPC pair without inside links uses the peer link. https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/whitepaper-c11-742114.html
  - Services that need a VLAN, three tunnels, route servers. https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-739942.html
- `111-management-monitoring`
  - Worked example, requirement 3: "one view of configuration, health and anomalies" was more than the pages say. Now one interface for the fabrics of both sites, with remote users on both clusters and one configuration database per cluster. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-system-settings.html and https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/connecting-clusters.html
  - Secondary nodes: the guide contradicts itself (see below); size them from the start. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/deployment/43x/cisco-nexus-dashboard-deployment-guide-43x/m-deployment-overview-and-requirements.html
  - Standby node: failover started in the interface, never for a secondary node. https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/deploying-highly-available-services-with-cisco-nexus-dashboard_4_1.html
  - Flow telemetry needs the in-band addresses. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/deployment/43x/cisco-nexus-dashboard-deployment-guide-43x/m-prerequisites.html
- `112-active-active-disaster-recovery`
  - Maximum tolerable downtime, planning steps. https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
  - Uniform and non-uniform access. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/ucs_flashstack_vsi_m5_multipod.html
- `113-segmentation-vrf-lite-vxlan-aci`
  - VXLAN over subinterfaces: the limit is on the subinterface, not on the link. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/103x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-103x/m_configuring_external_vrf_connectivity_and_route_leaking_93x.html
  - Leaking isn't transitive. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m_configuring_layer_3_virtualization.html
  - Policy TCAM, external prefixes. https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/securing-datacenters-with-microsegmentation-and-vxlan-gpo.html
  - Order of the ESG migration, no contract between ESG and EPG, tags of virtual machines. https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-aci-esg-design-guide.html
  - L3Out paper added to the sources. https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/guide-c07-743150.html
- `21-ucs-ethernet-connectivity`
  - IFM links: any number from 1 to 8 (spec sheets of the 25G and 100G IFM, text copies of C-dcid-4 and C-dcid-5).
  - Dynamic pinning against pin group for a missing VLAN; VLAN 1. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/CLI-User-Guides/Network-Mgmt/6-0/b_cli_ucsm_network_management_guide_6_0/m_cli_upstream_disjoint_l2_networks_6-0.html
  - Fabric evacuation. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/4-3/b_UCSM_Network_Mgmt_Guide_4_3/b_UCSM_Network_Mgmt_Guide_chapter_011.html
  - LACP rate, MACsec. https://intersight.com/help/saas/resources/domain_policies. Edge ports: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/x-series-direct/hw/s9108/install/ucs-x-series-direct-9108-100g/m-connecting.html
  - Source added for the links between the fabric interconnects (management only). https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Getting-Started/6-0/b-cisco-ucs-manager-getting-started-guide-release-6_0/m_overview.html
- `22-ucs-storage-connectivity`
  - SAN port channel: 16 members on the 6400, 6500 and 6600 Series; four or eight on the 9108 100G. The table with five links stays. Appliance ports: both figures given. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/Reference-Docs/Configuration-Limits/6-0/b_ucs_configuration_limits_6_0.html and https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-san-ports-and-port-channels.html
  - Recommendation for small implementations: source found and linked. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/4-3/b_ucsm_gui_storage_management_guide_4_3/m_storage_management_overview-3_2.html
  - Change of Fibre Channel mode: "plan it as a restart", with the disagreement. VSAN range 3040 to 4078 confirmed, text unchanged. https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/intersight/intersight-best-practice-config-guide.html
  - Zoning types, pinned vHBA. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-direct-attached-storage.html
  - One VLAN per protocol, trunk or access. https://www.cisco.com/c/en/us/support/docs/servers-unified-computing/ucs-5100-series-blade-server-chassis/116075-ucs-app-connectivity-tshoot-00.html
  - Same speed in a port channel. https://intersight.com/help/saas/resources/domain_policies
- `23-service-profiles-vic`
  - Static address: not in a template either. https://intersight.com/help/saas/configure/servers
  - Link for the erased vNICs. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/4-3/b_UCSM_Network_Mgmt_Guide_4_3/b_UCSM_Network_Mgmt_Guide_chapter_01010.html
  - VMQ and VMMQ. https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/unified-computing-system-adapters/ucs-vic-15000-series-ether-fabric-wp.html
- `24-adapter-policies`
  - 8 interrupts for RoCEv2 on Linux, accelerated RFS, direction of the TCP offloads: same 4.3 page as above. 16 VMQs per vNIC, VMMQ recommended: same VIC paper.
  - Deploy, then activate. https://intersight.com/help/saas/configure/servers
  - FLOGI and PLOGI of a boot vHBA. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/4-2/b_UCSM_GUI_Storage_Management_Guide_4_2/b_UCSM_GUI_Storage_Management_Guide_chapter_01001.html
  - 16 I/O queues for NVMe, one for the VMware policy. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_m7_vmware_8_ufs_fc.html
- `25-ucs-x-design`
  - VIC 15230: second page found, 100 Gbps per fabric module and 200 per server. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_adaptive_openshift_container_virtualization_419_design.html
  - Power on 100-127 V. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/x/hw/x9508/install/b-ucs-x9508-install/m-ucsx-9508-chassis-overview.html
  - Two GPU models per X580p, NVLink. https://intersight.com/help/saas/resources/server_policies
  - Two CPUs for X-Fabric, M.2 drives, front GPUs: X210c M8 spec sheet V.20 (text copy of C-dcid-5).
  - No midplane (link). https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-x-series-modular-system/datasheet-c78-2472574.html
  - Isolated site. https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/b_Cisco_Intersight_Appliance_Getting_Started_Guide/m_appliance_overview.html
- `26-compute-ai-ml`: single backend link of a GPU pair, frontend targets, bridges of the H200 NVL, MIG, hosts per X580p. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_aipod_secure_enterprise_ai_factories_design_guide.html and https://intersight.com/help/saas/resources/server_policies

## Changed quizzes

- `21`, question 09: the stem gives the rule that uplink port channels work in both modes (no page read says it).
- `22`, question 01: reference replaced with the Getting Started guide, which describes the shared links. Question 07: reference replaced with the 4.3 overview, which says that there is no vPC toward the SAN.
- `113`, question 06: the stem says that an L3Out is deployed in a single VRF (the paper only implies it).

## Pipeline notes on these chapters

- Split brain and distance (112): source confirmed again (5 ms, third site, independent access).
- VIC 15230 (25): settled by the second page for the bandwidth. The largest single flow (100 Gbps) still rests on the table of the spec sheet.
- X580p per chassis (25): two, according to Intersight, the installation guide and the FlashStack guide. The data sheet extract that says four was not reopened.
- Single view of Nexus Dashboard (111): settled, example changed. Secondary nodes: contradiction confirmed, both sentences read on the same page.
- Fibre Channel mode and restart (21, 22): the disagreement remains and is written in chapter 22. Chapter 21 speaks of the Ethernet mode, for which the pages agree.
- SAN port channel (22): settled as in FIX-dcid-bank-compute. HSRP and anycast gateway (110): settled.
- FCoE storage port and Ethernet mode (22): still not stated by a page; the table says so.
- Border gateways (4 or 6), ACI PBR with all nodes down: no figure or rule in these chapters.

## Not confirmed / left as is

- `112`, row "Same subnet, active in one site at a time": one search on cisco.com found no design guide that describes it. General routing practice, kept. Quiz 112-05 holds by its stem.
- `22`: the page doesn't say which zoning type is the default, so the chapter doesn't either (Q-dcid-2b said one zone per pair by default).
- `22`, bullet on VSAN numbers, "or port channels": only the case of trunking was seen today.
- `21`, MACsec: the help limits it to the 6400 and 6500 Series, but also lists MACsec ports of the 6600 Series. The chapter says "a model that supports it".
- `26`, 7 cores per GPU: not in the part of the guide read today; read by C-dcid-5.
- `111`: the 4.1 paper says that end-to-end visibility across the fabrics of federated clusters is planned. Don't write a question on such a view.
- Quizzes 110-08, 111-07, 112-07, 113-09, 23-06, 26-02: the reports list them as assembled from several facts or reasoned, but the stem or exhibit decides the answer. Not changed.
- Intersight Help Center: read from the text copies made the same day by QZ-dcid-21 and QZ-dcid-24, not reopened.
- WebFetch returns extracts; several long pages were read only up to character 100,000.
- Length: 110, 112, 113, 21, 22 and 24 are between 2,235 and 2,307 words, above the target of 2,200. The additions come from points raised by the reports.

## Priority for the human review

- `111`, worked example: new requirement 3 and its condition on remote users.
- `110`, two sentences on HSRP beside the anycast gateway (papers against guide).
- `22`, limits that differ between two pages of the same release (appliance ports, SAN port channel of the 9108 100G).

## Access

- **One rule slip**: the fetch of the Nexus Dashboard prerequisites page went out in the same message as a local command (reading a question file). No effect on the facts. Every other www.cisco.com fetch was alone in its message.
- No refusal, no instruction addressed to an AI. No git command was run (one shell command only defined an empty function with that name, by mistake, and never called it). No sub-agent. Private files only in the scratch folder.
