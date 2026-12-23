# FIX-spri-bank-multicast: correction pass, SPRI bank, domain `multicast` (lots 2a and 2b), 2026-12-23

102 questions reread (50 + 52), 32 files changed: 6 in the text or the exhibit (2 of them on the substance), 26 in the reference titles only. No answer key moved to another option, except in `spri-2b-autorp-no-dense`, whose options were rewritten.

URL prefixes: `XRR` = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/multicast/command/reference/b-multicast-cr-asr9000/ ; `XE` = https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-multicast/ip-multicast/

## Changed files: text or exhibit

- `spri-2b-autorp-no-dense`: **the question was wrong.** All interfaces were already in sparse mode, and the page says that the fallback to dense mode is then off by default and that `no ip pim dm-fallback` must be skipped. The scenario now starts from `sparse-dense-mode`; the two changes are `ip pim sparse-mode` on all interfaces and `ip pim autorp listener`. XE`m_imc_basic_cfg-0.html`
- `spri-2b-bidir-phantom-mask`: the stem said that no forwarder is elected on any link, but R2 has a connected route to the RP address and can win on its own links. The symptom is now on the receiver LANs of R4. The /32 of an OSPF loopback is now sourced: RFC 2328, router-LSA rules for an interface in state Loopback (reference added in place of the ASR 900 page). https://www.rfc-editor.org/rfc/rfc5015.html (3.5), https://www.rfc-editor.org/rfc/rfc2328.html
- `spri-2a-msdp-ibgp-address`: the explanation applied the iBGP rule to a peer whose address differs from the BGP neighbor. The page selects the rule by address, so the rule for a peer without BGP applies, and it also fails. Explanation corrected; the stem says that the RP is in another AS. Same answer. XE`m_imc_msdp_im_pim_sim.html`
- `spri-2b-static-needs-override`: the exhibit now also shows the unused static mapping, without a star, as the Cisco sample does. XRR`m-pim.html`
- `spri-2b-ssm-range-one-router`: the right option says "the same `ssm range` list as on R4", so nothing depends on whether a list replaces the default range or adds to it. https://www.cisco.com/c/en/us/td/docs/iosxr/ncs5500/multicast/26xx/configuration/guide/b-multicast-cg-ncs55k-26xx/implementing-multicast.html
- `spri-2b-ts-new-dr`: exhibit title marked "(extract)", because the last column of the output isn't shown. XRR`m-pim.html`

## Changed files: reference titles (full page title)

- IOS XE MSDP page (XE`m_imc_msdp_im_pim_sim.html`): `spri-2a-dd-protocol-roles`, `-interdomain-own-rp`, `-msdp-hold-time`, `-msdp-ibgp-address` (also above), `-msdp-mesh-gap`, `-msdp-no-receiver`, `-order-msdp-flow`
- ASR 9000 multicast guide 26.x (https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/multicast/configuration/guide/b-multicast-cg-asr9k-26xx/Implementing-layer3-multicast.html): `spri-2a-dd-protocol-roles`, `-interdomain-ssm-border`, `-order-spt-change`, `-pim-any-igp`, `-register-stop-lost`, `-spt-infinity-effects`, `-ssm-same-group`, `-tree-asymmetric-path`, `-tree-compare`, `-tree-state-count`
- ASR 9000 multicast command reference: `spri-2a-dr-missing-priority` (XRR`m-pim.html`), `-explicit-tracking` and `-static-group-xr` (XRR`m-igmp.html`), `-boundary-missing-permit` (XRR`m-mcast-routing-fwding.html`)
- ASR 9000 BGP guide 26.x (https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html): `spri-2a-mbgp-content`, `-mbgp-missing-policy`
- `spri-2a-mbgp6-translate`: the book name was missing. https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ip6-mcast-add-sup-mbgp-xe.html
- `spri-2a-mldp-choice`, `-mldp-opaque-default-mdt`: XE`m_imc_mldp-based_mvpn.html`
- `spri-2a-mld-acl-blocked`: XE`m_ipv6-mcast-mld-xe.html`
- `spri-2a-p2mp-te-new-leaf`: https://www.cisco.com/c/en/us/support/docs/ip/multicast/200512-Configure-mVPN-Profiles-within-Cisco-IOS.html

