# Q-clcor-6a — questions, CLCOR, domain media (2026-12-23)

35 questions in `content/clcor/questions/media/`, prefix `clcor-6a-`, English only, status draft.

| Objective | Questions | single | multi | dragdrop | ordering |
|---|---|---|---|---|---|
| 6.1.1 | 19 | 14 | 3 | 1 | 1 |
| 6.1.2 | 16 | 12 | 3 | 1 | 0 |

- Difficulty: 8 easy, 18 medium, 9 hard. Exhibits in 18 questions.
- Correct answer is the longest option in 4 of 26 `single` questions; positions a 5, b 8, c 6, d 7.
- `CERT=clcor npx tsx factory/validate.ts --prefix clcor-6a-`: `35 files, 0 problem(s)`.
- Compared with the stems of the other domains. Batches 6b and 6c had no file yet in `media/`: compare `ch-one-call-too-many` and `ch-jitter-born-where` with their queue questions. Close to other batches, with another decision: `ow-tenant-media-interface` (4b asks the order of the binds, here a fault to correct), `ow-some-calls-port-range` (2b asks who hears what), `ch-one-call-too-many` (1a asks whether a call is accepted).

## Sources (read 2026-12-23)

- `www.cisco.com`, with WebFetch, which returns extracts: tech notes 220655, 200903, 211299, 214622, 214338, 211269 and 20371; CUBE guide 17.6 and later (SIP Binding, Monitor Voice Quality); 8800 phone guide (Maintenance); troubleshooting guide 12.5(1) (Device Issues); reporting and billing guide 15 (Call Management Records); paper "Troubleshooting Webex Meetings and Calls" (November 2025, text extracted locally from the PDF).
- `help.webex.com`: 3co39w, frj1efb, b2exve, d5q6ri.
- RFC 3550, 3264 and 3551 (rfc-editor.org), read in part.

## Doubts

1. **Release of some sources.** The voice quality page of Unified CM is in the 12.5 troubleshooting guide (no release 15 page was read); note 20371 is from 2006 and is used only for the price of a larger jitter buffer and for a queue that drops packets.
2. **Thresholds**: only in `ch-webex-hop-upstream`, where the stem gives them. No other question depends on a target.
3. **`ch-discarded-late`**: the phone page says only that the phone "dropped" the packets. The stem gives the size of the buffer and the jitter, so that late arrival is the only explanation left.
4. **`ow-forwarded-back-mtp`**: note 214622 also offers flow-around, anti-trombone and STUN. None is in the options.
5. **`ow-source-not-negotiated`**: note 214338 says that source validation can't be disabled on IOS XE and gives `nat force-on` as an exception for SIP. The command is only in the explanation.
6. **`ow-bound-interface-changed`**: the guide says that the call becomes one-way. The reason (the far end still sends to the old address) is explained from the SDP rules.
7. **`ow-wireless-arp`**: the page only says to check ARP caching for one-way audio. The missing ARP answers are given as a fact in the stem.
8. **`ch-one-call-too-many`**: 80 / 480 = 16.7 %, written 17 %. The loss on all calls is an observation of the exhibit.
9. Counters, captures, SDP, routing tables and Control Hub values are written for the questions and simplified. They aren't copies of real output.

## Access

- **Two slips**: a `www.cisco.com` WebFetch wasn't alone in its message. The Webex paper (PDF) went out with a fetch of help.webex.com, and note 20371 with a WebSearch. All the others were alone, and there was no `curl` on that site.
- No refusal. No instruction addressed to an AI was seen in the extracts. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- **Chapter 61**, section `cloud`: "**Transport.** Media should use **UDP**. If the page shows **TCP**, a firewall probably blocks the UDP ports. The meeting works, but the delay increases." To complete: this fallback is for meetings (and calls on Webex). Webex Calling doesn't support TCP or TLS for media: with UDP blocked, the calls have no sound. Source: https://help.webex.com/en-us/article/b2exve
- **Chapter 61**, section `one-way-audio`: to complete after "On IOS XE, they may need `media bulk-stats` under `voice service voip`." IOS XE always drops RTP whose source address or port wasn't negotiated: `rx` stays at 0 although packets arrive. Source: https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-border-element/214338-rtp-source-validation-in-ios-and-ios-xe.html
- **Chapter 61**, section `one-way-audio`: to complete after "Unified CM's MTP can send dummy packets that start the flow (MTP: chapter 44)." A hardware MTP can't do it, and the software MTP needs G.711 from end to end. Source: https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-border-element/214622-troubleshoot-no-audio-issues-with-hairpi.html
- **Chapter 61**, section `one-way-audio`, table line "Wrong interface on CUBE": to complete. If the bound interface is shut down or its address changes during calls, they become one-way. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/m_voi-sip-bind.html
- **Chapter 61**, section `read-statistics`: to complete with the conceal ratio. If it rises, the network loses or delays packets; if it is near 0 and the sound is bad, look at the audio (headset, levels, echo). Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cuipph/8800-series/english/adminguide/P881_BK_C136782F_00_cisco-ip-phone-8800_series/P881_BK_C136782F_00_cisco-ip-phone-8811-8841_chapter_01111.html
- **Chapter 61**, section `read-statistics`: to complete with the CMR, disabled by default and enabled with the service parameter Call Diagnostics Enabled: the quality measured by each phone, kept after the call. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/callReportingBillingAdmin/15/cucm_b_reporting-billing-administration-guide-15/cucm_b_reporting-and-billing-administration-guide_chapter_01100.html
- **Chapter 61**, section `find-choppy`: to complete with `media statistics` under `voice service voip`: without it, CUBE shows 0 for loss and jitter. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/cube_m_voice-quality-monitoring.html
- **Chapter 61**, section `cloud`: to complete for meetings. The end-to-end loss is measured after concealment: a good result can hide a loss on the receiving side. Source: https://www.cisco.com/c/dam/td-xml/en_us/voice-ip-comm/cloudcollaboration/controlhub/topics/Troubleshooting/Troubleshooting_Webex_Meetings_and_Calls.pdf
