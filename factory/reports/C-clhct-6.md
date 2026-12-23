# C-clhct-6 — course chapters 44 and 51 to 53 (migration tools, Cloud-Connected UC, hybrid migration, interworking dial plans)

Date: 2026-12-23. English only, all in `content/clhct/course/chapters/`.

| File | Objectives | Words (`wc -w`) |
|---|---|---|
| `44-migration-tools.en.md` | 4.3.1 | 2,189 |
| `51-cloud-connected-uc.en.md` | 5.1.1 | 2,184 |
| `52-control-hub-hybrid-migration.en.md` | 5.1.2 | 2,126 |
| `53-interworking-dial-plans.en.md` | 5.2.1 | 2,150 |

Check: `npx tsx factory/check-cert.ts clhct 44-migration-tools 51-cloud-connected-uc 52-control-hub-hybrid-migration 53-interworking-dial-plans` → 0 problem for these chapters (the other problems listed belong to chapters not written yet).
Figures recomputed: 40 + 25 + 6 = 71 phones (44); 17,328 + 912 = 18,240 calls (51); batch u01 to u10 = 10 users, laboratory u11 to u15 = 5 (52). Numbering of 53: extension 21XX ↔ last four digits 01XX of the number; the site code, not the last digits, links ESN and +E.164.

## Pages read (references for `course.yaml`, not edited here)

`WX/` = `https://help.webex.com/en-us/article/`. "Saved" = copy made the same day by A-clhct, reread; "fetched" = `curl` by this task (200).

| Chapter | Subject of the page | URL | How |
|---|---|---|---|
| 44 | Migration Insights | `WX/svoi86` | fetched |
| 44 | Migrate Unified CM to Webex Calling (tool) | `WX/x974bd` | saved |
| 44 | Migration of devices and features | `WX/d2lemv` | saved |
| 44 | Migrate enterprise phone to Webex Calling phone firmware | `WX/n19c71` | fetched |
| 44 | Synchronize user and organizational contacts | `WX/nk5whej` | fetched |
| 44, 52, 53 | Migrate Unified CM to Webex Calling (whole guide) | `WX/nqijxlv` | saved |
| 51 | Cloud-Connected UC overview | `WX/jv0u1db` | saved, fetched again |
| 51 | Set up Cloud-Connected UC | `WX/nzt6c0b` | saved, fetched again |
| 51 | System requirements | `WX/55mug2` | fetched |
| 51 | Network requirements | `WX/fg3qim` | fetched |
| 51 | Troubleshoot Cloud-Connected UC | `WX/x8s8vs` | fetched |
| 51 | Add a proxy | `WX/ty4jte` | fetched |
| 51 | Enable or disable services | `WX/oh49ck` | fetched |
| 51 | Certificate management | `WX/np48a3j` | fetched |
| 51 | Troubleshooting (call signaling) | `WX/n8xe443` | fetched |
| 51 | Analytics | `WX/ntm7wvk` | fetched |
| 51 | Directory Service for Unified CM | `WX/14611x` | fetched |
| 51 | What's new | `WX/eg4iz8` | fetched |
| 52, 53 | Design phase | `WX/nqojzwt` | saved |
| 52 | Plan phase | `WX/nw9po3o` | fetched |
| 52 | Implement phase | `WX/q0pgpb` | fetched |
| 52 | Optimize phase | `WX/mtvlkdb` | fetched |
| 52, 53 | PSTN trunking for hybrid deployments (route lists) | `WX/x3f0tm` | fetched |
| 53 | Trunks, route groups and dial plans | `WX/n0xb944` | saved |
| 53 | Dial plan settings | `WX/pxtu15` | fetched |
| 53 | Registration-based Local Gateway, part with Unified CM | `WX/jr1i3r` | saved |
| 53 | Preferred Architecture for Webex Calling (August 2025) | `https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf` | saved text of A-clhct |

Not read: the Prepare page (`WX/4yz2zd`) answered 503 once and wasn't tried again; the same content is in `nqijxlv`.

## Doubts (no question may depend on them)

**Migration tools (44)**
- The menu is "Updates & Migrations" or "Upgrades & Migrations" depending on the page. No question on the path.
- Eligibility: `n19c71` describes **Ineligible** with a sentence that also says "not enough information". Safe: eligible and unknown can continue, ineligible can't; unknown may fail.
- Call park: `d2lemv` includes call park *extensions*, and keeps call park *groups* and pickup groups for the separate script. A question must name the exact object.
- Workspaces in the firmware CSV: the phone number is described as mandatory. Don't ask for a workspace with an extension only.
- Order between users and features: the chapter says to provision users before the groups that contain them. It comes from the logic of the guide (users first, then features), not from a sentence with this wording.
- "To keep the number buttons, one task for each kind of PSTN": drawn from the page (both buttons are grey for a mix), not written there as advice.
- Records per task, file sizes, firmware minimum version, licence part numbers: left out.

