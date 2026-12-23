# FIX-spri-bank-unicast-1 — correction pass, SPRI bank, domain `unicast`, lots 1a and 1b

Date: 2026-12-23. 121 questions read (62 `spri-1a-*`, 59 `spri-1b-*`). 25 files changed: 8 in their text (one of them also in its references), 17 in their references only. Lots 1c and 1d: other agent, not touched. Ids, objectives, types, difficulty and `status: draft` are unchanged.

Checks: `validate.ts --prefix spri-1a-` → 62 files, 0 problem; `--prefix spri-1b-` → 59 files, 0 problem; `content:validate -- --cert spri` → 0 problem, 0 warning.

## Changed: text

- `spri-1a-cmp-dd-equivalents`: the unused item (Hello PDU) also contains area addresses and a system ID, so it could be defended for the NET target. The two targets now say "flooded by the DIS" and "configured on a router". https://www.cisco.com/c/en/us/support/docs/ip/integrated-intermediate-system-to-intermediate-system-is-is/49627-DIS-LSP-1.html (reference of the question, not read again)
- `spri-1a-isis-leak-set-too-exact`: the answer no longer depends on `eq 32`. It is now `10.0.0.0/24 le 32`, and the stem says that level 2 has no other prefix in this range. https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/routing/cumulative/command/reference/b-routing-cr-cisco8000/m-rpl-commands-1.html
- `spri-1a-isis-down-bit-preference`: the stem names RFC 5302 for the order of preference, because no Cisco page read states it. Cisco page added for the up/down bit. https://www.rfc-editor.org/rfc/rfc5302.txt (section 3.2), https://www.cisco.com/c/en/us/support/docs/ip/integrated-intermediate-system-to-intermediate-system-is-is/13796-route-leak.html
- `spri-1a-isis-leak-on-one-router`: explanation, "must be configured on every level 1-2 router" was too absolute; now tied to the choice of the exit. Same Cisco page.
- `spri-1a-isum-summary-into-area-multi`: no page shows `propagate` and `summary-prefix ... level 1` together, so the rule (a summary for a level also replaces the prefixes leaked into it) is in the stem.
- `spri-1a-ospf-hidden-forwarding-address`: the options named R8, which the stem did not introduce. R8 is now presented as the ASBR of the area.
- `spri-1b-xe-rr-next-hop-self`: "without another keyword" added, because the page describes the plain command only. https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-int-features-0.html
- `spri-1b-tcp-ao-ids-not-reversed`: wording of the explanation ("must match"), as in the IOS XR guide. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html

## Changed: references

- `spri-1a-isum-discard-entry`, `-exit-after-summary`, `-hides-pe-loopback`, `-metric-of-summary`, `-redistributed-static`, `-two-configs-multi`, `-wrong-receiving-level`: the reference of release 4.1 is replaced by release 4.3.x, which states the smallest metric, both levels by default, and the discard entry. https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-3/routing/command/reference/b_routing_cr43xxr12k/b_routing_cr43xxr12k_chapter_0100.html
- `spri-1a-isis-permanent-attached-bit`: release 4.1 replaced by the ASR 9000 reference, which describes `attached-bit send always-set` and the traffic dropped without level 2 connectivity. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/is-is-commands.html
- `spri-1a-isis-ipv6-single-against-multi`, `spri-1a-isis-single-topology-conditions-multi`: full title of the page. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ip6-route-mult-isis-xe.html
- Titles completed with the name of the guide, checked on each page (BGP Configuration Guide for Cisco 8000 Series Routers, Cisco IOS XR Releases):
  - `spri-1a-confed-path-seen-outside`, `spri-1b-confed-missing-peer`, `spri-1b-confed-next-hop-border`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-core-bgp-configurations/r-bgp-confederations.html
  - `spri-1b-rr-one-cluster-id-each`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-routing-optimisation-and-convergence-techniques/c-bgp-route-reflectors.html
  - `spri-1b-xr-cap-keep-session`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-prefix-management-and-session-parameters/bgp-maximum-prefix-and-discard-extra-paths.html
  - `spri-1b-xr-policy-in-only`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-route-filtering-and-policy-enforcement/routing-policy-enforcement.html
  - `spri-1b-xr-ttl-security-one-side`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-session-security-mechanisms/c-bgp-ebgp-security-gtsm.html

## Doubts settled without a change

