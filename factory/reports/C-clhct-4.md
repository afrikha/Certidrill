# C-clhct-4 — course chapters 32 to 35 (modes, locations and numbers; routing; trunks and permissions; meetings and messages)

Date: 2026-12-23. English only, all in `content/clhct/course/chapters/`.

| File | Objectives | Words (`wc -w`) |
|---|---|---|
| `32-operating-modes-locations-numbers.en.md` | 3.2.1, 3.2.2, 3.2.3 | 2,185 |
| `33-translation-patterns-dial-plans.en.md` | 3.2.4, 3.2.6 | 2,155 |
| `34-trunks-route-groups-permissions.en.md` | 3.2.5, 3.2.7 | 2,092 |
| `35-meetings-messages.en.md` | 3.3.1, 3.4.1 | 2,168 |

Check: `npx tsx factory/check-cert.ts clhct 32-operating-modes-locations-numbers 33-translation-patterns-dial-plans 34-trunks-route-groups-permissions 35-meetings-messages` → 0 problem for these chapters.
Matches recomputed with regular expressions: `3142` → `8361142`; `31XX` doesn't match `3242`; `+121455501XX`, `+1214555014X`, `83611XX` and `+3319900XXXX` on the numbers of the exhibits. Expansions 100 and 500, and the two-hour shift between Denver and Boston, by hand.

## Pages read (references for `course.yaml`, not edited here)

`WX/` = `https://help.webex.com/en-us/article/`, fetched by this task with `curl` (200).

| Chapter | Title | URL |
|---|---|---|
| 32 | Call routing based on operating modes in Webex Calling | `WX/fozeml` |
| 32 | Configure Webex Calling for your organization | `WX/njvdjf2` |
| 32 | Manage phone numbers in Control Hub | `WX/wkj3f0` |
| 32, 33 | Configure your Webex Calling dial plan | `WX/pxtu15` |
| 33 | Translation patterns for outbound calls | `WX/nib9o6h` |
| 33, 34 | Configure trunks, route groups, and dial plans for Webex Calling | `WX/n0xb944` |
| 33, 34 | Preferred Architecture for Webex Calling (August 2025) | `https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf` (text copied from the scratch folder of C-clcor-8, fetched the same day) |
| 34 | Outgoing call permissions for Webex Calling locations | `WX/nt2lz3d` |
| 34 | Configure call permissions in Control Hub | `WX/q94e8c` |
| 34 | eMudhra certificate authority security update for Webex Calling (only for the `openssl` command) | `WX/nt6o4xf` |
| 32 to 34 | Troubleshoot Webex Calling calls in Control Hub | `WX/frj1efb` |
| 35 | Advanced diagnostics and troubleshooting in Control Hub | `WX/ni3wlvw` |
| 35 | Troubleshooting Webex Meetings and Calls (November 2025) | `https://www.cisco.com/c/dam/td-xml/en_us/voice-ip-comm/cloudcollaboration/controlhub/topics/Troubleshooting/Troubleshooting_Webex_Meetings_and_Calls.pdf` |
| 35 | Network Requirements for Webex Services | `WX/WBX000028782` |
| 35 | Collaboration restrictions for Webex Meetings in Control Hub | `WX/nlapmibb` |
| 35 | Troubleshooting Common Issues: Webex App Messaging | `WX/WBX9000036485` |
| 35 | Control messaging with external users in your Webex App spaces | `WX/agrt8` |
| 35 | Block Internal Communication in Webex App Spaces | `WX/ne9iydeb` |
| 35 | Prevent people from sharing files | `WX/pesuw` |
| 35 | Webex App, Space policy | `WX/baztm6` |

Read or skimmed, not used as a source: `fhohm`, `ov50hy`, `t9xctu`, `n8pgczj`, `WBX264`.

## Doubts (no question may depend on them)

**Modes, locations, numbers (32)**
- Hunt group and hours: `upg0eu` says no, `fozeml` says that hunt groups use modes. The chapter follows `fozeml`.
- No mode applies: "normal operation without a current mode", but a mode without schedule is also described as active outside the scheduled hours. No question on a mode without schedule.
- The status of a trunk whose location has no main number isn't documented (only "aren't usable").

**Routing (33)**
- A location translation pattern against a *more specific* organization pattern: the precedence of the location is written, but no example mixes the two rules. The chapter uses the same matching pattern (`0`) at both levels; do the same.
- The steps after a match come from the Preferred Architecture only. The help pages don't give the pass-by-pass path.
- A dial plan pattern in national format (`21455501XX`) that never matches `912145550142` is worked out from the architecture's rule ("no globalization"). With the string `92145550142` it would match: give the complete dialed string.
- Extension patterns in a dial plan: yes in the architecture, only ESN and +E.164 on the help page. Unknown extension length: 2 to 10 or 2 to 6 depending on the page.
- A caller ID that matches no dial plan: "unknown extension" on `n0xb944`; the architecture adds length and location conditions. Chapter 53.

**Trunks, permissions (34)**
- The SIP codes that trigger another trunk are only in the Preferred Architecture. Give the code in the stem and prefer 404, 486 and 503.
- "Accept Webex as a source" for unanswered OPTIONS is one possible check; the page says only that CUBE must receive and answer OPTIONS.
- `nt2lz3d` has a sentence that says that without the Cisco Calling Plan only internal calls are allowed. It contradicts the rest and is left out.
- Not documented: the call history reason of a call blocked by an outgoing permission, the form of the number compared with a digit pattern, and custom call types against a digit pattern of the location. Use **Verify Call Routing** in stems, and `+` patterns with numbers dialed in +E.164.
- Certificate key usage: `t9xctu` contradicts itself.

**Meetings, messages (35)**
- Thresholds differ: meeting poor above 5 % or 400 ms; a Webex Calling hop above 2.5 %, 200 ms or 75 ms. Always write the threshold in the exhibit.
- The two loss exhibits apply the definitions of the page; Cisco gives no such case for the *speaker's* leg. The PDF gives one for the listener's leg.
- External messaging blocked by the *other* organization: each has its own setting, and `agrt8` describes one's own only. The exhibit shows both lists so that one answer is possible.
- `agrt8`, allowed domains with selected groups: the wording is contradictory. No question.
- `pesuw`: a file policy tied to the trusted network is described under a switch that has another description elsewhere on the page. Don't ask the name of the switch.
- 3.4.1 has few sources. "No line for this participant" pointing to a restriction is a method, not a documented rule.

## Notes for question writers

- Good decisions: order of modes; colour of an exception; feature time zone against location time zone; inactive against unassigned number; `$0` against `$1`; Test Pattern against Verify Call Routing; `SIP_NATIONAL` against `SIP_ENTERPRISE`; most specific pattern to an old trunk; 404 against 503 in a route group; **Custom settings only**; sending, receiving and end-to-end loss; external restriction applied on joining.
- Don't reuse the exhibits of the chapters: change the case and the numbers.
- Left out on purpose as figures: 21 days, 3 minutes, 12 seconds, maximum counts, 10 translations per call.

## Access and rules

- One WebFetch on www.cisco.com, alone in its message (the troubleshooting PDF). WebFetch couldn't read the PDF, so its text was extracted locally with `pdftotext` from the file that the tool had saved. No other request to www.cisco.com by this task.
- No refusal, no page with an instruction addressed to an AI. No git command. No process stopped.
- `conv.py` (HTML to text) copied from the scratch folder of C-clhct-3.
- Pages kept only in the private scratch folder.

## Chapter to complete / correct

- None is known to be wrong. Chapters 31 and 53 are referred to by number: check that they cover the call history fields and the class of calls arriving on a trunk.
