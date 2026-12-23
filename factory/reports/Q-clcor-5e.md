# Q-clcor-5e — 37 questions, CLCOR domain `cloud` (5.7.1, 5.7.2, 5.7.3, 5.8.1)

Date: 2026-12-23. Files: `content/clcor/questions/cloud/clcor-5e-*.yaml`, English only, all `draft`.

| Objective | Questions | Subjects |
|---|---|---|
| 5.7.1 | 7 | REST against SOAP, headers, empty page, reading and changing a setting, direction of the flows, two worlds, regional address of the call records |
| 5.7.2 | 10 | Four identities, lost bot token, service app (order, compliance scope, edited app, authorization withdrawn), exposed client secret, `spark:all`, role and scope, `state` |
| 5.7.3 | 10 | Events of webhooks, click to dial, users covered by call control, People API with Directory Connector, person created in spite of a 400, Events API, `ownedBy`, late REST data, `id` of the envelope, live calls |
| 5.8.1 | 10 | Number of connectors, delete threshold, disabled account, domain priority, nested group, `uid`, capital letters, licenses, name format, users active before the first sign-in |

- Types: single 27, multi 6, dragdrop 3, ordering 1. Difficulty: 9 easy, 19 medium, 9 hard. Exhibits: 18 (more than the third asked: API exchanges and connector reports lend themselves to it).
- Answers of the single questions: a 7, b 7, c 7, d 6. The right answer is the longest option in 6 of 27 (one of them has four one-digit options).
- Check: `CERT=clcor npx tsx factory/validate.ts --prefix clcor-5e-` → `37 files, 0 problem(s)`.
- Compared with the stems of `ccna-auto` on Webex (expired token, bot mentions, signature, 429, reactivation, OAuth order): other decisions here. Two are close: `auth-bot-token-lost` with `ccnaauto-3b-wx-bot-facts-multi`, and `cap-duplicate-key` with one option of `ccnaauto-2a-receiver-practices`.
- Compared by file name only with `clcor-5d-` and `clcor-5f-`, finished at about the same time. In the review, compare `cap-past-messages` with the compliance questions of `clcor-5d-msg-`.

## Sources read

All with `curl`, all answered 200, whole pages:

- `developer.webex.com`: REST API Basics, Authentication, Integrations, Integration Scopes, Bots, Using Webex Service Apps, Personal Access Token, the webhook pages (overview, register, receive, event reference, create, update), Call Controls, Dial, Call Control guide, Location Call Settings: Call Handling, Create a Person, Webex Admin overview, Events, Events & Archiving, Admin Audit Events, Detailed Call History.
- `help.webex.com`: `zqvufbb` (Directory Connector, page of September 15, 2026), `nj34yk2`.
- `developer.cisco.com`: What is AXL?, AXL Developer Guide, WebDialer. `www.rfc-editor.org`: RFC 4515.

The browser title of the guide pages of `developer.webex.com` is only the name of the section ("Webex Admin | Webex for Developers"). The references use the title of the article, as `ccna-auto` does.

## Doubts

1. **Nested group** (`dc-nested-group-filter`): the troubleshooting text of `zqvufbb` is badly written ("a filter is used that includes both the child group and parent group, which is not supported"). Its example and its solution (one `memberOf` for each group, joined by `|`) are clear, and the question rests on them. The missing first parenthesis of the example is corrected with RFC 4515.
2. **Users active before the first sign-in** (`dc-active-before-sign-in`): the page lists three steps (single sign-on, verified domain, emails turned off). The third is given in the stem.
3. **Deleted users**: seven days, given in the stem of `dc-long-leave`.
4. **`ownedBy: org` for `telephony_calls`** (`cap-live-wallboard`): stated by the Call Control guide and the event reference, but missing from the list in the description of the field in Create a Webhook.
5. **Error texts in exhibits**: the message of `auth-compliance-service-app` is Cisco's. Those of `type-cdr-region`, `cap-person-created-anyway` and `auth-description-edited` are summaries. The code 403 of `auth-spark-all` follows the general table of REST API Basics; the page of the operation doesn't give the code for a missing scope.
6. Not used, as asked by C-clcor-9 and C-clcor-10: number of failures that disables a webhook, resources with `X-Webex-Signature`, default interval of the incremental synchronization, groups synchronized by default, default value of the threshold.

## Access

`www.cisco.com` wasn't needed: no fetch there. No refusal. A few guessed addresses answered 404. No instruction addressed to an AI was seen. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

To make more precise:

- **57-webex-apis-webhooks**, section `capabilities`, "For example, the ordinary **call control** API doesn't accept service apps.": still true, but add that a separate API, Call Controls Members, lets a service app control the calls of a member of the organization. Source: https://developer.webex.com/calling/docs/call-control

Tested points that are missing:

- **57**, section `api-type`, after "Follow it until it disappears, even if a page is empty.": the detailed call records have another host, with one address per region; the answer 451 gives the right one. Source: https://developer.webex.com/calling/docs/api/v1/reports-detailed-call-history
- **57**, section `oauth`, after "The client secret stays on the server, never in the code of a page or of a mobile application.": a regenerated secret leaves the previous one usable; a second regeneration makes it invalid. Source: https://developer.webex.com/admin/docs/integrations
- **57**, section `oauth`, after "A full administrator reads the list and authorizes the app in Control Hub.": with a `spark-compliance:` scope, this person must also be a compliance officer. Any edit of the app, even of its description, can block a new pair of tokens until a new authorization. Source: https://developer.webex.com/admin/docs/service-apps
- **57**, section `oauth`, first paragraph on scopes: `spark:all` doesn't include the `spark-admin` rights. Source: https://developer.webex.com/admin/docs/integration-scopes
- **57**, section `capabilities`: Dial alerts the devices of the user first, then calls the destination (https://developer.webex.com/calling/docs/api/v1/call-controls/dial); Create a Person can answer 400 although the person was created (https://developer.webex.com/admin/docs/api/v1/people/create-a-person); the Events API reads past activities, a webhook only announces new ones (https://developer.webex.com/compliance/docs/compliance-events).
- **57**, section `webhooks`, after "Without it, the webhook reports only what its creator can see.": an update can't change `ownedBy`, create another webhook. Source: https://developer.webex.com/docs/api/v1/webhooks/update-a-webhook
- **57**, section `receive`, table line "The same action happens twice": the first `id` of a notification identifies the webhook, not the event. Add a line: a 404 just after a meeting event means that the REST data isn't ready yet. Source: https://developer.webex.com/admin/docs/receive-and-verify-webhooks
- **58-cloud-users**, section `connector-configuration`: a filter on a group doesn't bring the members of a group inside it, name both groups; a Webex attribute can receive an expression of several attributes; the connector is sensitive to capital letters in the address of a converted user. Source: https://help.webex.com/en-us/article/zqvufbb
- **58-cloud-users**, section `directory-connector`: with the same email address in two domains, the data of the domain with the higher priority wins. Same source.
- **58-cloud-users**, section `full-incremental`, table line "Account **disabled**": the account isn't removed after some days, unlike a deleted one. Same source.
