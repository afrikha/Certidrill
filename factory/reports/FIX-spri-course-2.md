# FIX-spri-course, part 2: chapters 21 to 25 (multicast) and their quizzes, 2026-12-23

Six files changed: the five chapters and one quiz. No bank question changed: no correction makes one wrong.

URL prefixes: `XE` = https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-multicast/ip-multicast/ ; `XRR` = https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/multicast/command/reference/b-multicast-cr-asr9000/

## Changed files

- `course/chapters/21-trees-igmp-mld.en.md`: section `igmpv3`, IGMPv2 compatibility: the router ignores BLOCK records and the source list of a change to EXCLUDE, not every source list. https://www.rfc-editor.org/rfc/rfc9776.txt (7.3.2)
- `course/chapters/22-pim-sm-asm-ssm.en.md`: assert, full order (administrative distance, metric, highest address), used by the quiz and the bank, https://www.rfc-editor.org/rfc/rfc7761.txt (4.6.3); a stream on the source tree no longer needs the RP, a new source does (same RFC, used by `spri-2a-rp-failure-spt`); SSM mapping, several static entries for one group, XE`m_imc_ssm_map-0.html`
- `course/chapters/23-rendezvous-points-bidir.en.md`:
  - `auto-rp`: the listener floods only the two groups; `no ip pim dm-fallback`, whose behavior is already the default when all interfaces are in sparse mode. XE`m_imc_basic_cfg-0.html`
  - `bsr` and key points: longest group prefix, then lowest priority value, then hash. Same page; RFC 7761 (4.7.1); https://www.rfc-editor.org/rfc/rfc5059.txt (4.1) for the direction of the RP priority
  - `anycast-rp`: the table row "Cisco documentation read for this course" is now "Commands" (a chapter doesn't say how it was checked)
  - `phantom-rp`: `ip ospf network point-to-point` on the loopback (IOS XE), the correction that `spri-2b-bidir-phantom-mask` asks for. https://www.cisco.com/c/en/us/support/docs/ip/open-shortest-path-first-ospf/9237-9.html
- `course/chapters/24-interdomain-msdp-mp-bgp.en.md`: `peer-rpf`, reason to use the same address for BGP and MSDP, XE`m_imc_msdp_im_pim_sim.html`; `mp-bgp-rpf`, the absence of BGP unicast routes from the separate IOS XR table is no longer given as a rule, only as what the guide lists, https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/multicast/24xx/configuration/guide/b-multicast-cg-cisco8k-r24xx/implementing-layer3-multicast-routing.html
- `course/chapters/25-mldp-multicast-faults.en.md`: `inband-signaling`, why an external next hop stops the tree at R1 (used by `spri-qz-25-07`). https://www.rfc-editor.org/rfc/rfc6826.txt (2), https://www.rfc-editor.org/rfc/rfc6388.txt (2.4.1.1)
- `quizzes/23-rendezvous-points-bidir.yaml`: `spri-qz-23-03`, the rule "a static mapping is used when no dynamic mapping exists" is now in the stem, because no page read says it; `spri-qz-23-10`, explanation of option d rests only on the `override` of R5. Same answers.

Quizzes 21, 22, 24 and 25: reread, nothing to change.

## Not confirmed / left as is

- BGP unicast routes in the separate multicast table of IOS XR: the first 100,000 characters of the Cisco 8000 guide name BGP multicast routes and multicast-intact, and say nothing about BGP unicast. The questions already give the rule as a fact in the stem.
- `spri-qz-23-06`, Auto-RP for IPv4 only: the IOS XR reference says it for `auto-rp candidate-rp` (XRR`m-pim.html`), not for the mechanism as a whole. Question kept.
- The IOS XE page, step for the Auto-RP listener, prints two addresses that aren't the Auto-RP groups (209.165.201.x). Its overview has the right ones, 224.0.1.39 and 224.0.1.40, used in the chapter.
- IOS XR equivalent of `ip ospf network point-to-point` on a loopback: not looked up, so the chapter names IOS XE only.
- Tested by one matching question each and not added to the chapters: the `DSS` flag of `show pim topology`, `ttl-threshold` of MSDP.
- WebFetch returns extracts. The end of three pages was not read (Cisco 8000 guide, IOS XE MSDP page, RFC 5059).

## Priority for the human review

- `spri-qz-25-07` and the sentence of chapter 25 that supports it: two RFCs, no Cisco page describes this fault.
- `spri-qz-21-10`: RFC 9776 only, named in the stem.
- Chapter 22, "This stream no longer needs the RP": from the state rules of RFC 7761, not from a Cisco sentence.

## Rules and access

- **One slip on www.cisco.com, mine**: the first fetch of XRR`m-pim.html` was sent in the same message as a WebFetch of rfc-editor.org (RFC 5059). The other www.cisco.com fetches were alone in their message. No `curl` on www.cisco.com.
- No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
- Checks: `check-cert.ts spri` 0 problem, `check-quiz.ts spri` 0 problem and 0 warning, `content:validate -- --cert spri` 0 problem and 0 warning.
