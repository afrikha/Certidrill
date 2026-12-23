Corvane Taxi takes its bookings by phone and by message. The booking tool must start a call when a dispatcher clicks on a customer. The network team wants to test forty numbers after each change of the dial plan. Finance wants the failed calls of yesterday. And the compliance officer must find a message that a driver deleted. Four needs, and four different families of requests. Two of them look alike by name only. This chapter chooses the family first, then builds the request.

<!-- section: calling-families | objectives: 7.3.3 -->
## Four families behind the word "calling"

| Family | Path begins with | Question |
| --- | --- | --- |
| **Call control** | `/telephony/calls` | What does this user do with a call *now*? |
| **Configuration** | `/telephony/config` | How is the calling service built? |
| **Detailed call history** | `/cdr_feed`, on another host | What happened to *all* the calls of the organization? |
| **Personal history** | `/telephony/calls/history` | What are the last calls of *this user*? |

The two histories are easy to swap. The personal one contains the placed, received and missed calls of the user who owns the token, as on the screen of a phone. The detailed one belongs to the organization and explains results and routes.

| Need of Corvane Taxi | Family |
| --- | --- |
| Click on a customer to call | Call control |
| Test the routing after a change | Configuration |
| Failed calls of yesterday, for every site | Detailed call history |
| Find a deleted message | None: Events API, at the end of this chapter |

<!-- section: call-control | objectives: 7.3.3 -->
## Call control: click to call

```text
POST https://webexapis.com/v1/telephony/calls/dial
Authorization: Bearer <token>
Content-Type: application/json

{ "destination": "+15550142" }
```

Only `destination` is required. It accepts digits, a number in E.164 format or a SIP address. What happens next surprises beginners: **the user's own devices ring first**, all of them, unless `endpointId` names only one. When the dispatcher answers, this device calls the customer. The program never carries the voice. It gives orders, and the phone or the app of the user does the rest.

The answer contains a `callId`. Keep it: the other actions need it.

| Action | Request |
| --- | --- |
| List the active calls | `GET /telephony/calls` |
| Hang up, or reject a call that is still ringing | `POST /telephony/calls/hangup`, with `callId` |
| Send a *ringing* call elsewhere, or to voicemail (`toVoicemail`) | `POST /telephony/calls/divert`, with `callId` |
| Connect two existing calls | `POST /telephony/calls/transfer`, with `callId1` and `callId2` |
| Transfer an answered call, only if the new destination answers | `POST /telephony/calls/transfer`, with `callId1` and `destination` |
| Read the personal history | `GET /telephony/calls/history`, with `type=missed` for the missed calls only |

Reading needs the scope `spark:calls_read`, and acting needs `spark:calls_write`. These are scopes of a *user*. So the usual identity is an **integration**, authorized by each dispatcher.

Two limits decide questions:

- The user must be a **Webex Calling** user. A user whose calls are handled by Unified CM isn't covered.
- A **service app** isn't accepted by this API. For automation without a signed-in user, another API exists, **Call Controls Members**. The path names the person, the workspace or the virtual line that acts: `POST /telephony/calls/members/{memberId}/dial`, with the scope `spark-admin:calls_write`.

> **Exam trap.** "The click-to-call tool is broken: the customer isn't called at once, but the dispatcher's phone rings." Nothing is broken. The dispatcher must answer first.

<!-- section: calling-configuration | objectives: 7.3.3 -->
## Configuration: read, then write

The configuration requests concern the objects that you know from the other chapters.

| Object | Request | Chapter |
| --- | --- | --- |
| Locations | `GET /locations` | 32 |
| Trunks | `GET /telephony/config/premisePstn/trunks` | 34 |
| New dial plan | `POST /telephony/config/premisePstn/dialPlans` | 33 |
| Calling user | `POST /people`, with number or extension, location and licence | 72 |

The scopes are easy to remember. `spark-admin:telephony_config_read` reads, with a full or a read-only administrator. `spark-admin:telephony_config_write` changes, with a full administrator.

A dial plan sends calls to the premises. The request says where the pattern goes:

```json
{
  "name": "Workshop PBX",
  "routeType": "ROUTE_GROUP",
  "routeId": "<routeGroupId>",
  "dialPatterns": ["+1555017X"]
}
```

