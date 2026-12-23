# C-spcor-9 — COURSE, SPCOR (350-501 v1.1), English only (2026-12-23)

Files written in `content/spcor/course/chapters/`: `43-ethernet-services-vlan-tags.en.md` (4.2.1, 4.2.4), `44-provider-bridging-ring-oam.en.md` (4.2.2, 4.2.3), `45-evpn.en.md` (4.1.1), `46-igmp-mld.en.md` (4.4.2). Every chapter is under 2,200 words (`wc -w`). `npx tsx factory/check-cert.ts spcor` on the four chapters: 0 problem.

## Rule slip

**Once**, a www.cisco.com WebFetch wasn't alone in its message: the IOS XE CFM page (`m_ce-cfm-ieee-xe.html`) went out with a local shell command that read a saved RFC. All the other www.cisco.com fetches were alone. Web searches limited to `www.cisco.com` were grouped, up to three in one message, once with a shell command. No `curl` on www.cisco.com, no git, no sub-agent.

## Sources (read 2026-12-23)

Pages of www.cisco.com were read through WebFetch, which returns extracts and often stops before the end of a long page: check a quote before copying it. `R-l2` and `R-if` are the bases of R-cisco-32, section 3.6.

- **43**: R-l2 `carrier-ethernet-model.html` (services, matching, egress filter) and `configure-evpn-irb.html` (E-Tree); tech note https://www.cisco.com/c/en/us/support/docs/routers/asr-9000-series-aggregation-services-routers/116453-technote-ios-xr-l2vpn-00.html (matching order, rewrite, MTU, xconnect, VFI, split horizon, outputs); command reference https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/lxvpn/command/reference/b-lxvpn-cr-asr9000/ethernet-interfaces-commands.html ; IOS XE service instances https://www.cisco.com/c/en/us/td/docs/routers/asr903/software/guide/ce/17x/b-ce-xe-17-1-asr900/m_evc_900.html ; https://www.mplify.net/service-standards/underlay-services/carrier-ethernet/ ; RFC 8214 (EPL, EVPL, EP-LAN, EVP-LAN), RFC 8317.
- **44**: 802.1ad on IOS XE https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/cether/configuration/xe-3s/asr903/16-12-1/b-ce-xe-16-12-asr900/m_ce_802_1ad_900.html ; RFC 7041 and 7623 (B-MAC, I-SID); G.8032: R-l2 `implementing-multipoint-layer-2-services.html` (roles, sequence, timers), https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/l2vpn/l2vpn-config-cisco8000/traffic-engineering--load-balancing--and-protection-for-l2-services-w/g8032-ethernet-ring-protection-switching.html (IOS XR configuration), https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/lanswitch/configuration/xe-3s/asr903/17-1-1/b-lanswitch-ethernet-channel-xe-17-1-asr900/itu_t_g_8032_ethernet_ring_protection_switching.html (IOS XE); OAM: R-if `configuring-ethernet-oam.html`, https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/Interfaces/b-interfaces-hardware-component-cr-8000/m-ethernet-oam-commands-8k.html (peer MEP output and codes), https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/application-services/b-application-services/m_ce-cfm-ieee-xe.html
- **45**: RFC 7432 (sections 5, 7, 8, 9, 14, 15), 7209, 8214, 8317, 9136; R-l2 `evpn-features.html`, `evpn-virtual-private-wire-service.html`, `configure-evpn-irb.html`.
- **46**: RFC 2236, 9776, 2710, 9777, 4607; https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/multicast/command/reference/b-multicast-cr-asr9000/m-igmp.html ; IOS XE https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-multicast/ip-multicast/ `m_imc_customizing_igmp-0.html` and `m_ipv6-mcast-mld-xe.html`; `router mld`, `show mld groups`: https://www.cisco.com/c/en/us/td/docs/routers/crs/software/multicast/command/reference/b-multicast-cr-crs/m-igmp.html ; version mismatch https://www.cisco.com/c/en/us/support/docs/ip/ip-multicast/13726-57.html

## Doubts (no question may depend on these)

1. **Default MLD version on IOS XR**: the CRS reference says 1, its own sample output shows 2, and no ASR 9000 text was reached. The course configures `version 2`. No question on the default. On IOS XE, the default is 2.
2. **`timer wtr` on IOS XR**: a search extract of the ASR 9000 guide shows seconds, a Cisco 8000 example has `timer wtr 60`, and the text of both guides gives 1 to 12 minutes. Ask for the role or the default (5 minutes), never for the value to type.
3. **G.8032 syntax on IOS XR**: the example of the Cisco 8000 page writes `vlan-ids` and `aps channel`, its procedure `inclusion-list vlan-ids` and `aps-channel`. The course uses the procedure (same words as IOS XE). The current ASR 9000 configuration section wasn't reached. No question on a keyword's spelling; no `show ethernet ring g8032` output was found for the state of a ring.
4. **`translate` on IOS XE**: the ASR 900 guide says it isn't supported; other platforms weren't checked. Name IOS XR in a question on `translate`. The IOS XR command reference writes `1to1` in the syntax and `1-to-1` in the table; the tech note uses `1-to-1`.
5. **`push dot1ad` alone on IOS XR**: the command reference only shows it with a second tag (`dot1ad … dot1q …`). The one-tag form is shown on IOS XE only.
6. **`encapsulation dot1q 4 second-dot1q any` and a single-tagged frame**: the course doesn't settle it. No question on this case.
7. **MTU 1504 and 1500**: from the outputs of the tech note. The rule "same MTU on both ends" is safe; give the values in the stem.
8. **E-Access**: no Cisco configuration found. The joining of a UNI circuit with an ENNI circuit, and one outer tag for each customer at the ENNI, are the course's description. Ask only for the definition (UNI and ENNI, sold between operators).
9. **EVPN**: modulo election and the 3-second wait are those of RFC 7432; other election methods exist. Name the RFC, or give the rule. The RFC exempts all-active VPWS from the election.
10. **IGMP query timers**: 60 s on IOS XR, 125 s in the standard; membership expiry: 2 × 125 + 10 in RFC 2236, but the formula has twice the response time in RFC 9776. Give the values and the formula. The querier timeout of IOS XR isn't clear in the reference (twice the interval, but 125 s in an output).
11. **CFM levels** 7, 4 and 1 are examples, not a rule of the standard.

## Notes for the question writers

- Outputs are adapted from Cisco samples (names, addresses, counters). The detailed xconnect extract of chapter 43 joins lines of two samples. In the CFM extract of chapter 44, the counters are recalculated for one message every 100 ms (95 s, 950 messages).
- The symptom tables of chapters 43 to 46 are deductions from documented behaviour: put the evidence that decides in the stem.
- Safe calculations: designated forwarder by modulo, tags at each place of an E-Line, circuit chosen by the most specific match, CFM detection time (interval × 3).
- Spell out "ring protection link" or "routing policy language".

## Access

- 404: the HTML page of the IE3100 G.8032 guide (address found by a search). Not opened by another client.
- No refusal (401, 403, 429), and no page addressed an instruction to an AI in the extracts. RFC texts and one Mplify page are in the private scratch folder only.

## Chapter to complete / correct

None known. `references: []` stays empty in `course.yaml` (not edited): the addresses above can fill it.
