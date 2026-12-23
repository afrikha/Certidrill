# FIX-spri-course, part 1b: chapters 16 to 19 and 110 to 114, and their quizzes, 2026-12-23

Eleven files changed: the nine chapters and two quizzes. No bank question changed: no correction makes one wrong.

URL prefixes: `XRR/` = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/ ; `XEI/` = https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/ ; `TN/` = https://www.cisco.com/c/en/us/support/docs/ip/ ; `IRG` = https://www.cisco.com/c/en/us/td/docs/ios/iproute_bgp/command/reference/irg_book.pdf (Cisco IOS BGP command reference, March 2011).

## Errors corrected

- `course/chapters/114-bgp-pic-additional-paths.en.md`: "With PIC, IOS XE also stops resolving a lost /32 next hop through a less specific route" was wrong for IPv4 unicast. `bgp recursion host` does it, and with PIC it is on by default for VPNv4 and VPNv6 only. IRG (IRG-83), XEI`m_irg-bgp-mp-pic-0.html`. IOS XR counterpart, `nexthop route-policy`: XRR`implementing-bgp.html`
- `quizzes/114-bgp-pic-additional-paths.yaml`, `spri-qz-114-06`: same error. With the static default route of the exhibit, option b could be defended. `bgp recursion host` is now in the stem, explanation of b and references adapted. Same answer. Same sources.
- `course/chapters/17-session-interdomain-security.en.md`: TTL security table, IOS XR = eBGP, IOS XE = eBGP, iBGP not supported. https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-session-security-mechanisms/c-bgp-ebgp-security-gtsm.html (as quoted in the Q-1b and QZ-17 reports, not reopened), IRG (`neighbor ttl-security`). Also: without the signal, an iBGP route is Not found on IOS XR. TN`border-gateway-protocol-bgp/217020-bgp-rpki-with-xr7-cisco8000-whitepaper.html`
- `course/chapters/18-bgp-limits-dampening-dynamic.en.md`: the ceiling formula is no longer attributed to RFC 2439; evidence = `Max suppress penalty: 12000`, IRG. IOS XE clear command given (`clear ip bgp dampening`), IRG. No default prefix limit since IOS XR 7.3.1 (dated). Added: a lowered limit deletes prefixes, https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-prefix-management-and-session-parameters/bgp-maximum-prefix-and-discard-extra-paths.html ; `drop`, `pass`, `done` and last `set dampening`, XRR`implementing-routing-policy.html`
- `course/chapters/19-bgp-flowspec.en.md`: `local-install` is optional in the IOS XR guide, so the fault "missing" is now tied to IOS XE. XRR`implementing-bgp-flowspec.html`, XEI`m_bgp-flow-specification-client.html`. The validation conditions are attributed to RFC 8955 and 9117, because the IOS XR guide says "any one" of four. Added: comparison of the next component, https://www.rfc-editor.org/rfc/rfc8955.txt (5.1)
- `course/chapters/112-bfd-timers-nsf-nsr.en.md`: `nsf ietf`, only the adjacencies with unsupporting neighbors flap; cold start if none supports it. XRR`implementing-is-is.html`
- `course/chapters/113-lfa-ip-fast-reroute.en.md`: "LFA is off by default" replaced: the command reference and the current guide contradict each other. XRR`ipv4-ipv6-loop-free-alternate-fast-reroute.html`, https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-3/routing/command/reference/b_routing_cr43xxr12k/b_routing_cr43xxr12k_chapter_0100.html

## Additions that a quiz or bank question relies on

