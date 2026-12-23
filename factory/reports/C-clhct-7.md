# C-clhct-7 — course chapters 61 to 64 (administration and endpoints, meetings and compliance, security realms, Hybrid Data Security)

Date: 2026-12-23. English only, all in `content/clhct/course/chapters/`.

| File | Objectives | Words (`wc -w`) |
|---|---|---|
| `61-administration-endpoint-security.en.md` | 6.1.1, 6.1.2 | 2,177 |
| `62-meeting-security-compliance.en.md` | 6.1.3, 6.1.4 | 2,199 |
| `63-security-realms.en.md` | 6.2.1 to 6.2.5 | 2,161 |
| `64-hybrid-data-security.en.md` | 6.3.1 | 2,137 |

Check: `npx tsx factory/check-cert.ts clhct 61-administration-endpoint-security 62-meeting-security-compliance 63-security-realms 64-hybrid-data-security` → 0 problem for these chapters.
64 is inside the 2,000 to 2,150 target. 61, 62 and 63 are slightly above it. All are under the 2,200 maximum.
Figures recomputed: chapter 61, sign-in 06:13 and role added 06:19 = six minutes. 203.0.113.40 is outside 198.51.100.0/24. The index values of chapter 63 and the syslog times of chapter 64 are invented; chapter 63 says so.

## Pages read (references for `course.yaml`, not edited here)

`WX/` = `https://help.webex.com/en-us/article/`. "Saved" = the copy fetched earlier the same day by A-clhct, R-cisco-31 or C-clhct-4. The others were fetched by this task with `curl` (200).

| Chapter | Title or subject | URL | How |
|---|---|---|---|
| 61 | Assign organization account roles in Control Hub | `WX/fs78p5` | saved |
| 61 | Custom roles in Control Hub | `WX/x7l1qbb` | saved |
| 61 | Assign external administrator roles in Control Hub | `WX/nk1ktdo` | fetched |
| 61 | Enable multi-factor authentication integration in Control Hub | `WX/52szeq` | fetched |
| 61 | Configure Idle Session Timeout for Control Hub Users | `WX/nl4m0jo` | fetched |
| 61 | Enable idle timeout for Webex App for web users | `WX/2j42yk` | fetched |
| 61 | Review your administrator activity log in Control Hub | `WX/2tc9yx` | fetched |
| 61 | Log and analyze user sign-ins and sign-outs | `WX/pf66vg` | fetched |
| 61 | Limit Webex sign-ins by domain on your network | `WX/m0jby2` | fetched |
| 61 | Manage app access and token policy settings in Control Hub | `WX/d2xpgm` | fetched |
| 61 | Secure mobile devices (Webex App) | `WX/alsshfb` | fetched |
| 61 | Reset user access to Webex App | `WX/nigu6hc` | fetched |
| 61 | Secure your Board, Desk, or Room Series device with a PIN lock | `WX/7y056e` | fetched |
| 61 | Administrator passphrase requirement for RoomOS | `WX/j27bd0` | fetched |
| 61 | Device configurations for Board, Desk, and Room Series devices | `WX/pyfxdf` | fetched |
| 61 | Access the API for Board, Desk, and Room Series devices | `WX/nzwo1ok` | fetched |
| 61 | Remote access to Board, Desk, and Room Series devices | `WX/gge81eb` | fetched |
| 61 | RoomOS device alerts in Control Hub | `WX/u3uiam` | fetched |
| 61 | Certificates on Board, Desk, and Room Series devices | `WX/n959q76` | fetched |
| 61 | Configure and modify device settings in Webex Calling | `WX/uil72l` | fetched, security settings only |
| 62 | Webex best practices for secure meetings: Control Hub | `WX/ov50hy` | saved |
| 62 | Collaboration restrictions for Webex Meetings in Control Hub | `WX/nlapmibb` | saved |
| 62 | End-to-end encryption for Webex Meetings and Webex Calling | `WX/5h5d8ab` | saved |
| 62 | Webex Suite Meetings Security technical paper | `WX/nhxkyce` | saved |
| 62 | Deploy Zero-Trust Meetings | `WX/nedfu0h` | fetched |
| 62 | Enable End-to-End Encryption Using End-to-End Encryption Session Types | `WX/n4f016ab` | fetched |
| 62 | Schedule a Webex Meeting with end-to-end encryption | `WX/nsj2xpfb` | fetched |
| 62 | Join a Webex Meeting with End-to-End Encryption | `WX/rzam8` | fetched |
| 62 | Manage retention policies in Control Hub | `WX/nqmr56k` | saved |
| 62 | Manage compliance data for legal hold; eDiscovery (second page) | `WX/nvxjt52`, `WX/DOC-21569` | saved |
| 62 | Pro Pack for Control Hub | `WX/np3c1rm` | saved |
| 62 | Archiving and data loss prevention solutions | `WX/nmbm0jk` | fetched |
| 62 | Anti-malware scanning of files in Webex App | `WX/yr6g4bb` | fetched |
| 62 | Real-time File DLP Basics | https://developer.webex.com/compliance/docs/webex-real-time-file-dlp-basics | fetched |
| 63 | Webex Messaging security paper (December 2022) | https://www.cisco.com/c/dam/en/us/td/docs/voice_ip_comm/cloudCollaboration/spark/esp/cisco-spark-security-white-paper.pdf | saved by R-cisco-31, not fetched again |
| 63 | Manage your own customer main key (BYOK) | `WX/yih9oo` | fetched |
| 63, 64 | Deployment Guide for Hybrid Data Security | `WX/n5hs5mg` | saved |

