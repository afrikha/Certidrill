# FIX-clcor-course-4 — correction pass, chapters 41–44 and 61–63 and their quizzes (2026-12-23)

Seven chapters changed, two quizzes changed (three stems). No answer key changed, no bank question changed: no correction makes one wrong.

`CB/` = `https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/`; `TN/` = `https://www.cisco.com/c/en/us/support/docs/`; `WX/` = `https://help.webex.com/en-us/article/`; `C9/` = `https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/`; `PA14` = `https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Collaboration/enterprise/14/collbcvd/bwmgmt.html`; `N211306` = `TN/voice/ip-telephony-voice-over-ip-voip/211306-In-Depth-Explanation-of-Cisco-IOS-and-IO.html`.

## Changed files

- `chapters/41-dial-peers.en.md`:
  - pattern without `$`, two-stage dialing (first match), pattern `911` without `no digit-strip`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/dialpeer/configuration/xe-3s/vd-xe-3s-book/vd-dp-feat-cfg.pdf (text extracted by Q-clcor-4a)
  - host before user in a URI, VRF filter, `dial-peer hunt 2`, `max-conn` and 503: N211306
  - dial-peer group with all members unavailable, or in `shutdown`: CB/m_multiple-outbound-dial-peer.html
  - `no silent-discard untrusted`: TN/unified-communications/unified-border-element/220380-cisco-guide-to-harden-cisco-unified-bord.html
- `chapters/42-translation-rules-sip-profiles-tenants.en.md`:
  - type in a rule and in the test, rule that changes only the type, voice port before trunk group: TN/voice/call-routing-dial-plans/64020-number-voice-translation-profiles.html
  - `request ANY`, `rule before`, numbered and unnumbered rules: CB/m_voi-sip-param-mod.html
  - listen port of a tenant: CB/m_voi-cube-multi-tenants.html; a bind changes the source address, not the way out: N211306; two separate bind commands: CB/m_voi-sip-bind.html
- `chapters/43-codecs-dtmf-redundancy.en.md`:
  - "Such a list is for audio only" removed (two chapters of the guide disagree), packetization limit added: CB/m_voi-negt-aud-code.html; `codec transparent`: CB/m_cube-codec-basic.html
  - SIP keywords after `session protocol sipv2`, `digit-drop` on neither dial peer: TN/unified-communications/unified-border-element/200412-DTMF-Relay-and-Interworking-on-CUBE.html
  - after `huntstop` in a group, next matching dial peer: CB/multiple-server-groups.html (read by FIX-clcor-bank-gateways)
  - answers to OPTIONS: the source, Cisco's IOS guide, is now named, and `404` is removed because the page names only `400`: https://www.cisco.com/en/US/docs/ios-xml/ios/voice/cube_sipsip/configuration/15-2mt/voi-out-of-dialog.html
- `chapters/44-media-resources.en.md`: a call that needs only an MTP can also get a transcoder. https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_01011.html
- `chapters/61-media-quality.en.md`:
  - conceal ratio: WX/3co39w; CMR and **Call Diagnostics Enabled**: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/callReportingBillingAdmin/15/cucm_b_reporting-billing-administration-guide-15/cucm_b_reporting-and-billing-administration-guide_chapter_01100.html
  - bound interface that changes: CB/m_voi-sip-bind.html; source of the RTP on IOS XE: TN/unified-communications/unified-border-element/214338-rtp-source-validation-in-ios-and-ios-xe.html; software MTP (G.711) and hardware MTP: TN/unified-communications/unified-border-element/214622-troubleshoot-no-audio-issues-with-hairpi.html
  - parts of the delay: TN/voice/voice-quality/5125-delay-details.html; `media statistics`: CB/cube_m_voice-quality-monitoring.html
  - no TCP media for Webex Calling: WX/b2exve; end-to-end loss after concealment, low resolution in a small picture: https://www.cisco.com/c/dam/td-xml/en_us/voice-ip-comm/cloudcollaboration/controlhub/topics/Troubleshooting/Troubleshooting_Webex_Meetings_and_Calls.pdf
  - `tx` proves only the sending, and the packets can follow the default route: plain meaning of the counter and of a routing table (quiz 61, question 10)
