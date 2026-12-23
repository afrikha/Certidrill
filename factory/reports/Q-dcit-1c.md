# Q-dcit-1c: 60 questions, DCIT, domain `network` (ACI)

Files: `content/dcit/questions/network/dcit-1c-*.yaml`. `CERT=dcit npx tsx factory/validate.ts --prefix dcit-1c-`: 60 files, 0 problem.

| Objective | 1.4.2 | 1.4.3 | 1.4.4 | 1.4.5 | 1.4.6 |
|---|---|---|---|---|---|
| Questions | 13 | 10 | 13 | 12 | 12 |

- Types: single 44, multi 10, dragdrop 4, ordering 2. Difficulty: 15 easy, 31 medium, 14 hard. 31 questions have an exhibit (more than a third: these objectives are read from outputs).
- Right answers of the `single` questions: 11 in each position. The right answer is the longest option in 11 of 44, by a few characters except `ex-scope-classification` (41 against 31, a scope name).

## Sources read on 2026-12-23 (www.cisco.com, WebFetch: extracts, not full text)

- Tech notes 220876, 221206, 218029, 218194, 218032, 218030, 218035, 218037, 218013, 217991, 217712, 222741, 218046, 221994, 222179.
- ACI L3Out white paper (first 200,000 characters of 280,143), contract guide (characters 0 to 200,000 and 290,000 to 390,000), endpoint learning white paper (whole, in two parts).
- Guides 6.2(x): Layer 2 (endpoint groups, overlapping VLAN validation, bridge domains), Virtualization (VM networking, VMware VDS). Layer 3 guide 5.3(x), tenant routed multicast: no 6.x edition was looked for.
- 218194 was read, but no question uses it.

## Doubts

- **Fictional values** in all the exhibits. Command layouts come from the notes, shortened. Comparison tables (rules and ports, policy counters, ARP events, multicast state, prefixes) are summaries, not command output.
- `ap-validation-after-reload`, `ap-validation-advice`: note 221206 only. The question shows the port after the reload, as the pipeline asks.
- `ap-port-local-same-bd`: the guide requires different bridge domains, but gives no fault for the violation. The failure is stated in the stem.
- `tn-reverse-filter-ports`: no page read prints the return rule when the option is cleared. The ports of the two rules are therefore in the exhibit.
- `tn-policy-cam-full`: the counter names come from note 218030; the values, and the maximum of 65536, are invented.
- `fw-stale-remote-entry`: the white paper describes the symptom and the `clear` command. That the endpoint table is read before the route is documented for the pervasive route (note 218013).
- `ex-connected-subnet-test`: class 1 for the directly connected subnet is from the L3Out white paper. The server is on the border leaf, because without a contract the bridge domain subnet is there only with a local endpoint.
- `ex-transit-route-tag`: the stem says that the routers keep the tags.
- `fw-l2-multicast-querier`: asks only which settings start the queries, not what the receivers see without a querier (doubt 2 of C-dcit-3).
- Overlaps to check in the correction pass: stale endpoint (`dcaci-2a-clear-one-remote-endpoint` asks for the command, here the diagnosis) and preferred group (chapter 18 table).

## Chapter to complete / correct

- `19-aci-packet-forwarding`, section `multicast`, "with **Optimized Flood**, it goes only to multicast router ports": the 6.2(x) bridge domain page describes it with nodes (ingress border leaf, or bridge domain nodes and border leaf nodes, according to the hardware). The wording with router ports was seen only for MLD, in a search summary. The worked case "Optimized Flood has no port for the group" depends on it. No question uses it. https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l2-configuration/cisco-apic-layer-2-networking-configuration-guide-62x/bridging-62x/bridge-domain-subnets.html
- `19-aci-packet-forwarding`, section `multicast`: add that with inter-VRF multicast, each leaf with the receiver VRF also needs the source VRF. https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-centric-infrastructure-simulator/222741-configure-tenant-routed-multicast-trm.html
- `17-aci-discovery-access-policies`, section `access-symptoms`, "Another VLAN, or VLAN scope **Port Local** within its limits": name the limits (different bridge domains, ports and VLAN pools). https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l2-configuration/cisco-apic-layer-2-networking-configuration-guide-62x/epgs-62x/endpoint-groups.html
- `17-aci-discovery-access-policies`, section `access-chain`, "With **Enforce Domain Validation**, the VLAN is not programmed.": add that the setting can't be cleared. https://www.cisco.com/c/en/us/support/docs/software/aci-data-center/221206-understand-aci-enforce-domain-validation.html
- `18-aci-vmm-tenant-policies`, section `contract-evidence`: missing and used by questions: scope Application Profile, export of a contract to another tenant, direction of contract inheritance, intra-EPG isolation, full policy CAM. https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-743951.html and note 218030.
- `110-aci-external-connectivity`: missing and used by questions: BGP sessions only from the primary address of an SVI, class 1 of the directly connected subnet (https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/guide-c07-743150.html); **Send Redistributed LSAs into NSSA Area**, route tag of transit routes, the two shared scopes of a shared L3Out (https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/218046-troubleshoot-aci-external-forwarding.html).

## Access

- **One slip**: a www.cisco.com WebFetch (white-paper-c11-739989, the old address of the endpoint learning white paper) went out in the same message as a local `grep`. All the other www.cisco.com fetches were alone in their message. No effect on the facts.
- No refusal (401, 403, 429), no page instruction addressed to an AI in the extracts read. No git command, no sub-agent, no page saved.
