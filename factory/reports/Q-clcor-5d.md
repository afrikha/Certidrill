# Q-clcor-5d — 58 questions, CLCOR domain `cloud` (5.4.7, 5.5.1, 5.6.1)

Date: 2026-12-23. Files: `content/clcor/questions/cloud/clcor-5d-*.yaml`, English only, all `draft`.

| Objective | Questions | Subjects |
|---|---|---|
| 5.4.7 | 14 (`perm-`) | Writing rules of digit patterns, one city open, direct call against forward, custom settings only, tie between two patterns, hole in a blocked range, CSV change, auto-transfer number, authorization code of one person, collect calls, virtual line |
| 5.5.1 | 22 (`meet-`) | Site name and deletion, templates (rank, limits, order of creation, type of group), host and participants, override by the host, lobby and lock, access by phone and video system, callback fraud, Edge Audio retry, internal and external lists, organization ID, recordings, chats |
| 5.6.1 | 22 (`msg-`) | Allow and block lists, exempted group, status of a domain, CSV import, space ownership, internal communication, public spaces, files, templates, retention, legal hold, eDiscovery, announcement mode |

- Types: single 42, multi 10, dragdrop 4, ordering 2. Difficulty: 15 easy, 30 medium, 13 hard. Exhibits: 20.
- Answers of the single questions: a 10, b 10, c 12, d 10. The right answer is the longest option, ties included, in 15 of 42; without the ties, in fewer than a third.
- Check: `CERT=clcor npx tsx factory/validate.ts --prefix clcor-5d-` → `58 files, 0 problem(s)`.
- The counts of the digit patterns (`perm-equal-count-tie`, `perm-open-part-of-block`, `perm-range-notation`) were computed with a script.
- Compared with `clcor-5a-` (5.3.1, 5.1.1), `clcor-5b-`, `clcor-5c-` and the 17 `clcor-5f-` files present at the end: other decisions. `clcor-5f-rbac-limits-of-full-administrator` and `msg-officer-role-self` are close (first: what the role lacks; second: who can assign it).

## Sources read

`help.webex.com` only, whole pages with `curl`: `nt2lz3d`, `q94e8c`, `n8rhdrd`, `n0xb944` (5.4.7); `ov50hy`, `naqlzeu`, `nlapmibb`, `n5uf91x`, `n8pgczj`, `5suuxb`, `fhohm`, `nsxa4hz`, `nqmr56k`, `sxdj4ab`, `16lhxu`, `nfzjg2f`, `8zi8tq`, `xtcjlg`, `txzp4bb`, `n3ijtao`, `neic80b` (5.5.1); `agrt8`, `ne9iydeb`, `pesuw`, `baztm6`, `nvxjt52`, `nr70c1m`, `nwiba54`, `6kmeef`, `n0wbhrz`, `gw1w6c` (5.6.1). Four web searches limited to `help.webex.com`.

## Doubts

1. **Organization ID on a computer** (`meet-consultant-on-company-pc`): `nlapmibb` says that with two different organization IDs the most restrictive policy applies. The same page says, for the Webex App on Windows, that a user of another organization can't sign in at all. The question names the Webex Meetings client and says that the sign-in works.
2. **SIP response 608** (`meet-stop-pstn-retry`): `5suuxb` gives the retry for "380 or a 400-699" and then 608 as the response that stops it. The second sentence is the exception; the explanation says so.
3. **User override of a meeting template**: `n5uf91x` puts the user setting above the template, and also at the same level as the limits of the site and the session type. `meet-two-templates` states that no site or session type limits the features; `meet-chat-on-which-site` has the same value for the user and the template.
4. **`8 hours`** appears once, as a wrong option. No limit, price or license has to be remembered.
5. **Public spaces**: the app still displays the public label after the feature is turned off. The question asks about the behavior only.
6. **File sharing by network** (`msg-private-ranges-network`): `pesuw` describes **Restrict external file sharing** in two ways. The question speaks of "the restriction", without its name.
7. Points of C-clcor-9 that no question uses: organizations without the Cisco calling plan, custom call type against a location pattern, default of Chargeable Directory Assistance, signed-in external guests, colleague who wasn't invited, allow list limited to selected groups, user in several groups with file restrictions, maximum retention.
8. The exhibits are summaries written for the questions, not Control Hub screens.

## Access

- `n0xb944` answered 503 (service unavailable) once, then 200 a little later with the same client. No refusal. `www.cisco.com` was not needed: no fetch there.
- No instruction addressed to an AI was seen in the text read. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

Nothing wrong was found. These tested points are missing (`WX/` = `https://help.webex.com/en-us/article/`):

- **54-call-permissions-toll-fraud**, section `levels`: "Incoming call permissions of a user, a workspace or a virtual line control the types of calls received, such as collect calls. All types are allowed by default." `WX/q94e8c`
- **54**, section `prevention-plan`: "Never remove a column or the header of the CSV file." `WX/nt2lz3d/Outgoing-Calling-Permissions-for-Webex-Calling-Locations`
- **55-cloud-meetings**, section `site-accounts`: "A site name can't begin or end with a hyphen." `WX/naqlzeu`
- **55**, section `levels`: "Templates apply to security groups, not to distribution groups." and "With **Override participant settings when hosting**, the participants of an internal meeting follow the policy of the host." `WX/n5uf91x`
- **55**, section `security`: "People who must sign in by phone need a phone number and a PIN in their profile." `WX/ov50hy`
- **55**, section `external`: "If the account and the computer have different organization IDs, the most restrictive policy applies." `WX/nlapmibb`
- **55**, section `audio-video`: "The option to join without pressing 1 helps where the telephone system can't send keypad tones." `WX/n8pgczj` and "The SIP response 608 stops a callback without the retry through the PSTN." `WX/5suuxb`
- **56-cloud-messaging**, section `external`: "A CSV import adds domains and never removes any." `WX/agrt8`
- **56**, section `internal`: "Public spaces, which any user of the organization can find and join, don't work with these policies." `WX/6kmeef`
- **56**, section `spaces`: "In announcement mode, only moderators, bots and integrations can post." `WX/n0wbhrz`
- **56**, section `compliance`: "A full administrator can't take the compliance officer role alone: another one must assign it." and "In a group space created by another organization, a search returns only what your own people wrote." `WX/nr70c1m`
