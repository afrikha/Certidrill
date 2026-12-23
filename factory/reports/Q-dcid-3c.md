# Q-dcid-3c: question report (2026-12-23)

44 questions in `content/dcid/questions/storage/`, prefix `dcid-3c-`: 3.3.3 = 17 (`os-*`), 3.4.1 = 27 (`opt-*`). Types: single 32, multi 7, dragdrop 3, ordering 2. Difficulty: 11 easy, 23 medium, 10 hard. 19 questions have an exhibit. The correct option is the longest in 3 of 32 `single` questions.

Check: `CERT=dcid npx tsx factory/validate.ts --prefix dcid-3c-` gives `0 problem(s)`.

## Sources (read on 2026-12-23)

- www.cisco.com with WebFetch, which returns extracts and not the full text: MDS 9.x interface buffers; MDS 9.x congestion management (characters 0 to 190,000 of 297,000); slow-drain FAQ; NVMe paper c11-743772; UCS and MDS paper; RoCE storage over VXLAN; FlexPod M7 design guide; FlashStack M7 design guide (characters 60,000 to 160,000 of 170,000); UCS RoCEv2 guide 4.2, Linux chapter; UCS Manager 6.0 direct-attached storage.
- Two Cisco PDFs (slow-drain white paper of 2016, SAN design paper of 2017) came back unreadable. The text was extracted from the copy that WebFetch stored outside the repository.
- NVM Express: two pages on NVMe/TCP. RFC 7143, 8166, 8267 and 8881 with `curl`: opened, and only parts of 8166 and 8267 read; 7143 and 8881 support well-known facts (SCSI over TCP, shared files).
- Each www.cisco.com fetch was alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent.

## Doubts

- Invented figures, all in the stem or exhibit: loads, costs of the bids, cores used by NVMe/TCP, counters of the ports, distances. Calculations use nominal speeds.
- `os-speed-upgrade-no-gain`: "about half of the time" is a division (500 credits for 960 needed), not a quotation.
- `os-single-director-old-hosts`: the congestion guide starts DIRL for overutilization with the tx-datarate counters, and doesn't recommend it with the tx-overutilization counter. The question names no counter.
- `opt-vic-rocev2-other-subnet` and `opt-mu-rocev2-plan-errors`: limits of the 4.2 UCS Manager guide for Linux. A later release wasn't checked. The first question gives the limits in its exhibit; the second relies on the guide (no bond, no boot from an NVMe over Fabrics namespace).
- `opt-boot-stateless-ip-pod`, `opt-mu-ip-only-pod`, `opt-datastore-change-protocol`: the support limits come from the FlashStack guide for one hypervisor and one array. The stem or the exhibit gives them.
- `opt-first-hosts-nvme-fc`: the need for a SAN switch between hosts and array is a FlashStack sentence on directly connected ESXi hosts. The exhibit gives it as a condition of the array vendor.
- `opt-nfs-copied-from-iscsi`: the guide says that NFS redundancy relies on the IP network. The failure of the copied design is a consequence of the VLAN placement in the stem.
- `opt-separate-without-fc` (dedicated Ethernet switches for storage), `opt-temporary-files` (local drives) and `opt-mu-reasons-for-san` rest on general design principles, not on one Cisco recommendation.
- Avoided, as the pipeline notes ask: Ethernet mode for FCoE storage ports, a port channel in place of iSCSI multipathing, a "recommended" oversubscription ratio, latency figures of NVMe transports.

## Overlap with the other batches

Compared with the stems of `dcid-1a-` to `dcid-2c-`. A question on the four vHBAs for SCSI and NVMe was not written, because `dcid-2c-fc-nvme-vhba-layout` tests it; direct attachment that becomes too small was left to `dcid-2b-fcm-growth-to-three-domains`. Neighbors that remain: `os-isl-two-failures` and the bandwidth questions of `dcid-2a-bw-*` (other links); `opt-mu-eliminates-rocev2` and `dcid-1a-rv-mu-existing-fabric-needs` (opposite question). In this domain: `opt-no-shared-switch` and `opt-separate-without-fc` are close to `dcid-3b-iq-independent-of-lan-policy` and `dcid-3a-isc-no-common-switch` (physical separation, other requirements); `os-first-bottleneck` is close to `dcid-3b-iq-array-ports-full` (full array ports: SAN here, iSCSI there); `os-dd-finding-response` is close to `dcid-3a-fcq-dd-problem-response` (QoS there).

## Chapter to complete / correct

- `35-storage-deployment-options`, section `high-performance`: the table says of RoCEv2 "Routed links, but keep it inside a building or a campus". Add that the adapter may be stricter: Cisco's UCS guide says "Layer 3 routing is not supported", "RoCEv2 does not support bonding" and "Booting from an NVMeoF namespace is not supported". Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/RoCEv2-Configuration/4-2/b-RoCE-Configuration-Guide-4-2/b_RoCE_Config_Guide_Test_chapter_011.html
- `35`, section `coexistence`, after "Companies can therefore add NVMe hosts and arrays in phases, on the same SAN.": add that a volume isn't presented with two protocols (the data moves to a new volume), and that boot from SAN uses SCSI over Fibre Channel or iSCSI, not NVMe over Fabrics, in the FlashStack guide. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_m7_vmware_8_ufs_fc.html
- `35`, section `traditional`, NFS row "an address per controller that the array must move": add that NFS redundancy relies on the IP network, so its VLAN must exist on both sides. Same source.
- `35`: NFS over RDMA isn't mentioned (tested by `opt-shared-files-less-cpu`). Source: https://www.rfc-editor.org/rfc/rfc8267.html
- `35`, section `traditional`: a Nexus pair that provides both the LAN and the two SAN fabrics isn't mentioned (tested by `opt-two-switches-lan-and-san`). Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flexpod_m7_imm_vmware_design.html
- `34-san-oversubscription`, section `credits-distance`: "They come from a pool shared by a group of ports, require the Enterprise license, and are set on both sides of the link." The guide says that the numbers don't have to match on the two sides, because the average frame size can differ in each direction. Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_interface_buffers.html
