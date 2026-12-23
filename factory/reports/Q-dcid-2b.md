# Q-dcid-2b: questions 2.2.2, 2.2.3, 2.3.1, 2.3.2 (2026-12-23)

61 questions in `content/dcid/questions/compute/`, prefix `dcid-2b-`, English only, all draft.
Check: `CERT=dcid npx tsx factory/validate.ts --prefix dcid-2b-` → 61 files, 0 problem.

| Objective | Questions | single | multi | dragdrop | ordering |
|---|---|---|---|---|---|
| 2.2.2 | 16 | 12 | 3 | 1 | 0 |
| 2.2.3 | 17 | 12 | 3 | 1 | 1 |
| 2.3.1 | 16 | 12 | 2 | 1 | 1 |
| 2.3.2 | 12 | 9 | 2 | 1 | 0 |

- Difficulty: 15 easy, 31 medium, 15 hard. Exhibits: 22.
- `single`: right answers a 9, b 13, c 15, d 8. The right answer is the longest option in 3 of 45, the shortest in 8.
- Three drafts were replaced after a comparison with the `dcid-2a-` files, because they tested the same decision (third-party SAN switch, target of a pin group, one vNIC per fabric for bandwidth). A fourth, on ESXi teaming, became a question on Hyper-V.
- Close to another batch, kept: `ap-vendor-values` (Ethernet policy) and `dcid-2c-fc-vendor-value-one-cluster` (Fibre Channel policy); `das-xdirect-free-ports` and `dcid-2a-st-x-direct-port-plan` (different calculations).

## Sources read today

- UCS Manager 6.0 storage guide (SAN ports and port channels; direct attached storage), 6.0 server guide (service profiles), 4.3 server guide (server boot), 4.3 network guide (network-related policies, first 100,000 characters).
- Appliance port tech note 116075; teaming tech note 200519; X-Series Direct "Connecting the Fabric Interconnect"; Intersight storage best practices; Intersight VIC guide (guidelines); VIC 15000 Ethernet fabric paper (whole); VIC tuning paper; FlashStack X-Series design (first 100,000 characters).
- Intersight Help Center, with Playwright: domain policies, server policies, server profiles.

WebFetch returns extracts, so the wording of the `www.cisco.com` pages is a paraphrase in the questions, never a quotation.

## Points for the review

- Facts that rest on the exhibit or the stem, on purpose: one LAN connectivity policy per profile (`sp-policy-exception`); four appliance ports per fabric interconnect (`das-appliance-port-limit`); limits of the VIC (`ap-interrupt-budget`); rules for RoCEv2 with VMQ (`ap-separate-roce-vmq`).
- No question depends on the doubts of C-dcid-4 and C-dcid-5: restart after a change of Fibre Channel mode, Ethernet mode of FCoE and unified storage ports, effect of *Warning* on an appliance port, interrupts on ESXi, RoCEv2 with GENEVE.
- `fcm-multi-edge-two-settings` states Ethernet end-host mode for appliance ports on X-Series Direct only, the one system whose guide says it.
- `fcm-no-npiv-upstream` rests on the statement that end-host mode is NPV and needs NPIV upstream, and that both ends are E ports in switch mode (X-Series Direct guide and storage best practices).
- `das-active-controller-fabric` and `das-multi-filer-failures`: the failover of the filer is given in the stem or the exhibit; the path through the upstream network is in tech note 116075.

## Chapter to complete / correct

1. **22-ucs-storage-connectivity**, section "Bandwidth from the server to the SAN": the table line "5 x 32G FC               160 Gbps     128 Gbps" and the sentence "If one more link may fail at the same time, five are needed." The UCS Manager 6.0 guide says that a Fibre Channel port channel has at most four uplink ports, and at most two such port channels in a domain. The Intersight port policy help also gives the number 4 for the FC uplink port channel, but its wording may mean the number of port channels. If the limit is confirmed, five links are possible only as individual uplinks or in more than one port channel: say so. The wording of both pages should be read again, and the `dcid-2a-st-*` questions with more than four links in one port channel (for example `dcid-2a-st-fewest-unified-ports`) checked against it.
   https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-san-ports-and-port-channels.html and https://intersight.com/help/saas/resources/domain_policies
2. **22**, section "Fibre Channel end-host mode or switch mode", table line "SAN pin groups | Available | Ignored": add that a vHBA pinned statically isn't pinned again when its uplink goes down. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-direct-attached-storage.html
3. **22**, same section, sentence "One owner for zoning in each VSAN.": add the zoning types tested by `das-zoning-type` (one zone per vHBA and storage port by default, one zone per vHBA with several targets when the number of zones becomes too high). Same page as point 2.
4. **22**, section "Direct-attached storage: which port, which mode", list "Appliance ports": add trunk mode with tags from the storage system and one VLAN per protocol, or access mode if the storage can't tag. https://www.cisco.com/c/en/us/support/docs/servers-unified-computing/ucs-5100-series-blade-server-chassis/116075-ucs-app-connectivity-tshoot-00.html
5. **23-service-profiles-vic**, sentence "A policy with a **static** MAC address can be attached to only one profile: use pools": add that it can't be attached to a template either. https://intersight.com/help/saas/configure/servers
6. **24-adapter-policies**, table line "Processing on the core where the application runs | **Accelerated RFS**": add that it is disabled by default and available on Linux only. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/4-3/b_UCSM_Network_Mgmt_Guide_4_3/b_UCSM_Network_Mgmt_Guide_chapter_01010.html

## Access

- `www.cisco.com` was read with WebFetch only, never with curl. **One slip against the rules**: the fetch of the FlashStack X-Series design guide went out in the same message as a local shell command (reading DCCOR questions). No effect on the facts. The 13 other fetches were alone in their message.
- No page refused access, and none addressed an instruction to an AI. No git command, no sub-agent, nothing downloaded into the repository.
