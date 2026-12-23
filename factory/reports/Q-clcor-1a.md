# Q-clcor-1a — QUESTIONS, CLCOR domain `design` (2026-12-23)

59 questions in `content/clcor/questions/design/`, prefix `clcor-1a-`, English only.

- Per objective: 1.1.1 7, 1.1.2 6, 1.1.3 9, 1.1.4 7, 1.1.5 8, 1.1.6 6, 1.1.7 7, 1.1.8 9.
- Types: single 43, multi 10, dragdrop 4, ordering 2. Difficulty: 14 easy, 30 medium, 15 hard. Exhibits: 18.
- The right answer is the longest option in 8 of the 43 `single` questions. Positions: a 7, b 11, c 14, d 11.
- `CERT=clcor npx tsx factory/validate.ts --prefix clcor-1a-`: 0 problem. `npm run content:validate` with the same prefix: 0 problem, 0 warning.
- Bandwidth, erlang, node and call attempt figures recomputed with a script. The three rows of the Erlang B table were recomputed and agree with the sizing guide.

## Sources read today

- PDF files, saved by WebFetch and searched as text in the private scratch folder: on-premises Preferred Architecture 15 (read almost completely), Collaboration Sizing Guide 15 and Preferred Architecture for Webex Calling, August 2025 (relevant sections).
- www.cisco.com HTML pages, read through WebFetch, which returns extracts: per-call bandwidth note 7934; System Configuration Guide 15, chapters 0111, 01101 and 010010; Administration Guide 15, backup and restore; Security Guide 15, chapters on default security, phones, trunks, SIP OAuth and identity; database replication note; validated design 14, call control chapter (characters 0 to 150,000 of 242,646).
- help.webex.com: dk3o5r, gm3pa0, nckc1aeb, jv0u1db. RFC 3551, 3711, 4568, 6716, 7798 (relevant passages).

## Doubts and choices

- **Active/active or active/standby subscribers.** The Preferred Architecture 15 recommends active/active; the validated design 14 describes a "100%:0%" pair. `clcor-1a-active-active-pair` asks what the active/active design does, not which design Cisco recommends.
- **"Fewer phones register again"** (same question) is the course's reading of the Preferred Architecture, which says that active/active reduces failover response times.
- **Overlapping dialing habits**: `clcor-1a-overlapping-extension-range` states the rule in the stem and rests on no tie between patterns.
- **G.729 on Webex Calling**: only the case where the provider has nothing but G.729 is asked, as the Preferred Architecture treats it. Nothing says that G.729 is forbidden.
- **Webex Calling bandwidth**: the value per stream and the path of the media are in the stem and exhibit, because two Cisco pages disagree on Opus.
- **Restore of the publisher**: the page doesn't list "add the backup device" as a step of the restore. It is needed on a new node because the wizard starts with the choice of this device.
- **SIP OAuth**: the order follows the guide. The page says that the phone's MIC or LSC must be valid, so no question says that a phone needs no certificate at all.
- **Replication states**: the exhibit is a simplified table, because the Cisco note shows the command output only as pictures.
- Titles of the HTML guide chapters are built from the guide and chapter names that WebFetch gave: check them against the page titles.
- No question from `clcor-1b-` or `clcor-1c-` existed when this batch was finished: compare `clcor-1a-expressway-nodes-n-plus-one`, `clcor-1a-cube-ha-call-states`, `clcor-1a-sso-second-factor` and `clcor-1a-certificate-design-choices` with them.

## Access

- Every www.cisco.com WebFetch was alone in its message. No curl on that site, no git, no sub-agent, no refusal. No page read addressed an instruction to an AI in the extracts.

## Chapter to complete / correct

- **13-availability-recovery-upgrade**, section `groups-failover`: complete. After "If this node fails, the phone registers to the next one in the list.", the chapter says nothing about a call in progress (doubt 5 of C-clcor-1). The guide settles it: with call preservation, the active call continues until the users hang up, without call processing features such as hold or transfer. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_0111.html . The question `clcor-1a-active-call-node-failure` tests this point.
- **12-codecs-bandwidth-sizing**, section `link-admission`: complete. The chapter doesn't say how the path is chosen when several exist: the lowest cumulative weight of the links. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_01101.html . The questions `clcor-1a-cac-lowest-weight-path` and `clcor-1a-region-location-weight` test this point.
- **15-security-design-srtp**, section `default-security`: "It contains the certificates that the phone trusts at the start: those of the TFTP server and of the Trust Verification Service, and the recovery certificate, *ITLRecovery*." The guide also lists the CAPF certificate. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/security/15_0/cucm_b_security-guide-release-15/cucm_m_default-security-setup_su2_reorg.html .
