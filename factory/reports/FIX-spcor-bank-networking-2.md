# FIX-spcor-bank-networking, part 2 — lots 2d, 2e, 2f (2026-12-23)

170 questions read in full. 14 changed in content, 13 with a changed source only, 38 with a completed page title only. `factory/validate.ts` with the prefixes `spcor-2d-`, `spcor-2e-` and `spcor-2f-`: 61, 54 and 55 files, 0 problem. `content:validate -- --cert spcor`: 0 problem, 0 warning. Ids, objectives, types, difficulty and `status: draft` unchanged. The right answer is alone the longest option in 8 of 45 (2d), 8 of 39 (2e) and 6 of 40 (2f) `single` questions.

Short names of the sources:

- GUIDE = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/
- RPL = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/routing/command/reference/b-routing-cr-asr9000/routing-policy-language-commands.html
- NSR-XE = https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-nsr-sso-0.html

## Content changed

| File (`spcor-`) | Change | Source |
|---|---|---|
| `2d-attr-third-party-next-hop` | The stem says that R1 uses the third party next hop that RFC 4271 permits ("can use", not an obligation). Explanations adapted. | https://www.rfc-editor.org/rfc/rfc4271.txt (5.1.3) |
| `2d-attr-next-hop-self-place` | Explanation of option a: a reflector should not change the next hop. Current guide in place of the 5.1 reference. | GUIDE implementing-bgp.html, RFC 4271 (5.1.3) |
| `2d-pic-backup-pe-silent` | Additional paths were negotiated by all the PE routers, so PE3 could have sent its second path. The stem now says that PE2 and PE3 announce their best path only. Sentence on best external removed (contradictory page, see QZ-spcor-29). | https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_irg-bgp-mp-pic-0.html |
| `2d-redis-med-from-ospf-cost` | The exhibit shows the metric in the BGP table next to the OSPF cost: the default isn't needed to answer. | https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/5242-bgp-ospf-redis.html |
| `2d-rpl-dd-attach-points` | Explanation of `set med igp-cost`: listed for a BGP neighbor in the `out` direction, not `in`. | GUIDE implementing-routing-policy.html (table 1) |
| `2d-rpl-isis-leak-attachment` | Rewritten: same decision, same facts and same policy name as `2a-adv-leak-for-ldp`. It now asks for the content of the policy; the exhibit gives what the attach point accepts (destination only, no `set`). | GUIDE implementing-routing-policy.html (table 4), https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5000/routing/b-ncs5000-routing-cli-reference/b-ncs5000-routing-cli-reference_chapter_01.html |
| `2e-adv-customer-becomes-transit` | The stem says that the customer's router announces all its best routes to PE3. | rule in the stem |
| `2e-nbr-isis-key-for-one-level` | The stem says that a router refuses the hellos without the configured authentication. "Both levels if no level is given" is confirmed. | NCS 5000 IS-IS reference (address above) |
| `2e-rm-no-redistribute-two-protocols` | Connected routes in place of static routes: the page states the two behaviors for `no redistribute connected`, by protocol. | https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-ip-prot-indep-0.html |
| `2f-bfd-one-bad-member` | LACP in place of the mode `on`, one LACP packet every 30 seconds given in the stem, and a repair asked in less than one second. | GUIDE implementing-bfd.html, https://www.rfc-editor.org/rfc/rfc7130.txt |
| `2f-bfd-urpf-echo` | Explanation: echo mode isn't supported with uRPF (words of the page). | GUIDE implementing-bfd.html |
| `2f-gr-ldp-sync-lost` | The described fault, found on no page, is gone. The stem asks for the documented condition: synchronization with IS-IS NSF needs LDP graceful restart. | GUIDE implementing-is-is.html |
| `2f-nsr-only-where-needed` | The stem says that the release supports NSR in the redundancy mode of PE1 and what `ha-mode sso` does. | NSR-XE |
| `2f-nsr-redundancy-mode` | The stem says that NSR is supported and needs the state on the standby; the exhibit says what the standby receives in RPR and in SSO. Reference added. | https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ha/b-high-availability/m_ha-config-stateful-switchover-0.html, NSR-XE |

