# Q-dcaci-6a — questions report (2026-12-22)

23 questions, domain `anywhere`, prefix `dcaci-6a-`, all on 6.1.1 (Multi-Pod), English only, all draft.

- Types: 16 single, 4 multi, 2 dragdrop, 1 ordering (the mix of the task adds up to 24, so one single less). Difficulty: 6 easy, 11 medium, 6 hard. 7 questions have an exhibit.
- `CERT=dcaci npx tsx factory/validate.ts --prefix dcaci-6a-`: 0 problem(s). `content:validate`: 0 problem(s), 0 warning(s).

## Sources

- cisco.com answers 403 to `curl`. The eight pages cited were read with WebFetch today. WebFetch gives summaries: for the Multi-Pod white paper and the pages of the Layer 3 guide 6.2(x), the full text saved the same day by C-dcaci-6 was read too.
- Only the WebFetch summaries were read for the Multi-Pod configuration white paper (2021) and the tech notes 218038 and 218013 (2022). Their titles come from WebFetch and from the search results.

## Exhibits

- The IPN configurations are written from the Cisco samples, with other names and addresses. The faulty ones are mine. Nothing was run on a device.
- The check lists (`spine-without-leaf`, `rpf-through-spine`) are tables of findings, not command output. The OSPF costs are invented.

## Doubts and points for review

1. **`phantom-rp-same-mask`, `phantom-rp-network-type`**: the rules (different masks, no owner of the address, point-to-point network type) are documented in tech note 218013. The exact symptom of each exhibit is deduced from routing logic.
2. **`glean-group-range`**: the glean group and its range are documented. The symptom is deduced from them.
3. **`mtu-minimum-value`**: 1550 is the rule "endpoint MTU + 50 bytes" with a control plane MTU set to 1500. The default control plane MTU (doubt 7 of C-dcaci-6) plays no role.
4. **`standby-for-site-loss`, `five-apic-lost-shards`, `assistant-activate-standby`**: based on the white paper of May 2022, the only page found on this subject.
5. **`spine-without-evpn`**: the recommendation of one pair of EVPN spines per pod and the flag External Control Peering come from the same 2022 paper. The label was not checked in the 6.2(x) GUI.
6. **Avoided**: back-to-back spines (the two Cisco sources differ), scale figures, the default control plane MTU, the place of policy enforcement, first release of each feature.
