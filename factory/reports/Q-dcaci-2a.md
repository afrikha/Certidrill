# Q-dcaci-2a — questions report (2026-12-22)

58 standalone questions in `content/dcaci/questions/forwarding/dcaci-2a-*.yaml`, English only, all draft.

- Objectives: 2.1.1 = 35, 2.2.1 = 23.
- Types: single 42, multi 10, dragdrop 4, ordering 2. Difficulty: 12 easy, 30 medium, 16 hard (21 / 52 / 28 %).
- Exhibits: 17 questions, all in the `exhibits:` field.
- Check: `CERT=dcaci npx tsx factory/validate.ts --prefix dcaci-2a-` → 0 problem(s).

## Sources read

Endpoint Learning white paper, ACI Design Guide, tech notes 218037 (Layer 3 forwarding), 218035 (Layer 2 forwarding) and 218013 (Multi-Pod, glean), APIC 6.2(x) guides (bridge domains and subnets, Layer 3 VNIDs, rogue endpoint control, endpoint loop protection, IP aging, data-plane IP learning), Ansible `cisco.aci.aci_bd`.

## Doubts for a human reviewer

1. **Exhibits**: nothing was run on a fabric. The layouts come from the Cisco tech notes, with names, addresses and values changed and lines removed. Built from these layouts, not copied as a whole: the bounce entry (`dcaci-2a-bounce-flag`), the endpoint in `dcaci-2a-external-gateway-bypassed` and the `moquery` excerpt. The `ip neigh` lines (`dcaci-2a-same-gateway-mac-after-move`) are the standard Linux format, not read on a Cisco page. The retention policy exhibit is a list of settings, not APIC output. The JSON body was not posted to an APIC.
2. **IP Aging**: the white paper and the 6.2(x) page do not agree on the default state. No question asks for it.
3. **Rogue EP Control threshold**: the default number of moves changed between releases (4, then 6). No question asks for it.
4. **Routing enabled without a subnet**: the effect of Limit IP Learning To Subnet in this case was not found. The stems that need it say that the option is cleared.
5. **Data-plane learning and gratuitous ARP**: with learning disabled on a subnet or a host, second-generation leafs do not learn from gratuitous ARP; with learning disabled on the VRF, they do. `dcaci-2a-garp-not-learned-failover` and `dcaci-2a-dp-learning-disabled-vrf` depend on this difference, which the white paper and the 6.2(x) guide describe.
6. **Not used as a deciding fact**: bridge domain defaults, default of BD Enforcement Status, recommendation on Disable Remote EP Learn, first-generation leafs.
7. **Date of the sources**: the white paper covers features up to 5.2(1), and the tech notes are older. No contradiction with the 6.2(x) guides was found on the points used.

## Overlap

Compared with the stems of `dcaci-2b-`. Four of my questions tested a decision already in that batch (remote learning from unicast ARP, glean conditions, glean sequence, gateway ARP answer) and were replaced. Still close, with a different decision: `dcaci-2a-adding-subnet-gains` and `dcaci-2a-dd-routing-subnet-combinations` mention gleaning as one effect of a subnet.