## Source changed, content confirmed

- RPL (current) in place of the IOS XR 5.1 reference: `2d-rpl-announce-own-routes-only`, `2d-rpl-apply-accepts-everything`, `2d-rpl-every-community-required`, `2d-rpl-origin-as-of-route`, `2d-rpl-ospf-policy-for-isis`, `2d-rpl-prepended-path-too-long`, `2d-rpl-remove-internal-marks`, `2d-rpl-routes-without-community`, `2d-rpl-trace-customer-routes`; also in `2d-rpl-dd-attach-points`. Doubt 1 of Q-spcor-2d is settled for them.
- `2d-rpl-med-follows-igp`: GUIDE implementing-routing-policy.html added (`set igp-cost` for the neighbor-out attach point). The 5.1 reference stays, for the description of the value: this entry is cut on the current page.
- `2d-redis-static-default-ignored`: current Cisco 8000 reference, "BGP does not permit redistribution of a default route into BGP". https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/cumulative/command/reference/b-bgp-cr-cisco8000/m-bgp-commands-8k.html
- `2d-redis-choose-for-many-statics`: GUIDE implementing-bgp.html (`redistribute static route-policy`). `2d-redis-network-line-remains`: the same page added; the 5.1 reference stays for `network`.

## Full page titles only

- `2d-rpl-`: `dd-statements`, `filter-inside-one-area`, `one-policy-many-customers`, `only-drop-in-policy`, `or-and-precedence`, `order-customer-branches`, `ospf-default-on-condition`, `static-ospf-long-mask`, `tag-tested-after-set`. Source: GUIDE implementing-routing-policy.html.
- `2e-adv-`: `find-the-breaking-router`, `ibgp-chain-of-three`, `igp-hides-ibgp-route`, `isis-lsp-password`, `isis-prefix-in-lsp`, `isis-summary-loses-tag`, `isis-suppressed-loopback`, `more-specific-not-distance`, `mutual-redistribution-two-changes`, `new-peer-gets-everything`, `no-export-on-path`, `order-feedback-loop`, `ospf-dd-which-lsa`, `ospf-lsa-but-no-route`, `ospf-range-hides-area`.
- `2e-nbr-`: `bgp-idle-no-route`, `bgp-which-one-is-policy`, `isis-prefix-without-neighbor`, `ospf-stub-on-one-end`.
- `2e-rm-`: `community-replaced`, `continue-last-value`, `dd-match-lines`, `insert-backup-entry`, `isis-leak-one-tag`, `isis-tag-into-bgp`, `isis-tag-lost-narrow`, `or-inside-and`, `order-filter-live-session`, `own-block-not-announced`.
- Read on the page: Implementing BGP, Implementing Routing Policy, Implementing BFD, NCS 5000 IS-IS commands, IOS XE 17.x protocol-independent features. Completed with the pattern of the same book, page not opened in this pass: Implementing OSPF, Implementing MPLS LDP, Route-Map Continue, IS-IS Support for Route Tags, Connecting to a Service Provider. Implementing IS-IS was opened, but the extract gave the book and the chapter without the suffix.

## Doubts of the Q- reports settled without a change

