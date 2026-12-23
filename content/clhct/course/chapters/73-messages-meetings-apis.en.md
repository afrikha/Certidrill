Harrow Film Labs restores old films. For each project, a small tool opens a Webex space, adds the people, posts the delivery date and schedules the weekly review. The tool almost works. The bot doesn't answer everybody, one meeting opened at the wrong hour, and the monthly report finds no past meeting at all. This chapter builds the requests of the **Messaging** and **Meetings** APIs one by one, and shows the detail that each accident hides. Chapter 72 gave the common rules: token, scopes, pages and codes. Webhooks belong to CLCOR.

<!-- section: messaging-resources | objectives: 7.3.1 -->
## Four resources for messaging

What the Webex App calls a **space** is a **room** in the API. The objects refer to each other by identifier.

| Resource | Is | You need |
| --- | --- | --- |
| `/rooms` | The space | `title` to create one |
| `/memberships` | The presence of one person in one space | `roomId` and a person |
| `/messages` | A message, with its text, file or card | A destination and a content |
| `/attachment/actions` | The answer that somebody gave in a card | The identifier received from a webhook |

The scopes follow the same names: `spark:rooms_write`, `spark:memberships_write`, `spark:messages_write`, and the same with `_read`. A tool that only posts doesn't need to read.

One rule comes before the scopes: the identity of the token must be a **member** of the space. An administrator role doesn't open the spaces of other people. Only a compliance officer has another path (chapter 74).

<!-- section: create-space | objectives: 7.3.1 -->
## Open the space and add people

```text
POST https://webexapis.com/v1/rooms
Authorization: Bearer <token>
Content-Type: application/json

{ "title": "Restoration - The Lighthouse" }
```

The answer contains the `id` of the room. Keep it for the next requests. The identity that creates the space is **already a member**: don't add it again.

```text
POST https://webexapis.com/v1/memberships
Authorization: Bearer <token>
Content-Type: application/json

{
  "roomId": "<roomId>",
  "personEmail": "ines@example.com",
  "isModerator": false
}
```

| Option of `POST /rooms` | Effect | Condition |
| --- | --- | --- |
| `teamId` | The space belongs to a team | See below for a space that exists already |
| `isLocked` | Moderated space | |
| `isAnnouncementOnly` | Only moderators can post | The space must be locked |
| `isPublic` | People of the organization can find it and join | A `description` is required |

To remove a person, delete the *membership*, not the person: `DELETE /memberships/{membershipId}`. First find its identifier with `GET /memberships?roomId=…`. A filter on a person, `personEmail` or `personId`, also requires `roomId`. Only a compliance officer can omit it, and then receives all the memberships of this person in the spaces of the organization.

Two other requests complete a project space:

- **Put it under a team**: `PUT /rooms/{roomId}`, with `title` and `teamId`. The space must not belong to a team yet, and all its moderators must be members of the team. If one isn't, add this person first with `POST /team/memberships`.
- **Add a tab**: `POST /room/tabs`, with `roomId`, a name and an HTTPS address.

> **Exam trap.** A script adds a person and receives `409`. The person is already in the space. It isn't a problem of rights: the script can continue.

You don't create a space for a conversation of two people. Send a message to the person, as in the next section: the direct space opens by itself.

<!-- section: send-message | objectives: 7.3.1 -->
## Send a message

One request, one destination, at least one content.

| Part | Fields |
| --- | --- |
| Destination, **one** of these | `roomId`, `toPersonEmail`, `toPersonId` |
| Content | `text`, `markdown`, `files`, `attachments` |
| Reply in a thread | `parentId`, the identifier of the first message |

```json
{
  "roomId": "<roomId>",
  "markdown": "**Delivery** moved to Friday. <@personEmail:ines@example.com|Ines>, please confirm.",
  "text": "Delivery moved to Friday. Ines, please confirm."
}
```

With `markdown`, the `text` field is the version for a client that can't show the formatting. The mention is written *inside* the Markdown. The word "Ines" alone mentions nobody. `<@all>` mentions the whole space.

**Files.** `files` accepts the *public address* of one file. A file on the disk of the script needs another format, `multipart/form-data`. An address inside the company network doesn't work, because Webex must fetch the file. In a message that you *read*, `files` contains an address too: a `HEAD` request on it, with the token, gives the name and the type of the file without the content.

**Cards.** A card with buttons goes in `attachments`. The type is `application/vnd.microsoft.card.adaptive`:

```json
{
  "toPersonEmail": "ines@example.com",
  "text": "Do you approve the new date? Open Webex to answer.",
  "attachments": [
    {
      "contentType": "application/vnd.microsoft.card.adaptive",
      "content": {
        "type": "AdaptiveCard",
        "version": "1.3",
        "body": [{ "type": "TextBlock", "text": "New date: Friday" }],
        "actions": [{ "type": "Action.Submit", "title": "Approve" }]
      }
    }
  ]
}
```

