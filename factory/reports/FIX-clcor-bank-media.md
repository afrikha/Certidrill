# FIX-clcor-bank-media — correction pass, question bank, domain `media` (2026-12-23)

110 questions reread (35 `clcor-6a-`, 31 `clcor-6b-`, 44 `clcor-6c-`). 22 files changed: 5 in their text, 18 in a reference title or URL form (one file has both). No answer key changed. Checks: `factory/validate.ts` on the three prefixes → 35, 31 and 44 files, 0 problem(s); `content:validate -- --cert clcor` → 1102 question files, 0 problem(s), 0 warning(s). The correct option is the longest in 13 of the 81 `single` questions.

`TN/` = `https://www.cisco.com/c/en/us/support/docs/`; `WX/` = `https://help.webex.com/en-us/article/`; `C9/` = `https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/`; `CM/` = `https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_conmgt/configuration/xe-17/qos-conmgt-xe-17-book/`; `SCH` = `https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-scheduling.html`; `HS` = `https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_mqc/configuration/xe-17/qos-mqc-xe-17-book/qos-hierar-sched.html`; `PA` = `https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/14/collbcvd/bwmgmt.html`.

## Changed files: text

- `clcor-6a-ch-one-call-too-many`: the exhibit counted a G.711 call at 80 kbps in the priority queue, the Layer 3 value, although this queue counts the Layer 2 header (87.2 kbps in the questions of batch 6c). New figures: queue of 440 kbps, 87.2 kbps per call in the router and 80 kbps in Unified CM, loads of 349, 436 and 523 kbps, 16 % of loss with six calls. The answer stays a (400 kbps between the locations = 5 calls). Reference added. TN/asynchronous-transfer-mode-atm/atm-traffic-management/10105-priorityqueuedrops.html
- `clcor-6c-llq-more-calls-than-planned`: the stem now gives 87.2 kbps per call, which the explanation used. Same note, TN/voice/voice-quality/7934-bwidth-consume.html
- `clcor-6b-webex-devices-shared-ports`: "room systems" replaced by desk phones with video. For the Room Series, one table of the page gives separate audio and video ports (52050-52099, 52200-52299), another gives 19560-19661 for all devices. WX/b2exve
- `clcor-6b-windows-app-dscp-zero`: the stem names the documented function, UDP source port differentiation, instead of an unnamed setting of the organization. WX/b2exve
- `clcor-6c-tb-webex-same-source-ports`: the explanation says who enables it, Cisco's account team ("contact your local account team"). WX/b2exve

## Changed files: reference title or URL form only

- HS, full title with the spelling of the page ("QoS Hierachical Scheduling"): `clcor-6c-llq-` choose-policy, dd-command-roles, dd-evidence-correction, order-build-policy, provider-drops, shaper-in-bits
- Auto-QoS, name of the guide added, C9/17-17/configuration_guide/qos/b_1717_qos_9300_cg/configuring_auto_qos.html: `clcor-6c-tb-` autoqos-video-phone, dd-autoqos-by-port
- Voice VLANs, name of the guide added, C9/17-12/configuration_guide/vlan/b_1712_vlan_9300_cg/configuring_voice_vlans.html: `clcor-6c-tb-` cdp-disabled-on-phone-port, phone-default-extend
- Flexible DSCP, "Release 15 and SUs", https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_m_configure-flexible-dscp-marking-and.html: `clcor-6b-` sip-profile-forty-phones, split-media-port-range
- Preferred Architecture 15 overview, title of the cover, https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf: `clcor-6b-` audio-larger-than-link, vid-sound-good-picture-bad
- One URL form for one page: WX/b2exve/Port-Reference-Information-for-Webex-Calling in `clcor-6a-ow-webex-udp-blocked` and `clcor-6c-tb-webex-same-source-ports`; https://www.rfc-editor.org/rfc/rfc8325.txt in `clcor-6c-tb-copy-marked-ef` and `clcor-6c-tb-wireless-guests`

## Doubts settled, no change needed

