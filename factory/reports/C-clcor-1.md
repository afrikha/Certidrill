# C-clcor-1 — COURSE, CLCOR (350-801 v2.0), English only (2026-12-23)

Files written in `content/clcor/course/chapters/`: `00-getting-started.en.md`, `11-telephony-deployment-offerings.en.md` (1.1.1), `12-codecs-bandwidth-sizing.en.md` (1.1.4, 1.1.3, 1.1.2), `13-availability-recovery-upgrade.en.md` (1.1.5, 1.1.6, 1.3.1). `wc -w`: 2,167, 2,159, 2,164 and 2,122 (the first three are slightly above the 2,150 target, under the 2,200 limit). `npx tsx factory/check-cert.ts clcor` on the four chapters: 0 problem. Bandwidth figures and Erlang B values recomputed with a script.

## Rule slips

**Twice**, a www.cisco.com WebFetch was not alone in its message: the upgrade chapter "Sequencing Rules and Time Requirements" went with a local shell command, and the index of the validated design 15 went with a WebFetch of RFC 6716. All the others were alone. No `curl` on www.cisco.com, no git, no sub-agent.

## Sources (read 2026-12-23)

Short forms `SG/`, `UG/`, `AG/`, `SD/`, `WX/` are those of R-cisco-30, section 3. HTML pages of www.cisco.com were read through WebFetch, which returns extracts: check a quote before copying it. The four PDFs were saved by WebFetch outside the repository and searched as text (relevant sections read, not every page).

- Preferred Architectures, list and definitions: `https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/uc_system/design/guides/PAdocs.html`
- PA 15 Design Overview (products, cluster, multi-cluster, Unity Connection, edge, bandwidth management): https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/overview/15x/clbpa15x.pdf
- Validated design 15, sizing chapter (roles, 1:1 redundancy, 5 and 7 nodes, Expressway N+1, CUBE pair, placement of virtual machines): https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/enterprise/15/sizing.pdf
- Sizing guide 15 (BHCA, hold time, erlang, Erlang B and C, memory and CPU): https://www.cisco.com/c/dam/en/us/td/docs/solutions/PA/size/sizing15.pdf
- PA for Webex Calling, August 2025 (multi-tenant and Dedicated Instance, PSTN options, codecs, bandwidth, CUBE high availability): https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- Per-call bandwidth: https://www.cisco.com/c/en/us/support/docs/voice/voice-quality/7934-bwidth-consume.html
- Unified CM groups, device pools, regions: `SG/` chapter_0111. Enhanced Locations CAC: `SG/` chapter_01101.
- Upgrade: `UG/cucm_m_planning-the-upgrade-15.html`, `UG/cucm_m_upgrade-tasks.html`, `UG/cucm_m_sequencing-rules-time-requirements-15.html`
- DRS: `AG/cucm_m_back-up-the-system-14.html`, `AG/cucm_m_restore-the-system.html`
- Replication states, 80 ms between nodes: `SD/unified-communications/unified-communications-manager-callmanager/200396-Steps-to-Troubleshoot-Database-Replicati.html`
- CUBE overview: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/voi-cube-overview.html
- Webex: `WX/dk3o5r/Introduction-to-Dedicated-Instance`, `WX/n0xb944/…` (PSTN options, trunks), `WX/gm3pa0` (audio codecs), `WX/nckc1aeb` (video codecs), `WX/ngcto76` (Hybrid Services), `WX/jv0u1db` (Cloud-Connected UC)
- RFC 3261 (dialog, media path), 3550 (RTP), 3551 (audio payloads, G.722 clock), 3951 (iLBC), 3966 (+ numbers), 4568 (80-bit SRTP tag), 5853 (SBC), 6716 (Opus), 7798 (H.265 against H.264); ITU-T pages of E.164, G.722, H.264, H.265.
- Chapter 00: facts of R-cisco-30, A-clcor and the profile, not opened again.

## Doubts (no question may depend on these)

1. **Bandwidth of an Opus call on Webex Calling.** `WX/gm3pa0` says 70 to 80 kbps per stream and advises 100; the PA for Webex Calling changed it from 70 to 40 kbps. The chapter gives no figure: put the value per leg in the stem.
2. **Webex Calling media.** The chapter counts a local call twice on the internet access **if the media goes through the cloud**. With ICE, the voice can stay local. The stem must say which case applies.
3. **G.729 on Webex Calling.** Both pages want G.711 in the offer. The PA adds that G.729 may be configured on the Local Gateway beside G.711 when the PSTN provider has only G.729. No question on "G.729 is never allowed".
4. **Blocking 0.05 % in the sizing guide.** Its Erlang B table prints "0.05%" for the first column; the values are those of 0.5 % (recomputed). The course doesn't use this column. The 15-erlang line of the course is computed, not in the guide.
5. **What a phone does with a call in progress when its node fails.** The pages read describe the registration, not the active call. The chapter says nothing about it.
6. **What stays possible when the publisher is down.** No current official page read says it; only community posts. The chapter doesn't teach it. "User Facing Features" is quoted from the upgrade guide, whose extract gives no list.
7. **Configuration freeze.** `UG/cucm_m_upgrade-tasks.html` says that changes made during the upgrade, or after it and before the switch, are lost. The sequencing page says that no change can be made until the end of the post-upgrade tasks. Safe: freeze from the start until the end.
8. **Order of the subscribers at the switch.** The guide says publisher first, then subscribers, in a reboot sequence that the administrator sets. "Never both nodes of a pair at once" is the course's reading of the service impact table (phones are unavailable without a backup subscriber). The order backup, then primary, is written only for the switch **back**.
9. **Delay between nodes over the WAN.** 80 ms comes from the replication note. The numbers of the design guides 9.x and 11.x were seen in search results only. Give the figure in the stem.
10. **Default bit rates of regions** weren't visible in the extract: give the regional value in the stem.
11. **Order of codec selection.** The guide says that codecs above the maximum are filtered out before the preferred codec is chosen. That both devices must support the codec is general knowledge of offer and answer.
12. **Cluster limits and node counts** (5,000 and 10,000 devices, 150 video calls per Expressway node, three nodes for 300 calls) are examples whose rule is stated in the chapter. A question must state its own rule.
13. **General knowledge without a page read**: the definitions of PBX, DID, on-net and off-net, the fixed channels of a PRI, and the recovery point and recovery time objectives. "Only the monitoring and management data goes to the cloud" for Cloud-Connected UC sums up a page that speaks of telemetry data.
14. **Meaning of "hybrid".** The PA list calls hybrid any deployment with some services on-premises and others in the cloud. The trap of chapter 11 speaks of hybrid **call control** only. A stem must say who registers the phones.

## Access

- `https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/enterprise/15/control.pdf` (call control chapter of the validated design) is larger than WebFetch accepts: not read, no other client tried.
- No refusal (401, 403, 429), and no page addressed an instruction to an AI in what was read.
- No page saved in the repository.

## Chapter to complete / correct

None known.
