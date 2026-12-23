# C-spri-3 — course chapters 18, 19, 110, 111 (spri, English only)

Date: 2026-12-23. Files in `content/spri/course/chapters/`: `18-bgp-limits-dampening-dynamic.en.md`, `19-bgp-flowspec.en.md`, `110-ipv6-tunnels-6pe.en.md`, `111-ipv6-policy-nat64-map-t.en.md`. `course.yaml` not edited.

- Words (`wc -w`, everything included): 18 = 2,165; 19 = 2,122; 110 = 2,060; 111 = 1,940.
- Check: `npx tsx factory/check-cert.ts spri` with the four chapter ids → 0 problem for these chapters.
- Objectives: 18 → 1.5.6, 1.5.7, 1.5.8; 19 → 1.5.10; 110 → 1.6.1, 1.6.2, 1.6.3; 111 → 1.6.4, 1.6.5.

## Sources read on 2026-12-23

www.cisco.com pages were read with WebFetch, which returns extracts, not the full text: check a sentence before you quote it. Prefixes of R-cisco-33 §3.4.

- 18: `XRR/implementing-bgp.html` (four parts); IOS XR BGP command reference, entry `bgp dampening` (`.../asr9000/software/routing/command/reference/b-routing-cr-asr9000/bgp-commands.html`); Cisco 8000 BGP guide, pages `.../iosxr/cisco8000/bgp/bgp-config-cisco8000/` + `r-wrapper-bgp-prefix-management-and-session-parameters/bgp-maximum-prefix-and-discard-extra-paths.html`, `r-wrapper-bgp-dynamic-neighbors-and-resource-management/bgp-dynamic-neighbors.html`, `r-wrapper-route-dampening-and-ecmp-stability-mechanisms/route-dampening.html`; NCS 540 and NCS 5500 dynamic neighbor chapters; `XEI/m_irg-max-prefix.html`, `XEI/m_irg-int-features-0.html`, `XEI/m_irg-bgp-dynamic-neighbors.html`; tech note `TN/ip/border-gateway-protocol-bgp/25160-bgp-maximum-prefix.html` (log messages, `Idle (PfxCt)`); RFC 2439, 4486, 7196.
- 19: `XRR/implementing-bgp-flowspec.html`, `XEI/m_bgp-flow-specification-client.html`; RFC 8955, 8956, 9117, 10085.
- 110: `XEI/m_ip6-man-tunls-xe.html`, `XEI/m_ip6-6to4-tunls-xe.html`; IOS XR 6PE chapter (7.11 L3VPN guide); `XEM/m_ip6-mpls-pe-rtr-xe.html`; RFC 3056, 4213, 4798, 7526.
- 111: `XEI/m_ip6-pbr-xe.html`; ASR 9000 7.7 access list chapter (IPv6 lists, ACL-based forwarding); `XRG/cgipv6-without-service-modules.html`; ASR 9000 7.9 CGv6 chapter on VSM (stateful NAT64); `XEA/m_iadnat-stateful-nat64.html`, `XEA/m_iadnat-stateless-nat64.html`, `XEA/m_ip-nat-divi-v4v6.html`; RFC 6052, 6146, 7597, 7599.

## Doubts (no question may depend on them)

**Chapter 18**
- Maximum prefix: no page read says whether the count is made before or after the inbound policy. Don't ask.
- The chapter gives `restart` and `warning-only` on IOS XR from the command syntax and an example, `maximum-prefix 2500 75 warning-only`; the unit (minutes) was seen only in a search extract of the NCS 5500 command reference. The IOS XE unit was read on the guide.
- Dampening defaults on IOS XR (15, 750, 2000, four times the half-life) are now confirmed by the command reference. The task still excludes them as a deciding fact.
- `show bgp dampened-paths`, `show bgp flap-statistics` and `clear bgp ... dampening` (IOS XR): names seen in the index of the command reference and in search extracts of older references. No current output was read, so the chapter shows none.
- The clear command of dampening on IOS XE: the extract of the guide gives `clear ip bgp dampened-paths`, other Cisco pages `clear ip bgp dampening`. The chapter doesn't give it. Don't ask.
- Dynamic neighbors on IOS XR: no default was found for `maximum-peers` or `idle-watch-time`. That `remote-as` and `remote-as-list` can't be configured together comes from a search extract only and isn't in the chapter.
- The reachable penalty, reuse × 2^(maximum time ÷ half-life), is the formula of RFC 2439. No Cisco page read confirms it for a named system: say "according to RFC 2439" in the stem.

**Chapter 19**
- `local-install interface-all`: the IOS XR guide marks it "(Optional)" and also says that the client needs no specific configuration beyond the peer, but describes the command as the one that installs the policy on all interfaces. The chapter configures it. Don't ask whether it is required; give it in the stem.
- Validation: the IOS XR guide writes that "any one" of four conditions must hold, which doesn't match RFC 8955 and RFC 9117 (originator **or** empty AS path, **and** no more specific route from another AS). The chapter teaches the RFCs. Questions must do the same and cite them.
- Terminal bit: RFC 8955 lets the following rules be evaluated when the bit is set; the IOS XR guide says that only the first matching rule is applied. Don't combine the two in a question.
- The IOS XE statement "client only" is explicit; the same page also speaks of the route reflector role.
- The FlowSpec exhibit keeps the layout of the guide, with values changed to this chapter's scenario.

**Chapter 110**
- No IOS XR page was found for static IPv6-in-IPv4 or 6to4 tunnels: IOS XE only.
- 6PE next hop on IOS XR: the guide says both that the routers use the IPv4-mapped address and that IOS XR **displays** the plain IPv4 address. In a question, show the IPv4-mapped form only in IOS XE output or as the protocol encoding (RFC 4798).
- 6PE label on IOS XR: the value depends on the release (per-prefix labels, or IPv6 Explicit Null, 2). Don't ask which value IOS XR assigns.
- The `show bgp ipv6 labels` and `show ipv6 cef` facts come from an IOS XE page of 2022; the wording `tags imposed` may differ on a current release.

**Chapter 111**
- 1.6.4 isn't defined by Cisco: the reading (access lists and PBR) is ours, and the chapter says so.
- Implicit Neighbor Discovery permits: present on IOS XR and in the IOS IPv6 command reference, but the IOS XE guide for the ASR 1000 says that there are none (already noted in the ENARSI course). Write the permits explicitly in every stem.
- ACL-based forwarding on IOS XR: no page read says what happens when all next hops are down. Don't ask.
- The IOS XE PBR page prints both `ipv6 policy route-map` and `ipv6 policy-route-map`; the chapter uses the first, which is in the syntax section.
- Stateful NAT64 on IOS XE: the page contradicts itself on ICMP, on VRF support and on the FTP gateway. Don't ask.
- Stateless NAT64 on IOS XR: no page found. The IOS XR stateful NAT64 page describes a service card: no question on its configuration.
- MAP-T on IOS XR: for CPE prefix lengths above 48 and below 64, the guide says that the sharing ratio and contiguous ports are ignored. The calculated example (/56) is therefore for IOS XE only.

## Chapter to complete / correct

None in the chapters of other agents. For 18, 19, 110 and 111, see the doubts above.

## Access and rules

- **Rule slip, mine:** the WebFetch of the Cisco 8000 maximum-prefix page was sent in the same message as a local shell command (reading RFC files already downloaded). The rule asks for the WebFetch alone. No second www.cisco.com call was in that message, and it didn't happen again.
- No refusal by any site. RFCs downloaded with `curl` from www.rfc-editor.org into the private scratch folder.
- No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
