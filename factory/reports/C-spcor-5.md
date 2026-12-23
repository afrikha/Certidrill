# C-spcor-5 — COURSE, SPCOR (350-501 v1.1), English only (2026-12-23)

Files written in `content/spcor/course/chapters/`: `27-bgp-attributes-path-selection.en.md` (2.4.5, 2.3.1, 2.4.4), `28-bgp-advertisement-redistribution.en.md` (2.4.2, 2.4.6), `29-additional-paths-pic.en.md` (2.4.7, 2.4.8), `210-neighbor-faults.en.md` (2.6.1). `wc -w`: 2178, 2016, 1908, 2126. `npx tsx factory/check-cert.ts spcor` on the four chapters: 0 problem.

## Rule slip

**Once**, a www.cisco.com WebFetch was not alone in its message: the IOS XR 4.0 BGP command page (`rr40xr12kbook_chapter4.html`, second part) went with a local `ls`. All the others were alone. No `curl` on www.cisco.com, no git, no sub-agent.

## Sources (read 2026-12-23)

Pages of www.cisco.com were read through WebFetch, which returns extracts: check a quote before copying it.

- **27**: IOS XR algorithm and policies https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html ; https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/217097-bgp-path-selection-in-ios-xr.html ; IOS algorithm https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/13753-25.html ; IOS commands https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/command/irg-cr-book/bgp-a1.html ; RFC 4271, 4456, 1997.
- **28**: the same IOS XR guide and IOS command page; aggregation https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/5441-aggregation.html ; OSPF into BGP https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/5242-bgp-ospf-redis.html ; IOS XR commands https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/cumulative/command/reference/b-bgp-cr-cisco8000/m-bgp-commands-8k.html and https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/bgp/b-ncs5500-bgp-cli-reference/b-ncs5500-bgp-cli-reference_chapter_01.html (both cut before the last commands); RFC 8212, 9774.
- **29**: the same IOS XR guide; PIC on IOS XR https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/bgp/79x/b-bgp-cg-ncs5500-79x/bgp-pic.html (and the PDF of the same chapter in the 7.1.x book); IOS XE https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-additional-paths.html and https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-bgp-mp-pic-0.html ; RFC 7911; draft-ietf-rtgwg-bgp-pic-22.
- **210**: BGP https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/218027-troubleshoot-border-gateway-protocol-bas.html ; OSPF https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13699-29.html , https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/13684-12.html and https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html ; MTU https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/ios-xr-software/116350-trouble-ios-xr-mtu-00.html ; IS-IS https://www.cisco.com/c/en/us/support/docs/ip/integrated-intermediate-system-to-intermediate-system-is-is/200293-IS-IS-Adjacency-and-Area-Types.html and https://www.cisco.com/c/en/us/support/docs/ip/integrated-intermediate-system-to-intermediate-system-is-is/119399-technote-isis-00.html ; RFC 4271, 4486, 5082, 2328, 5340, 1195.
- **Old IOS XR references, for the format of outputs only** (3.9 and 4.x): `rr39asr9kbook_chapter1.pdf` (text saved by task C-spri-2), `_chapter3.pdf` (IS-IS), `_chapter4.pdf` (OSPF) under https://www.cisco.com/en/US/docs/routers/asr9000/software/asr9k_r3.9/routing/command/reference/ ; `rr40crs1book_chapter1.html`, `rr40xr12kbook_chapter4.html`, `routing_cg41xr12k_chapter1.html`. Don't use them as references of a question.

## Calculations to check again

- **27**: path 2 wins (MED 20 against 80 in AS 64510, then IGP metric 10 against 30 with AS 64511). `med always`: path 3 (MED 5). Equal MED in AS 64510: path 1 (external). R2 lost: path 1 (external against internal).
- **28**: 203.0.113.0/27, .32/27 and .128/26 are in 203.0.113.0/24 and don't overlap.
- **210**: IOS XR `mtu` = IP MTU + 14 (1514, 9014). Hold time 90 from 180 and 90.

The command outputs are composed from the documented formats, not captured on a router.

## Doubts (no question may depend on these)

1. **OSPF into BGP without `match`.** IOS XE: internal routes only (Cisco note 5242). IOS XR: internal, external and NSSA external, read in the 3.9 command reference only. A question about IOS XR must show the `match` keyword or the result.
2. **Null0 route of an aggregate.** Documented for IOS. Not found for IOS XR: the chapter says it for IOS XE only.
3. **What must exist before an aggregate.** The guides ask for a more specific route in the BGP table; the IOS command page says "in the RIB". Use an exhibit where the component is in both.
4. **`as-set`**: still documented by Cisco, deprecated by RFC 9774 (May 2025). No question where it is the recommended design.
5. **Suppressed route in the IOS XR table**: the code `s` is documented; the exact characters `s>i` of the chapter are not copied from a Cisco example. Ask for the meaning of `s`.
6. **Stable choice between two eBGP paths.** IOS compares the age of the path, IOS XR keeps the current best path under conditions. Same effect in the simple case; don't mix the two explanations.
7. **`bestpath-compare`**: only the reason `Higher IGP metric than best path` was seen. Don't invent other wordings.
8. **PIC core on IOS XR**: behavior only, no command. Platform limits (hardware assistance, one primary and one backup path, LDP and SR on some platforms) are not taught.
9. **`backup, add-path`** comes from the Cisco path selection note, whose behavior changes with release 7.3.1 for other cases. Ask for the meaning of `backup`.
10. **EXSTART or EXCHANGE**: which end shows which state depends on the router IDs. Don't ask.
11. **TTL security on one side**: OpenSent or OpenConfirm until the hold time expires, from the 3.9 reference only. Give the state in the stem.
12. **IOS XR logs and `show bgp neighbors` texts** ("External BGP neighbor not directly connected", ADJCHANGE) were seen in search extracts only, so they aren't in the chapter.
13. **State of BGP by cause** (table of 210): after a refusal the session goes back to Idle and tries again. A stem must give the log or the notification, not the state alone.
14. **IS-IS MTU fault**: Init or no neighbor, according to the side and the padding. Give the MTU of both ends.
15. **General statements of the course**: table sizes (100,000 prefixes) are examples; no convergence time is given, because it depends on the platform.

## Access

- No refusal (401, 403, 429), and no page addressed an instruction to an AI in what was read. No page saved in the repository.
- Several command references are cut by WebFetch before their last commands.

## Chapter to complete / correct

None known. `references: []` stays empty in `course.yaml` (not edited): the addresses above on accepted hosts can fill it.
