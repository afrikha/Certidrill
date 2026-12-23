# Q-spcor-4a — QUESTIONS, SPCOR (350-501 v1.1), domain `services`, topic 4.1 (2026-12-23)

49 questions in `content/spcor/questions/services/`, prefix `spcor-4a-`. `CERT=spcor npx tsx factory/validate.ts --prefix spcor-4a-`: `49 files, 0 problem(s)`; `content:validate` with the same prefix: 0 problem, 0 warning.

- Objectives: 4.1.1 17, 4.1.2 12, 4.1.3 9, 4.1.4 11 (the exact counts of the task).
- Types: single 36, multi 8, dragdrop 3, ordering 2. Difficulty: 13 easy, 25 medium, 11 hard. Exhibits in 19 questions.
- Right answers of the singles: a 9, b 9, c 8, d 10. The right answer is the only longest option in 4 of 36.

## Rule slip

**Once**, a www.cisco.com WebFetch wasn't alone in its message: the first part of `configure-evpn-irb.html` (ASR 9000 L2VPN guide) went out with a WebSearch limited to www.cisco.com. All the other www.cisco.com fetches were alone. No `curl` on that site, no git, no sub-agent, no page saved in the repository.

## Sources (read 2026-12-23)

www.cisco.com was read with WebFetch, which returns extracts and summaries, not the full text. The addresses are in the `references` of the questions.

- RFC texts downloaded, relevant sections read: 7432 (6, 8, 10.1 to 16.1), 8214, 8317 (3, 4), 9135 (4), 9136 (2, 3), 4364 (9, 10, 13.1), 6037 (1 to 6), 6513 (2, 3, 5, 6.4, 7.2, 8), 6514 (4, 11.1). RFC 6037 has the status Historic; it describes Cisco's GRE model.
- IOS XR: ASR 9000 26.x L2VPN guide (EVPN features, EVPN-VPWS, EVPN IRB with E-Tree), L3VPN guide (first 100,000 characters), multicast guide (first 100,000 characters); tech note on the mVPN profiles.
- IOS XE: Inter-AS with VPNv4 routes, with IPv4 routes and labels, option AB; CSC with LDP and an IGP, CSC with BGP; EVPN multihoming (17.x); multicast VPN (17.1).
- **Titles of the Cisco pages**: several were put together from the book and chapter names given by WebFetch. Check them at the FIX pass, above all `l3vpn`, `optb`, `optc`, `vpws` and the ASR 9000 multicast guide.

Exhibits are built by me with documentation addresses, mostly as tables of facts. None was captured on a router.

## Doubts, to read first in the human review

1. `evpn-isolated-pe`: the IOS XE guide says that a PE without core connectivity puts its multihomed access interfaces in err-disabled state. On IOS XR, core isolation was seen in search results and in passing on the ASR 9000 page, not in a full section. The stem names no system and asks for the behavior only.
2. `evpn-anycast-gateway-mac`: the symptom is reasoned. The two facts that decide are in the stem (gateway MAC addresses not announced, unknown unicast dropped).
3. `evpn-segment-two-names`: RFC 7432 says that a PE imports the segment routes of its own segment only. That each PE then elects itself follows from the rule. The page read doesn't show this fault.
4. `ias-b-empty-border-table`: the default filter on route targets was read on the IOS XE page (`no bgp default route-target filter`). For IOS XR, it comes from the option B tech note read for chapter 42, which I didn't reopen.
5. `ias-c-traffic-through-reflector`: the default change of the next hop toward an eBGP neighbor is the BGP rule. The effect (traffic through the reflector) is in chapter 42 and in the principle of RFC 4364, section 10 c.
6. `ias-partner-not-trusted`: option AB also gives IP packets per VRF. It's excluded by "nothing but plain IPv4 routes" in the stem.
7. `csc-ip-only-site` and `csc-unlabeled-packet-lost`: reasoned from RFC 4364, section 9 (the CE routers must know the external routes; the PE uses the label instead of a lookup). No Cisco page shows these faults.
8. `mvpn-stream-worth-moving`: the threshold rule is in the stem. RFC 6513, section 7.2, says that a move is pointless if all the PEs have receivers.
9. `mvpn-join-on-private-line`: RFC 6037, section 5.2, and RFC 6513, section 5.2.2. The RFC 6513 selection of the upstream PE has several procedures; the exhibit says which route the VRF uses.

Left out on purpose: domain identifiers and labels of the CSC link on IOS XR, profile numbers, timers of the data tree, partitioned tree as a definition, duplicate address detection, core isolation commands.

## Compared with the other batches

- `spcor-4b-` (20 files present at the time): the E-Tree, MAC withdrawal and service matching questions were read. No decision tested twice. Files written later weren't compared. `spcor-4c-` and `spcor-4d-` had no file yet; closest risks with 4c: `ias-b-empty-border-table`, `evpn-etree-route-targets` (route targets), `mvpn-join-on-private-line` (RPF).
- SPRI: one draft was close to `spri-2a-mldp-choice` and was replaced by `mvpn-reserved-tree`.

## Chapter to complete / correct

Nothing false found. Optional additions, already tested by this batch:

- Chapter `42-shared-services-inter-as-csc`, section `inter-as-compared`, after "Each ASBR that becomes the next hop also gives a new VPN label" (section `inter-as-problem`): if the ASBR doesn't set itself as next hop toward its iBGP neighbors, the IGP must carry a host route to the neighbor ASBR. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-vpn-connect-asbr.html
- Same section, after "IOS XE also has a hybrid, option AB: one VPNv4 session, but traffic kept apart per VRF.": the packets cross as IP packets, so IP QoS remains possible. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-vpn-ias-optab.html
- Same chapter, section `csc`, table row "An Internet provider": when the sites run only IP, the CSC-CE itself must know the Internet routes. Source: https://www.rfc-editor.org/rfc/rfc4364 (section 9)
- Chapter `45-evpn`, section `loop-protection`: a PE cut from the core shuts its multihomed customer interfaces (core isolation). Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m-ce-evpn-multihoming.html
- Same chapter, section `route-types`, after "announces the same address with a higher **sequence number**": the first announcement has none and counts as 0. Source: https://www.rfc-editor.org/rfc/rfc7432 (section 15)
- Chapter `48-mvpn`, section `default-mdt`, step 2: if the VRF uses a route through one of its own interfaces, the RPF interface is this interface and not the tunnel. Source: https://www.rfc-editor.org/rfc/rfc6037 (section 5.2)

## Access

The Cisco 8000 EVPN page (7.11.x) answered, but without the text of the chapters. No refusal (401, 403, 429), and no instruction addressed to an AI in the extracts.