- `chapters/62-qos-trust-boundaries.en.md`:
  - **corrected**, separate audio and video ports of the Webex App: account team for Webex Calling, setting on the Windows computer for meetings, no option in Control Hub. WX/b2exve, WX/3btu5u
  - **corrected**, computer behind a recognized phone: only its CoS is rewritten, its DSCP needs an input policy (section, key points). PA14
  - Preferred Architecture without conditional trust, trusted devices, input policy at the WAN edge, separate ports in the SIP profile: PA14
  - `switchport priority extend`: C9/vlan/b_1712_vlan_9300_cg/configuring_voice_vlans.html
  - TCP 8934: WX/b2exve; early drop: https://www.rfc-editor.org/rfc/rfc4594.txt; CS3 to UP 3, UP x 8: https://www.rfc-editor.org/rfc/rfc8325.txt
  - DSCP trust on the wired side of Wi-Fi: TN/wireless/catalyst-9800-series-wireless-controllers/221906-understand-troubleshoot-qos-over-wirel.html; admission control and reserve for roaming: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cuipph/8821/english/adminguide/w88x_b_wireless-8821-8821ex-admin-guide/w88x_b_wireless-8821-8821ex-admin-guide_chapter_01.html
- `chapters/63-llq.en.md`:
  - `class-default` can't be a priority class: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_conmgt/configuration/xe-17/qos-conmgt-xe-17-book/qos-conmgt-multilevel-pq.html
  - the rate of `priority` isn't lost when voice is quiet: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-scheduling.html
  - one shaper for each branch at the head office: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_mqc/configuration/xe-17/qos-mqc-xe-17-book/qos-hierar-sched.html
- `quizzes/42-translation-rules-sip-profiles-tenants.yaml`, question 07: the stem says that `bind control` and `bind media` are two separate settings. CB/m_voi-sip-bind.html
- `quizzes/43-codecs-dtmf-redundancy.yaml`: question 04, the stem says that CUBE filters with both lists; question 10, the stem says that the keepalive goes to the address and port of each server. Both points were deductions (QZ-clcor-43). CB/m_voi-negt-aud-code.html, CB/m_oodo-ping-group.html
- Quizzes 41, 44, 61, 62 and 63: reread in full, no change. The other points listed as deductions already have their rule in the stem or on a page read.

## Not confirmed / left as is

- **KPML or `rtp-nte` first**: the CUBE guide and note 200412 still disagree. Chapter 43 gives no order.
- **Video codecs in a codec list**: refused in m_voi-negt-aud-code, shown in an example of m_cube-codec-basic. Left out.
- **Full URI in the match order**: note 211306 puts it last in one place and first in another. The chapter speaks only of host and user.
- **Answers to OPTIONS**: the IOS XE guide doesn't list them; the only source is the 15.2M&T guide.
- **Dial-peer group with some members down**: not described.
- **Shaper for each branch**: the page speaks of conditioning the traffic of one remote site. Several sites, each with its own class, is the same construction repeated; no page read shows it whole. In quiz 63, question 10, the exhibit gives the facts that decide.
- **`bandwidth` beside a limited priority class**: the scheduling guide refuses it only without a limit, the multi-level page is stricter. Chapter unchanged.
- **Room Series ports**: the Webex page contradicts itself. Not in the chapter.
- **Admission control on Wi-Fi**: the 8821 guide explains it, then advises against SIP CAC for this phone. The chapter gives the principle only.
- **G.711 tones to SIP INFO** (QZ-clcor-43, optional): not added, no question uses it.
- **Conceal ratio near 0 with bad sound**: read by Q-clcor-6a and confirmed by FIX-clcor-bank-media in the 8800 guide; not opened again.
- Length (`wc -w`): 41 about 2,310, 42 2,370, 43 2,220, 44 2,160, 61 2,460, 62 2,440, 63 2,220. Most additions are tested by a question.

## Priority for the human review

- Chapter 62, sections `markings` and `trust-boundary`: the two corrections.
- Chapter 61, "Wrong source": the check of the RTP source and its exceptions.
- Chapter 63, one shaper for each branch.

## Access

- Every www.cisco.com WebFetch was alone in its message, except one: the fetch of note 214338 went out with a local shell command. No `curl` on that site. WebFetch returns extracts, not full pages.
- The HTML address of the old dial peer guide (3S) now leads to the contents of the CUBE guide: only the PDF has the text.
- `WX/` pages, the Webex paper and RFC 4594 were read in the copies left in the private scratch folder by the Q- and C- tasks of the same day.
- No refusal, no instruction addressed to an AI in the extracts, no git, no sub-agent, no page saved in the repository.

## Checks

`check-cert.ts clcor`: 0 problem. `check-quiz.ts clcor`: 0 problem, 0 warning. `content:validate -- --cert clcor`: 1102 questions, 41 chapters and 40 quizzes, 0 problem, 0 warning.
