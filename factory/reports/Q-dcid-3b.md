# Q-dcid-3b — question report (2026-12-23)

50 questions in `content/dcid/questions/storage/`, prefix `dcid-3b-`: 3.2.2 = 14 (`iq-*`), 3.3.1 = 18 (`pt-*`), 3.3.2 = 18 (`isl-*`). Types: single 37, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 25 medium, 13 hard. 17 questions have an exhibit. The correct option is the longest in 8 of 37 `single` questions. Positions of the right answer in `single`: a 6, b 11, c 11, d 9.

Check: `CERT=dcid npx tsx factory/validate.ts --prefix dcid-3b-` gives `0 problem(s)`; `content:validate` gives 0 problem and 0 warning.

## Sources (read on 2026-12-23)

- www.cisco.com with WebFetch, which returns extracts: MDS 9.x interfaces (characters 0 to 100,000 of 242,551), port channels, trunking, NPV, FSPF; Nexus 9000 10.6(x) queuing, classification, marking; Nexus 5600 iSCSI TLV; UCS Manager 6.0 QoS chapter; FlashStack X-Series design guide.
- SAN design paper (2017, PDF): WebFetch returned it unreadable. The text comes from the extraction that the architect made earlier today from the WebFetch copy.
- Intersight help (domain and server policies) with Playwright, since the pages need JavaScript.
- Each www.cisco.com fetch was alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent.

## Doubts

- `iq-slow-reads-array-side`: the marking chapter says that untagged traffic has CoS 0. The classification by address on the array port follows from it.
- `iq-independent-of-lan-policy`: the guide says that queuing changes are disruptive and that a system policy concerns all ports. The conclusion (separate network) is general design reasoning.
- `iq-share-against-migration` and `iq-dd-requirement-treatment`: the guide defines `bandwidth percent` as a minimum rate; it has no sentence on the use of the idle share. The rule comes from chapter 32.
- `iq-priority-queue-ceiling`: the limit on the priority queue is given in the stem ("the switch model can limit the rate of this queue"), because support by model wasn't checked.
- `iq-test-servers-ceiling`: the UCS Manager chapter only says that certain adapters support rate and burst controls; the Intersight page describes the rate limit.
- `iq-lossless-conditions` and `iq-class-plan-corrections`: the MTU of 2158 bytes for FCoE is the example of the Nexus 5600 guide. UCS uses 2240 bytes for its Fibre Channel class. No question asks for the value itself.
- `isl-equal-cost-surprise`: the equal cost is given in the exhibit as the result of a test. The guide says that paths of different bandwidth can be seen as equal above 128 Gbps, without a cost table.
- `isl-order-speed-upgrade` and `pt-order-npv-conversion`: the order follows from documented effects (same speed in a bundle, configuration erased), not from a Cisco procedure.
- `isl-dd-topology`: the paper names the ring and the full mesh without describing them. The hop counts are geometry.
- `isl-device-ports-left`, `isl-members-three-cards`, `isl-share-or-separate`, `isl-storage-edge-links`, `pt-domain-id-budget`, `iq-ucs-weight-choice`: nominal speeds, invented figures, all in the stem or exhibit, recalculated.

## Overlap with the other batches

- Compared with `dcid-1d-qos-*`, `dcid-2b-fcm-*` and `dcid-3a-*`. An MTU question was too close to `dcid-3a-isc-mtu-one-hop` and was replaced by `iq-lossless-conditions`.
- Neighbours that remain, to check in the correction pass: `iq-ucs-weight-choice` and `dcid-3a-fcq-ucs-new-class` (weights, one with two limits); `iq-independent-of-lan-policy` and `dcid-3a-fcq-independent-of-policy`; `iq-array-ports-full` and `dcid-3a-fcq-no-congestion`; `iq-test-servers-ceiling` and `dcid-3a-fcq-tenant-ceiling`; `pt-ucs-port-plan` and `dcid-2b-fcm-three-domains-share`.
- `dcid-3c-` had no file yet when I compared.

## Chapter to complete / correct

- `32-storage-qos`, section `marking`, sentence "Array ports are often access ports: classify them on the switch port." Add that Nexus 9000 interfaces trust received marks by default and give CoS 0 to untagged frames (tested by `iq-tenant-marks` and `iq-slow-reads-array-side`). Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/configuring-marking.html
- `32`, section `ucs-classes`, after "Plan all the classes from the start.": add that a disabled class sends its traffic to Best Effort, or to the class with CoS 0 if the disabled class had CoS 0 (tested by `iq-disabled-class`), and that a no-drop class needs the same CoS on the upstream switches. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0/b_UCSM_Network_Mgmt_Guide_chapter_01000.html
- `33-fibre-channel-ports-isl`, section `port-types`, sentence "The MDS can also use F as the default mode of the whole switch.": add that the ISL ports must then be set to E (tested by `pt-default-f-mode-plan`). Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_interfaces.html
- `33`, section `edge-switch-npv`: add the traffic map (tested by `pt-reserved-uplinks`), the loss of the configuration when NPV is enabled, no loop devices, and NPIV for virtual machines. Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_npv.html
- `33`, section `vsan-trunking`: add that an ISL to a switch of another vendor stays without a trunk, so one VSAN per link (tested by `pt-other-vendor-two-vsans`). Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_trunking.html
- `33`, section `topologies`: add the ISL between two cores of the same fabric for traffic between arrays (tested by `isl-array-replication-cores`), and in `isl-options` the members of different lengths (tested by `isl-two-fiber-routes`). Source: https://www.cisco.com/c/dam/en/us/td/docs/dcn/whitepapers/design-a-reliable-and-highly-available-fibre-channel.pdf
- `33`, section `isl-options`: in-order delivery isn't mentioned: disabled by default, possible per VSAN, slower recovery (tested by `isl-in-order-delivery-scope`). Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/configuring_fc_routing_services.html
