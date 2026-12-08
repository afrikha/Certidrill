Cisco collaboration offers three families of APIs: the Webex cloud REST API (messaging, meetings, calling, administration), the APIs of Webex devices (RoomOS video endpoints, reached through the cloud or locally), and the interfaces of Cisco Unified Communications Manager (Unified CM) on premises, chiefly AXL and UDS. The exam asks which API fits a requirement, which token to use, and how to manage spaces, members and messages with the Webex REST API.

<!-- section: collaboration-apis | objectives: 3.4.1 -->
## Which collaboration API for which job

| API | Platform | Style and transport | Used for |
| --- | --- | --- | --- |
| Webex REST API | Webex cloud | REST, JSON, `https://webexapis.com/v1` | Spaces, members, messages, teams, people, meetings, calling, webhooks, administration |
| Cloud xAPI and Device Configurations | Webex devices registered to the cloud | REST through `webexapis.com` | Run commands, read status and change settings of a device by `deviceId` |
| Local xAPI | Webex devices (RoomOS) | SSH, HTTP/HTTPS (XML), WebSocket (JSON-RPC), serial | Integrations on the local network, control panels, third-party systems |
| Macros and UI extensions | Webex devices | JavaScript running on the device | Custom behaviour and buttons on the device itself |
| AXL (Administrative XML) | Unified CM | SOAP over HTTPS, XML | Provisioning: add, get, list, update, remove phones, users, lines, route patterns |
| UDS (User Data Services) | Unified CM | REST over HTTPS (port 8443), XML | Read a user's own data (devices, speed dials, subscribed services) and change that user's own settings |
| Serviceability APIs | Unified CM | SOAP | Real-time device registration status, performance counters, call detail records |
| JTAPI / TAPI (CTI) | Unified CM | Java or Windows libraries | Call control and monitoring from applications |

| Requirement | Answer |
| --- | --- |
| A monitoring script must post an alert in a team space | Webex Messages API, with a bot token |
| Create 300 IP phones and their lines in the on-premises call control | AXL |
| A self-service portal lets each user change their own speed dials | UDS |
| Mute the microphones of every room device in a building from a cloud script | Cloud xAPI (`xapi/command`) |
| A touch panel button on a room device must open the blinds | Macro or UI extension on the device (local xAPI) |

> **Exam trap.** AXL is SOAP and XML, not REST, even though both AXL and UDS run on the same Unified CM over HTTPS. UDS is REST but limited to user-facing data: provisioning other users' devices is an AXL job.

<!-- section: webex-tokens | objectives: 3.4.1, 3.9.2 -->
## Webex REST API: tokens and conventions

Every request carries `Authorization: Bearer <access token>`. The kind of token decides who the script is:

| Token | Obtained from | Acts as | Lifetime and use |
| --- | --- | --- | --- |
| Personal access token | Developer portal, after signing in | You | Expires 12 hours after sign-in to the portal; tests only, not production |
| Bot token | Create a bot in My Webex Apps; shown once, can be regenerated | The bot, a separate identity | For notifiers and chatbots; in group spaces the bot only sees messages that @mention it |
| Integration (OAuth 2.0) | Authorization code grant after the user consents | The user who authorized it | For apps acting on behalf of users, limited to the requested scopes (`spark:messages_write`, `spark:rooms_read`, `spark:memberships_write`…) |

Conventions shared by every resource:

- **Lists** return `{"items": [...]}`; the `max` parameter sets the page size, and the `Link` header (`rel="next"`) points to the next page. Keep following `next` until it disappears.
- **Rate limits** return `429 Too Many Requests` with a `Retry-After` header in seconds.
- **Status codes**: `200` for reads, and for the creations (`POST`) and updates (`PUT`) of rooms, memberships and messages (check each operation's reference rather than assume `201`); `204` for deletions; `400` invalid request; `401` missing or bad token; `403` refused; `404` unknown resource; `409` conflict (for example adding a person who is already a member); `423` file still being scanned.
- **Vocabulary**: a *space* in the Webex app is a **room** in the API. Rooms are `direct` (1:1) or `group`. A team groups several rooms.

> **Exam trap.** A personal access token that worked yesterday returns `401` today: it expired after 12 hours. A production integration uses a bot token or OAuth, never a personal token copied from the portal.

<!-- section: webex-spaces-messages | objectives: 3.9.2 -->
## Managing spaces, participants and messages

| Goal | Request | Required fields and notes |
| --- | --- | --- |
| Create a space | `POST /rooms` | `title` (required); optional `teamId` (creates a team space, which cannot be moved out of the team later), `isLocked` (moderated: the creator becomes a moderator), `isAnnouncementOnly` (only moderators post; possible only in a locked space). The caller becomes a member automatically |
| List my spaces | `GET /rooms` | Filters `type=direct` or `group`, `teamId`; `sortBy=id`, `lastactivity` or `created`; `max` default 100 |
| Rename a space | `PUT /rooms/{roomId}` | `title` |
| Delete a space | `DELETE /rooms/{roomId}` | `204`; a non-moderator who deletes a space only leaves it |
| Add a participant | `POST /memberships` | `roomId` (required) and `personEmail` or `personId`; optional `isModerator` |
| List participants | `GET /memberships?roomId=...` | `max` default 100 |
| Make someone moderator | `PUT /memberships/{membershipId}` | `isModerator: true` |
| Remove a participant | `DELETE /memberships/{membershipId}` | The membership ID, not the person ID |
| Post a message | `POST /messages` | `roomId`, or `toPersonEmail`/`toPersonId` for a 1:1 message; `text` and/or `markdown` (at most 7,439 bytes); `files` (one file); `attachments` (adaptive cards) |
| Read messages | `GET /messages?roomId=...` | `roomId` required; `max` default 50; `before`, `beforeMessage`; bots must add `mentionedPeople=me` in group spaces |
| Edit a message | `PUT /messages/{messageId}` | `roomId` and `text` or `markdown` required; only your own messages, at most 10 edits per message; a message with files or attachments cannot be edited (`400`) |
| Delete a message | `DELETE /messages/{messageId}` | `204` |

A script that creates a space, invites two people and posts a Markdown message:

```python
import os
import requests

BASE = "https://webexapis.com/v1"
HEADERS = {"Authorization": f"Bearer {os.environ['WEBEX_BOT_TOKEN']}",
           "Content-Type": "application/json"}

room = requests.post(f"{BASE}/rooms", headers=HEADERS,
                     json={"title": "Change 4211 - core upgrade"}).json()

for email in ["alice@example.com", "bob@example.com"]:
    r = requests.post(f"{BASE}/memberships", headers=HEADERS,
                      json={"roomId": room["id"], "personEmail": email})
    if r.status_code == 409:
        print(email, "is already a member")

msg = requests.post(f"{BASE}/messages", headers=HEADERS,
                    json={"roomId": room["id"],
                          "markdown": "**Maintenance** starts at 22:00 UTC"}).json()
print(msg["id"], msg["roomType"])
```

Listing the members of a space and removing one:

```python
r = requests.get(f"{BASE}/memberships", headers=HEADERS,
                 params={"roomId": room["id"], "max": 100})
for m in r.json()["items"]:
    if m["personEmail"] == "bob@example.com":
        requests.delete(f"{BASE}/memberships/{m['id']}", headers=HEADERS)  # 204
```

A direct message needs no room: `{"toPersonEmail": "alice@example.com", "text": "Done"}` posts into the 1:1 space with Alice. Files are posted either as a public URL in `files` (JSON body) or as a local file in a `multipart/form-data` request. To react to new messages instead of polling, a bot registers a webhook: `POST /webhooks` with `name`, `targetUrl`, `resource` (`messages`, `memberships`, `rooms`, `attachmentActions`…) and `event` (`created`, `updated`, `deleted`…).

Editing a message often starts with `GET /messages/{messageId}`, then changes `text` or `markdown` in the returned object and sends it back with `PUT`. For a message that was posted with Markdown, the object returned by `GET` also holds the rendered `html` attribute: the Webex reference says to delete `html` before the `PUT`, or simply to send only `roomId` and the new `markdown`.

> **Exam trap.** `GET /messages` without `roomId` fails: the parameter is required. A bot that lists the messages of a group space without `mentionedPeople=me` gets nothing useful, because it can only read messages that mention it. And deleting a participant uses `DELETE /memberships/{membershipId}`, never the person's ID or email.

<!-- section: webex-devices | objectives: 3.4.1 -->
## Webex devices: xAPI, configurations and macros

RoomOS devices (Room, Desk and Board series) expose one API, the **xAPI**, in terminal notation:

| Group | Example | Meaning |
| --- | --- | --- |
| `xConfiguration` | `xConfiguration Audio DefaultVolume: 10` | Persistent settings |
| `xCommand` | `xCommand Audio Volume Increase Steps: 5` | Actions (dial, mute, start a presentation) |
| `xStatus` | `xStatus Audio Volume` | Read-only state |
| `xEvent` | Call disconnected, button pressed | Notifications to which a client subscribes |

**Through the cloud.** List devices with `GET /v1/devices` and keep those whose `permissions` contain `xapi`. Then:

- `GET https://webexapis.com/v1/xapi/status?deviceId=...&name=Audio.Microphones.Mute` reads a status (scope `spark:xapi_statuses`);
- `POST https://webexapis.com/v1/xapi/command/Presentation.Start` with `{"deviceId": "...", "arguments": {"ConnectorId": [2, 3], "SendingMode": "LocalRemote"}}` runs a command (scope `spark:xapi_commands`);
- `PATCH /v1/deviceConfigurations?deviceId=...` changes settings with JSON Patch (`Content-Type: application/json-patch+json`, operations `replace` and `remove`).

Access is granted per **workspace** in Control Hub, so a bot or user gets the same rights on every device of a workspace. The terminal path becomes dot-separated in the URL: `xStatus Audio Microphones Mute` is `name=Audio.Microphones.Mute`.

**Locally**, a client authenticates as a local user of the device over SSH (enabled by default), HTTP/HTTPS (HTTPS enabled by default, XML payloads), WebSocket (JSON-RPC messages) or a serial cable. **Macros** are JavaScript programs that run on the device and use the same xAPI, with **UI extensions** adding buttons and panels on the touch controller.

<!-- section: unified-cm-apis | objectives: 3.4.1 -->
## Unified CM: AXL and UDS

**AXL** is the provisioning API of Unified CM. A client sends SOAP envelopes over HTTPS to the AXL web service, with HTTP Basic authentication and a `SOAPAction` header that names the schema version (`CUCM:DB ver=15.0`). Operations follow a verb-object pattern: `addPhone`, `getPhone`, `listPhone`, `updatePhone`, `removePhone`, `getUser`, `getCCMVersion`. The WSDL and schema come from the AXL toolkit downloaded from the Unified CM administration pages.

```text
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:ns="http://www.cisco.com/AXL/API/15.0">
  <soapenv:Body>
    <ns:getPhone>
      <name>SEP001122334455</name>
    </ns:getPhone>
  </soapenv:Body>
</soapenv:Envelope>
```

Prerequisites: activate the **Cisco AXL Web Service** (Serviceability, Tools > Service Activation), and use a dedicated application user in a group with the **Standard AXL API Access** role (read/write), or **Standard AXL API Users** plus **Standard AXL Read Only API Access** for read-only. Because AXL writes to the configuration database, a wrong call changes production.

**UDS** is a REST API returning XML, for example `GET https://cucm.example.com:8443/cucm-uds/user/{userId}`. It reads users' devices, speed dials and services, and lets an authenticated user change only their own settings.

> **Exam tip.** SOAP, WSDL, provisioning, "add 300 phones": AXL. REST, one user's own data, self-service: UDS. Cloud spaces, messages and bots: Webex REST API. Commands to a room device: xAPI.

<!-- section: key-points -->
## Key points

- Webex REST API: `https://webexapis.com/v1`, `Authorization: Bearer`; personal tokens expire after 12 hours, bots see only messages that mention them in group spaces, integrations use OAuth 2.0 scopes.
- Rooms are spaces: `POST /rooms` (`title`), `POST /memberships` (`roomId` + `personEmail`/`personId`, `isModerator`), `POST /messages` (`roomId` or `toPersonEmail`, `text`/`markdown` up to 7,439 bytes, one file).
- `GET /messages` requires `roomId`; lists return `items`, page with `max` and the `Link` header; `429` comes with `Retry-After`; deletions return `204`, a duplicate membership `409`.
- Webex devices: xAPI groups xConfiguration, xCommand, xStatus, xEvent; cloud calls `xapi/status` (GET) and `xapi/command/<Path>` (POST) with a `deviceId`; local access over SSH, HTTPS, WebSocket or serial; macros in JavaScript.
- Unified CM: AXL = SOAP provisioning (service activation + Standard AXL API Access role); UDS = REST user data on port 8443; serviceability and CTI APIs for monitoring and call control.
