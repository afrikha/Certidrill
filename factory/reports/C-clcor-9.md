# C-clcor-9 — course chapters 54 to 57 (Webex Calling permissions, meetings, messaging, APIs)

Date: 2026-12-23. English only, all in `content/clcor/course/chapters/`.

| File | Objectives | Words (`wc -w`) |
|---|---|---|
| `54-call-permissions-toll-fraud.en.md` | 5.4.7, 5.3.1 | 2,170 |
| `55-cloud-meetings.en.md` | 5.5.1 | 2,153 |
| `56-cloud-messaging.en.md` | 5.6.1 | 2,040 |
| `57-webex-apis-webhooks.en.md` | 5.7.1, 5.7.2, 5.7.3 | 2,043 |

Check: `npx tsx factory/check-cert.ts clcor 54-… 55-… 56-… 57-…` → 0 problem for these chapters.
Recomputed by script: the counts of the digit patterns of chapter 54 (10^10, 10^9, 100; the page's own example 6000 also found). The Python function of chapter 57 was run on the body and secret of Cisco's test example: the genuine body is accepted, a changed body refused.

## Pages read today (references for `course.yaml`, which this task doesn't edit)

`WX/` = `https://help.webex.com/en-us/article/`, `DV/` = `https://developer.webex.com/`. All read with `curl`, all answered 200. `www.cisco.com` was not needed: no fetch there.

| Chapter | Title | URL |
|---|---|---|
| 54 | Outgoing call permissions for Webex Calling locations | `WX/nt2lz3d/Outgoing-Calling-Permissions-for-Webex-Calling-Locations` |
| 54 | Configure call permissions in Control Hub | `WX/q94e8c` |
| 54 | Configure call intercept in Control Hub | `WX/n8rhdrd` |
| 54 | Configure trunks, route groups, and dial plans for Webex Calling (section Verify call routing) | `WX/n0xb944` |
| 54 | Reports for Your Cloud Collaboration Portfolio (Detailed Call History) | `WX/nmug598` |
| 54 | What's new in Webex Calling (National replaces local and long distance) | `WX/rdmb0` |
| 55 | Webex best practices for secure meetings: Control Hub | `WX/ov50hy` |
| 55 | Add and manage Webex sites in Control Hub | `WX/naqlzeu` |
| 55 | Collaboration restrictions for Webex Meetings in Control Hub | `WX/nlapmibb` |
| 55, 56 | Configure settings templates in Control Hub | `WX/n5uf91x` |
| 55 | Assign a Host or Attendee account with a CSV file in Control Hub | `WX/txzp4bb` |
| 55 | Set up automatic license assignments in Control Hub | `WX/n3ijtao` |
| 55 | Configure teleconferencing options for a Webex Site in Control Hub | `WX/n8pgczj` |
| 55 | Control Callback Routing Options for Edge Audio | `WX/5suuxb` |
| 55 | Allow video systems to join meetings and webinars on your Webex site | `WX/fhohm` |
| 55 | Manage in-meeting chats in Control Hub | `WX/nsxa4hz` |
| 55, 56 | Manage retention policies in Control Hub | `WX/nqmr56k` |
| 56 | Control messaging with external users in your Webex App spaces | `WX/agrt8` |
| 56 | Block Internal Communication in Webex App Spaces for Your Organization | `WX/ne9iydeb` |
| 56 | Prevent people from sharing files | `WX/pesuw` |
| 56 | Webex App, Space policy | `WX/baztm6` |
| 56 | Manage compliance data for legal hold | `WX/nvxjt52` |
| 56 | Ensure regulatory compliance of Webex App and Meetings content | `WX/nr70c1m` |
| 57 | REST API Basics | `DV/messaging/docs/basics` |
| 57 | Authentication | `DV/admin/docs/authentication` |
| 57 | Integrations; Bots; Service Apps; Personal Access Token; Integration Scopes | `DV/admin/docs/integrations`, `DV/messaging/docs/bots`, `DV/admin/docs/service-apps`, `DV/admin/docs/getting-your-personal-access-token`, `DV/admin/docs/integration-scopes` |
| 57 | Webhooks; register and manage; receive and verify; event reference | `DV/messaging/docs/webhooks`, `DV/admin/docs/register-and-manage-webhooks`, `DV/admin/docs/receive-and-verify-webhooks`, `DV/admin/docs/webhook-event-reference` |
| 57 | Location Call Settings: Call Handling; Call Controls; Update a Webhook | `DV/calling/docs/api/v1/location-call-settings-call-handling`, `DV/calling/docs/api/v1/call-controls`, `DV/docs/api/v1/webhooks/update-a-webhook` |

The developer portal now gives its text without JavaScript.

## Doubts

No question may rest on these points.

**Calling permissions (54)**
- `nt2lz3d` says: "If your organization does not have the Cisco calling plan, only internal calls are allowed and all other call types are blocked." Taken literally, this would exclude premises-based PSTN and Cloud Connected PSTN. Left out.
- A user has a custom call type that allows, and the location has a digit pattern that blocks the same number: the page gives two rules (custom before location, pattern before type), not their combination. The chapter gives both rules and no combined case.
- The page doesn't say in which form the number is compared with a digit pattern. Chapter 51 says that permissions come last, after the number is in E.164 format. A question gives the number exactly as it is compared, or says that it is in E.164 format. The weight of `+` isn't documented either: the comparisons of the chapter don't depend on it.
- Default of **Chargeable Directory Assistance**: Allow in `nt2lz3d`, `BLOCK` in the example answer of the API. Don't ask it.
- The API has a field `isCallTypeRestrictionEnabled`: the system can lock a type such as International. `nt2lz3d` doesn't mention it.
- Not documented on the pages read: emergency calls and the permissions; the effect of an outgoing intercept on a call that is being forwarded; the maximum length of an authorization code (14 digits in `nt2lz3d`, 23 characters in the CSV page `Manage user calling data`).
- The spelling of the box varies on the same page: "Allow transfer/forwards", "Allow transfers/forwards".

**Meetings (55)**
- Who is a "guest": for scheduled meetings, a person who didn't sign in or wasn't invited; for Personal Rooms, on the page for hosts, also a signed-in person from another organization. A question states whether the person is signed in and doesn't ask about an external signed-in person.
- **Participants in your organization can always join unlocked meetings**: off for new sites, on for older ones. Don't ask what happens to a colleague who wasn't invited.
- Default delay of the automatic lock, number of templates, retention periods: values left out on purpose. The two retention pages contradict each other on the maximum.
- Rank of templates: smallest number first for meetings and messaging. One search result said the contrary for a calling template; that page was not opened.

**Messaging (56)**
- External messaging limited to groups: with an **allow** list, the page says both that unselected groups are not governed by the list and that they may not use it. Only the case of a **block** list is safe, and only this one is in the chapter.
- **Restrict external file sharing** has two descriptions on the same page (share only internally; block outside the trusted network). The chapter describes the restrictions without naming this switch.
- User in several groups with file restrictions: `pesuw` says that any restriction of one group applies, `n5uf91x` says that the best ranked template applies. Don't ask it.
- Several controls need an additional licence. Not mentioned in the chapter, as the task asks for no licence.

**APIs (57)**
- Meetings XML API: the overview still announces its end for March 2024, while other Cisco pages (search extracts) say "until further notice". Not mentioned: a question on the API type compares with AXL, not with this one.
- The number of failures that disables a webhook isn't documented as fixed. The page says "disabled", the API value is `inactive`.
- Which identity each operation accepts changes from one operation to the next. Safe case, read on the page: the Call Controls API doesn't support service apps.
- `X-Webex-Signature` exists only for some resources, without a list on the page.

## Notes for the question writers

- Same facts as CCNA Automation (chapters 23 and 33 of `ccna-auto`): personal token of 12 hours, bot and mentions, HMAC on the raw body, message without text. Test other decisions here: service app or integration, new scopes and authorization, `ownedBy: org`, calling events, disabled webhook.
- Spam and caller ID signing (`WX/8j6te9`) are named only as a wrong answer to a toll fraud question.
- Meetings and Messaging each have their own file settings, and the templates of each service are ranked separately.

## Access

No refusal. Two guessed addresses answered 404 on `developer.webex.com`. No page read addressed an instruction to an AI. No git, no sub-agent, pages kept in the private scratch folder only.

## Chapter to complete / correct

None known.