- `course/chapters/16-multihoming-communities.en.md`: `default-information originate` without `always`, TN`open-shortest-path-first-ospf/13692-21.html`; multipath conditions, TN`border-gateway-protocol-bgp/13753-25.html`; `as-path multipath-relax`, https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/bgp-commands.html ; conditional advertisement on IOS XE, TN`border-gateway-protocol-bgp/16137-cond-adv.html`; BLACKHOLE, https://www.rfc-editor.org/rfc/rfc7999.txt
- `course/chapters/110-ipv6-tunnels-6pe.en.md`: relay as next hop `2002:c058:6301::`, https://www.rfc-editor.org/rfc/rfc7526.txt ; 4 bytes of label after the penultimate hop, https://www.rfc-editor.org/rfc/rfc4798.txt
- `course/chapters/111-ipv6-policy-nat64-map-t.en.md`: port check by the border router, https://www.rfc-editor.org/rfc/rfc7599.txt (8.3)
- `course/chapters/112-bfd-timers-nsf-nsr.en.md`: bundle member removed, `multipath include location`, shared interval, XRR`implementing-bfd.html`; OSPF inheritance and `disable`, https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/routing/b-ncs5500-routing-cli-reference/b-ncs5500-routing-cli-reference_chapter_0111.html ; `nsf cisco enforce global`, XRR`implementing-ospf.html`; LSP refresh and lifetime, XRR`implementing-is-is.html`; next-hop events, XRR`implementing-bgp.html`; order of the End-of-RIB markers, https://www.rfc-editor.org/rfc/rfc4724.txt (4.1). The last requirement table of section `nsr` was removed to limit the length: it repeated the chapter.
- `course/chapters/113-lfa-ip-fast-reroute.en.md`: IOS XR tiebreaker keywords (reference 4.3.x above); overloaded neighbor, https://www.rfc-editor.org/rfc/rfc5286.txt (3.5)
- `course/chapters/114-bgp-pic-additional-paths.en.md`: the neighbor line replaces the capability of the address family, XEI`m_irg-additional-paths.html`
- `quizzes/17-session-interdomain-security.yaml`, `spri-qz-17-05`: the rule "a key is used only during its lifetime" is now in the stem. Same answer.

## Settled without a correction

- Chapter 114, error of `bgp additional-paths install` after best external: **right**. IRG (IRG-24): "If you try to configure the PIC feature after configuring the Best External feature, you receive an error." The configuration guide, read to its end, only says that the command isn't needed. The sentence now says both.
- Chapter 114, `set path-selection all advertise` and `backup 1 advertise install`: confirmed by FIX-spri-bank-unicast-2, not reopened.
- `spri-qz-16-05`: the tech note states the case without `always`. `spri-qz-17-08`: the white paper gives the rule under a heading about IOS XR.
- Quizzes 16, 18, 19, 110, 111, 112 and 113: reread, nothing to change.

## Not confirmed / left as is

- XEI`m_irg-bgp-mp-pic-0.html` contradicts itself: recursion off for /32 next hops with PIC, but `bgp recursion host` off by default for IPv4 and IPv6. The chapter follows the command reference, which is explicit.
- Best external on IOS XE: the restriction names the VPN and VRF families, but an Inter-AS option C procedure of the same page uses IPv4 unicast. The chapter attributes the limit to the guide.
- `restart` in minutes on IOS XR: seen again in a search extract only (NCS 5000 reference). The Cisco 8000 page gives no unit.
- `spri-qz-16-07`: the RPL guide shows `elseif` and says that `else` runs when the condition is false; no sentence says "first true branch only".
- IOS XR tiebreaker keywords come from release 4.3.x. The current guide lists the criteria without the keywords.
- IS-IS NSR on IOS XE: still "Not covered here".
- WebFetch returns extracts; several long pages were read in part.
- Length (`wc -w`): 112 = 2,289, 18 = 2,220, 19 = 2,213, slightly above the 2,200 words aimed at in `course.yaml`.

## Priority for the human review

- Chapter 114, paragraph "A summary or a default route can keep a dead next hop alive", and `spri-qz-114-06`: the deciding source is a reference of 2011.
- Chapter 19, `local-install` on an IOS XR client: optional in the guide, present in the configuration of the chapter.
- Chapter 113, default state of LFA on IOS XR: two Cisco pages disagree.

## Rules and access

- **One slip on www.cisco.com, mine**: the fetch of XRR`implementing-bfd.html` was sent in the same message as a local command (reading of bank questions). The other www.cisco.com fetches were alone in their message. No `curl` on www.cisco.com. The command reference PDF was read from the copy that WebFetch saved.
- No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
- Checks: `check-cert.ts spri` 0 problem, `check-quiz.ts spri` 0 problem and 0 warning, `content:validate -- --cert spri` 0 problem and 0 warning.