For the eDiscovery, messaging paper and archiving lines, take the exact title from the page before it goes into `course.yaml`.
Don't cite `WX/nqzomav` (redirects to a collection) or `WX/25w65lb` (page not found).

## Doubts (no question may depend on them)

**Administration and endpoints (61)**
- Who reads the administrator audit log: `2tc9yx` says full and read-only administrators; the table of `fs78p5` says full and security activity administrators. Chapters 22 and 61 follow `fs78p5`. No question on the read-only administrator and this log.
- Authentication activities: the page covers interactive sign-ins, but its Method column also lists a non-interactive value. No question on token refreshes in this log.
- The delay after **Reset Access** depends on the life of the access token. Safe: "not at once".
- Client access per type and token settings, domain restrictions and Pro Pack: licences never decide.
- Lockout after failed local sign-ins on a device (release notes `WX/6ger7db`): left out, figures.
- "When the account is disabled at the identity provider, a new sign-in isn't possible" follows from SSO (chapter 11); it isn't quoted from a page. Emergency access through an external administrator is documented.

**Meetings and compliance (62)**
- Browser client in a Zero-Trust meeting: not supported in `5h5d8ab`, `nedfu0h` and `n4f016ab`, supported in a table of `nhxkyce`. No question.
- Linux: supported in `5h5d8ab`, not in `n4f016ab`. No question.
- Recording and AI functions in Zero-Trust exist through on-premises Video Mesh services (`nhxkyce`). Always write "cloud recording", and say that the company has no on-premises media node if it matters.
- Certificate from an external authority: `nedfu0h` says not for users of the Webex App, `nhxkyce` says it now extends to them. The chapter speaks of devices only.
- "End-to-end encryption" names two things on Cisco's own pages. A stem must say *Zero-Trust* or *Webex End-to-End Encryption* (keys in the KMS).
- "They can't join the meeting" in the lobby settings: described in two ways in `ov50hy`. No question on the exact group.
- Retention: minimum and maximum values differ inside `nqmr56k`. No question on values.
- **Purge immediately** wins over a legal hold for recordings that users delete: documented, safe if the stem gives the setting.
- The reason given for SIP devices ("only a client that supports this encryption can hold the key") is our explanation. The fact itself (not supported) is documented.

**Realms (63)**
- The main source dates from December 2022 and says "master key". The course says "main key", as the current HDS guide does.
- BYOK: "existing content isn't re-encrypted" in one place, rotation "until all content is protected by the new key" in another. No question on existing content after a rotation.
- "One-way trust" between key services isn't documented. Safe: the owner's KMS decides, after certificates and the list of members.
- "A messaging service can't use the cloud token to ask for keys in the user's name" is the paper's reason for the two tokens, in our words.
- The default KMS also uses a hardware security module in the cloud. Don't use the module to tell BYOK from the default.

**Hybrid Data Security (64)**
- End of a trial without production: one passage of the guide adds "any users they have interacted with". Safe: the pilot users, and the spaces that they created.
- "No return to a trial": the guide describes one exception, deactivation during disaster recovery followed by a new trial. The chapter says that it isn't an ordinary option.
- The limit of one cluster per organization was removed in November 2026: not stated. Multi-tenant HDS (`WX/nqdxydm`) is a separate guide, not covered.
- Time during which a client keeps its old channel ("likely one hour"), 60 minutes for a registration, 250 pilot users, nine months for passwords, 10 days for a soft reset: true on the page, left out as figures.
- Why every node uses the same ISO: the instruction is documented, the reason (same main key for one database) is our summary.

## Notes for the question writers

- CLCOR 55, 56 and 59 already test the lobby, the lock, passwords, ownership of a space, retention against legal hold, and "what moves with HDS". Here, test the decisions around them.
- 61: smallest role with a second person, MFA with or without SSO, which idle timeout, "outside" because the test address fails, which log, Reset Access or deletion, MDM or MAM, SCEP on a port with 802.1X.
- 62: incompatible requirements (Zero-Trust and cloud recording), *VOIPonly* or the older type, meeting that kept the default type, hold before the departure, Events API or real-time DLP, what eDiscovery shows in an external space.
- 63: symptom to realm, new member or new client during a KMS outage, BYOK or HDS from the wording, owner of a shared space, one-way index.
- 64: order of the tasks, CN and not the alternative name, same ISO, syslog as the proof, end of a trial, soft or hard reset, passive site.
- HDS and Zero-Trust answer different questions: keys of stored content, and media of a live meeting.
- The HDS guide prints a registry login and a default console password. They were not copied. Don't put them in an exhibit.

## Access and rules

- No www.cisco.com fetch was made. No refusal (401, 403, 429) met. No git command, no sub-agent, no page saved in the repository.
- No instruction addressed to an AI noticed on the pages read.
- `AGENTS.md`, named in `CLAUDE.md`, doesn't exist in the repository.

## Chapter to complete / correct

None known. Points to compare once they exist: chapter 35 (external messaging as a cause), 36 (activation of devices), 42 (domains, site options), 72 to 74 (tokens, webhooks, Events API).