- **Child policy of `llq-shaper-in-bits`** (Q-clcor-6c, doubt 7): `priority` with `police cir`, and `bandwidth remaining` in the other classes, under a shaper in `class-default` of the parent, is the form of the examples in HS.
- **`llq-three-rules`** (doubt 4): SCH refuses minimum guarantees with an unlimited priority class; CM/qos-conmgt-multilevel-pq.html allows them only with a policer on the priority class, and says that the default queue can't be a priority queue. PA uses `priority percent` with `bandwidth percent` in one policy.
- **Several `priority` classes, one queue** (doubt 6): also in the IOS XE 17 guide ("multiple priority classes may map into the same queue"). SCH
- **AF31 for CUBE signaling** (doubt 5): default confirmed, with the syntax. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/vcr2/vcr2-cr-book/vcr-i1.html
- **No phone detected** (doubt 3): the same chapter says both that the trust is disabled and that CoS and DSCP are set to 0. The question asks only for the cause. The default trust is DSCP. C9/17-12/configuration_guide/qos/b_1712_qos_9300_cg/configuring_qos.html
- **Computer behind a phone, conditional trust** (doubts 1 and 2): PA confirms both reasons (CoS only, different platforms) and the match on port range and DSCP.
- One-way audio: bound interface shut down or changed (CUBE guide, m_voi-sip-bind.html), dummy packets only from a software MTP with G.711 (note 214622), source validation always on and `nat force-on` (note 214338), `media statistics` at 0 (CUBE guide, cube_m_voice-quality-monitoring.html), ARP caching (WX/d5q6ri), hop thresholds and causes (WX/frj1efb), no TCP media and SIP ALG off (WX/b2exve): confirmed.
- Phone statistics and conceal ratio (WX/3co39w, 8800 guide), **Call Diagnostics Enabled** disabled by default (reporting guide 15), larger jitter buffer as a workaround (note 20371): confirmed.
- Video: I-frames and P-frames, repair frames, FEC, RTX, 1 % of loss, Windows and administrator rights: confirmed in the text of the 2022 paper. RFC 4594 (no AQM for EF and CS5) and RFC 8325 (CS3 to UP 4, untrusted devices): confirmed in the text.
- `match-all` as the default of `class-map`, CoS trust without a tag (note 221906), `switchport priority extend` with CoS 0, Auto QoS and video phones: confirmed.
- Figures, routes, access list, sequence numbers, DSCP and UP conversions recomputed: no other error.
- Close pairs compared: the pairs listed in Q-clcor-6c (point 10), `llq-provider-drops` with `llq-dd-evidence-correction` and `llq-percent-of-interface`, `llq-policy-not-attached` with `llq-two-faults`, and the sizing questions at 87.2 kbps. The decision or the objective differs each time, and no answers are opposed. None rewritten.

## Not confirmed / left as is

- `clcor-6b-wifi-reserve-for-roaming`: the 8821 guide speaks of a small reserve for roaming, but not of the result when none is left. The answer says "may".
- `clcor-6b-provider-with-three-classes`: no page describes this case; the classes are in the exhibit.
- `clcor-6a-ow-order-method`: the order comes from the stem ("each step uses the result of the step before it") and from two notes together. No page gives these five steps in this order.
- `clcor-6a-` questions on lost, late and out-of-order packets: note 220655 covers captures and jitter, not sequence numbers; that part rests on RFC 3550.
- Room Series ports: the Webex page contradicts itself. No question depends on it now.
- Unified CM 12.5 troubleshooting guide (three questions): read again, still the source for VAD and locations; no release 15 page was looked for.

## Priority for the human review

- `clcor-6a-ch-one-call-too-many`: new figures.
- 87.2 kbps for G.711: note 7934 reaches it with 18 bytes that include the 4 bytes of the CRC, while note 10105 and SCH say that the priority queue doesn't count the CRC. Chapter 63 solves this with a VLAN tag (14 + 4 bytes). The stems give the value that the router counts, so no answer depends on it, but the point deserves one look.
- `clcor-6b-sig-gateway-other-value` and `clcor-6c-llq-cube-signaling-af31`: same fault (signaling with another DSCP than CS3), one asks for the diagnosis and the other for the command. Avoid both in one exam.
- `clcor-6a-ow-order-method`: ordering question on a method built from two notes.

## Chapter to complete / correct

- **62-qos-trust-boundaries**, section `markings`, "For the Webex App, this requires separate port ranges for audio and video, an option of the organization in Control Hub." Already in Q-clcor-6b. This pass confirms it: WX/b2exve says to contact the account team, and WX/3btu5u says that its own procedure doesn't apply to Webex Calling.

## Access and rules

- **One rule slip**: the www.cisco.com fetch of note 20371 went in the same message as a shell command (`true`). Every other fetch for this domain was alone. No `curl` on that site; help.webex.com was read with `curl`. The RFCs and the text of the two Webex papers were reread from the copies that the Q- and C- tasks left in the private scratch folder.
- The overview of the Preferred Architecture 15 was saved outside the repository by the fetch tool and read from there.
- No refusal, no instruction addressed to an AI in the extracts (WebFetch returns extracts, not full pages). No git, no sub-agent, no page saved in the repository.
