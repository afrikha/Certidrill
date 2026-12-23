# FIX-dcid-bank-compute: correction pass, bank, domain `compute` (2026-12-23)

171 questions read (`dcid-2a-` 58, `dcid-2b-` 61, `dcid-2c-` 52). 34 files changed: 8 for content, 26 for a reference title only. The figures of the exhibits were recalculated: no wrong answer found.
Checks: `CERT=dcid npx tsx factory/validate.ts --prefix dcid-2` gives 171 files, 0 problem. `content:validate -- --cert dcid` gives 0 problem, 0 warning.

## Settled: number of Fibre Channel links in one SAN port channel

**The limit of four concerns the 9108 100G of X-Series Direct only. The other fabric interconnects accept 16.**

| Page | Sentence or row | Hardware |
|---|---|---|
| [Storage guide 6.0, SAN ports](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-san-ports-and-port-channels.html) | "You can create up to two Fibre Channel port channels in each Cisco UCS domain with Cisco UCS Fabric Interconnects 9108 100G (Cisco UCS X-Series Direct)." Then: "Each Fibre Channel port channel can include a maximum of four uplink Fibre Channel ports." | 9108 100G, the only model named |
| [Network guide 4.2, CLI](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/CLI-User-Guides/Network-Mgmt/4-2/b_cli_ucsm_network_management_guide_4_2/b_CLI_UCSM_Network_Management_Guide_chapter_0100.html) | "Each Fibre Channel port channel can include a maximum of 16 uplink Fibre Channel ports." | 6200, 6300, 6400 and 6500 Series (four on the 6324) |
| [Configuration limits 6.0](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/Reference-Docs/Configuration-Limits/6-0/b_ucs_configuration_limits_6_0.html) | Row "Maximum port channel members per port channel" of the Fibre Channel table: 16, 16, 8, 16, 16 | 6400, 6536, 9108 100G, 6664, 6652 |

- For the 9108 100G alone, two pages disagree: four (storage guide) or eight (configuration limits). No question of the domain depends on it.
- The number 4 of the Intersight port policy help ("FC uplink port channel is 4") agrees with the row "Maximum number of FC SAN port channels" (4 on every model). That it is a number of port channels is my reading: the wording of the help stays ambiguous.
- So Q-dcid-2b (point 1) is wrong as a general rule, and QZ-dcid-22 is right. Q-dcit-2b must be corrected in the same way by the DCIT pass.

## Changed files: content

- `dcid-2a-st-fewest-unified-ports`: names the UCS 6664 and gives its limit of 16 members, since options 1 and 2 use five and six links. Source: configuration limits 6.0 (above).
- `dcid-2b-fcm-choose-san-switch`: the limit of four links is presented as a choice of the design, not of the product. Same source.
- `dcid-2b-das-appliance-port-limit`: "4 at most in this release" replaced with four ports left on each fabric interconnect. The storage guide 6.0 says four appliance ports, the configuration limits 6.0 say 16 (8 on the 9108 100G). Same two pages.
- `dcid-2a-bw-chassis-ratio`: same figures as the first line of `dcid-2a-bw-dd-ratios`. Now 100 Gbps per node and four 100G links, so 2:1 (answer b). Source: https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-x-series-modular-system/datasheet-c78-2472574.html (existing reference, not reopened)
- `dcid-2a-mo-keep-end-host-hsrp`: doubt settled. The paper recommends switch mode for routers connected directly, and end-host mode with a Layer 2 aggregation upstream. The explanation says so. Source: https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/unified-computing/whitepaper_c11-701962.html
- `dcid-2a-mo-usable-uplinks`: "all the paths have the same cost" was inexact. The stem now gives equal costs for the port channels and the trunk, and one root for all the VLANs. Same source.
- `dcid-2b-das-multi-rule-out`: the explanation of R4 now rests on "The fabric interconnect manages the zoning; external zoning is not possible." Source: https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/intersight/intersight-best-practice-config-guide.html
- `dcid-2c-x-management-isolated-site`: doubt settled. The private appliance is for a "disconnected (air gapped) mode", the connected one needs a connection back to Cisco. Reference added in place of a data sheet that didn't concern the point. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/b_Cisco_Intersight_Appliance_Getting_Started_Guide/m_appliance_overview.html

## Changed files: title of a reference

Each title was read on its page.

- "… Connecting the Fabric Interconnect [Cisco UCS X-Series Direct] - Cisco" (13 files): `dcid-2a-mo-lan-switch-ports`, `dcid-2a-rd-individual-uplink-lost`, `dcid-2a-rd-no-vpc-upstream`, `dcid-2a-rd-switch-loss-comparison`, `dcid-2a-st-third-party-switch`, `dcid-2a-st-x-direct-port-plan`, `dcid-2b-das-no-vpc-filer`, `dcid-2b-das-xdirect-free-ports`, `dcid-2b-fcm-choose-san-switch`, `dcid-2b-fcm-dd-elements`, `dcid-2b-fcm-multi-consequences`, `dcid-2b-fcm-multi-edge-two-settings`, `dcid-2b-fcm-no-npiv-upstream`. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/x-series-direct/hw/s9108/install/ucs-x-series-direct-9108-100g/m-connecting.html
- VIC 15000 paper: `dcid-2b-ap-dd-need-setting`, `dcid-2b-ap-drop-policy-choice`, `dcid-2b-ap-interrupt-budget`, `dcid-2b-ap-linux-queue-counts`, `dcid-2b-ap-rss-over-vmq`. https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/unified-computing-system-adapters/ucs-vic-15000-series-ether-fabric-wp.html
- VIC tuning paper: `dcid-2b-ap-coalescing-latency`, `dcid-2b-ap-drop-policy-choice`, `dcid-2b-ap-linux-queue-counts`, `dcid-2b-ap-multi-lower-cpu`, `dcid-2b-ap-single-flow`. https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/unified-computing-system-adapters/victuning-wp.html
- Teaming tech note: `dcid-2b-sp-dd-interface-designs`, `dcid-2b-sp-failover-or-teaming`, `dcid-2b-sp-hyperv-teaming`. https://www.cisco.com/c/en/us/support/docs/servers-unified-computing/ucs-b-series-blade-servers/200519-UCS-B-series-Teaming-Bonding-Options-wi.html
- FlashStack X-Series design: `dcid-2b-das-vhba-redundancy`, `dcid-2b-sp-vnic-count-by-policy`. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_vsi_xseries_70u2_design.html
- X9516 data sheet: `dcid-2c-x-gpu-evening-change`. https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-x-series-modular-system/ucs-9516-x-fabric-module-ds.html

