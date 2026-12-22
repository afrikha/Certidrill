# Q-dcaci-1c — questions report (2026-12-22)

43 standalone questions in `content/dcaci/questions/infrastructure/dcaci-1c-*.yaml`, English only, all draft.

- Objectives: 1.6.4 = 9, 1.6.5 = 10, 1.6.6 = 15, 1.6.7 = 9.
- Types: single 32, multi 7, dragdrop 3, ordering 1. Difficulty: 12 easy, 20 medium, 11 hard (28 / 47 / 26 %).
- Exhibits: 15 questions, all in the `exhibits:` field. Correct option of the single questions: 8 times each of a, b, c, d.
- Check: `CERT=dcaci npx tsx factory/validate.ts --prefix dcaci-1c-` → 0 problem(s).

## Sources read

ACI Contract Guide (white paper), ACI Design Guide, ACI Fundamentals 6.2(x) (policy model), APIC Basic Configuration Guide 6.2(x) (contracts, exceptions, inheritance, preferred group, intra-EPG contracts, uSeg EPGs for bare metal, routing within a tenant), APIC Security Configuration Guide 6.2(x) (endpoint security groups). Every page cited in a question was downloaded with HTTP 200.

## Doubts for a human reviewer

1. **Exhibits**: nothing was run on a fabric and no payload was posted to an APIC. The `show zoning-rule`, `show zoning-filter` and `packet-log deny` layouts come from the Contract Guide, with names and columns removed or changed. `dcaci-1c-ctr-deny-over-vzany` combines rows of two examples of the guide (vzAny permit, and a deny between two EPGs). The other text exhibits are lists of settings, not APIC output.
2. **IGMP querier** (`dcaci-1c-bd-igmp-querier`): the Design Guide describes Optimized Flood and the "Enable querier" option. That the stream stops after some minutes is deduced from normal IGMP snooping aging, not read on a Cisco page.
3. **DHCP relay** (`dcaci-1c-bd-dhcp-primary-subnet`): based on one line of the Design Guide (requests are sourced from the primary subnet). No newer option was looked for.
4. **uSeg and proxy ARP** (`dcaci-1c-epg-isolation-proxy-arp`, `dcaci-1c-epg-isolation-pvlan`): only in the Contract Guide. The symptom of the first stem (no access inside the subnet, access to other subnets) is deduced from it.
5. **Contract shared by EPGs and ESGs** (`dcaci-1c-esg-replace-shared-contract`): follows chapter 17. The migration page asks for replacement contracts with the same filters, which gives the same answer.
6. **Out-of-band EPG with an ESG** (`dcaci-1c-esg-contract-partners`): wrong because it is not in the list of supported relations; the page does not exclude it by name.
7. **Not used as a deciding fact**: external EPG inside an ESG, selection of a VM by name in an ESG, labels with ESGs, absolute priority numbers (the exhibit shows them), policy compression, BD Enforcement Status, domain validation.

## Overlap

Compared by keyword with the questions present in `external/`, `forwarding/`, `integrations/` and `infrastructure/`. The files of `dcaci-1a-` were partly written and none of `dcaci-1b-` existed at that time: compare 1.6.1 to 1.6.3 (contract scope, unenforced VRF, VRF required by a bridge domain) when they are complete. Replaced before writing because already tested: EPG shutdown, binding methods, VLAN reuse rules, unknown unicast and ARP cases. Close, with a different decision: `dcaci-1c-epg-vlan-classification` (which EPG) and `dcaci-3b-accepted-bindings` (which binding is accepted).
