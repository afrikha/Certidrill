# QZ-dcnauto-12-aci-network-centric — quiz report (2026-12-22)

10 questions, `dcnauto-qz-12-01` to `-10`, objective 1.2.1. Types: single 5, multi 3, dragdrop 1, ordering 1 (positions 6–10: dragdrop, multi, ordering, single, multi). `check-quiz.ts`: 0 problem, 0 warning. The correct answer is never the only longest option in a `single` question.

## Not run

No APIC or simulator was used. The exhibits are summaries built from class names, attributes and defaults of the `CiscoDevNet/aci` provider pages.

## Doubts

- Question 4: the Design Guide says that unicast routing makes ACI learn endpoint IP addresses, and the provider page describes `unicastRoute` as "Enables L3 routing and endpoint IP learning". No page read says in so many words "disable it while the gateway is external"; the answer is limited to the learning itself.
- Question 8: the order follows from the rules of the Contract Guide (no contract in an unenforced VRF, implicit deny in an enforced one, EPG-to-EPG before vzAny) and from the constraints in the stem. Cisco doesn't publish this procedure as numbered steps.
- Question 9: the rule "current tenant first, then `common`" is in the ACI Fundamentals page for named relations in general; its application to a filter named `default` is reasoning.
- `www.cisco.com` pages were read with WebFetch, which summarizes. The Design Guide was read in three parts.
- The browser title of the ACI Fundamentals page was returned as "… - ACI Policy Model"; the mock-exam questions write "… - Policy Model".

## Chapter to complete / correct

- `12-aci-network-centric`, section `tenant-vrf`, "when a name isn't found in the current tenant, ACI looks for it in `common`": add the consequence, a local object with the same name hides the one of `common` (for example a filter `default`), and that names of VRFs, bridge domains and contracts don't resolve to a default policy. Source: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/aci-fundamentals/cisco-aci-fundamentals-62x/policy-model-62x.html
- Section `contracts`: add that the attribute `pcEnfPref` also exists on `fvAEPg`, where `enforced` isolates the endpoints of the EPG from each other (default `unenforced`). Source: https://github.com/CiscoDevNet/terraform-provider-aci/blob/develop/docs/resources/application_epg.md
- Same section, table row "Unenforced VRF": the way out isn't described. Add the order: permit-all contract on vzAny, VRF set to `enforced`, check, then the specific contracts. Source: https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-743951.html
- Mock-exam questions of 1.2.1: nothing to correct.
