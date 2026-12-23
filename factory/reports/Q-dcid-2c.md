# Q-dcid-2c: 52 questions, objectives 2.3.3, 2.4.1, 2.5.1 (2026-12-23)

Files: `content/dcid/questions/compute/dcid-2c-*.yaml`, prefixes `fc-` (2.3.3, 12), `x-` (2.4.1, 23), `ai-` (2.5.1, 17). English only, draft.

- Types: single 37, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 26 medium, 13 hard. 21 exhibits, all of 15 lines at most.
- Right answers of the `single`: a 9, b 9, c 10, d 9. The right answer is the longest option in 7 of 37.
- `CERT=dcid npx tsx factory/validate.ts --prefix dcid-2c-`: 0 problem. `content:validate`: 0 problem, 0 warning.
- Four drafts on IFM links, server ports and X-Series Direct ports were replaced, and one on vendor values, because the batches `dcid-2a-` and `dcid-2b-` already test these decisions. Close but different: `dcid-2c-fc-mu-belongs-in-policy` and `dcid-2b-ap-multi-scope` (Fibre Channel against Ethernet policy).

## Sources

Read today with WebFetch, each `www.cisco.com` page alone in its message except one (see Access):

- UCS Manager 4.2 storage policies; fNIC Tunables Guide; Intersight VIC guide, guidelines page (nothing on Fibre Channel, not cited); FlashStack VSI M7 design (both parts).
- X9508 installation overview, data sheet and spec sheet; 9108 25G IFM spec sheet; X210c M8 spec sheet; X410c M8, X580p, X9516 and X-Series Direct data sheets; Intersight data sheet.
- FlashStack AI POD design (both parts); AI POD training design (first 100,000 characters); C885A M8 specifications; C845A M8 data sheet.
- The three spec sheets came back as unreadable PDF: text extracted from the copies stored by WebFetch, outside the repository.

Intersight Help Center (server and chassis policies) with Playwright; NVIDIA MIG user guide with curl. The 9108 100G fabric interconnect and IFM spec sheets were read only in the copies of C-dcid-5, and aren't cited.

## Doubts

- **VIC 15230 with the 100G IFM**: the X210c M8 spec sheet still contradicts itself. The questions show the bandwidth in the exhibit.
- **X580p per chassis**: the data sheet extract says four nodes, the installation guide and the Intersight help say two. The number is in the exhibit when it decides (`x-chassis-count-gpu-hosts`).
- **X440p with M8 nodes**: the installation guide limits it to M6 and M7, the X210c M8 spec sheet offers it. No question depends on it: the X440p options fail on slots, or on the mix with an X580p.
- **Private Virtual Appliance**: the data sheet only labels it "private (air-gapped)", and "connected" for the other one. `x-management-isolated-site` rests on these words.
- **LUN queue depth on Windows**: 20 to 255 "dynamic" in the fNIC guide, 1 to 254 (default 20) in the UCS Manager guide. No question uses the range.
- Invented figures, all given in the stem or exhibit: loads per host, array limits, requests per copy, cooling per rack, pending I/Os.

## Chapter to complete / correct

- **24-adapter-policies**, section `fc-queues`: "A host that needs both protocols gets separate vHBAs." Add that the number of I/O queues also differs: the `fc-nvme-initiator` policy of Intersight uses 16 queues, the standard VMware policy one, so that several cores serve them. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_m7_vmware_8_ufs_fc.html
- **24-adapter-policies**, section `fc-timers`: "For a boot vHBA, 5 seconds or less." Add that a FLOGI timeout of 20 seconds or more can make the SAN boot fail, and that 4,000 ms is the PLOGI value for a Windows boot vHBA. Source: the UCS Manager 4.2 storage page already linked by the chapter.
- **25-ucs-x-design**, section `pcie-nodes`, list after "decide the placement": add that the X-Fabric cards require two CPUs in the X210c M8 (https://www.cisco.com/c/dam/en/us/products/collateral/servers-unified-computing/ucs-x-series-modular-system/x210cm8-specsheet.pdf), and that GPUs joined by NVLink must be assigned to the same server (https://intersight.com/help/saas/resources/server_policies).
- **25-ucs-x-design**, section `compute-nodes`: "two M.2 drives for the boot". Add that the SATA version has hardware RAID and the NVMe version is pass-through, and that a front mezzanine module can hold two small GPUs instead of the drives. Source: X210c M8 spec sheet.
- **25-ucs-x-design**, section `power-management`: add the Intersight Private Virtual Appliance for an isolated site. Source: https://www.cisco.com/c/en/us/products/collateral/cloud-systems-management/intersight/intersight-ds.html
- **26-compute-ai-ml**: add that a group of two GPUs has a single backend link, so copies behind another leaf cover its loss, and name MIG (up to seven instances on the 141 GB GPU). Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_aipod_secure_enterprise_ai_factories_design_guide.html

## Access

- **One rule slip**: the WebFetch of the Intersight VIC guide (guidelines page) went out in the same message as a local `sed`/`grep` on the course chapters. All the other `www.cisco.com` fetches were alone. No effect on the facts: the page isn't cited.
- No page refused access, and none addressed an instruction to an AI. No `curl` on `www.cisco.com`, no git command, no sub-agent, nothing downloaded into the repository.
