# QZ-dcaci-34-l3out-external-epg-advertisement — quiz report (2026-12-22)

`content/dcaci/quizzes/34-l3out-external-epg-advertisement.yaml`: 10 questions, objective 3.2.2, English only, draft. Types: 5 single, 2 multi, 2 dragdrop, 1 ordering. `check-quiz`: 0 problems, 0 warnings.

## Sources

ACI Fabric L3Out White Paper, ACI Design Guide, tech notes 218046, 218113 and 224895, APIC Layer 3 Networking Guide 6.2(x) (controls for L3Out subnets, subnet scopes, advertise host routes, route reflectors). All were read through WebFetch, which returns summaries and short quotations, not the full text (cisco.com refuses curl).

## Points avoided

- The doubts of C-dcaci-4: Export Route Control Subnet for a bridge domain subnet, leaf that enforces a contract in the ingress direction, AS number of the route reflector policy.
- The merge of a bridge domain association with a route map, and the effect of the shared OSPF/EIGRP route map on another leaf (Q8 uses one border leaf).
- Whether BGP announces a leaked default route when the fabric has none: the white paper only says that Always is ignored for BGP. In Q4 the default route is already received.

## Points for the reviewer

1. Q6: the five events are assembled from the white paper and tech note 218046. No page lists them as one sequence.
2. Q9: the result is deduced from two documented facts: the subnet is on a border leaf because of a contract or of local endpoints, and it is not distributed by MP-BGP. No page shows the deletion of the contract.
3. Q10: the pcTag 1 of a directly connected subnet that only 0.0.0.0/0 covers is deduced from the white paper, which asks for an entry other than 0.0.0.0/0 to change it. The mock-exam question `dcaci-3d-interface-subnet` uses the same rule.
4. Q5: the VRF setting for the enforcement direction was read in the Design Guide. The 6.2(x) page confirms that Advertise Host Routes is enabled on a bridge domain.
5. The exhibits are configuration tables written for the quiz, not CLI outputs.
6. Same principles as some mock-exam questions, with another decision: Q8 (`3d-bd-shared-route-map`), Q9 (`3d-which-bds-advertised`), Q10 (`3d-class-longest-match`, `3d-zoning-rule-quad0`).

## Chapter 34: points to complete

- Default route: add that Leak Default Route Only denies all the other prefixes of the L3Out, bridge domain subnets included (used by Q4). In an OSPF regular area, the policy uses the scope Context and acts on all the regular-area OSPF L3Outs of the VRF on the leaf. Source: L3Out White Paper.
- No error found in the chapter or in the mock-exam questions of 3.2.2.
