# C-dcid-6: course chapters 31, 32, 33, 34 (2026-12-23)

English only, in `content/dcid/course/chapters/`. Check: `npx tsx factory/check-cert.ts dcid 31-iscsi-design 32-storage-qos 33-fibre-channel-ports-isl 34-san-oversubscription` → 0 problem for these chapters.

| Chapter | Objectives | Words (`wc -w`) |
|---|---|---|
| 31-iscsi-design | 3.1.1 | 2,162 |
| 32-storage-qos | 3.2.1, 3.2.2 | 2,152 |
| 33-fibre-channel-ports-isl | 3.3.1, 3.3.2 | 2,140 |
| 34-san-oversubscription | 3.3.3 | about 2,175 |

Only 25 to 60 words are left in each for the correction pass.

## Points of the pipeline notes

- **Port channel in place of iSCSI multipathing: still not settled by a Cisco sentence.** The pages read recommend several NICs per host, both controllers, port binding and round robin; none forbids LACP. Chapter 31 compares what each one protects (links, or whole paths to a controller). That comparison is reasoning, not a quotation. A question must state a requirement that decides: loss of a controller, a VLAN fault, or two fabric interconnects.
- **SCSI and NVMe sharing one Fibre Channel fabric**: not treated here (chapter 35).

## Doubts (no question may depend on them)

1. **Port binding with two subnets.** The FlashStack vSphere 8.0 guide asks for port binding, and its example uses two VLANs and two subnets. The operating system vendor's rule for that case was not read. The chapter only says that it depends on the system and the subnets.
2. **At least eight sessions per host** belongs to one array, not to iSCSI.
3. **Isolation of A and B on a vPC pair.** The FlashStack guide allows both iSCSI VLANs on the peer link. The risk of a shared change is my reading.
4. **Direction of zone-based QoS.** The guide says "each frame matching this zone" and doesn't speak of directions. The chapter repeats this wording. No question on the direction for a zone; for a policy map, Cisco's example writes both directions.
5. **"High" data priority.** One sentence of the QoS guide says that high priority gives absolute priority over all other traffic, while the data queues use weights (50/30/20 by default). The chapter gives absolute priority to control traffic only. Give the weights in the exhibit.
6. **iSCSI TLV** comes from the Nexus 5600 guide (7.x), an old platform: principle only (lossy or lossless). The MTU of 2158 for FCoE is the value of its example.
7. **Default of a Nexus or UCS switch for iSCSI** ("ordinary traffic without a policy") is a general statement, not a quotation.
8. **Oversubscription ratio.** The 5:1, 4:1 and 3:1 values come from a 2016 paper, as an example. The rule "ISL bandwidth at least equal to storage bandwidth" comes from a Cisco blog (2022), so it isn't in the source list. No question on a "recommended ratio": give the load.
9. **Credits.** Defaults (32G: E 500, F 32; 64G: E 1,000, F 100) and credits per km come from the 9.x guide. The 31 km figure is my division, for full frames. One example of the guide has a wrong speed label. A question gives the credits per km and the available number.
10. **FSPF above 128 Gbps**: the guide says that cost calculation issues can occur. No question on the exact cost of a port channel.
11. **DIRL**: 50 % reduction and 25 % recovery steps, read on the guide. Support by module, NPV mode and default thresholds weren't checked: no question on them.
12. **Port channel default mode**: Active since 8.4(1) in the text, but DCCOR chapter 31 notes that some examples of the guide still show On. Write the mode in the stem.
13. **Nominal speeds** in every calculation, as in chapter 22.
14. The SAN design paper dates from 2017: principles kept (core-edge, two fabrics, members on several line cards), no model named.

15. **UCS system classes and MTU rules** (chapters 31 and 32) and the VSAN and trunking facts (33) come from DCCOR chapters 23, 31 and 33: those Cisco pages weren't reopened today. The jumbo frame symptom (login works, large transfers fail) is general knowledge.

## For the question writers

- 31: paths = host interfaces × reachable portals, per VLAN. Say whether boot and running system use separate addresses.
- 32: say which queues are busy before asking for a share; say read or write.
- 33: say what fails (a link, a line card, a switch), and count the remaining members.
- 34: say whether the load is per fabric or for both, and which failures are combined.

## Access

- `www.cisco.com` was read with WebFetch only, each page alone in its message, never with curl.
- The slow-drain white paper (PDF) came back unreadable: I extracted the text from the copy that WebFetch had stored outside the repository. The SAN design paper and the FCIA roadmap were read from the copies made today by the architect in the scratch folder.
- Long pages read in part: interfaces and congestion chapters (first 200,000 characters), zones chapter (first 100,000).
- WebFetch returns extracts: check the wording before quoting.
- A mirror host that a search proposed was not opened. No page refused access, none carried an instruction to an AI. No git command, no sub-agent, `course.yaml` untouched.

## Pages used

MDS 9.x: `configuring_interfaces`, `configuring_interface_buffers`, `configuring_portchannels`, `configuring_npv`, `congestion_avoidance_isolation`, `configuring_fc_routing_services`, `configuring_and_managing_zones`, `configuring_qos`; `q-and-a-c67-2437929`; `whitepaper-c11-737315.pdf`; SAN design paper (2017); FlashStack: `flashstack_vsi_vmware_vsphere_70`, `flashstack_vsi_xseries_70u2_design`, `flashstack_m7_vmware_8_ufs_fc`, `ucs_flashstack_vsi_m5_multipod`; Nexus 5600 iSCSI TLV; RFC 7143; `blogs.cisco.com` (noisy neighbor, check only).
