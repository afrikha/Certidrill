# Q-spri-1d: questions for objectives 1.7.1 to 1.7.7

Date: 2026-12-23. 58 files in `content/spri/questions/unicast/`, prefix `spri-1d-`, all `draft`, English only.

- Per objective: 1.7.1 8, 1.7.2 7, 1.7.3 7, 1.7.4 7, 1.7.5 10, 1.7.6 11, 1.7.7 8.
- Types: 43 single, 9 multi, 4 dragdrop, 2 ordering (task: 42 / 10 / 4 / 2, approximate). Difficulty: 12 easy, 31 medium, 15 hard. 32 questions have an exhibit.
- Correct answers of the `single` questions: a 9, b 13, c 11, d 10. The correct option is the longest in 12 of 43.
- Check: `CERT=spri npx tsx factory/validate.ts --prefix spri-1d-` gives `58 files, 0 problem(s)`.
- By script: distances of `lfa-node-protecting` and `lfa-metric-change-coverage`, unique tunnel endpoint of `lfa-remote-tunnel-endpoint`. By hand: `lfa-find-loop-free`, `lfa-overload-neighbor`, timers.
- Compared by keyword with the `spri-1a-`, `spri-1b-`, `spri-1c-` and multicast files present at the end, and with the BFD stems of ENARSI. Nearest neighbor: `spri-1b-xr-ebgp-path-hidden` asks why an external path is hidden; `spri-1d-best-external-hidden-path` asks for the correction. `content/spcor/questions/` did not exist: not compared.

## Rule breaches

- **Two www.cisco.com fetches in one message**: `implementing-bgp.html` (IOS XR), offsets 100000 and 200000.
- **One www.cisco.com fetch in the same message as a shell command**: a later read of `implementing-bfd.html` (IOS XR), sent with the `curl` of RFC 4271 and RFC 5714.
- The 30 other www.cisco.com fetches were alone in their message. Never curl on www.cisco.com. No git command.

## Sources

33 WebFetch calls on 20 Cisco pages; 18 are cited (the IOS XE pages on IS-IS LFA and BGP NSF awareness were read only). RFCs 3623, 4271, 4724, 5286, 5714, 5882, 7130, 7490 and 7911 were read as text from rfc-editor.org. No refusal, no robot check. No instruction addressed to an AI noticed.

The Cisco pages come through a tool that returns extracts and short quotes, not the raw page.

## Doubts

- **Page titles**: the `title` of several references (IOS XR IS-IS, OSPF and BGP chapters; IOS XE OSPF LFA and diverse path chapters; IS-IS command reference of 4.3.x) was built from the chapter title and the title pattern of the sister pages. The tool gave the chapter and book names, not always the full browser title.
- **Exhibits**: no command was run on a device. `show ip ospf nsr`, `show ip route repair-paths`, `show isis fast-reroute … detail` and the BFD session row follow Cisco samples with other values. The rest are tables of facts.
- `lfa-enable-protected-interface`: the IOS XR LFA page says that the calculation is on by default; the command reference says disabled. The question follows the reference (same choice as C-spri-4), and the stem gives the symptom.
- `timers-isis-lsp-lifetime`: the guide says that LSPs expire if the refresh interval isn't lower than the lifetime. Whether IOS XR corrects such a configuration by itself wasn't checked; the stem states the symptom.
- `pic-summary-hides-loss`: the guide describes the filter on the prefix length in `nexthop route-policy`. The effect on PIC is reasoning from next-hop tracking; the stem says that R1 still considers the next hop reachable.
- `pic-border-link-next-hop-self`: the role of next-hop-self comes from the course and from IP forwarding. The IOS XE page describes the repair on the border router.
- `best-external-hidden-path`: the stem says that the route is labeled, because IOS XR refuses best external for unlabeled routes.
- `lfa-tiebreaker-requirements` uses the IOS XR keywords of the IS-IS command reference. No index or priority is asked.

## Chapter to complete / correct

- `112-bfd-timers-nsf-nsr`: "BFD over Bundle (RFC 7130) runs one session per member link". To complete: a member whose BFD session fails is removed from the bundle, and the bundle goes down below `bundle minimum-active links`. Also missing: a multihop session on IOS XR needs `multipath include location` under `bfd`. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bfd.html
- `112-bfd-timers-nsf-nsr`: OSPF interfaces inherit BFD from the area and the process, `disable` overrides it, and the clients of one session use the most aggressive interval. Not in the chapter. Source: https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/routing/b-ncs5500-routing-cli-reference/b-ncs5500-routing-cli-reference_chapter_0111.html
- `112-bfd-timers-nsf-nsr`: "Don't transfer this rule to OSPF: there, `nsf cisco` also needs NSF-aware neighbors, and one unaware neighbor cancels NSF for its segment." To complete: `nsf cisco enforce global` cancels it for the whole process. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-ospf.html
- `112-bfd-timers-nsf-nsr`: LSP refresh interval lower than the LSP lifetime, and critical and noncritical next-hop events, aren't in the timer section. Sources: `implementing-is-is.html` and `implementing-bgp.html` in the same guide.
- `113-lfa-ip-fast-reroute`: "When several neighbors qualify, **tiebreakers** choose one for each prefix (`fast-reroute per-prefix tie-break` on IOS XE)". The IOS XR form can be added: `fast-reroute per-prefix tiebreaker` with `node-protecting`, `downstream`, `srlg-disjoint`, `lc-disjoint`, `lowest-backup-metric`, `primary-path`, `secondary-path`. A neighbor with the IS-IS overload bit is never an alternate (RFC 5286, section 3.5). Source: https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-3/routing/command/reference/b_routing_cr43xxr12k/b_routing_cr43xxr12k_chapter_0100.html
- `114-bgp-pic-additional-paths`: "If you then add `bgp additional-paths install`, the router reports an error." In the extract read today, the page says only that this command isn't needed with best external. To check on the page: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-best-external-0.html
- `114-bgp-pic-additional-paths`: on IOS XE, the neighbor command `additional-paths` replaces the setting of the address family. Not in the chapter. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-additional-paths.html
