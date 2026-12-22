# QZ-dcaci-14-tenant-application-profile-vrf — quiz report (2026-12-22)

`content/dcaci/quizzes/14-tenant-application-profile-vrf.yaml`: 10 questions, English only, draft. Objectives: 1.6.1 = 3 (04, 07, 09), 1.6.2 = 3 (02, 05, 10), 1.6.3 = 4 (01, 03, 06, 08). Types: single 5, multi 2, dragdrop 2, ordering 1. Exhibits (04, 06, 09, 10) are in the `exhibits:` field.

Check: `npx tsx factory/check-quiz.ts dcaci 14-tenant-application-profile-vrf` → 0 problem(s), 0 warning(s).

## Sources

The pages were downloaded with curl into a temporary directory and searched as full text, instead of through WebFetch summaries: Fundamentals 6.2(x) policy model, ACI Design Guide, ACI Contract Guide, Basic Configuration Guide 6.2(x) (tenants), Layer 2 guide 6.2(x) (enforced bridge domains), Security guide 6.1(x) (endpoint security groups), `aci_vrf` and `aci_contract` modules. The payload syntax of question 10 was compared with the XML examples of the REST API Configuration Guide 4.0(x), chapter "Configuring Tenant Policies" (not cited).

## Doubtful points kept out of the answers

- Default of BD Enforcement Status (C-dcaci-2, doubt 7): no page states it literally. Question 08 gives the state in the stem.
- vzAny permit-all versus unenforced VRF (doubt 6): no question compares them. ESG with an external EPG, contract labels and rule priorities are not used.
- Bridge domain without a VRF: the `default` VRF of `common` is only a distractor (04, 09).

## For a human reviewer

1. Nothing was run on a fabric. The exhibits of 04, 06 and 09 are lists built for the questions, not APIC output. The payload of 10 was not posted.
2. Question 09: the resolution to `common` after the deletion of a local VRF is an example of the Design Guide. That an alias does not change this resolution is deduced: the alias is an alternative name, and the relation holds the object name.
3. Question 07: the order combines the steps of the Design Guide ("VRF Instances in the Common Tenant and Bridge Domains in User Tenants") with the rule in the stem (an object before the objects that refer to it). The APIC itself accepts references to objects that do not exist yet.
4. Closest bank questions, with a different decision: `dcaci-1a-named-relation-common` (04 matches four cases, including the unresolved one), `dcaci-1b-ten-shadowed-contract` (09: deletion instead of shadowing), `dcaci-1b-vrf-shared-l3out-design` (07: build order instead of the choice of the design), `dcaci-1c-ctr-scope-app-profile` (10 needs the opposite change), `dcaci-3d-qos-egress-direction` and `dcaci-2a-bd-enforcement` (08 uses another reason for Egress and a choice between VRF settings).

## Chapter 14

No wrong statement found in the points tested. Possible additions, none tested:

- "Changing the enforcement direction does not open or close traffic": correct for the final state, but the Contract Guide says that the change itself is traffic-impacting, and that the endpoints of border leafs in a vPC pair should be cleared.
- Table of the enforcement direction, row "Needed by": the Design Guide also lists intersite L3Out, location-based PBR and some Multi-Site service graphs for Ingress, and Microsoft NLB with an L3Out contract for Egress.
- Name resolution: creating a contract in a user tenant with the name of a contract of `common` moves the existing relations of this tenant to the local contract (Design Guide). The chapter only describes the deletion case.

No error found in the mock-exam questions read for these objectives.
