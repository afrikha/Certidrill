# FIX-clhct-course-3 — corrections, CLHCT chapters 31 to 36 and 41 to 44 and their quizzes

Everything stays `status: draft`. Ids, headings, section markers and objectives are unchanged. No quiz, bank question or profile was edited.

Checks: `npx tsx factory/check-cert.ts clhct` → 0 course problems; `npx tsx factory/check-quiz.ts clhct` → 0 problem(s), 0 warning(s); `npm run -s content:validate -- --cert clhct` → 0 problem(s), 0 warning(s).

Sources: H/ = https://help.webex.com/en-us/article/ . PA = Preferred Architecture for Webex Calling, August 2025, https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf . The pages were read in the text copies saved the same day by the sibling tasks, not downloaded again.

## Errors corrected

- `32-operating-modes-locations-numbers`: colours of the exceptions. Amber = automatic switch back, red = manual switch back (a manual extension can be red, and a mode chosen by hand during its own hours can be amber). H/fozeml, H/n5dkowx
- `33-translation-patterns-dial-plans`: different **Dialed digits** and **Called number** don't prove a translation (section `evidence` and key point). H/nmug598
- `36-endpoint-registration`: the clock example and the case now use a desk phone in room Oslo, because cloud-registered video devices get their time from `activation.webex.com`. H/WBX000028782, H/WBX000023772
- `42-organization-sites`: the time zone of the site decides the data center of the meeting data. H/oybc4fb
- `43-ai-features`: AI Notes is for Webex meetings on RoomOS devices; Notetaker is for in-person conversations. AI Assistant while recording: internal meetings only. H/n0l393f, H/9dofjcb

## Gaps filled (tested by a bank or quiz question, or classic exam points)

- `31-webex-calling-method-tools`: Answer indicator, Answered Elsewhere, `CallParkRetrieve`, too many alerting calls to a gateway (H/nmug598, H/frj1efb); no reception figures behind a Local Gateway, minute-by-minute view, network details (H/frj1efb); DECT base station (H/n4hssfr).
- `32-operating-modes-locations-numbers`: related reasons of `TimeOfDay` (H/nmug598); own or default destination of a mode, custom layout, no mode keys on workspace phones (H/fozeml); Extend disabled outside a mode (H/n5dkowx); callback numbers (H/nzqvtyq); speed dials after longer extensions (H/pxtu15); last number of the organization (H/wkj3f0); move of a user (H/h68cdcb); primary work number (H/nvjt3ce).
- `33-translation-patterns-dial-plans`: last tie between patterns, `!` that wins (H/nt2lz3d algorithm, H/nib9o6h); `*88` not translated (H/nib9o6h); pattern `1...` without `+` (PA).
- `34-trunks-route-groups-permissions`: messages shown only when all edge proxies fail, A record, unique address (H/n0xb944); Online gateway that doesn't answer calls, 12 s (PA, dated in the text); own transfer option of a digit pattern, fewest expansions, codes and numbers entered first, Reset All (H/nt2lz3d); authorization codes of user and location (H/q94e8c).
- `35-meetings-messages`: telephone audio, live meetings, network details, gray lines, join time (H/ni3wlvw; Troubleshooting Webex Meetings and Calls, https://www.cisco.com/c/dam/td-xml/en_us/voice-ip-comm/cloudcollaboration/controlhub/topics/Troubleshooting/Troubleshooting_Webex_Meetings_and_Calls.pdf); bypass of the meeting restrictions (H/nlapmibb); spaces owned by others (H/agrt8); older internal policies (H/ne9iydeb); ownership of content (H/baztm6); notifications and Quiet hours (H/ng7w8cj); GIF and link preview domains (H/WBX000028782).
- `36-endpoint-registration`: 407, client certificate, PAC over HTTPS (H/WBX000028402, H/no5dwuq); authority installed through TAC (H/WBX000028782); ATA (H/ndb7w0db); wired MAC (H/nujzhkab); `#000` (H/n9r1aac); Registration Pending (H/nutc0dy); Issues for RoomOS with native SIP (H/nz17xaab); Cloud Connection Test (H/luzmeeb).
- `41-user-management`: licences given by hand lost when preservation is off, removal from a group (H/ndl247o, H/7eedy0); emails to converted users (H/nqj88gt); User ID/Email column (H/afv3q8, H/nlkiw8e); retraction with a claimed domain, 14 days (H/nceb8tm); directory-deactivated users kept without limit, 7-day wait (H/nikzbgy).
- `42-organization-sites`: after a release (H/cd6d84); idle timer and other tabs (H/nl4m0jo); team spaces, choice of the country (H/oybc4fb); redistribution (H/naqlzeu); identity provider per site (H/dyg3lz); conditions of the conversion (H/dowv6t); Hybrid Calendar and Personal Room after a rename (H/nazx7by).
- `43-ai-features`: stopped summary (H/nyzkuik); people not asked for consent (H/a1hui6); shared and virtual lines, redirected calls (H/9dofjcb); Sync now, overlapping intents, report, end of the recording (H/4chov0).
- `44-migration-tools`: feature-usage eligibility report, `lineSharedGroup` (H/svoi86); information warnings, Auto assign numbers (H/x974bd); names of the optional files, "Device isn't eligible" (H/d2lemv); hardware versions, licence-only file (H/n19c71); Custom rule (H/nk5whej).

Quizzes: the 100 questions were reviewed. The answers stay right. Where a QZ report noted a deduction, the rule is now in the chapter (31-08, 33-10, 34-04, 36-04, 36-10, 41-06, 41-10, 42-08, 42-10, 43-06, 43-09, 44-07, 44-08), so no stem was changed.

Pipeline notes on these chapters (`factory/cisco15-pipeline.md`): the errors are corrected. Most of the listed additions are in; those left out are below.

## Not confirmed / left as is

- Announcement language of a location: H/njvdjf2 contradicts itself on existing users. Left out.
- Outbound digit enforced and E.164 destinations: H/pxtu15 is contradictory. The sentence of chapter 32 is unchanged, and no question depends on it.
- Name of the status after a deactivation: the pages disagree. Not named in chapter 41.
- Status **Issues**: the text of H/nz17xaab says PhoneOS only, its table adds RoomOS with native SIP. Chapter 36 says both.
- H/svoi86 spells `UserWorksapceLastUsage.csv` and `DidUsageReport.csv`; chapter 44 keeps the usual spelling.
- Left out for length: partial search in Troubleshooting; mobile numbers inactive until assigned; routing prefix in the number list; automatic extension of an auto attendant; call service on a 9800 phone; alert on expiring device credentials; first attendee as presenter; old file domain `*.clouddrive.com`; names of the files produced by the migration script.
- Length: `wc -w` gives 2,067 to 2,478 words. Chapters 31, 32, 33, 34, 35, 36, 42 and 44 are above the guide of 2,200 (32 is the longest).
- No access refusal, and no instruction addressed to an AI, was met.

## Priority for the human review

1. Chapter 32, table of colours, with `clhct-3a-om-dots-need-action`.
2. Chapter 43, AI Notes and Notetaker: names and scope change quickly.
3. Chapter 36, time source of the video devices: H/WBX000023772 groups them with the phones, H/WBX000028782 doesn't.
4. `clhct-4a-user-csv-new-address-column`: the chapter now states its rule.
5. Chapter 34, the 12-second timeout, which comes from the PA of August 2025 only.