`routeType` is `TRUNK` or `ROUTE_GROUP`, and `routeId` is the identifier of an object of *this* type. Scripts often mix them: the name of a trunk isn't its identifier. Read the list first, find the name in it, then take the `id`.

> **Exam trap.** A script for forty locations stops with a refusal at the first change, but its report of the same locations works. The token can read and can't write. Look for `…config_write` and for the role: a read-only administrator can't use the write scope.

<!-- section: test-routing | objectives: 7.3.3 -->
## Test the routing with a request

**Verify Call Routing** in Control Hub (chapter 31) also exists as a request. Forty tests take a few seconds instead of an afternoon.

```text
POST https://webexapis.com/v1/telephony/config/actions/testCallRouting/invoke
Authorization: Bearer <token>
Content-Type: application/json

{
  "originatorId": "<personId>",
  "originatorType": "PEOPLE",
  "destination": "+15550175",
  "includeAppliedServices": true
}
```

The three first fields are required: **who** calls, of which type, and **to where**. For a call that arrives from the premises, `originatorType` is `TRUNK`, and `originatorNumber` gives the number of the caller. Only then does the answer contain `callSourceInfo`, which says how Webex classifies this caller. `includeAppliedServices` adds the translation patterns, permissions and call intercept that apply. In each of them, `configurationLevel` says where the setting is, for example on the location or on the person.

An extract of the answer:

```json
{
  "destinationType": "PBX_USER",
  "routingAddress": "+15550175",
  "isRejected": false,
  "pbxUser": {
    "dialPlanName": "Workshop PBX",
    "dialPattern": "+1555017X",
    "routeGroupName": "RG-Workshop"
  }
}
```

| `destinationType` | The call goes to |
| --- | --- |
| `HOSTED_AGENT` | A user or a workspace of Webex Calling |
| `HOSTED_FEATURE` | A service, such as an auto attendant or a call queue |
| `PBX_USER` | The premises, through a **dial plan** |
| `PSTN_NUMBER` | The public network. With premises-based PSTN, the object `pstnNumber` shows the trunk or the route group |
| `UNKNOWN_EXTENSION`, `UNKNOWN_NUMBER` | No known destination |

Read `isRejected` too. The destination can be correct and the call still refused, for example by a permission.

This request changes nothing. But it needs the scope `spark-admin:telephony_config_write` and a full administrator. A read-only account that works everywhere else fails here.

> **Exam trap.** The answer for `+15550175` says `PSTN_NUMBER`, and you expected the on-premises PBX. The trunk of the dial plan isn't the suspect: the dial plan never sent it this call. The number matches no pattern of a dial plan.

<!-- section: call-history | objectives: 7.3.3 -->
## Detailed call history: another address, another right

```text
GET https://analytics-calling.webexapis.com/v1/cdr_feed?startTime=2026-12-22T08:00:00.000Z&endTime=2026-12-22T10:00:00.000Z
Authorization: Bearer <token>
```

Four details are different from the other APIs:

1. **The host.** It isn't `webexapis.com` alone. It also depends on the region of the organization. A request to the wrong region receives `451`, and the body gives the correct address.
2. **The times.** `startTime` and `endTime` are both required, in UTC, with milliseconds and a final `Z`. They concern the **end** of the calls. A long call that began before the period can therefore appear in it.
3. **The right.** The scope is `spark-admin:calling_cdr_read`. The administrator also needs a *custom role* that contains the permission **Webex Calling Detailed Call History API access** (chapter 22). An older role with the same name is obsolete, and works only until 31 December 2026.
4. **The speed.** This API accepts few requests. Ask for one period, follow `rel="next"` to the end, and store the result. A loop every few seconds receives `429`.

To limit the result to some sites, add `locations`, with the names as they appear in Control Hub.

The records use field names with spaces. Finance needs three of them:

| Field | Shows |
| --- | --- |
| `Answered` | Whether this part of the call was answered |
| `Call outcome` | `Success`, `Refusal` or `Failure` |
| `Call outcome reason` | The detail. Examples: `Normal`, `NoAnswer`, `UserBusy` (`Success`); `UnassignedNumber`, `CallRejected` (`Refusal`); `NoRouteToDestination`, `SIP503` (`Failure`) |

Don't count each unanswered record as a failed call. A call to a hunt group creates several records. The phones that nobody picked up show `No`, while a colleague answered. Likewise, `NoAnswer` and `UserBusy` belong to `Success`: the network did its work. Chapter 31 teaches how to read these records.

