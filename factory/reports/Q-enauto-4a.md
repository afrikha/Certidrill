# Q-enauto-4a — question report (2026-12-22)

46 standalone questions in `content/enauto/questions/operations/enauto-4a-*.yaml`, English only, draft: 23 on 4.1.1, 23 on 4.2.1.
Types: single 33, multi 8, dragdrop 3, ordering 2. Difficulty: 11 easy, 23 medium, 12 hard. 14 questions have an exhibit.
`CERT=enauto npx tsx factory/validate.ts --prefix enauto-4a-` and `content:validate`: 0 problem(s).

## Checks

- Catalyst Center 3.1.6, SD-WAN Manager 26.2, Meraki v1 and ThousandEyes v7: paths, parameters and reply fields read in the operation pages of developer.cisco.com.
- CML 2.11: limits, node types, link conditioning, captures and connectors read in the CML documentation. Units of `set_condition()` read in the `virl2_client` reference.
- JSON exhibits parse, Python exhibits compile. The `verdict()` function gives the answer of the key when it runs.
- Nothing was run on a controller, in ThousandEyes or in CML. Outputs, logs and replies in the exhibits are written, not captured.

## Error to correct in the course

- **Chapter 41, limits of the simulation**: "CML provides no image of an access point or wireless client." The page of the Catalyst 9800-CL says so, but the CML 2.11 release notes and the page "VM Images for CML Labs" list a virtual AP, a wireless AP and a wireless client (beta). No question depends on this point.

## Doubts

- **`sim-interface-names`**: the console message is written from the general behaviour of IOS XE. The position of the caret can differ on a real CAT 8000V.
- **`sim-release-of-the-twin`**: the `unknown-element` error is the standard NETCONF tag. No real difference between the models of 17.12 and 17.18 is named.
- **`sim-bfd-timing`**: the documentation says that CML isn't generally suitable for timing tests. The BFD example is a deduction.
- **`sim-accepted-is-not-hardware-limit`**: the documentation says that the data plane is emulated in software; that hardware entries aren't measured is a deduction.
- **`sim-bridged-lab-joins-ospf`**: the NAT option is wrong "alone"; port forwarding could restore an access. The stem asks for a single change.
- **`val-bfd-total-also-drops`**: the reference names `bfdSessions` and `bfdSessionsUp` but doesn't say how the total changes when a policy removes TLOC routes. To confirm on a real overlay.
- **`val-round-before-change`**: `date` is read as the start of the round.

## Avoided

- Field names of the SD-WAN Manager job status; exact format of `validationErrors`; status values of Meraki live tools other than "complete"; the definition of the CML latency (one way or round trip); option names of `cisco.catalystcenter`; anything on wireless client images.
