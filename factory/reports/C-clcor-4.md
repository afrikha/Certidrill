# C-clcor-4 — course chapters 24, 25, 26 and 31 (350-801 CLCOR v2.0), English only

Date: 2026-12-23. Files in `content/clcor/course/chapters/`:

| Chapter | Objectives | Words (`wc -w`) |
|---|---|---|
| `24-sdp-media-negotiation.en.md` | 2.2.2 | 2,146 |
| `25-dtmf-hold-transfer.en.md` | 2.2.3, 2.2.4 | 2,155 |
| `26-endpoint-registration.en.md` | 2.3.1 | 2,140 |
| `31-digit-analysis.en.md` | 3.1.1, 3.3.7 | 2,157 |

Checks: `check-cert.ts clcor` with the four ids → 0 problem; `content:validate --course --chapters …` → 0 problem. The pattern counts and possible longer matches of chapter 31 were recomputed with a script.

## Sources read (2026-12-23)

`www.cisco.com` was read with WebFetch, which returns extracts: **check the wording before quoting**. `CB/`, `SG/`, `FG/`, `SD/` = short forms of R-cisco-30, section 3.

- RFC text files read in part (`curl`): 3261, 3262, 3264, 3515, 3551, 3890, 3891, 4568, 4733, 4796, 6184, 8866. RFC 5589 with WebFetch (first 100,000 characters). RFC 4730 only searched.
- CUBE: `CB/m_do-to-eo.html`, `CB/m_voi-srtp-rtp-int.html`, `CB/dtmf-relay.html`, `CB/m_voi-cub-sip-dyn-refer-handling.html`, `CB/m_voi-cube-midcall-reinvite.html`, `CB/m_voi-sip-param-mod.html`, `CB/cube_m_sip-registration-in-cube.html`, `CB/m_voi-sip-basic-config.html`; `show sip-ua register status` in `TD/ios-xml/ios/voice/vcr4/vcr4-cr-book/vcr-s8.html`.
- DTMF: `SD/unified-communications/unified-border-element/200412-…`, `SD/unified-communications/unified-communications-manager-callmanager/118708-technote-dtmf-00.html`.
- Hold and music: `SD/unified-communications/unified-border-element/116392-technote-product-00.html`.
- Unified CM SIP messages: `UC/cucm/sip_msg/line_std/12_0_1/cucm_b_sip-line-messaging-standard-1201/…chapter_00.html` (release 12.0, the newest found). Early offer options: `FG/cucm_mp_r53f7ff4_00_recording-12-0.html` (release 15).
- Registration: `SD/unified-communications/unified-communications-manager-version-115/220670-…`, `SD/…callmanager/215628-…` (reasons on the phone side), `UC/cucm/err_msgs/14_x/ccmalarms14.html` (characters 400,000 to 500,000: the two EndPoint alarms, release 14), `SD/voice-unified-communications/…/116232-technote-sbd-00.html` (ITL, TVS), `SG/` chapter_0100001 (autoregistration), troubleshooting and features chapters of the 8800 administration guide.
- Digit analysis: `SG/` chapter_010010 (wildcards, release 15), `SD/…/200477-Urgent-Priority-…`, and the two old guides below.
- `credentials`, `authentication`, `registrar … refresh-ratio`: https://help.webex.com/en-us/article/jr1i3r/Configure-Local-Gateway-on-Cisco-IOS-XE-for-Webex-Calling (`curl`).

## Settled: closest match, tie-breaker, urgent priority

A-clcor and the pipeline asked for a page that opens today. Two do, read today, both old:

- https://www.cisco.com/en/US/docs/voice_ip_comm/cucm/srnd/5x/50dialpl.html (design guide 5.x): closest match = fewest strings (examples 1XXX, 12XX, 121X, 1234); "the partition order in a calling search space is used exclusively as a tie-breaker"; urgent = "forces the T302 timer to expire as soon as the configured pattern is the best match"; 1XX urgent with 12! not urgent still waits for 123.
- https://www.cisco.com/en/US/docs/voice_ip_comm/cucm/admin/4_2_1/ccmsys/a03ptcss.html (system guide 4.2): order of partitions "serves only to break ties", null partition last, line before device.

No page of release 12 to 15 with these sentences was found. The urgent priority note (release 10) agrees with them. Questions can use these rules; cite these pages.

## Doubts (question writers: don't rest a question on these)

1. **Two equal patterns in the same partition.** The old guides call it a design error with a result that can't be configured. No question on the winner.
2. **Urgent priority on translation patterns by default.** A guide of release 3.3 says always urgent [search extract]; no current page read. State the value in the table.
3. **What stays when the phone refuses its files (ITL).** Note 116232 says that no new configuration takes effect; it doesn't say whether the phone still registers with the old file. The chapter doesn't say it either.
4. **Reason numbers of the alarms** come from release 14 and change with the alarm. Use names, not numbers.
5. **Delayed offer as default of Unified CM.** The messaging guide (12.0) says "typically uses delayed media". The labels *Best Effort (no MTP inserted)* and *Mandatory (insert MTP if needed)* are from release 15; the name of the default value of this field wasn't found. State it.
6. **When Best Effort still sends an INVITE without SDP**: not found. No question.
7. **`refer consume`**: the CUBE page gives two different modes for this command. The chapter only teaches `no supplementary-service sip refer`.
8. **REFER from Unified CM toward a trunk**: not documented on the pages read. Only the line side is stated.
9. **Payload type 101**: usual value in Cisco examples; the pages read don't state it as a default. A question shows the SDP.
10. **DTMF preference of the SIP trunk**: note 118708 (old) uses Auto, 2833, OOB, BOTH; the labels on the screen of release 15 weren't found. Its decision table wasn't readable: only "both can require an MTP" was kept.
11. **Default suites of CUBE** (four, IOS XE 16.5.1b and later): the page lists them without calling it an order of preference.
12. **`show sip-ua register status`**: the reference describes registrations for analog and phone ports and has no output with a tenant. The chapter describes the columns only; an exhibit must keep these four columns.
13. **`credentials` in `voice class tenant`** is read on the Webex Local Gateway page, for another provider. The names and values of the chapter are fictitious.
14. **En bloc and overlap**: the statement "without this wait" comes from the phone guide (Enbloc Dialing). A question on waiting must say that the digits arrive one by one.

SDP, REGISTER and TFTP extracts are written for the course, from the RFCs and from note 220670. The `inline:(key A1)` text stands for a base64 key.

## Access

- **Two slips**: the WebFetch of `CB/m_voi-sip-basic-config.html` went out with one shell command in the same message, and that of `CB/m_voi-sip-param-mod.html` with two. Every other `www.cisco.com` WebFetch was alone. No `curl` on that site.
- `UC/cucm/session_mgmt/deploy/8_6_1/trunks.html` opens on an index page: not used, don't cite it.
- No refusal. No page instruction addressed to an AI was seen in the extracts. No git, no sub-agent, no page saved in the repository. `course.yaml` not edited.

## Chapter to complete / correct

None known.