> **Exam trap.** A full administrator with the right scope asks for the records and is refused, while requests for users and locations work. The permission for the detailed call history is separate. Assign a custom role that contains it.

<!-- section: events-api | objectives: 7.3.5 -->
## Events: what people did in the organization

The Events API answers a **compliance officer**: *who did what, and when?* It covers the whole organization, after the fact. The officer doesn't need to be a member of the spaces.

```text
GET https://webexapis.com/v1/events?resource=messages&type=deleted&from=2026-12-01T00:00:00.000Z&to=2026-12-15T00:00:00.000Z
Authorization: Bearer <token>
```

The scope is `spark-compliance:events_read`. It works only if the person who authorizes the application has the compliance officer role. A full administrator without this role isn't enough.

| Filter | Selects |
| --- | --- |
| `resource` | The object: `messages`, `memberships`, `meetings`, `call_records`, `attachmentActions` (the answers to cards)… |
| `type` | `created`, `updated`, `deleted` or `ended`. The types depend on the resource: for `meetings`, only `ended` exists |
| `actorId` | The person who acted |
| `from`, `to` | The period. `to` can't be in the future. Without it, the period ends now |

Each event has two levels. Outside: `id`, `resource`, `type`, `actorId` and `created` describe the *action*. If an integration or a bot did it, `appId` identifies this application, and with an integration `actorId` still names the user who authorized it. Inside, `data` contains the *object* at the time of the action: after an edit, the event `created` still shows the first text.

```json
{
  "id": "<eventId>",
  "resource": "messages",
  "type": "deleted",
  "actorId": "<personId>",
  "created": "2026-12-09T16:20:31.000Z",
  "data": {
    "id": "<messageId>",
    "roomId": "<roomId>",
    "personEmail": "driver12@example.com"
  }
}
```

For a **created** message, `data` includes the text. For a **deleted** message, as here, the text is absent. The compliance officer takes `data.id` and sends `GET /messages/{messageId}`. The content comes back while the retention period of the organization keeps it. For an ordinary user, or after this period, the answer is `404`.

> **Exam trap.** Two identifiers in the same event. `GET /events/{eventId}` with the external `id` returns the event again. To read the message, use the `id` that is inside `data`.

<!-- section: events-or-webhook | objectives: 7.3.5 -->
## Events, webhook, audit: choose

| | **Events API** | **Webhook** | **Admin audit events** |
| --- | --- | --- | --- |
| Direction | You ask Webex | Webex calls you | You ask Webex |
| Shows | Actions of users: messages, memberships, meetings… | A change, at the moment it happens | Changes that administrators make in Control Hub |
| Content of a message | In `data` | Not included: an identifier only | None |
| Typical identity | Compliance officer | The owner of the webhook | Administrator, scope `audit:events_read` |
| Use | Archiving, investigation, data loss prevention | Fast reaction | "Who changed this setting?" |

| Requirement | Answer |
| --- | --- |
| Archive every message of the organization | Events API |
| Answer when somebody mentions the bot | Webhook on `messages` |
| Find who joined a space last month | Events API, `resource=memberships` |
| Find who removed a trunk | Admin audit events |
| Count the refused calls of a site | Detailed call history |

A tool that reads the Events API every hour keeps the time of its last reading, and uses it as the next `from`. After a failure, it starts again from that time.

Remember the limit seen in chapter 62: the Events API reacts *after* the action. It can't prevent somebody from opening a file.

<!-- section: key-points -->
## Key points

- `/telephony/calls` acts on calls, `/telephony/config` on the configuration, `cdr_feed` tells the past of the organization.
- Click to call rings the user first. It needs a Webex Calling user and `spark:calls_write`.
- Service apps don't use the ordinary call control. They have Call Controls Members.
- Read configuration: full or read-only administrator. Write, and test the routing: full administrator with the write scope.
- `PBX_USER` means that a dial plan matched. `PSTN_NUMBER` means that none did.
- Call history: own host by region, UTC times, end of the call, separate permission.
- `NoAnswer` is a `Success`. Several records can describe one call.
- Events API: compliance officer, whole organization, after the fact. The text of a deleted message is read with the identifier in `data`.
- Webhook to react, Events to archive, audit events for the administrators.
