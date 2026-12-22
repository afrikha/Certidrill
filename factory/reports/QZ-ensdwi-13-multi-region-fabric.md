# QZ-ensdwi-13-multi-region-fabric — report

File: `content/ensdwi/quizzes/13-multi-region-fabric.yaml`, 10 questions, objective 1.1.5, all `status: draft`. Types: 8 single, 1 dragdrop (position 8), 1 multi (position 9). Check: `npx tsx factory/check-quiz.ts ensdwi 13-multi-region-fabric` gives 0 problem(s), 0 warning(s).

## Sources (fetched 2026-12-22)

- MRF Configuration Guide, Release 26.x and Later: basics, migration, transport gateways, router affinity, policy, route aggregation, end of support for three types of regions, regions and controllers workflow.
- Routing Configuration Guide 26.x: OMP route redistribution (best-path table).
- Qualified command reference: troubleshooting commands, policy commands.

## Points for the reviewer

- **Question 6 exhibit.** It follows the `show sdwan omp routes` sample of the migration page (columns, wrapped status, code legend). Addresses, prefix and path IDs are changed, and part of the legend and some rows are omitted. The chapter mentions the command but not the BR-R status, so the legend line is kept in the exhibit.
- **Question 9.** The effect of `match traffic-to access` with `from-tunnel` comes from the "Traffic-To and Apply-Policy" table of the policy page. The chapter only names the match condition; the direction keywords belong to the data policy chapter. The exhibit adds a standard `count` action to the page's example.
- **Question 10.** The exhibit is a table of path attributes written by "the engineer", not a command output. Cisco compares, in order, OMP preference, region path length, direct or transport gateway path, affinity preference and TLOC preference. The region path `1` of the transport gateway path is deduced from the rule that a transport gateway re-originates only access-region routes; the answer does not depend on it.
- **Question 5, option b.** That on-demand tunnels need connectivity between the two transports is reasoning, not a sentence quoted from Cisco.

## Chapter 13

- "Management region: a management VRF" is **confirmed**. The end-of-support page says "Instead of management regions, we recommend using a management VRF to carry device management traffic". `FIX-ensdwi-bank-architecture` reported it as not found, so no correction is needed. No quiz answer depends on it.
- Re-origination in both directions by border routers is **confirmed** on the route aggregation page ("Reorigination of Routes by a Border Router"). `C-ensdwi-1`, point 12, had not found it.
- Possible addition: the BR-R and TGW-R status codes and the Region Path column of `show sdwan omp routes`, which questions 6 and 10 use.

## Contradictions on Cisco pages (no answer depends on them)

- The basics page says a Controller of region 0 serves no other region, but its `show omp summary` sample shows `region-id 0 1 2 3 4 5`.
- The basics page says regions can be created without MRF from 20.13.1. The workflow page says a region can be created only if MRF is enabled.
- The affinity filter command is written both `outbound affinity-group-preference` and `outbound affinity-group preference`.

No error was found in the mock-exam questions of objective 1.1.5.