**Cloud-Connected UC (51)**
- First release with the built-in agent: 12.5(1)SU2 or 12.5 SU4 depending on the page. Say "recent release".
- **No Publisher** has two explanations: administrative web service not running, or no publisher in the cluster. No question on the single cause. `x8s8vs` sends Misconfigured and No Publisher to TAC.
- The bank case (browser works, agent doesn't) is an illustration of the documented rule (no SSL inspection, the agent validates against a public root). The pages don't describe the browser.
- Directory Service: that many new and mismatched users *suggest* a wrong mapping is an inference from the documented dry run and "new user if the mapping fails". A stem must give the mapping and the format of the User ID.
- Upgrade hour, delay before a node is online, quality thresholds: left out.
- Borderless CTI is described by Cisco for the Webex App connected from outside through a function that is out of scope here. At most one matching option.

**Migration (52)**
- `nw9po3o` recommends two steps (app, then calling), then calls Option 1 "recommended" a few lines later. Don't ask which one is recommended without a stated constraint.
- Old directory number after the move: delete it (`q0pgpb`) or put it in a hidden partition (`mtvlkdb`). Both are right; never oppose them in a question.
- Port at the end: `mtvlkdb` says that all the numbers of all locations are ported together to keep the locations reachable; `nqijxlv` also describes a change by location. The stem must state the plan.
- Order pilot / locations: the guide lists the pilot before "Configure locations", but a pilot needs a location. Don't ask for the order of these two.
- Order of decommissioning: the page gives a list, not a sequence. Only this is safe: the gateways stay while a location uses premises-based PSTN.

**Dial plans (53)**
- **Unified CM users and the cloud PSTN.** `n0xb944` and the Preferred Architecture say that premises callers can't use it; the Architecture reserves route lists to a dedicated offer. The newer `x3f0tm` describes route lists for any on-premises PBX. Safe: a caller recognized only by a *dial plan* can't reach the PSTN; a caller whose number is in a *route list* can. The stem says whether a route list exists.
- Same routing prefix on both systems: the Architecture forbids it, but example 2 of `n0xb944` (mixed sites) seems to use one site code for both parts of a site. No question on the ESN of a mixed site.
- Length of extensions received on a trunk: 2 to 6 in one paragraph of the Architecture, 2 to 10 in the setting. No figure in the chapter.
- A caller ID without `+1` is treated as not matching the +E.164 pattern (the Architecture asks for +E.164, ESN or extension). In the exhibit, unknown extensions are off and no route list exists; keep these two lines, otherwise the class isn't certain.
- `n0xb944` says that Standard behavior is the default, and in the same step that the setting "is set to Legacy Behavior to preserve routing behavior". No question on the initial value; the stem gives it.

## Notes for question writers

- 44: good decisions are the tool from the requirement, CDR missing, email mismatch, greyed number buttons, CSV exported but not imported, BAT job missing, 7800/8800 against 9800, licence only against licence and device.
- 51: give the status *and* what is missing in the charts. One symptom, one parameter. Direction of Directory Service against User/Contact Sync.
- 52: compute a batch from lists of groups; licence by group with a wrong number format; route kept until the port; Local Gateway kept while a location needs it.
- 53: give the caller ID, the patterns of the plan, the route lists and the unknown extension setting; the answer is the class, then what the class can reach. 604 = ESN or extension called by an External caller.
- Split with the neighbours: string that doesn't match, and Verify Call Routing (33); trunk status, failover and permissions (34); choice of the way to add users (41); trunk configuration (14, 15).

## Access and rules

- No git command. No request to www.cisco.com. No refusal by a site; one 503 on help.webex.com (above).
- No instruction addressed to an AI was found in the pages.
- Written only: the four chapters and this report; pages kept in the private scratch folder.

## Chapter to complete / correct

- CLCOR `53-trunks-dial-plans-translation.en.md`, sentence "But Unified CM users can't use the cloud PSTN of Webex Calling. They keep their own PSTN access.": true for callers recognized by a dial plan, no longer true with route lists (PSTN trunking). Source: `https://help.webex.com/en-us/article/x3f0tm`. Suggested: "Without a route list, Unified CM users can't use the cloud PSTN of Webex Calling."
