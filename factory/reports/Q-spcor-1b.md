# Q-spcor-1b — QUESTIONS, SPCOR (350-501 v1.1), domain `architecture` (2026-12-23)

54 questions in `content/spcor/questions/architecture/`, prefix `spcor-1b-`. `CERT=spcor npx tsx factory/validate.ts --prefix spcor-1b-`: `54 files, 0 problem(s)`.

- Objectives: 1.4.1 7, 1.4.2 7, 1.4.3 6, 1.4.4 4, 1.4.5 2, 1.5.1 8, 1.5.2 7, 1.5.3 3, 1.5.4 6, 1.5.5 4 (the exact counts of the task).
- Types: single 39, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 28 medium, 13 hard.
- Right answers of the singles: a 8, b 12, c 10, d 9. The right answer is the longest option in 8 of 39.
- Batches 1a and 1c (111 files present at the time): names compared, stems searched for the main terms of this batch and the three that matched read. No decision tested twice. Files written later weren't compared.

## Rule slip

One www.cisco.com WebFetch (`config-mod-qos-service-packet-classification.html`) was sent in the same message as a local shell command. All the others were alone in their message. No `curl` on that site, no refusal by a site, no instruction addressed to an AI seen in the pages. No git, no sub-agent, no page saved in the repository.

## Sources (read 2026-12-23)

www.cisco.com was read with WebFetch, which returns extracts and summaries, not the full text. The addresses are in the `references` of the questions.

- RFC texts downloaded and searched (relevant sections read, not the whole documents): 1633, 2475, 2597, 3270, 4124, 4125, 4127, 4271, 4594, 5036, 5082, 5925, 6437, 6860, 7454, 8205.
- RFC 2474 and 6811: cited for well-known facts (class selector bits, comparison of the origin AS). Downloaded, not reread.
- **Titles of the Cisco pages**: several were put together from the book and chapter names given by WebFetch. Check them against the pages at the FIX pass, above all `copp`, `nbr` (BGP neighbor session options), `kc`, `ldp`, `te`, `bgp`, `ldpcr`.

Exhibits are built by me with documentation addresses. They weren't captured on a router. The columns and flow names of the two LPTS outputs come from the ASR 9000 command reference and guide.

## Doubts, to read first in the human review

1. `accept-filter-after-change`: the reset of the LDP session after a wider inbound filter comes from the ASR 9000 command reference (`label accept`), an older page than the 26.x guide, which doesn't mention it in what I read. The sentence of the explanation on what PE1 did with the first label is my wording.
2. `lpts-local-rate`: the pages show the two forms (all nodes, one location) and the type `Local`. I didn't read a sentence saying that the local value wins; the output in the exhibit shows it.
3. `lpts-new-ssh-blocked`: the descriptions of `ssh-known` and `ssh-default` are in the command reference. The effect on a new session is reasoned from them and from the counters.
4. `copp-class-order`: the page read doesn't state that classes are tested in order. It is general MQC behavior, also in chapter 16.
5. `copp-acl-deny`: the page says that `deny` exempts trusted hosts from the policer. That they go on to `class-default` is general MQC behavior.
6. `key-accept-tolerance`: the page describes the tolerance and its range in seconds. The calculation (240 seconds of difference, 300 is enough) is mine.
7. `pipe-early-label-removal`: single label, so the EXP disappears with it. With a VPN label below, the case would be different; the stem says "a single label".
8. `pbts-second-site`: PBTS without a class goes to the default tunnel, given in the exhibit.
9. `infrastructure-redistributed`: the general form of `redistribute` was read, not `redistribute connected` in particular.
10. `managed-ce-boundary`: no Cisco page defines the boundary for a managed CE. The stem states who configures CE1 and that PE1 checks nothing.
11. 1.5.3 has no Cisco definition: the three stems say what the provider wants.

Left out on purpose: TTL security with multihop on IOS XR, key chain for LDP on IOS XR, the router that logs `BADAUTH`, CBTS or PBTS without a default tunnel, loopbacks and OSPF prefix suppression on IOS XR.

## Chapter to complete / correct

Nothing false found. Optional additions, already tested by this batch:

- Chapter `16-control-plane-security`, section `ldp-authentication`: the order of the password commands on IOS XE (password of the neighbor, then `password option` in ascending order compared with the LDP router ID, then `password fallback`). Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-ldp-md5-global.html
- Same chapter, section `ldp-label-filters`, after "`PE-LOOPBACKS` is an access list.": this is true for the IOS XR column only. On IOS XE, the allocation filter accepts a prefix list and no access list, and a prefix list that doesn't exist permits everything. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_mp-ldp-alloc-filter.html
- Same section: on IOS XR, a wider inbound filter needs a reset of the LDP session. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-label-distribution-protocol-commands.html
- Same chapter, section `bgp-authentication`: a key without a lifetime is invalid, and `accept-tolerance` accepts a key around its period. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/implementing-keychain-management.html . The SendID of one router must be the ReceiveID of the other. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- Same chapter, section `copp`: `service-policy output` under `control-plane` limits what the route processor sends. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-plcshp-ctrl-pln-plc-0.html
- Chapter `15-qos-architecture`, section `tunnel-selection`: when a CBTS member tunnel goes down, the default tunnel takes its EXP values. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-te-tun-select-xe.html
