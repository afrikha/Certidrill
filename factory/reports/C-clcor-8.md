# C-clcor-8 — course chapters 44, 51, 52 and 53 (350-801 CLCOR v2.0), English only

Date: 2026-12-23. Files in `content/clcor/course/chapters/`:

| Chapter | Objectives | Words (`wc -w`) |
|---|---|---|
| `44-media-resources.en.md` | 4.3.1 | 2,144 |
| `51-webex-suite-call-routing.en.md` | 5.1.1, 5.2.1 | 2,162 |
| `52-locations-numbers-operating-modes.en.md` | 5.4.1, 5.4.2, 5.4.3 | 2,161 |
| `53-trunks-dial-plans-translation.en.md` | 5.4.4, 5.4.5, 5.4.6 | 2,154 |

Check: `npx tsx factory/check-cert.ts clcor` with the four ids → referential OK, 0 problem in these chapters. `content:validate --course --chapters` with the same ids → 0 problem.

## Sources read (2026-12-23)

`www.cisco.com` was read with WebFetch, which returns extracts and paraphrases: **check the wording before quoting**. `help.webex.com` was read with `curl`, whole pages. `TD/` = `https://www.cisco.com/c/en/us/td/docs/`; `SG/` = `TD/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/`; `WX/` = `https://help.webex.com/en-us/article/`.

- **44:** `SG/cucm_b_system-configuration-guide-14_chapter_01011.html` (media resources: MTP, transcoder, trusted relay point, groups and lists); `SG/…chapter_01100.html` (conference bridges); `TD/ios-xml/ios/voice/cube/ios-xe/config/ios-xe-book/m_transcoding.html` (LTI, `show dspfarm profile`); `TD/routers/access/isr4400/software/configuration/xe-17/isr4400-sw-config-xe-17/support_for_software_media_termination_point.html` (SCCP commands, defaults, software MTP); `TD/routers/access/interfaces/NIM/software/configuration/guide/4gen-t1-e1-nim-guide.html` (PVDM4, conference and transcode profiles with SCCP); `TD/ios-xml/ios/voice/cminterop/configuration/15-mt/cminterop-15-mt-book/vc-enh-confr-vgr.html` (IOS 15M&T, first 100,000 of 216,703 characters: registered name must match, mixed codecs, software and hardware MTP).
- **51:** **Cisco Preferred Architecture for Webex Calling, August 2025** (`https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf`, pages 18 to 46, 72 to 74 and 101, read as text): the only page found that gives the full order of the routing decisions (section "Call Routing"). Also `WX/jil5i/Webex-Suite`, `WX/xga73p` (calling options in the Webex App), `WX/6thpeb` (Webex Webinars), and the Flex Plan 3.0 data sheet of June 18, 2026 (`https://www.cisco.com/c/en/us/products/collateral/unified-communications/cisco-collaboration-flex-plan/collaboration-flex-plan3-data-sheet.html`).
- **52:** `WX/njvdjf2/Configure-Webex-Calling-for-your-organization`, `WX/wkj3f0/Manage-phone-numbers-in-Control-Hub`, `WX/fozeml/Call-routing-based-on-operating-modes-in-Webex-Calling`, and the Preferred Architecture (abbreviated dialing, outbound dial digit).
- **53:** `WX/n0xb944/Configure-trunks,-route-groups,-and-dial-plans-for-Webex-Calling`, `WX/nib9o6h/Translation-patterns-for-outbound-calls`, and the Preferred Architecture (trunk types, rerouting, dial plans).

Seen only in a search extract: the content of Webex Events (formerly Socio): registration, check-in, event app.

## Doubts (question writers: don't rest a question on these)

1. **Hunt group and business hours.** `WX/upg0eu` (comparison of routing methods) says that a hunt group can't route by business hours; `WX/fozeml` lists the hunt group among the services with operating modes. The chapter follows `fozeml`. Don't ask which service *can't* route by time.
2. **No mode applies.** `WX/fozeml` says that a service outside all its scheduled modes is in normal operation "without a current mode", and also that the non-scheduled mode "becomes active outside the scheduled hours". The chapter says that a mode without schedule is started by hand, as in Cisco's example. Don't ask what happens to a call outside all schedules.
3. **Location pattern against a more specific organization pattern.** The page says that location patterns take precedence, and gives the best match rule separately. It has no example that mixes both. Ask either rule alone.
4. **Extensions in dial plan patterns.** The Preferred Architecture says that numeric patterns can be E.164 numbers, enterprise numbers or extensions; the help page speaks of E.164 and ESN. The chapter uses these two only.
5. **Client Authentication usage in the certificate of a Local Gateway.** The Preferred Architecture (2025) asks for client and server usage; the help page now accepts server only. Left out.
6. **SCCP and transcoding on IOS XE.** The CUBE guide says that SCCP-based transcoding isn't supported on IOS XE: this is the transcoder of **CUBE**. For Unified CM, the NIM guide documents a transcode profile with `associate application sccp`, and the Unified CM 15 guide speaks of SCCP-controlled transcoders on IOS XE 17.6.1. A question must say who uses the transcoder.
7. **Resources in no media resource group.** No page read says who can use them. Left out.
8. **Name after `register`.** The rule "same name as in Unified CM" comes from an IOS 15M&T guide; the Unified CM 15 pages read don't repeat it.
9. **Route list and ranges of virtual extensions** are steps of the official order, mentioned in one sentence. An ordering question should use only the steps of the table of chapter 51.
10. The **status of a trunk** whose location has no main number isn't documented: only "the trunks aren't usable".
11. The symptom tables of chapters 44 and 53 are deduced from the documented rules; Cisco doesn't publish them. A question needs the deciding evidence in its stem.

## Access

- **One slip:** the WebFetch of `https://www.cisco.com/c/en/us/products/conferencing/web-conferencing/index.html` went out with a Bash call (`curl` on `help.webex.com`) in the same message. Every other `www.cisco.com` fetch was alone, and `curl` was never used on that site.
- That page redirects to `www.webex.com`, which refused access in R-cisco-30: not opened. The data sheet was used instead.
- The PDF of the Preferred Architecture was fetched once with WebFetch; its text was extracted from the copy that the tool saved.
- No page addressed an instruction to an AI in what was read. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- `44-media-resources`, `51-webex-suite-call-routing`, `52-locations-numbers-operating-modes`, `53-trunks-dial-plans-translation`: nothing known to correct.
- Chapters that name the same subjects: 54 (order: digit pattern before call type; type *Internal* for calls through a dial plan), 55 and 56 (names of the Webex Suite services) should agree with chapter 51.
- `course.yaml` has empty `references:` for these chapters: the pages above can be used.