## Other doubts and notes, checked without a change

- `dcid-2b-fcm-common-vsan-numbers`: both ranges are in the Intersight storage guide ("Do not configure VSANs in the range from 3040 to 4078 when using FC switch mode").
- `dcid-2a-rd-mu-host-teaming`, `dcid-2b-sp-hyperv-teaming`: the tech note calls the switch-dependent modes unsupported, and accepts only the Hyper-V port method.
- `dcid-2a-rd-or-fi-maintenance`, `dcid-2a-mo-or-mode-change`, `dcid-2a-rd-evacuation-rack`: the order and the exclusion agree with the text copy of the LAN Connectivity chapter kept by an earlier task (page not reopened).
- VIC 15230: a second page (https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/unified-computing-system-adapters/ucs-vic-15000-series-ds.html) gives "2x 100-Gbps or 4x 25-Gbps" and supports both IFMs, which agrees with the exhibits. It gives no throughput per IFM, so the exhibits keep the figures.
- Notes of the pipeline (FCoE storage port and Ethernet mode, restart after a change of Fibre Channel mode, UCS Central, X580p per chassis, SmartNIC and DPU): no answer depends on them, or the figure is in the exhibit.
- Close pairs kept, because the facts or the decision differ: `mo-hsrp-direct` and `mo-keep-end-host-hsrp` (opposite modes: no switch can be added, or two can); `x-gpu-host-with-bandwidth` and `x-vic-many-small-flows` (opposite adapters: mezzanine slot used, or IFMs that must stay); `ap-vendor-values` and `fc-mu-belongs-in-policy`; `ap-multi-scope` and `fc-mu-belongs-in-policy`; `st-x-direct-port-plan`, `das-xdirect-free-ports` and `x-direct-which-site`; `fcm-three-domains-share`, `fcm-growth-to-three-domains` and `dcid-3b-pt-ucs-port-plan`; `fc-port-lost-esxi` and `fc-two-clusters-two-values`.
- No retired product is a correct answer.

## Not confirmed / left as is

- `dcid-2a-st-uneven-uplinks`: no page read says that vHBAs log in again after the loss of an individual uplink. The stem gives it as a fact.
- `dcid-2a-mo-usable-uplinks`: the paper says that spanning tree blocks uplinks in switch mode. The 200 Gbps follow from the topology and costs of the stem.
- `dcid-2b-das-active-controller-fabric`, `dcid-2b-das-multi-filer-failures`, `dcid-2b-das-ord-cross-fabric-path`: the tech note says that the two fabrics are independent, but doesn't describe a server on B with a controller on A. The path follows from this independence and from the exhibits.
- Not reopened: spec sheets (PDF), AI POD guides, fNIC guide, X580p and X410c data sheets, service profile and server boot chapters. Their reports raise no doubt that decides an answer.

## Priority for the human review

- `dcid-2b-das-ord-cross-fabric-path`: the order of the steps is a deduction from "two independent fabrics", without a page that describes the whole path.
- `dcid-2a-mo-usable-uplinks`: the figure in switch mode rests on general spanning tree rules.

## Chapter to complete / correct

- **22-ucs-storage-connectivity**, table line "5 x 32G FC               160 Gbps     128 Gbps" and sentence "If one more link may fail at the same time, five are needed.": **correct, don't remove them**. Add that a SAN port channel accepts 16 members on the 6400, 6500 and 6600 Series, and that X-Series Direct is lower (four or eight according to the page: design with four). Source: configuration limits 6.0 (above).
- **22**, sentence "The UCS Manager 6.0 guide gives at most four appliance ports for each fabric interconnect.": the configuration limits 6.0 give 16 (6400, 6500, 6600) and 8 (9108 100G). Give both, or remove the number.
- **22**, bullet "**VSAN numbers.**": both ranges are confirmed by the Intersight storage guide, not by the UCS Manager 6.0 page. QZ-dcid-22 asked for this check.
- **25-ucs-x-design** (management of an isolated site, proposed by Q-dcid-2c): use the appliance guide quoted above as the source.

## Access

- **One rule slip**: the fetch of the VIC tuning paper went out in the same message as a shell command (`sleep 0`). No effect on the facts. All the other `www.cisco.com` fetches were alone in their message.
- WebFetch returns extracts, so the quotations come from its answers. One guessed address of the 4.3 storage guide answered 404. No refusal, no instruction addressed to an AI, no git command, no sub-agent, nothing downloaded into the repository.
