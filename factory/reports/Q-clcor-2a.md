# Q-clcor-2a — QUESTIONS, CLCOR (350-801 v2.0), domain `endpoints`, English only (2026-12-23)

56 questions in `content/clcor/questions/endpoints/`, prefix `clcor-2a-`.

- Per objective: 2.1.1 = 8, 2.1.2 = 7, 2.1.3 = 7, 2.1.4 = 9, 2.1.5 = 9, 2.2.1 = 16.
- Types: single 41, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 29 medium, 14 hard. 31 questions have an exhibit (15 lines at most).
- Right answers of the `single` questions: a 11, b 8, c 10, d 12. The right answer is the longest option in 7 of 41.
- `CERT=clcor npx tsx factory/validate.ts --prefix clcor-2a-`: 56 files, 0 problem(s).

## Sources (read 2026-12-23)

- `www.cisco.com`, with WebFetch, which returns extracts and not the full page: System Configuration Guide 15, chapters 0111, 0100000, 0100001, 0100010, 011010, 011101; Bulk Administration Guide 15, chapters 01, 0110, 0111, 01001011; MRA guide X15.0, page on onboarding; note 214233 (self-provisioning, 2019); CUBE guide, VoIP Trace and Session Identifier.
- `help.webex.com`, with `curl`: n9r1aac, ndb7w0db, b2exve, nj8v6wg, nw5p67g, pir9ch.
- RFC 3261, 3262, 3326, 3398, 7989 (relevant sections).

Page titles of the guides are written as in the other `clcor` questions, without the ending "[Cisco Unified Communications Manager (CallManager)] - Cisco".

## Doubts

1. `man-setting-precedence`: the guide gives the order phone, common phone profile, enterprise. The extract doesn't mention the override check boxes that some windows have. The exhibit therefore says "Not set" where a window gives no value.
2. `code-blocked-port`: the guide says that the onboarding uses TVS on TCP 2445. The visible symptom of a blocked port isn't documented; the stem gives the symptom and asks only for the port. The ports of the wrong options (2748 CTI, 3804 CAPF) weren't reread on a page today.
3. `selfp-ivr-service`: "deactivated by default" comes from note 214233, written for release 10.5. The guide of release 15 confirms that the service must be activated.
4. `selfp-ivr-not-reachable`: the failure is derived from the partitions and calling search spaces in the exhibit, not from a table of symptoms.
5. `app-push-voicemail-timer`: 12 and 8 seconds are the figures of the Webex guide. They are given in the stem and the exhibit, so nobody has to remember them.
6. `bulk-file-over-template`: an empty cell takes the value of the template for the location, the busy destination and the pickup group (BAT spreadsheet). For custom formats the same page asks for NULL in empty fields. The stem names the spreadsheet.
7. SIP extracts, traces and settings tables are written for the questions, from the RFCs and the guides. They aren't outputs of real devices.

Not tested: order of options 66 and 150, lifetimes of the codes, number limits, workspace rows with only an extension, and the other doubts of C-clcor-3.

## Access

- Every `www.cisco.com` WebFetch was alone in its message. No `curl` on this site, no refusal, no git, no sub-agent. No instruction to an AI was seen in the pages. No page is saved in the repository.

## Chapter to complete / correct

No wrong sentence found. Useful additions (these questions go further than the chapters):

- Chapter 21, table of self-provisioning symptoms, "**Allow Provisioning of a phone already assigned to a different End User** is off, its default": add that the option counts in the user profile linked to the old device. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_0100010.html
- Chapter 21, "The template must have **at least as many lines** as the longest record": add that all the phones of one CSV file are the same model as the template. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/bat/15/cucm_b_bulk-administration-guide-15/cucm_b_bulk-administration-guide-1251su2_chapter_01.html
- Chapter 21, TAPS: add that by default TAPS accepts only records with a pseudo MAC address, and that a service parameter opens it to any profile. Source: same guide, chapter 01001011.
- Chapter 21, "Three buttons apply a change": add that an update job changes only the fields whose update box is checked. Source: same guide, chapter 0111.
- Chapter 22, section `onsite-codes`: add TVS on TCP 2445 to the requirements. Source: System Configuration Guide 15, chapter 0100000.
- Chapter 22, section `remote-codes`: add that the Self-Care Portal isn't available through MRA, and that an MRA Service Domain per device pool chooses the Expressway cluster. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/expressway/config_guide/X15-0/mra/exwy_b_mra-deployment-guide-x150/exwy_m_provisioning-mra-devices.html
- Chapter 22, "Unified CM needs one device per platform type": add auto-provisioning from Control Hub, and what still works during an outage of the Webex cloud. Source: https://help.webex.com/en-us/article/nj8v6wg
