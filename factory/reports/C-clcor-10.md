# C-clcor-10 — COURSE, CLCOR (350-801 v2.0), English only (2026-12-23)

Files written in `content/clcor/course/chapters/`: `58-cloud-users.en.md` (5.8.1, 5.8.2, 5.8.3), `59-cloud-connected-hybrid.en.md` (5.9.1, 5.10.1), `61-media-quality.en.md` (6.1.1, 6.1.2, 6.1.3), `62-qos-trust-boundaries.en.md` (6.2.1, 6.3.1). `wc -w`: 2,150, 2,147, 2,168 and 2,104 (61 is slightly above the 2,150 target, under the 2,200 limit). `npx tsx factory/check-cert.ts clcor 58-cloud-users 59-cloud-connected-hybrid 61-media-quality 62-qos-trust-boundaries`: 0 problem in these four chapters.

## Rule slips

**Twice**, a www.cisco.com WebFetch was not alone in its message: the one-way audio note (200903) and the older Webex quality paper (PDF) each went with a local shell command. All the others were alone. No `curl` on www.cisco.com, no git, no sub-agent.

## Sources (read 2026-12-23)

`WX/` = `https://help.webex.com/en-us/article/`.

**58.** `WX/nj34yk2` (ways to add users), `WX/zqvufbb` (Directory Connector), `WX/3211gv`, `WX/heauzeb`, `WX/d3p9vfb` (Entra ID, SCIM), `WX/fs78p5` (roles), `WX/x7l1qbb` (custom roles), `WX/760wbi` (location administrators); RFC 7643 and 7644.

**59.** `WX/jv0u1db`, `WX/55mug2`, `WX/fg3qim`, `WX/nzt6c0b`, `WX/ntm7wvk`, `WX/nfeu3q7`, `WX/eg4iz8`, `WX/oh49ck`, `WX/np48a3j`, `WX/n8xe443` (Cloud-Connected UC); `WX/ngcto76` (list of Hybrid Services), `WX/n6cwujdb` (Calendar), `WX/iyg20c` (Serviceability Connector), `WX/nfv3e4v` and `WX/jja499` (Hybrid Calling for Webex Devices, Device Connector), `WX/n5hs5mg` (Hybrid Data Security), `WX/2r5gv7` (Video Mesh), `WX/nec4qs7`, `WX/2yohov`, `WX/n3os7m7`.

**61.**
- https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9300-series-switches/220655-troubleshoot-network-related-audio-issue.html (capture points, SPAN, jitter 30 ms, loss 1 %)
- https://www.cisco.com/c/en/us/support/docs/collaboration-endpoints/ip-phone-7800-series/200903-Troubleshoot-One-Way-Audio-Issue-Using-C.html
- https://www.cisco.com/c/en/us/support/docs/voice/voice-quality/211299-Troubleshoot-Voice-Quality-Issues.html
- https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-border-element/214622-troubleshoot-no-audio-issues-with-hairpi.html (both sides wait, software MTP, counters)
- https://www.cisco.com/c/dam/td-xml/en_us/voice-ip-comm/cloudcollaboration/controlhub/topics/Troubleshooting/Troubleshooting_Webex_Meetings_and_Calls.pdf (November 2025)
- https://www.cisco.com/c/dam/td-xml/en_us/collaboration/cloud_cmr/pcia_2_0/reports/Troubleshooting_Audio_and_Video_Quality_Using_Webex_Control_Hub.pdf (I-frames, P-frames, table of video symptoms)
- `WX/3co39w` (phone statistics), `WX/d5q6ri` (audio problems), `WX/frj1efb` (Webex Calling troubleshooting); RFC 3550; ITU-T G.114 (05/2003).

**62.**
- PA 15 Design Overview, from the local text of R-cisco-30: https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/qos/b_1712_qos_9300_cg/configuring_qos.html
- https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-17/configuration_guide/qos/b_1717_qos_9300_cg/configuring_auto_qos.html
- https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/cucm_b_feature-configuration-guide-for-15/cucm_m_configure-flexible-dscp-marking-and.html
- `WX/b2exve` (ports and markings of Webex Calling); RFC 4594, RFC 8325.

## Doubts (no question may depend on these)