`text` or `markdown` is required next to a card, for the clients that can't show it. It should offer another way to act, and it can't contain a mention. In a group space, every member can use the card, even after a first answer: delete the message to remove it.

When Ines selects **Approve**, no new message appears in the space for the tool to read. The tool needs a webhook on the resource `attachmentActions`, event `created`. One webhook covers all its cards. Create it before you send the first one. The notification contains an identifier. Then `GET /attachment/actions/{id}` gives the values that Ines submitted, in `inputs`.

> **Exam trap.** The tool watches the resource `messages` and never sees the answers to its cards. The card is correct. The webhook listens to the wrong resource.

<!-- section: read-messages | objectives: 7.3.1 -->
## Read, change and delete messages

| Goal | Request |
| --- | --- |
| Messages of a space, newest first | `GET /messages?roomId=…` |
| Answers of a thread | Add `parentId=…` |
| Messages of a direct conversation | `GET /messages/direct?personEmail=…` |
| One message | `GET /messages/{messageId}` |
| Correct your own message | `PUT /messages/{messageId}`, with `roomId` and the new text |
| Delete a message | `DELETE /messages/{messageId}` |

There is no request "all my messages". A program lists its spaces, then the messages of each one. If it must react quickly, a webhook is better than a loop.

**The bot in a group space.** A bot receives only the messages that mention it. When it *lists* the messages of a group space, it must also say so:

```text
GET https://webexapis.com/v1/messages?roomId=<roomId>&mentionedPeople=me
```

This rule explains the first accident of Harrow Film Labs. People wrote "done" without mentioning the bot. In a **direct** space, the bot sees every message.

`PUT` changes a text. It doesn't change a message with a file: delete it and post another one. If you send back the object that you read, with a new `markdown`, remove the `html` field first. Webex writes this field, and a request with `markdown` must not contain it.

> **Exam trap.** "Give the bot more scopes, so that it reads the whole space." The limit isn't a scope: it belongs to the bot itself. If a program must read everything that a user sees, use an **integration** with `spark:messages_read`, and the consent of this user.

<!-- section: schedule-meeting | objectives: 7.3.2 -->
## Schedule a meeting

The scopes of this API have their own prefix:

| Scope | Allows |
| --- | --- |
| `meeting:schedules_read`, `meeting:schedules_write` | The meetings of the user |
| `meeting:admin_schedule_read`, `meeting:admin_schedule_write` | The meetings of other hosts, for an administrator |
| `meeting:participants_read`, `meeting:recordings_read` | What happened, after the meeting |
| `spark:all` | Also necessary to create a meeting *for a space*, with `roomId` |

Three fields are required: `title`, `start` and `end`.

```json
{
  "title": "Weekly review - The Lighthouse",
  "start": "2027-02-01T10:00:00",
  "end": "2027-02-01T10:30:00",
  "timezone": "Europe/Lisbon",
  "recurrence": "FREQ=WEEKLY;INTERVAL=1;COUNT=6",
  "invitees": [{ "email": "ines@example.com", "coHost": true }],
  "sendEmail": true
}
```

Send it with `POST /meetings` and the scope `meeting:schedules_write`.

| Field | What you must know |
| --- | --- |
| `start`, `end` | ISO 8601 format. The end comes after the start |
| `timezone` | Time zone name, such as `Europe/Lisbon`. Without it, a time without an offset is read as UTC |
| `recurrence` | Rule of repetition. Without it, one meeting only. Here: every week (`INTERVAL=1`), six times (`COUNT=6`). `INTERVAL=2` means every second week |
| `siteUrl` | The site. Without it, the preferred site of the user |
| `hostEmail` | Schedules for another host. Only with administrator scopes |
| `password` | Generated by Webex if you don't give it |
| `unlockedMeetingJoinSecurity` | What happens to people without an invitation: direct entry, lobby or refusal (chapter 62) |
| `enabledAutoRecordMeeting` | Starts the recording automatically |
| `sendEmail` | `true` by default: a test really sends invitations. The value applies to all the invitees |

The second accident was the time zone. The tool wrote `10:00` for Lisbon and omitted `timezone`. In winter, nobody noticed. In summer, the meeting opened one hour late. Always write the zone.

To invite somebody later, use `POST /meetingInvitees`, with `meetingId` and `email`. The request has its own `sendEmail`. So if only a few people must receive no email, leave them out of the creation, then add them here with `false`.

