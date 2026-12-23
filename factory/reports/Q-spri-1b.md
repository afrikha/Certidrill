# Q-spri-1b — 59 questions, domain `unicast` (SPRI)

Date: 2026-12-23. English only. Files: `content/spri/questions/unicast/spri-1b-*.yaml`.

- Per objective: 1.4.2 = 6, 1.5.1 = 12, 1.5.2 = 9, 1.5.3 = 7, 1.5.4 = 9, 1.5.5 = 10, 1.5.6 = 6.
- Types: 43 single, 10 multi, 4 dragdrop, 2 ordering. Difficulty: 15 / 29 / 15. Exhibits in 29 questions.
- Correct option is the longest (ties included) in 12 of 43 single questions. Positions of the right answer: a 10, b 11, c 10, d 12.
- Check: `CERT=spri npx tsx factory/validate.ts --prefix spri-1b-` → 59 files, 0 problem(s).

## Compared with the other batches

The files of `spri-1a-` and `spri-1c-` present when I finished drafting were compared by name and, for the confederation and graceful shutdown questions, by content. Two drafts were replaced because a neighbor tested the same decision: the AS path length without confederation segments (`spri-1a-confed-path-length`) and the order of a graceful shutdown (`spri-1c-comm-order-graceful-shutdown`). The `spri-1d-` files (BFD, NSF, LFA, PIC, additional paths) appeared later and were compared by name only: no shared decision seen. `1b-confed-own-member-loop`, `1b-confed-customer-remote-as` and `1b-confed-attributes-at-exit` are close to `1a-confed-*` in subject, with other decisions.

## Pages read

- www.cisco.com with WebFetch (extracts chosen by a tool, not the full text): IOS XR "Implementing BGP" (first 300,000 characters), IOS XR BGP command reference, Cisco 8000 pages on route reflectors, confederations, routing policy enforcement, GTSM, maximum prefix, next hop notifications and origin validation; IOS XE chapters on internal BGP, maximum prefix, external BGP, neighbor session options, TCP-AO and origin validation; tech notes 13753, 13762, 16137, 19345, 25160, 213286, 217020, 217097, 218027.
- RFC 4271, 4456, 4486, 5065, 5082, 5925, 6811, 8212, 8326, 9234, 9319 with `curl` from www.rfc-editor.org (the relevant sections, not every RFC in full).

## Doubts

- The exhibits are built on output formats seen on the pages above or in chapters 14 to 18. None was captured on a router. The IOS XR `show bgp` detail comes from the format of the chapters, whose author read older references.
- `spri-1b-xr-ttl-security-one-side`: the Cisco 8000 GTSM page doesn't say that both sides must be configured. The answer rests on the capture in the exhibit (TTL 1) and on RFC 5082. The state of the session isn't used.
- `spri-1b-tcp-ao-ids-not-reversed`: the rule "send ID of one = receive ID of the other" was read on the IOS XE page and in the RFC. The IOS XR guide shows only an example with 5 on both. A pair 5 and 5 on both routers would work too; it isn't offered.
- `spri-1b-xr-invalid-still-best`: `validation enable` is given in the stem, because the Cisco pages disagree on the default.
- `spri-1b-xe-rr-route-map-set`: the IOS XE chapter says that `set ip next-hop` is the only `set` clause that acts on reflected routes. Read in an extract of the page.
- `spri-1b-xr-same-as-two-sites`: the IOS XR reference describes `allowas-in` for a hub PE in a VPN. The question uses it on a customer router, as chapter 15 does.
- The IOS XE page on origin validation contradicts itself on `allow-invalid`, so no question asks about origin validation on IOS XE.

## Chapter to complete / correct

- `17-session-interdomain-security`, table row "iBGP neighbors | Not supported | For eBGP sessions": the current GTSM page (https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-session-security-mechanisms/c-bgp-ebgp-security-gtsm.html) describes eBGP only and doesn't state that iBGP is unsupported. "eBGP neighbors only" would match the page.
- Possible addition to `15-bgp-route-advertisement`, section "The best path isn't in the routing table": on IOS XE, a route in RIB-failure state is still advertised, unless `bgp suppress-inactive` is configured and the next hops differ (https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/213286-understand-bgp-rib-failure-and-the-bgp-s.html). Tested by `spri-1b-xe-suppress-inactive`.
- Possible addition to `16-multihoming-communities`: conditional advertisement (`advertise-map`, `non-exist-map`) on IOS XE (https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/16137-cond-adv.html), tested by `spri-1b-xe-conditional-advertisement`, and `bgp bestpath as-path multipath-relax` on IOS XR, tested by `spri-1b-xr-share-two-providers`.

## Access and rules

- **One rule slip, mine:** the WebFetch of the IOS XE maximum-prefix page (`m_irg-max-prefix.html`) was sent in the same message as a local shell command (reading two task files and a grep). The rule asks for the WebFetch alone. I noticed it right after; every other www.cisco.com WebFetch was alone in its message.
- No refusal by any site. No instruction addressed to an AI noticed in the pages.
- No git command, no sub-agent, no page saved in the repository. Scratch folder: RFC copies and the script that wrote the files.
