# QZ-dcid-113-segmentation-vrf-lite-vxlan-aci: quiz report (2026-12-23)

10 questions in `content/dcid/quizzes/113-segmentation-vrf-lite-vxlan-aci.yaml`: 1.4.5 = 4 (02, 04, 06, 09), 1.8.1 = 6 (01, 03, 05, 07, 08, 10). Types: single 7, multi 1, dragdrop 1, ordering 1. Correct option the longest in 1 of 7 `single`.

Check: `npx tsx factory/check-quiz.ts dcid 113-segmentation-vrf-lite-vxlan-aci` → 0 problem, 0 warning.

## Sources read on 2026-12-23

`www.cisco.com` with WebFetch, each fetch alone in its message (extracts, not full text): GPO paper (characters 0 to 100,000 of 162,000), ESG design guide (twice), external VRF connectivity (10.3(x)), Layer 3 virtualization (10.6(x)), ACI L3Out guide (0 to 100,000 of 280,000), VXLAN EVPN design guide (whole, in two parts). No refusal, no instruction addressed to an AI, no git command, no sub-agent.

## Doubts

- 05: the absence of enforcement inside a security group is stated by the GPO paper up to NX-OS 10.5(3). The stem gives this release.
- 06: "one VRF per L3Out" follows from the description of the VRF setting of an L3Out ("the VRF on which the L3Out and its routing protocol are deployed"). The guide says that a vPC path is supported only with SVIs. The options say "at least one L3Out for each VRF", because the number per router isn't tested.
- 08: the guide gives four phases: map the EPGs to one ESG, group with tag selectors, add contracts, tighten. It says to keep the open contract during the migration. Placing its removal last follows from this advice and from the three rules in the stem.
- 09: the conflict of exchange 3 (two return routes for one prefix) is general routing knowledge, also in the chapter.
- 10: invented figures (limit of 20 sessions), given in the stem.
- Not tested, as the notes ask: PBR when all nodes are down, number of border gateways.

## Chapter to complete / correct

- `113`, section `aci-segmentation`, sentence "It then moves to **application-centric** groups. ESGs make the second step easier, since a machine changes group without changing its VLAN or its address." Add the order of the migration, tested by question 08: map all the EPGs to one ESG (EPG selectors), move the machines to application ESGs (tag selectors, which take precedence), add the contracts, then close. The mapping changes the class ID of the EPGs and causes a brief traffic drop: plan a change window. Source: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-aci-esg-design-guide.html
- `113`, section `leaving-the-fabric`, sentence "Don't put the VRF lite subinterfaces on links that carry VXLAN tunnels: NX-OS VTEPs don't support encapsulated traffic over subinterfaces." Same remark as Q-dcid-1d: the limit is on the subinterface, not on the link. No quiz question depends on it. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/103x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-103x/m_configuring_external_vrf_connectivity_and_route_leaking_93x.html
- `113`, same section, table row "ACI | One L3Out per VRF, with routed subinterfaces to share a link, or SVIs if the router is attached by vPC": correct, but the L3Out guide isn't in the sources of the chapter. Source: https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/guide-c07-743150.html