**Chapter 58**
1. **Default interval of the incremental synchronization**: the page gives 30 minutes in one place and 4 hours for recent versions in another. Not in the chapter.
2. **Groups synchronized by default?** `WX/zqvufbb` contradicts itself (all groups; not synchronized for new customers).
3. **Time before a deleted user is removed**: 7 days with Directory Connector, 30 days in the recycle bin of Entra ID. The chapter says "a short period". Give the figure in the stem.
4. **Groups with manual SCIM 2.0**: a table says yes, a text says that individual groups go only through the guided application. The chapter says that users or groups are *assigned*; don't ask what happens to the group object in Webex.
5. **Attribute `manager`**: not supported in one table, mappable in another.
6. **Life of the secret token**: 365 days on one page. The chapter says "limited". An expired token as the cause of a stop is the course's reading.
7. **Tenant URL**: two hosts appear on the pages. The chapter gives no address; no question on the exact host.
8. **Location administrator**: the list of restricted actions changes often. Safe: limited to the assigned locations, can't be combined with another administrator role.
9. **"Two connectors" trap, "few full administrators"**: the second is general practice; the page recommends more than one.
10. The dry-run summary is a simplified exhibit, not a real screen.

**Chapter 59**
11. **Version that includes the agent**: 12.5(1)SU2 on one page, 12.5 SU4 on another. The chapter says "recent versions".
12. **Operational Metrics and Deployment Insights**: the pages read name them without describing them fully. No question on the exact content of Deployment Insights. The Serviceability Connector is documented as a condition for the log analysis, not for Operational Metrics as a whole.
13. **"No publisher" status**: one table says to check a platform web service of the publisher, another calls it a rare case without a publisher.
14. **"Online, but no analytics"** and the volume-without-quality trap are deductions from the mandatory parameters (CDR for volume, CMR for quality).
15. **Exchange Online with the Calendar Connector**: old pages still allow it, the known issues page sends these users to the cloud service. Safe: Microsoft 365 means the cloud-based service.
16. **Overflow of Video Mesh**: private meetings never overflow, not said in the chapter. A stem must say that the meeting is an ordinary one.
17. **Call quality grades** (3 % and 7 %): for calls of 20 seconds or more. Give them in the stem.

**Chapter 61**
18. **Targets**: 30 ms and 1 % come from the Catalyst 9300 note; Control Hub uses other values (Webex Calling endpoint: 5 %, 400 ms round trip, 150 ms jitter; hop: 2.5 %, 200 ms, 75 ms; meetings: 3 %, 300 ms). Never ask for a threshold without its source in the stem.
19. **"Receiver discarded"**: the page says only "dropped by the phone". Late arrival is one cause (jitter buffer). In the concrete case, the maximum jitter supports it, but a question must give this clue.
20. **Freeze or stripes**: from the older Webex paper (low loss: stripes, blocks; high loss: freeze). The 2025 paper lists the effects without separating them. The stem must describe the picture and the loss.
21. **Software MTP when both sides wait**: the note offers other answers (media flow-around, anti-trombone, STUN) and says that a hardware MTP can't do this. The best answer must be the only one of these in the list.
22. **Duplex mismatch, optics, CPU, output drops**: general network knowledge.
23. The CUBE and phone extracts are simplified. The real output has more fields.

**Chapter 62**
24. **CS3 or CS5 for signaling**: Cisco CS3, RFC 4594 CS5. The stem must say "Cisco" or give the value.
25. **AF42 for the soft client**: this is the PA's choice (opportunistic video). The Webex Calling page marks the Webex App AF41. The stem must give the design.
26. **UP of CS3**: 4 according to RFC 8325; an access point can have another table.
27. **Trust by default**: read in the Catalyst 9300 guide; the chapter says "Catalyst 9000". Older switches behave differently: name the platform.
28. **Default DSCP parameters of Unified CM**: the page read doesn't show them. No question on the default value of a parameter.
29. **`trust device cisco-phone` when the phone is absent**: the guide says that the trust is disabled, or, with Auto QoS, that CoS and DSCP are set to 0. Safe: the markings of a computer aren't kept.
30. **Policers 128 kbps and 32 kbps**: values of the policy generated for `auto qos voip cisco-phone` in 17.17. Don't ask for them.
31. The hand-written policy was built from the documented commands. It wasn't tested on a switch.

## Access

- The two Webex papers (PDF): WebFetch couldn't decode them, but saved them outside the repository; the text was extracted locally.
- HTML pages of www.cisco.com were read through WebFetch, which returns extracts: check a quote before copying it.
- No refusal (401, 403, 429), and no page addressed an instruction to an AI in what was read.
- No page saved in the repository.

## Chapter to complete / correct

None.
