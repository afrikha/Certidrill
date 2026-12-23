# Q-encc-4d — questions ENCC, domain `sdwan`, objectives 4.3.2 and 4.3.3

46 files `content/encc/questions/sdwan/encc-4d-*.yaml`, all `draft`, English only. `CERT=encc npx tsx factory/validate.ts --prefix encc-4d-` → `46 files, 0 problem(s)`; `content:validate` with the same prefix: 0 problem, 0 warning.

- 4.3.2: 23 (17 single, 4 multi, 1 dragdrop, 1 ordering). 4.3.3: 23 (16 single, 4 multi, 2 dragdrop, 1 ordering).
- Difficulty: 10 easy, 24 medium, 12 hard.
- Single answers: a 8, b 9, c 9, d 7. The right option is the only longest one in 7 of 33, and ties for the longest in 3 more.
- Exhibits: 21 files, 15 lines at most.
- Overlap: the stems of encc-4a, 4b, 4c, 5a, 5b, 5c and of ENSDWI 4a, 4b, 4c, 5b were compared. Planned questions that repeated a 4b or 5c file were replaced before writing. Closest pairs that remain:
  - `encc-4d-aar-dp-none-compliant` (no color meets the SLA) and `encc-5c-local-tloc-list-sla` (one color meets it);
  - `encc-4d-cp-prefix-length-filter` (length range) and `encc-5c-prefix-list-exact` (exact match);
  - `encc-4d-aar-preferred-and-backup` and `encc-5c-sla-compare-tunnels`;
  - `encc-4d-dp-one-limit-two-vaults` and `ensdwi-4a-dp-policer-per-sequence` (same fact; here the design has to be chosen);
  - `encc-4d-aar-eaar-mode-choice` and `ensdwi-4b-eaar-both-ends` / `ensdwi-4b-dd-eaar-modes`;
  - `encc-4d-aar-multi-best-tunnel` and `ensdwi-4b-fallback-error`;
  - `encc-4d-cp-dd-tloc-action` and `encc-5c-tloc-action-backup`.

## Sources (WebFetch, 2026-12-22)

Every page cited in the questions was fetched. Exact wording was read in the text copies of the same pages made by earlier ENSDWI and ENCC tasks.

- Policies guide 26.x: centralized policies, policy architecture, Controller policy operation, best practice for policy processing, service chaining, application-aware routing (overview, SLA, application probe classes, best tunnel path), EAAR (two pages).
- Routing guide 26.x: OMP route redistribution, Configure OMP, OMP route advertisements.
- Network topology 26.x: Create Topology, Activate the topology.
- Policy groups guide 26.x: policy groups, add policy group, create an application priority and SLA policy.
- Forwarding and QoS guide 26.x, AWS Integration (Cloud OnRamp 26.x), Catalyst SD-WAN command reference.
- Fetched but not cited: policy group workflows, advanced layout, sequence generation, Cloud OnRamp for SaaS, qualified command reference (policy commands), AWS Site-to-Site VPN route priority.

Command reference: WebFetch covers only the first part of this very long page (the `action` command, read there). The syntax of the lists (`ip-prefix ... ge/le`, an `app-list` with applications or families but not both) comes from the text copy of the page made by Q-ensdwi-4a.

## Access notes

- Rule slips, two: "OMP route advertisements" was sent in the same message as a fetch of docs.aws.amazon.com, and the first fetch of "Policy groups" in the same message as two shell commands that only read local files. The other fetches of www.cisco.com were alone. No refusal, no curl.
- No instruction addressed to an AI was found in the pages.

## To review

- `cp-second-topology-activation`: the page says that activating a topology deactivates any existing topology. It doesn't treat the case of two different VPNs; the question applies the general sentence.
- `aar-tloc-preference-return`: rests on one note of the OMP route redistribution page. The stem says "According to Cisco's documentation".
- `pg-rewrite-provider-class`: the restriction and the CLI add-on are in the current page, but not in the older local copy, so the sentence is recent.
- `cp-vpc-to-vpc-scope`: the stem states that the traffic between two virtual networks stays on the transit gateway. The conclusion about the SD-WAN policies follows from that path.
- `cp-transit-disjoint-underlay`: the command reference gives the condition (same TLOC toward the source and the destination); the cloud topology is ours.
- `cp-advertise-network-summary`: the page gives the condition (a non-OMP route for the prefix in the VRF). The static route to Null0 as the way to meet it is ours.
- `cp-multi-eight-paths`: the `send-path-limit` range differs between Cisco pages (1 to 16, or 1 to 32 from Release 20.9). The value 8 fits both.
- No question uses the points that A-encc and C-encc-6 leave open (direction or zone with `export-to`, order of the preferences inside a TLOC list, `set preference` range, behavior of all SSE tunnels down without a fallback).

## Chapter to complete / correct

No sentence of chapters 45 and 46 was found to be wrong. Points to complete:

- **Chapter 45**, sentence "Raise `send-path-limit` under `omp` on the Controllers, or a branch may never learn the path that the policy wants to prefer.": to use more than four equal paths, the ECMP limit of the branch routers (default 4) must be raised too. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/OMP-routing-protocol-ref/configure-omp.html
- **Chapter 45**, sentence on "`advertise bgp`" and "`redistribute omp`": an AS path or a community can't be set in the redistribution route map; use a route map in the outbound policy of the BGP neighbor. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/OMP-routing-protocol-ref/omp-route-advertisements.html
- **Chapter 45** (not covered): BGP AS Path Auto-Translation (same page as the first point); `advertise network`, which needs a non-OMP route for the prefix, and the note on TLOC preference with application-aware routing. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/OMP-routing-protocol-ref/omp-route-redistribution.html
- **Chapter 45**, table row "Same, plus `set tloc-action primary`": the intermediate hub must reach the source and the destination from the same TLOC (disjoint underlay otherwise). https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/sdwan-cr-book/config-cmd.html
- **Chapter 46**, sentence "policy groups do not support rewrite rules.": add that the rewrite policy goes in the CLI add-on of the configuration group. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policy-groups/policy-groups-configuration-guide/pg/policy-groups-info.html
- **Chapter 46** (not covered): dissociating a device from a policy group doesn't remove its policies. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policy-groups/policy-groups-configuration-guide/pg/add-policy-group.html
- **Chapter 46** (not covered): Remote Preferred Color with Restrict to Remote Color. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policies/policies-configuration-guide/AAR/sla-aar.html
