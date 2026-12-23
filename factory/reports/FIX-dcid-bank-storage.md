# FIX-dcid-bank-storage

Correction pass on the DCID bank, domain `storage` (137 files, `content/dcid/questions/storage/`, read in full; the figures, subnets, FC ID matches and link counts were recalculated). 19 files changed, none created or deleted. Ids, objectives, types, difficulty and `status: draft` kept. `CERT=dcid npx tsx factory/validate.ts --prefix dcid-3`: 137 files, 0 problem(s). `npm run -s content:validate -- --cert dcid`: 684 files, 0 problem(s), 0 warning(s). The right answer is the longest option in 17 of 101 `single` questions.

## Changed files

- dcid-3b-isl-equal-cost-surprise: the exhibit gave the same cost to 512 and 256 Gbps, which doesn't fit default costs of 1000 at 1 Gbps and 500 at 2 Gbps. It now compares 960 and 704 Gbps, as costs calculated by FSPF and no longer as "the result of a test". Release named (NX-OS 9.4; the multiplier exists from 9.3(1)). Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/configuring_fc_routing_services.html
- dcid-3a-fcq-ucs-new-class: rewritten. It was the same calculation, with the same weights, as dcid-3b-iq-ucs-weight-choice. It now tests a documented rule: the Fibre Channel class is reserved for FCoE, and other traffic with its CoS value is remarked to 0. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0/b_UCSM_Network_Mgmt_Guide_chapter_01000.html
- dcid-3a-fcq-tenant-ceiling: rewritten. It had the same decision as dcid-3b-iq-test-servers-ceiling. It now asks for the new percentage of the ingress rate limit when the port goes from 32 to 64 Gbps (16 / 64 = 25 %). Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/qos/cisco-mds-9000-nx-os-qos-configuration-guide-9x/configuring_qos.html
- dcid-3b-iq-independent-of-lan-policy: rewritten. "Separate switches" was already the answer of dcid-3a-isc-no-common-switch and dcid-3c-opt-no-shared-switch, and it rested on general reasoning. It now tests a queuing policy attached to the storage ports against one attached to the system. The stem gives the precedence of the interface policy, because the page doesn't state it. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-queuing-and-scheduling.html
- dcid-3a-fcq-independent-of-policy: the stem now says that the allowed VSANs can be chosen for each ISL. Trunking guide added as second reference (page read by Q-dcid-3b, not reopened). Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_trunking.html
- dcid-3a-isc-mu-bonded-host: each controller now has its own port channel to both switches. Before, the portal could have been on the lost switch only, which made option c defensible. No source needed (facts of the stem).
- dcid-3c-opt-mu-rocev2-plan-errors: release named (UCS Manager 4.3) and reference moved from the 4.2 guide to the 4.3 one, which confirms the limits (no bonding, no boot from an NVMeoF namespace, no fabric failover). Line 3 is now native NVMe multipath, because the 4.3 guide prefers it to Device Mapper for RHEL 9. Sources: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/VIC-Configuration-Guide/4-3/b-vic-configuration-guide-4-3/m_guidelines-and-limitations.html and https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/VIC-Configuration-Guide/4-3/b-vic-configuration-guide-4-3/m-rdma-over-converged-ethernet--roce--version-2.html
- dcid-3c-opt-vic-rocev2-other-subnet: release named (UCS Manager 4.3), same 4.3 reference (Layer 3 routing and bonding not supported). Source: the first of the two pages above.
- dcid-3c-opt-datastore-change-protocol: the stem now says that adapters, SAN and array support NVMe/FC (condition asked by C-dcid-7). No source needed.
- Reference title completed with "- Cisco", as the full title of the page: dcid-3a-fcq-dd-problem-response, dcid-3a-fcq-keep-zoning-model, dcid-3a-fcq-mu-conditions, dcid-3a-fcq-priority-in-slow-link, dcid-3a-fcq-same-flow-two-zones, dcid-3c-os-discard-after-100-ms, dcid-3c-os-first-bottleneck, dcid-3c-os-mu-protect-shared-isl, dcid-3c-os-single-director-old-hosts, dcid-3c-os-which-host-new-adapter. Read on the zoning page: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/configuring_and_managing_zones.html. For the congestion page, the title follows the form of the same guide and of the DCID quizzes: the reading tool returned only the chapter name.

## Notes of the pipeline (DCID)