- `2d-redis-xe-match-adds-up`: the note says that a new `match` command is added to the previous one (5242).
- `2d-pic-two-pes-loop`: the page describes this loop when the CE device fails, until the TTL expires. `2d-pic-control-plane-reflector`: confirmed on the same page.
- `2d-redis-as-path-lost`: weight 32768 and origin incomplete confirmed. https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/26634-bgp-toc.html
- `2d-rpl-tag-tested-after-set`: `set tag` is listed for the redistribution into OSPF (GUIDE, table 2).
- `2f-nsr-wait-for-sync`, `2f-nsr-disabled-bgp`: the three rules (NSR on by default, "ready" too early, check of each neighbor) are on GUIDE implementing-bgp.html.
- `2e-adv-new-peer-gets-everything`: the IOS XR side is stated on the same page; the IOS XE side is a fact of the stem.
- Close pairs compared, decisions different, kept: `2e-nbr-bgp-which-one-is-policy` / `2c-nbr-xr-summary-established`; `2e-nbr-isis-interface-level` / `2a-area-circuit-type-between-borders`; `2e-adv-isis-suppressed-loopback` / `2a-adv-loopback-no-family` and `2a-adv-suppressed-core-link`; `2e-adv-ospf-three-usable-lsas` / `2b-adv-external-lsa-no-path`; `2e-adv-next-hop-two-repairs` / `2d-attr-next-hop-self-place`; `2e-adv-ibgp-chain-of-three` / `2c-adv-who-hears-ibgp-route`; `2e-nbr-bgp-connected-check-not-enough` / `2c-nbr-xr-two-links-ttl-one`; `2d-attr-count-path-length` / `2b-bp-confederation-length`; `2e-rm-isis-tag-lost-narrow` / `2a-adv-xe-leak-metric-style`.
- Figures recomputed: path lengths, prefix sets, BFD times, port blocks, PSID, NAT64 addresses, MTU values, link counts. No error.

## Not confirmed / left as is

- `2f-lag-no-partner-packets`, `2f-gr-xe-neighbor-not-ready`, `2d-pic-read-backup-path`: composed exhibits, no command was run on a router.
- The pages of the other questions weren't all opened again: this pass read the pages behind the doubts.
- `2e-nbr-isis-key-for-one-level`, `2e-adv-isis-lsp-password`: the entry `hello-password keychain` wasn't in the extracts of the NCS 5000 reference (only the `keychain` form of `lsp-password` was).
- www.cisco.com was read through WebFetch, which returns extracts and not the full text.

## Priority for the human review

1. `2f-nsr-only-where-needed`, `2f-nsr-redundancy-mode`: NSR-XE, and the 17.x version of the page, ask for SSO mode and also contain "The combination of BGP Nonstop Routing (NSR) and Stateful Switchover (SSO) is not supported". The contradiction isn't settled; the stems now give the rule.
2. `2d-attr-third-party-next-hop`: RFC 4271 permits this next hop without requiring it. The Cisco note shows it for a route learned by an IGP, not by eBGP. The stem gives the rule.
3. `2d-rpl-isis-leak-attachment`: new question; its exhibit is an extract of a table that WebFetch returned without its layout.

## Chapter to complete / correct

- `26-route-policies-route-maps`, table "Place on IOS XR", line "IS-IS, between levels" (optional, tested): a policy at this place can only test the destination. Source: GUIDE implementing-routing-policy.html (table 4).
- `26-route-policies-route-maps`, sentence "After a change of policy for a BGP neighbor, IOS XR evaluates the routes again by itself.": the condition reported by Q-spcor-2d is confirmed (soft reconfiguration configured, or route refresh negotiated). Source: GUIDE implementing-routing-policy.html.
- `26-route-policies-route-maps`: RPL can replace the 5.1 reference for the conditions that Q-spcor-2d proposes to add.

## Access and rules

- **Two slips.** (1) Two WebFetch calls of the NCS 5500 BGP command reference (offsets 200000 and 100000) were sent in one message. (2) The second part of "Configuring Link Bundling" was fetched in the same message as a shell command (download of RFC texts from www.rfc-editor.org and a local `grep`). Every other www.cisco.com WebFetch was alone in its message. No `curl` on that site.
- No refusal (401, 403, 429), no instruction addressed to an AI in the extracts. No git command, no sub-agent, no page saved in the repository. The files of the lots 2a, 2b and 2c were read, not changed.
