# FIX-wlsi-bank-qos — correction pass, question bank, domain `qos` (2026-12-23)

68 questions reread (27 `wlsi-2a-`, 41 `wlsi-2b-`). 27 files changed: 8 in their text, 20 in a reference title (one file has both). No answer key changed its meaning. Check: `factory/validate.ts` on the two prefixes → 27 and 41 files, 0 problem(s); `content:validate -- --cert wlsi` → 681 question files, 0 problem(s), 0 warning(s) (the remaining problems are quizzes not written yet).

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `QOS` = `CG/m_wireless_qos_cg_vewlc1_from_17_3_1_onwards.html`; `BP` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`.

## Changed files: text

- `wlsi-2a-dd-where-priority-lost`: the explanation of call 4 no longer names Bronze, because the sources differ on a packet above the ceiling; it only says that the value changes in the controller. SD/221906-understand-troubleshoot-qos-over-wirel.html
- `wlsi-2b-class-with-two-applications`: the exhibit shows the commands entered, not a running configuration (IOS XE prints the match type there); the stem says that a one-application policy worked on this WLAN and that a flow has one application name. QOS ("By default, the class map uses match-all")
- `wlsi-2b-policer-with-two-drop-actions`: the stem says that the packets match the class. QOS (example with `match protocol youtube` and two drop actions), SD/215441-configure-qos-rate-limiting-on-catalyst.html
- `wlsi-2b-limit-one-application-per-client`: the stem says that client policies with application classes work on this controller. QOS
- `wlsi-2b-branch-policy-not-received`: the stem says that an earlier version with 15 rules reached the access points, so only the number of rules decides; explanation of option a adapted. CG/m_avc_ewlc.html (23 rules, otherwise not sent to the AP)
- `wlsi-2b-branch-total-per-client`, `wlsi-2b-two-policy-maps-six-flows`: the release is named (IOS XE 17.18). QOS
- `wlsi-2b-rate-copied-from-gui`: numeric options were not in ascending order with `shuffle: false`; b and c exchanged, with their explanations. The answer stays d. QOS (8,000 to 200,000,000 bps)

## Changed files: full page title only

- Quality of Service and Wireless Auto-QoS chapters, best practices guide, notes 221906 and 222241, checked on the pages (BP, CG/m_wireless_autoqos_cg_vewlc.html, SD/221906-understand-troubleshoot-qos-over-wirel.html), or given the same form as the checked titles (QOS, SD/222241-configure-validate-and-troubleshoot-wire.html): `wlsi-2a-` autoqos-disable-leftover, autoqos-voice-changes, cos-trust-native-vlan, custom-map-no-effect, dd-where-priority-lost, dd-who-writes, edca-band-scope, fastlane-without-acm, flex-local-reset-dscp, gold-inner-dscp, local-switching-wan-remark, manual-policy-after-autoqos, map-video-category, phone-up2-offchannel, port-policy-first-served, same-up-same-class, silver-to-platinum-result, tablets-two-directions, trust-command-place, trust-outer-ef.

## Doubts settled, no change needed

- Metal ceiling and inner DSCP (`gold-inner-dscp`): note 221906 says that the profile limits the outer DSCP "without affecting the inner DSCP". The "controller exit point" sentence of the QoS chapter is about FlexConnect local switching.
- Per client or per flow in FlexConnect: the QoS chapter describes the change in both directions in its use cases (default class alone = per client, another class = per flow). The 18 Mbps is arithmetic on that rule.
- TCP drops with rates from ISE, 802.1X with local authentication (VLAN and ACL only), anchor and foreign limits, mobility group rules: confirmed in the QoS chapter.
- Selective reanchoring: confirmed in the AVC chapter; the clients that do **not** send traffic of the listed applications are deauthenticated.
- Auto QoS modes and leftovers, EDCA procedure, CAPWAP control class (`permit udp any eq 5246 16666 any`, so source ports): confirmed on the pages.
- Order client policy, then SSID policy: confirmed in BP. Order of the policy sources: confirmed in note 215441.
- RFC 8325: CS2 to UP 0, unused code points to UP 0, contention windows: confirmed in the text. The DSCP to UP conversions of the exhibits were recomputed.
- Close pairs compared in the two batches (merge into one policy map; default class alone; one AVC profile per access point; missing AAA element): the facts and the decisions differ, none rewritten.

## Not confirmed / left as is

- NBAR in wireless policies: the AVC chapter and note 222242 still say "NBAR-based QoS policy configuration is allowed only on wired physical ports", while the QoS chapter configures `match protocol youtube` in a bidirectional rate limiting policy. The four stems now give the fact that is needed.
- `wlsi-2a-addts-refused`: note 214863 says that the controller checks the bandwidth before it accepts a call, but shows no refused call. The other three options are excluded by the exhibit or the stem.
- `wlsi-2a-port-policy-first-served`: the service order of the two priority levels comes from the general IOS XE 17 guide, not reread in this pass.
- The recommendation of 60 seconds for the AVC timeouts (`wlsi-2b-no-statistics-for-students`, a wrong option) was not reread.

## Priority for the human review

- `wlsi-2b-class-with-two-applications`: note 215441 shows a generated `match-all` class with two applications, as if it worked; the answer follows the documented meaning of `match-all`.
- `wlsi-2a-addts-refused`: the cause of the refusal is read from the admission check, not from a documented refusal.
- `wlsi-2b-limit-one-application-per-client`, `wlsi-2b-policer-with-two-drop-actions`: pages in disagreement on NBAR in wireless policies.

## Chapter to complete / correct

Nothing beyond the Q- and QZ- reports. Chapter `22-client-qos`, sentence "so the clients of all WLANs mapped to it are disconnected": note SD/222242-understand-avc-on-the-catalyst-9800-wire.html supports it ("Disabling policy profile will result in associated AP/Client rejoin"), which answers the question of QZ-wlsi-22.

## Access and rules

- **Rule slips, twice**: two www.cisco.com fetches (last part of the best practices guide; second reading of note 222241) went in the same message as a shell command, the second one a download of RFC 8325. Every other one was alone. No `curl` on that site.
- WebFetch returns extracts, not full pages. No refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent.