## Doubts of the Q- reports now settled

- Titles of the ASR 9000 guide and of the IOS XE MSDP page: confirmed.
- `show pim neighbor` on IOS XR: the samples have a `Flags` (or `Bidir`) column with `B` after `DR pri`. `show ip rpf` with `RPF type: static mroute` and `Static-Override`: both in tech note 16450.
- `spri-2b-bsr-two-priorities`: BSR, highest value wins (IOS XR reference and RFC 5059); RP, lowest value wins (RFC 5059). The "lowest" sentence of the IOS XE page is about the candidate RP.
- `spri-2b-md-external-sa-limit`: `maximum external-sa` is accepted under a peer and then limits this peer only.
- `spri-2b-msdp-peer-overrides`: the override of the global filter by the filter of the peer is in the reference.
- `spri-2a-mbgp-missing-policy`: `show bgp summary` marks the missing policy per address family (BGP guide).
- MAC addresses, embedded RP, prefixes, phantom RP and hash mask were recalculated; no error.

## Close pairs

- `ts-register-filtered` / `2a-register-stop-lost`: Register lost on the way out (no entry on the RP) against Register-Stop lost on the way back (the stream works). Different evidence, both kept.
- `static-needs-override` / `ts-invalid-rp-join`: `override` is the solution in one and the fault in the other; each stem says which RP is wanted.
- `phantom-address` / `bidir-phantom-mask`: choice of the address against missing prefixes. `boundary-missing-permit` / `md-border-two-faults`, and the mesh group, SSM and RPF questions of the two lots: different decisions.

## Not confirmed / left as is

- MLD page: the tool returned the title without the book name. The book name is kept, as for the other chapters of this guide.
- `spri-2b-ts-accept-register`: the reference says that an unauthorized register gets an immediate Register-Stop. Compatible with the question, not added.
- RFC titles have no page suffix; RFC links with and without `.html` are both used.
- WebFetch returns extracts, and long pages were read in part.

## Priority for the human review

- `spri-2a-igmpv3-include-asm-range`: rests on RFC 7761 alone, named in the stem; no Cisco page describes the case.
- `spri-2a-rp-failure-spt` and `spri-2a-register-stop-lost`: RFC 7761 rules applied to a fault that no Cisco page describes.
- `spri-2b-autorp-no-dense`: rewritten in this pass.
- `spri-2b-md-mcast-prefix-missing`: that the multicast table has no BGP unicast routes is a deduction, so the stem gives it as a fact.

## Chapter to complete / correct

- Chapter 23, section `auto-rp`: the addition proposed by Q-spri-2b (`no ip pim dm-fallback`) needs this precision: with `ip pim sparse-mode` on **all** interfaces, the fallback is off by default and the command isn't needed. XE`m_imc_basic_cfg-0.html`
- Chapter 24, section `peer-rpf`, "**Use the same address** for the BGP session and the MSDP session of a peer." Correct; optional reason to add: IOS XE recognizes a BGP peer by comparing the two addresses, and without a match it applies the row "Not a BGP peer". XE`m_imc_msdp_im_pim_sim.html`

## Rules and access

- Checks: `CERT=spri npx tsx factory/validate.ts --prefix spri-2a-` (50 files) and `spri-2b-` (52 files): 0 problem(s). `content:validate -- --cert spri`: 0 problem(s), 0 warning(s).
- **Five slips on www.cisco.com, mine**: five WebFetch calls were sent in the same message as a local shell command (searches in RFC texts or in `content/`, and RFC downloads from rfc-editor.org), against the rule: `m-pim.html` twice, `m_imc_basic_cfg-0.html` (second reading), `m_imc_ssm_map-0.html`, `m_ipv6-mcast-mld-xe.html`. The other www.cisco.com calls were alone in their message. Never two WebFetch calls in one message, no `curl` on www.cisco.com.
- No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository; RFC texts are in the private scratch folder.
