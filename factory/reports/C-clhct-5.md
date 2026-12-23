# Report C-clhct-5 (role COURSE, certification CLHCT)

## Files

| File | Objectives | Words (`wc -w`) |
| --- | --- | --- |
| `content/clhct/course/chapters/36-endpoint-registration.en.md` | 3.5.1 | 2,168 |
| `content/clhct/course/chapters/41-user-management.en.md` | 4.1.1 | 2,054 |
| `content/clhct/course/chapters/42-organization-sites.en.md` | 4.1.2, 4.1.3 | 2,165 |
| `content/clhct/course/chapters/43-ai-features.en.md` | 4.2.1 | 1,914 |

Check `npx tsx factory/check-cert.ts clhct 36-endpoint-registration 41-user-management 42-organization-sites 43-ai-features`: 0 problem for these four chapters. The 15 other problems counted under "all chapters" were not examined.

`course.yaml` was not edited: its `references` are still empty for the four chapters. The table below gives the pages.

## Pages read (`WX/` = `https://help.webex.com/en-us/article/`)

| Chapter | Title | Address |
| --- | --- | --- |
| 36 | Unable to Register a Webex Room Device or Webex Call IP Phone to Webex | `WX/WBX000023772` |
| 36 | Network Requirements for Webex Services | `WX/WBX000028782` |
| 36 | Port Reference Information for Webex Calling | `WX/b2exve` |
| 36 | Generate an activation code for a device | `WX/ndb7w0db` |
| 36 | Configure and manage Webex Calling devices | `WX/n9r1aac` |
| 36 | Webex features available on Cisco IP Phones (status table) | `WX/nz17xaab` |
| 36 | RoomOS device alerts in Control Hub | `WX/u3uiam` |
| 36 | Troubleshooting your Board, Desk, and Room Series device | `WX/o9j6zx` |
| 36 | Register your PhoneOS device (9800 Series/8875 phones) | `WX/s189es` |
| 36 | Connect your Board, Desk, or Room Series device to a proxy server | `WX/no5dwuq` |
| 36 | Zero Touch Provisioning (ZTP) for Board, Desk, and Room Series devices | `WX/nujzhkab` |
| 36 | Factory reset a Webex Calling phone | `WX/708ce3` |
| 41 | Ways to add users to your Control Hub organization | `WX/nj34yk2` |
| 41 | Add users manually in Control Hub | `WX/v71ztb` |
| 41 | Manage multiple users in Control Hub with the CSV template | `WX/nlkiw8e` |
| 41 | Set up automatic license assignments in Control Hub | `WX/ndl247o` |
| 41 | Users list in Control Hub | `WX/nikzbgy` |
| 41 | Claim users to your organization ("convert" users) | `WX/nceb8tm` |
| 41 | Turn activation emails on or off in Control Hub | `WX/nqj88gt` |
| 41 | Change users' email addresses in Control Hub | `WX/nsi3kgb` |
| 41 | Prevent users from self-registering with your domain | `WX/nfiu0ed` |
| 41 | Delete a user from your organization in Control Hub | `WX/0qse04` |
| 42 | Manage your domains | `WX/cd6d84` |
| 42 | Error: Domain Verification Failed in Control Hub | `WX/WBX9000036960` |
| 42 | Configure settings templates in Control Hub | `WX/n5uf91x` |
| 42 | Configure Idle Session Timeout for Control Hub Users | `WX/nl4m0jo` |
| 42 | Manage app access and token policy settings in Control Hub | `WX/d2xpgm` |
| 42 | Configure user access to integrations in Control Hub | `WX/igy96e` |
| 42 | Manage your organization's bots | `WX/bbtwoj` |
| 42 | Data residency in Webex | `WX/oybc4fb` |
| 42 | Add and manage Webex sites in Control Hub | `WX/naqlzeu` |
| 42 | Rename your Webex site in Control Hub | `WX/nazx7by` |
| 42 | Differences between Control Hub and Site Administration-managed Webex sites | `WX/dyg3lz` |
| 42 | Update Webex Meetings site management from Site Administration to Control Hub | `WX/dowv6t` |
| 42 | Configure default page and Webex Meetings site options in Control Hub | `WX/xtcjlg` |
| 42 | Manage Security for a Cisco Webex Site in Control Hub | `WX/sxdj4ab` |
| 43 | Customize Cisco AI Assistant and AI features in Control Hub | `WX/9dofjcb` |
| 43 | Webex App: Cisco AI Assistant in meetings | `WX/nyzkuik` |
| 43 | Webex App: Explicit consent in meetings | `WX/a1hui6` |
| 43 | AI Assistant for administrators in Control Hub | `WX/cp79g9` |
| 43 | AI Receptionist in Webex Calling | `WX/4chov0` |
| 43 | Cisco AI Assistant on Board, Desk, and Room Series | `WX/e4roeg` |
| 43 | Cisco AI Notes on Board, Desk, and Room Series | `WX/n0l393f` |
| 43 | Webex App: Remove background noise and speech in calls and meetings | `WX/yrsw3l` |
| 43 | Show real-time translation in meetings and webinars | `WX/nqzpeei` |
| 43 | AI Development, Data Privacy, Security, and Safety | `WX/noae57p` |

