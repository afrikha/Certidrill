# QZ-ensdwi-32-data-plane-tloc-extension — report

File: `content/ensdwi/quizzes/32-data-plane-tloc-extension.yaml`, 10 questions, all `status: draft`. Check: `npx tsx factory/check-quiz.ts ensdwi 32-data-plane-tloc-extension` gives 0 problem(s), 0 warning(s).

| Objective | Positions |
|---|---|
| 3.2.1 | 1, 4, 6, 10 |
| 3.2.2 | 2, 7, 9 |
| 3.2.3 | 3, 5, 8 |

Types: 5 single (1, 2, 4, 5, 9), 3 multi (3, 6, 10), 1 ordering (7), 1 dragdrop (8).

## Sources (WebFetch, 2026-12-22)

- Network Configuration Guide 26.x: TLOC extension (overview, CLI configuration), on-demand tunnels (mechanism, prerequisites, restrictions, configuration, OMP routes, transport gateway), transport gateways, color, encapsulation.
- Routing Configuration Guide 26.x: route leaking (configuration, restrictions).
- Qualified command reference: tunnel interface commands, OMP commands.
- Design Guide (CVD), characters 0 to 200000 of about 250000. Tech note "Configure Layer 3 TLOC Extension".

WebFetch returns a summary with short quotes, not the full page text, so the wording was not compared line by line with the pages.

## Points for the reviewer

- **Question 6.** Cisco has no page that lists the effect of losing the owner router. The answer is deduced from the Design Guide: the borrowed transport passes through the neighbor router.
- **Question 8, on-demand distractor.** That on-demand tunnels cannot join two separate transports is reasoning, not a Cisco sentence.
- **Question 9.** Status codes come from the "View OMP routes" page. That page shows no sample output, so the results are given in prose. The rule that an aggregate from the hub is not a valid backup path is explicit on the "How on-demand tunnels work" page; the chapter only says that every remote prefix needs a backup path.
- **Question 10.** The exhibit follows the running-config of the tech note, with a wrong `xconnect` interface. The effect of the missing BGP session on Edge2 is routing logic; the tech note only says that a routing protocol is needed toward the non-SD-WAN device. It shares its topology family with `ensdwi-3a-tlocext-l3-gre-dest`, but the two faults and both answers are different.

## Chapter 32

- Send-path-limit: the chapter says Cisco recommends the maximum, 32 from release 20.8.1. The prerequisites page says to use the maximum possible value but also gives 16 as the recommended value, with 32 as the maximum. No answer depends on it.
- Possible addition: a less specific aggregate from the hub is not a valid backup path (used by question 9).
- Possible addition: once the on-demand tunnel is active, the backup route through the hub shows status R.

## Contradiction on Cisco pages (no answer depends on it)

- The Design Guide says that GRE-encapsulated tunnels behind NAT support only one-to-one NAT, while the Layer 3 TLOC extension tech note uses NAT overload on the owner's WAN interface. The two may describe different cases (a GRE TLOC, and an IPsec TLOC extended over an internal GRE tunnel). Question 10 only says that NAT works.

No error was found in the mock-exam questions of objectives 3.2.1 to 3.2.3.