- Port channel in place of iSCSI multipathing: no question depends on it. dcid-3a-isc-mu-bonded-host and dcid-3a-isc-two-sessions are decided by the single session and the single TCP connection given in the stem.
- SCSI and NVMe on one SAN: used only with its conditions (dcid-3c-opt-first-hosts-nvme-fc, -datastore-change-protocol, -ord-phased-nvme-fc).
- Four links at most in a UCS SAN port channel: not concerned. The port channels of this domain are between MDS switches, where the guide allows 16 members.
- FCoE storage port, change of Fibre Channel mode of a fabric interconnect, VIC 15230, UCS Central, synchronous replication: not used here. The restart and the erased configuration in dcid-3b-pt-npv-consequences and dcid-3b-pt-order-npv-conversion concern an MDS switch, and the NPV chapter confirms them.

## Doubts of the Q- reports settled without a change

- First matching class map, higher priority for a flow in two zones, isolation after a merge, decreasing weights: confirmed (MDS QoS chapter).
- Virtual links and QoS priorities, no-credit-drop only on edge ports and off by default, congestion-drop not below 200 ms, rate limiting valid for overutilization: confirmed (MDS congestion chapter).
- `bandwidth percent` is a minimum, and the remaining bandwidth is shared: confirmed (Nexus 9000 queuing chapter). This covers dcid-3b-iq-share-against-migration and dcid-3b-iq-dd-requirement-treatment.
- One initiator name for a multipath boot, no boot parameters in the Global boot policy: confirmed (UCS Manager 6.0 server boot chapter).
- NPV port types, no loop devices, no local switching, traffic map, F port channel only in active mode: confirmed (MDS NPV and port channel chapters).

## Close pairs left

- dcid-3b-iq-array-ports-full and dcid-3c-os-first-bottleneck: the first asks if QoS helps on a full Ethernet port, the second asks for the first bottleneck of a SAN.
- dcid-3c-opt-no-shared-switch and dcid-3c-opt-separate-without-fc: opposite answers, and each stem gives the reason (the team knows Fibre Channel, or operates Ethernet only).
- dcid-3a-isc-fabric-failover-off and dcid-2b-sp-failover-or-teaming (compute): same setting, but iSCSI multipathing here and a team of the operating system there.

## Not confirmed / left as is

- dcid-3a-isc-fabric-failover-off: no page read says that fabric failover hides the loss from the operating system. The stem states it.
- dcid-3c-opt-mu-rocev2-plan-errors and dcid-3c-opt-vic-rocev2-other-subnet: no RoCEv2 guide found for UCS Manager 6.0, so both name release 4.3.
- dcid-3b-isl-order-speed-upgrade, dcid-3b-pt-order-npv-conversion, dcid-3a-isc-or-split-vlan: the order follows from documented effects, not from a Cisco procedure.
- dcid-3b-isl-equal-cost-surprise: the page gives no cost for these two bandwidths. The exhibit gives the equality.
- Pages not reopened (read by the question writers): trunking, interfaces, interface buffers, marking, classification, FlashStack and FlexPod guides, NVMe papers, the two PDFs, RFCs, Intersight and VMware pages.

## Priority for the human review

- dcid-3b-iq-independent-of-lan-policy: the precedence of an interface queuing policy over the system policy is given in the stem and not by the cited page. The id no longer describes the content.
- dcid-3a-isc-fabric-failover-off: the behavior that decides the answer is given only by the stem.

## Chapter to complete / correct

- `32-storage-qos`, section `ucs-classes`, table row "**Fibre Channel** | The vHBAs | Always present, no drop": add that the class is reserved for FCoE and that other traffic with its CoS value is remarked to 0 (tested by dcid-3a-fcq-ucs-new-class). Source: the UCS Manager 6.0 QoS page above.
- `32`, section `fc-methods`, row "**Ingress rate limit** on a port": add that the limit is a percentage of the port speed, to recalculate when the speed changes (tested by dcid-3a-fcq-tenant-ceiling). Source: the MDS QoS page above.
- `32`, section `iscsi-options`: add that a queuing policy can be attached to the system (all the ports) or to an interface, and that a change is disruptive (tested by dcid-3b-iq-independent-of-lan-policy). Source: the Nexus 9000 queuing page above.
- `35-storage-deployment-options`: for the limits of RoCEv2 on a VIC proposed by Q-dcid-3c, cite the 4.3 guide above instead of the 4.2 one.

## Access

Each www.cisco.com page was fetched with WebFetch, alone in its message, never with curl. WebFetch returns extracts, not the full text. No refusal, no instruction addressed to an AI, no git command, no sub-agent.