Pages were downloaded once to the private scratch folder and read in the passages used, not all from end to end. The line on Zero-Trust end-to-end encryption (43) comes from `A-clhct.md` (`WX/5h5d8ab`), not reopened here.

## Doubts

No question may depend on these points.

**Devices (36)**
- NTP and DNS with internal servers: `WBX000028782` says the ports needn't be opened at the firewall, `b2exve` says outbound NTP and DNS must still be allowed. Safe: the server that the device was given must answer.
- "The clock is wrong, so the certificate looks invalid" is the general rule of TLS. The Cisco page lists the symptoms and the NTP cause without explaining the link.
- The step table (LAN, address, DNS, NTP, HTTPS, SIP) is a teaching order built from the port tables, not a sequence published by Cisco. Don't ask "what is step 4".
- **Issues** status: the text says PhoneOS only, the table also shows RoomOS devices with native SIP.
- Life of an activation code: 30 days for multiplatform phones and 7 days for video devices in `ndb7w0db`. The chapter only says that a code expires. Give the date in the stem.
- MAC onboarding of RoomOS needs a recent version that was still being deployed. Don't write "RoomOS accepts only a code" or the version figure as the deciding fact.
- Automatic reset after a deletion: `708ce3` adds a minimum firmware. The stem says whether the phone was online, and doesn't use an old firmware.
- "Device still registered to Unified CM" as a cause: no source found (already dropped in `A-clhct.md`).

**Users (41)**
- Name of the status after a deactivation: "Pending" in one part of `nikzbgy`, "Inactive" in another and in `0qse04`; a claimed user may be "Not Verified". Never ask for this name.
- Does a pending user consume a licence? `nikzbgy` says yes, `v71ztb` says at the first sign-in.
- Users of another organization: `v71ztb` lets you give them a Meetings licence, `dyg3lz` and `dowv6t` say that a host must belong to the organization. The chapter follows `v71ztb`, the page of the procedure. No question.
- Fate of the old content when a user is claimed: `nj34yk2` says it is deleted, `nceb8tm` lets the user keep it in the old account under another address. Safe: it never moves to the managed account.
- Claiming the domain to claim users: not needed for `nceb8tm`; the error page `WBX000028461` proposes it. Safe: *verified* is enough.
- Nested groups: "direct members only", then a sentence on the "effective" licences with the parent group. Safe: members of a nested group don't receive the licences of the parent.
- Just-in-time and self-registration: same doubt as in `C-clhct-1.md`.
- CSV: only the email address is mandatory, but users with calling also need a location. Say in the stem whether they have calling.

**Organization and sites (42)**
- Request of a host account by the user on the site: `dyg3lz` says possible in both modes, `dowv6t` says impossible with Control Hub. Left out.
- Password options in `sxdj4ab` aren't available in Control Hub according to `naqlzeu`. Left out.
- Rank is described for meeting, messaging and calling templates, not explicitly for the general template. The example uses a meeting setting.
- `dowv6t` still carries dates of 2023 on the end of Site Administration. No date in the chapter.
- Integrations per user and allow lists of bots need Pro Pack. Not said in the chapter: no question on the licence.

**AI (43)**
- Language of the meeting summaries: English only in `9dofjcb`, about fifteen spoken languages in `nyzkuik`. No question.
- External participants: `9dofjcb` puts the option under "internal meetings only" and says that post-meeting content exists only for meetings within the organization. Safe: meetings hosted by your organization.
- Where the AI options live in templates: `n5uf91x` says the general template, `9dofjcb` sends to the messaging template for messaging. Don't ask which template.
- **AI transparency**: presented as mandatory in a table, while Control Hub lets an administrator turn it off with a reason. No question on the obligation.
- Smart audio: the page doesn't use the word AI. The chapter presents it as a neighbouring function.
- Trial offers, add-on licences, countries, storage times: left out.

## Notes for the question writers

- 36: evidence that decides = date on the device, platform or SIP state, online or offline at the deletion, code or MAC address. Don't repeat the CLCOR questions on how to create a code.
- 41: import behavior with a small file, future or existing users, synchronization stopped before a claim, address changed in the directory, retraction after sign-in.
- 42: verified or claimed, cache after a failed verification, shared domain, rank and user override (compute the effective value), bot or integration, order of the operations before a site is deleted. The combination of site, session type and user setting is in CLCOR 55.
- 43: which assistant, external participants, telephone and audio announcement, encryption, intents with a vague description, schedule by auto attendant, loop.
- Exhibits recomputed: CSV (2 + 2 licences out of 6), site licences (140 + 60, then 130 + 70 = 200).

## Access and rules

- `WX/n3ijtao` answered 503: not retried, `WX/ndl247o` used instead. No refusal (401, 403, 429) met. No www.cisco.com page opened.
- No git command, no sub-agent, no page saved in the repository, no file other than the four chapters and this report.
- No instruction addressed to an AI noticed on the pages read.
- `AGENTS.md`, named in `CLAUDE.md`, doesn't exist in the repository.

## Chapter to complete / correct

- `12-directory-synchronization`: the table says "The user becomes inactive". `WX/nikzbgy` now says that deactivated users become pending. The meaning is right; to avoid the name of a status, "The user is deactivated" would be safer.