To meet *now* with the members of a space, send `adhoc` with `true` and the `roomId`. Webex creates an instant meeting for this space. It sends no email, and you can't change it later with the API. Create a new one each time: don't store its number, because the meeting can become inactive.

For every meeting with a `roomId`, the account that calls the API must be a **member of the space**. Administrator scopes don't replace this, and `hostEmail` is ignored.

> **Exam trap.** The service of an administrator creates meetings, and they all appear under the administrator's name. The request has no `hostEmail`. With `hostEmail` and the scope `meeting:admin_schedule_write`, each meeting belongs to its real host, on a site that this administrator manages.

<!-- section: meeting-types | objectives: 7.3.2 -->
## Series, occurrence, instance

This is the most tested idea of the Meetings API. The word "meeting" designates three objects, and each one has its own identifier.

| `meetingType` | Is | Example |
| --- | --- | --- |
| `meetingSeries` | The container, with its rule. A single meeting is also a series, with one occurrence | "The weekly review" |
| `scheduledMeeting` | One planned occurrence | "The review of 15 February" |
| `meeting` | What really takes place, or took place | "The review of 15 February, opened at 10:02" |

`GET /meetings` returns **series** if you don't say anything. The report of Harrow Film Labs searched for past meetings without the type. The correct request is:

```text
GET https://webexapis.com/v1/meetings?meetingType=meeting&state=ended&from=2027-02-01T00:00:00Z&to=2027-03-01T00:00:00Z
Authorization: Bearer <token>
```

Give `from` and `to`. Without them, the search covers only a short recent period.

For series and scheduled meetings, an administrator who omits `hostEmail` receives only those that the administrator hosts or is invited to. To see those of another host, add `hostEmail`, with the scope `meeting:admin_schedule_read`. Past and current meetings are different: with this scope and `meetingType=meeting`, a full administrator can list the instances of the whole organization.

<!-- section: change-meeting | objectives: 7.3.2 -->
## Change or cancel

| Goal | Identifier to use |
| --- | --- |
| Move only the review of 15 February | The one of the *scheduled meeting* |
| Change every review | The one of the *series* |
| Change a meeting that is over | Impossible: it is history |

`PATCH /meetings/{meetingId}` sends only the fields that change. It is the recommended method, and `PUT` will be deprecated. Compare it with people, where `PUT` wants everything (chapter 72).

Be careful with a series that has exceptions. If you change its start, its end or its rule, the exceptions, for example an occurrence that you had moved, are cancelled.

`DELETE /meetings/{meetingId}` follows the same logic: an occurrence disappears alone, and a series disappears entirely. It can't be recovered.

If a host leaves the company, an administrator gives the meetings to another host with `POST /meetings/reassignHost`. It accepts only identifiers of *series*, and the new host must be able to host meetings on this site.

A meeting that comes from a user's calendar, through a calendar connector (chapter 13), can't be changed by this API. Change it in the calendar.

> **Exam trap.** "Cancel next Monday's review." The script deletes the identifier that `POST /meetings` returned. This is the series, so all the reviews disappear. Find the occurrence first, with `meetingType=scheduledMeeting`.

<!-- section: after-meeting | objectives: 7.3.2 -->
## After the meeting: who came, and the recording

| Question | Request | Who can ask |
| --- | --- | --- |
| Who took part? | `GET /meetingParticipants?meetingId=…` | The host, or an administrator with `meeting:admin_participants_read` |
| Where is the recording? | `GET /recordings?meetingId=…` | A user, for recordings that this user hosted or received |

Use the identifier of the **instance**. With the identifier of a series, the list of participants shows only the last instance, and the answer looks correct although it concerns another day. If you have only the series, add `meetingStartTimeFrom` and `meetingStartTimeTo` around the date.

`GET /recordings` still works in December 2026, but it will be deprecated. Webex recommends **Query Recordings** instead.

A list of recordings that is empty just after the meeting doesn't prove a failure. A webhook on `recordings` tells you when one is ready.

<!-- section: key-points -->
## Key points

- A space is a `room`. To act in it, or to create a meeting for it, the identity must be a member.
- The creator of a room is a member automatically. `409` on a membership: the person is already there.
- A message has one destination. The mention goes in the Markdown.
- The answer to a card comes through `attachmentActions`, not `messages`.
- In a group space, a bot lists only its mentions, with `mentionedPeople=me`.
- A meeting needs `title`, `start` and `end`. Write `timezone`. Use `hostEmail` with administrator scopes.
- Series, scheduled meeting, instance: `GET /meetings` returns series by default. The past is `meetingType=meeting` with `state=ended`.
- The identifier of a series changes or deletes everything. That of an occurrence concerns one day.
- Prefer `PATCH` for a meeting. Participants and recordings: use the instance.
