# QZ-ensld-34-sd-wan-architecture — report

File: `content/ensld/quizzes/34-sd-wan-architecture.yaml`. 10 questions, English only, all on 3.4.1.
Types: 6 single, 2 multi (06, 10), 1 ordering (07), 1 dragdrop (08). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10. Correct letters of the singles: a 1, b 2, c 2, d 1.
`npx tsx factory/check-quiz.ts ensld 34-sd-wan-architecture`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 19 bank questions of 3.4.1 were read in full, and the stems and correct options of 3.5.1. Nearest pairs:

- 05 and `ar-pnp-prerequisites`, `ar-onboard-private-only`: the one-time password is only a distractor there; here it is the answer.
- 06 and `de-control-path-over-mpls`: the bank asks which change removes the weakness; the quiz asks what happens during the outage.
- 07 and `ar-onboard-private-only`, `ar-staging-before-opening`: same kind of site (MPLS only, static addresses), but the bank asks for the method and the state. The quiz asks for the order of the preparation. `ar-order-onboarding` orders the Plug and Play events.
- 09 and `de-tunnel-count-restrict`, `de-order-topology-tunnels`: also a count of tunnels; here the traps are the shared site ID, the staging state and the separate transports.
- 10 and `ar-site-id-one-branch`: the opposite fault (one ID for two distant sites). `ar-timers-24h-autonomy` and `ar-three-segments-two-transports`: their facts appear only as correct elements of the plan. `ar-bgp-lan-both-directions`: BGP there, external OSPF routes here.

## Sources (fetched 2026-12-22)

One www.cisco.com call per message, no refusal. WebFetch returns extracts made by a small model, not the full text.

- Catalyst SD-WAN design guide, all three parts of the page.
- 26.x guides: OMP graceful restart, OMP route advertisements, OMP route redistribution, OMP routing mechanisms (not referenced), on-site bootstrap process, network segmentation.

## Doubts

- The design guide is based on Manager 20.6 and below. Points that rest on it alone: Validator always DTLS and temporary, VPN 512 ignored by OMP, no tunnel within a site ID, staging state, tunnels to every color by default, key lifetime at least twice the graceful restart time. No 26.x page read contradicts them. The timers used in 06 and 10 are given in the exhibits. The key lifetime and OMP hold timer aren't tested as defaults.
- 06: the guide describes the design (MPLS TLOC without control connections, no control redundancy) and forwarding with the last known information. The effect on one workshop is deduced. The guide doesn't say in detail what the Controllers do with the routes of a site that they have lost; the exhibit gives them the same graceful restart time, and option b depends on it.
- 07: the bootstrap page loads the serial number, creates the template, generates the file, then boots. It doesn't mention the staging state; its place comes from the design guide and the chapter.
- 08: event 3 (nothing sent through OMP) is deduced: the guide says that the WAN Edge router collects the BFD measurements, and no page read says that they are sent to the Controllers. Event 1 follows from the public address in the attributes of the TLOC route.
- 09: the count is arithmetic on the default behavior.

## Chapter to complete / correct

Chapter `34-sd-wan-architecture`. No fact tested by the quiz is wrong in the chapter. To complete or correct:

1. Section `security-model`, "Hardware routers carry a factory certificate protected in a chip. Virtual routers have none: they use a one-time password first and then receive a certificate.": there is a hardware exception, the ASR 1002-X, which also uses a one-time password. Write "Most hardware routers". Source: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html
2. Section `security-model`, "Each connection needs three matches: a **certificate** signed by a trusted authority, the same **organization name**, and presence of the serial number in the **authorized list**.": the checks depend on the direction. A WAN Edge router checks the certificate root and the organization name of a control component, but not the authorized list; the control components check the list. Same source.
3. Section `omp-and-tlocs`, "By default OMP advertises connected, static and internal OSPF routes. Other protocols are advertised only if you ask": add that external OSPF routes also need an explicit setting, so routes redistributed into OSPF by the core don't reach the other sites (question 10). Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/OMP-routing-protocol-ref/omp-route-redistribution.html
4. Section `omp-and-tlocs`, "Routers with the same site ID don't build tunnels between them": add the consequence for two data centers that share an ID (question 10). Source: the design guide.
5. Section `omp-and-tlocs`, "**TLOC routes**: the transport attachment points of a site;": add the main attributes (private and public address, site ID, preference), which explain why a NAT change is a TLOC change (question 08). Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/OMP-routing-protocol-ref/omp-route-advertisements.html
6. Section `data-plane`, table row "512 | Out-of-band management": add that OMP ignores this VPN and that the overlay doesn't carry it (question 03). Source: the design guide.
7. Section `data-plane`, "The same probes measure loss, latency and jitter for application-aware routing.": add that the policy comes from the Controllers through OMP, while each router measures and decides itself (question 08). Source: the design guide.
8. Section `onboarding`, table row "Bootstrap file": add that the Manager generates the file from the configuration of the router, so the serial number and the configuration come first (question 07). Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/onboarding/sdwan-onboarding-guide/bootstrap-onboarding/on-site-bootstrap-process-for-cisco-sd-wan-devices.html

No error noticed in the bank questions of 3.4.1; their facts weren't checked again, apart from those that the pages above cover.