- `spri-1b-xe-rr-route-map-set`: the IOS XE page says that `set ip next-hop` is the only `set` clause acted upon for reflected routes.
- `spri-1b-tcp-ao-ids-not-reversed`: the IOS XR guide also says that the send and receive IDs must match those of the peer.
- `spri-1b-xe-recover-discarded`, `-discard-drawbacks`: the page shows `Maximum prefixes allowed ... (discard-extra)` and `Prefixes discarded:`, the soft clear, and the restriction with soft reconfiguration. `Peer over prefix limit` and `Idle (PfxCt)` are on the tech note 25160.
- `spri-1b-xr-allow-invalid-rank`, `-invalid-still-best`, `-missing-med-wins`, `-route-server-path`, `-share-two-providers`, `-client-reflection-off`, `spri-1b-confed-med-external-as`: defaults and effects read again on the ASR 9000 BGP command reference. The validity state comes before weight and local preference.
- `spri-1b-otc-from-customer`, `-roles-session-refused`: read again in the IOS XR guide and RFC 9234, section 5.
- `spri-1a-isis-padding-hides-mtu`: the command, the lost LSP and `lsp-mtu` on every router are on the tech note 119399.
- `spri-1a-ospf-nssa-default-from-abr-wins` (RFC 3101), `spri-1a-sum-range-metric` (RFC 2328, 12.4.3), `spri-1a-cmp-maintenance-only-path` (RFC 6987, section 4), confederation questions (RFC 5065): read again, right.

## Arithmetic

Summary blocks and prefix containments recomputed by script; costs, session counts, TTL and MTU recomputed by hand while reading. No error.

## Close pairs

- `spri-1b-xe-conditional-advertisement` and `spri-3d-filt-xe-exist-map-inverted`: kept. The first adds the AS path to a correct `non-exist-map`; the second replaces an inverted `exist-map`. Each stem gives the reason.
- `spri-1b-confed-*` and `spri-1a-confed-*`; `spri-1a-isum-exit-after-summary` and `spri-1a-sum-two-blocks-best-exit`; `spri-1b-rr-copied-cluster-id` and `spri-1b-rr-shared-cluster-lost-sessions`: different decisions, kept.
- Lots 1c and 1d: compared by file name only, plus the content of `spri-1c-comm-xe-reflector-strips`. No shared decision seen.

## Not confirmed / left as is

- Exhibits are composed, not captured.
- `summary-prefix` of IS-IS: newest page found with the full entry is release 4.3.x. The parts of the ASR 9000 and NCS 5000 references that were read did not contain it.
- `spri-1b-xr-ttl-security-one-side`: the GTSM page does not say whether both sides must be configured. The answer rests on the capture and on RFC 5082.
- `spri-1b-xr-same-as-two-sites`: the reference describes `allowas-in` for a hub PE; the question uses it on a customer router.
- `spri-1b-dd-threat-protection` and `spri-1b-dd-xe-status-evidence` have three references (the brief asks for one or two). The validator accepts them.
- Not every reference was opened again: only the pages cited above.

## Priority for the human review

- `spri-1a-isum-*`: they rest on an old command reference (4.3.x), although the behavior is stated there clearly.
- `spri-1b-xr-same-as-two-sites`: see above, use of `allowas-in` outside the case that Cisco describes.
- `spri-1a-isum-summary-into-area-multi`: the combination of the two commands rests on the rule given in the stem.

## Chapter to complete / correct

- `eq 32` (chapters 13 and 36, quiz 13, `spri-3c-isis-leak-mask-length`, chapter spcor 21): the Cisco 8000 RPL reference gives the range 0 to 32 for `ge` and `le` in IPv4 and calls `eq` a shortcut for an exact length, so the syntax allows it. The same page has the confusing sentence about "less than 32", and shows no example with `eq 32`. `le 32` appears in its examples. Source: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/routing/cumulative/command/reference/b-routing-cr-cisco8000/m-rpl-commands-1.html
- Nothing else beyond the Q- reports.

## Access and rules

- **One slip, mine:** the WebFetch of the route leaking tech note (13796) was sent in the same message as a local file read (`spri-1a-isis-down-bit-preference`), although the rule was in my instructions. Every other www.cisco.com WebFetch was alone in its message.
- No refusal (401, 403, 429). No instruction addressed to an AI noticed.
- No git command, no sub-agent, no page saved in the repository. RFC texts and the edit script are in the private scratch folder.
