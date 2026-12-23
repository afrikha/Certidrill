# Q-clcor-6b — 31 questions, CLCOR domain `media` (2026-12-23)

Files: `content/clcor/questions/media/clcor-6b-*.yaml`. English only, all draft.

| Objective | Questions |
|---|---|
| 6.1.3 | 9 |
| 6.2.1 | 22 |

- Types: single 23, multi 5, dragdrop 2, ordering 1.
- Difficulty: easy 7, medium 17, hard 7.
- Exhibits: 13, all of 15 lines or fewer.
- Positions of the right answer (single): a 5, b 5, c 6, d 7. The right answer is the longest option, alone or tied, in 7 of 23.
- Check: `CERT=clcor npx tsx factory/validate.ts --prefix clcor-6b-` → `31 files, 0 problem(s)`.
- The stems were compared with the QoS questions of `clcor-1a-`, `clcor-1b-` and `clcor-1c-`, with the wireless QoS questions of WLSI, and with the list of `clcor-6a-` files (four of them read). `clcor-6c-` had no file yet: its author should compare trust and LLQ questions with `clcor-6b-split-media-port-range`, `clcor-6b-webex-devices-shared-ports`, `clcor-6b-windows-app-dscp-zero` and `clcor-6b-sig-gateway-other-value`.

## Sources read

Short forms: `C/` = `https://www.cisco.com/c/`, `WX/` = `https://help.webex.com/en-us/article/`.

- `C/dam/td-xml/en_us/collaboration/cloud_cmr/pcia_2_0/reports/Troubleshooting_Audio_and_Video_Quality_Using_Webex_Control_Hub.pdf` (2022: I-frames, P-frames, table of symptoms, repair mechanisms, Windows and DSCP)
- `C/dam/td-xml/en_us/voice-ip-comm/cloudcollaboration/controlhub/topics/Troubleshooting/Troubleshooting_Webex_Meetings_and_Calls.pdf` (November 2025: resolution and layout)
- `C/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf` (bandwidth management)
- `C/en/us/td/docs/solutions/CVD/Collaboration/enterprise/14/collbcvd/bwmgmt.html` (release 14; no such chapter was found for release 15)
- `C/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_m_configure-flexible-dscp-marking-and.html`
- `C/en/us/td/docs/voice_ip_comm/cuipph/8821/english/adminguide/w88x_b_wireless-8821-8821ex-admin-guide/w88x_b_wireless-8821-8821ex-admin-guide_chapter_01.html`
- `C/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/214863-voice-deployment-on-catalyst-9800-wirele.html`
- `WX/b2exve`, `WX/3btu5u`, `WX/nw9cjxab`, `WX/nlqcj5cb`; RFC 3261, 3550, 3711, 4585, 4588, 4594, 5104, 5109, 7657, 8325.

The three PDF files were fetched with WebFetch, which couldn't decode them; the text was extracted from the copy that the tool keeps outside the repository. HTML pages of www.cisco.com were read as extracts.

## Doubts

1. **Freeze or stripes** come from the 2022 paper. The 2025 paper lists pixelation, smearing and freezing without separating them. The stems give the frames received or the loss.
2. **UP of video**: 4 in RFC 8325, 5 in the 8821 guide. Both are in the video category. The questions use 4 only with the first-three-bits rule or an exhibit that shows it.
3. **Admission control on Wi-Fi** (`wifi-too-many-calls`, `wifi-reserve-for-roaming`): the 8821 guide explains the benefit and the reserve, then recommends disabling *SIP* CAC with this phone (a refused frame can end the registration). The 9800 note enables admission control based on TSPEC. The questions say only "admission control for voice" and name no method. The guide doesn't say what happens to a call when no reserve is left: the answer says that it "may find no bandwidth".
4. **`provider-with-three-classes`**: no page describes this exact case. The classes are in the exhibit. RFC 7657 says that carriers often keep few classes.
5. **`webex-provider-ignores-dscp`**: RFC 7657 supports the principle (a marking is useful in the building and at the access, even if it is removed later).
6. **`sig-invite-third-copy`**: 0.5 + 1 = 1.5 s, with the timer given in the stem.
7. **`split-media-port-range`**: the guide documents the separate ranges of the SIP profile. That either stream can use any port of the common range is a fact given in the exhibit; some soft clients split a common range in two halves.
8. Exhibits are simplified tables, not real screens or complete logs.

## Access

- **One slip**: the WebFetch of the November 2025 PDF went out with a shell command in the same message. All other `www.cisco.com` fetches were alone. No `curl` on that site.
- The old note `118431-technote-telepresence-00.html` (video loss, TelePresence Server), named by R-cisco-30, now shows a list of retired products: don't cite it.
- No refusal, and no page addressed an instruction to an AI in what was read. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

**62-qos-trust-boundaries**
- To correct, section `markings`: "For the Webex App, this requires separate port ranges for audio and video, an option of the organization in Control Hub." `WX/3btu5u` enables the ranges on the Windows computer (installation parameter or registry), with other ports for meetings than for Webex Calling. `WX/b2exve` says to contact the account team for the organization. Neither page read mentions an option in Control Hub. Sources: https://help.webex.com/en-us/article/3btu5u and https://help.webex.com/en-us/article/b2exve/Port-Reference-Information-for-Webex-Calling
- To complete, section `markings`, "A SIP profile can hold other values for some devices, and these replace the clusterwide ones.": add that the SIP profile can also separate the UDP ports of audio and video, which lets a switch classify by port. Source: the Flexible DSCP page above.
- To complete, section `wireless`, "**The classic fault.** Many devices build the UP from the first three bits of the DSCP.": add that CS3 then gives UP 3, best effort, so the signaling loses its place too, and that a UP converted back to DSCP (UP x 8) gives 48 for voice and 32 for video. Source: https://www.rfc-editor.org/rfc/rfc8325.txt (sections 2.3, 2.4 and 5.3)
- To complete, same section: admission control on the radio and the reserve for roaming calls are missing. Source: the 8821 guide above.
- To complete, section `needs`, "Strict priority, with a limit" and the row Treatment: early drop suits video, whose sender adapts, not audio or signaling. Source: https://www.rfc-editor.org/rfc/rfc4594.txt (sections 4.1 to 4.3)

**61-media-quality**
- To complete, section `video-artifacts`, "Blurred picture, low resolution, but fluid": add that shared content can lower the resolution of the main video, and that a low resolution is normal for a small picture in a grid. Sources: the two Webex papers above.
