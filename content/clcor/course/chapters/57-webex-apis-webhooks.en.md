A hospital wants three small automations. A robot must post an alert in a space. A script must check every night the calling permissions of forty locations. An application must react when a recording is ready. All three use the Webex APIs, but not the same identity, nor the same direction of traffic. This chapter explains the type of these APIs, the four ways to authenticate, what the APIs can do, and the **webhooks**, which let Webex call your application. Everything here is cloud: the APIs of Unified CM (AXL, UDS) are in chapter 37, and SCIM in chapter 58. The general rules of REST come from the CCNA Automation level.

<!-- section: api-type | objectives: 5.7.1 -->
## One type: REST over HTTPS

The Webex APIs are **REST** APIs. An application sends an HTTPS request to `https://webexapis.com/v1`, followed by the name of a resource. Data is exchanged in JSON.

| Method | Effect | Example |
| --- | --- | --- |
| `GET` | Read | `GET /people/me` |
| `POST` | Create, or start an action | `POST /messages` |
| `PUT` | Change | `PUT /telephony/config/locations/{locationId}/outgoingPermission` |
| `DELETE` | Delete | `DELETE /webhooks/{webhookId}` |

Compare with the on-premises world:

| | Webex APIs | AXL of Unified CM |
| --- | --- | --- |
| Style and format | REST, JSON | SOAP, XML |
| Address | One for all customers, on the internet | The company's own server |
| Proof of identity | OAuth token in the `Authorization: Bearer` header | User name and password of an application user (Basic) |
| What limits the caller | **Scopes** of the token, and rights of the identity | Roles of the application user |

A long list arrives in pages: the `Link` header with `rel="next"` gives the address of the next page. Follow it until it disappears, even if a page is empty. A script that sends too many requests receives `429 Too Many Requests`, with a `Retry-After` header: wait for that number of seconds.

The detailed call records are an exception: they have their own host, with one address for each region. A request to the wrong region receives `451`, and the answer names the right address.

> **Exam trap.** A script finds only the first users of a large company, without any error. Before you change its permissions, check that it follows the `Link` header: it probably reads one page only.

<!-- section: identities | objectives: 5.7.2 -->
## Authentication: who is calling?

Every request carries an access token. The important question is **whose** token.

| Identity | Acts as | How the token is obtained | Use |
| --- | --- | --- | --- |
| **Personal access token** | You | Copied from the developer portal | Tests only: it expires 12 hours after you sign in |
| **Bot** | The bot, a member of its own, with a badge | Shown once, when the bot is created | Alerts, commands in a space |
| **Integration** | A user who gave consent | OAuth 2.0, after the user signs in and approves | An application that works for each user |
| **Service app** | A machine account in the organization | After a **full administrator** authorizes it in Control Hub | Automation for the whole organization, without a user |

Two limits decide many questions.

- In a group space, a **bot** reads only the messages that mention it. In a direct space, it reads everything that the user writes to it. It never acts in the name of a user.
- An **integration** depends on the person who authorized it. If this person leaves the company or changes password, the integration may stop. A **service app** doesn't have this weakness.

| Requirement | Choice |
| --- | --- |
| Post a message when a server fails | Bot |
| Schedule a meeting in the name of the connected user | Integration |
| Check the locations every night, for years | Service app |
| Try one request this afternoon | Personal access token |

> **Exam trap.** A script worked on Tuesday and receives `401` on Wednesday, without any change. It uses a personal token. Copying a new one repairs it for one day: use a service app, a bot or an integration.

<!-- section: oauth | objectives: 5.7.2 -->
## Scopes and the OAuth exchange

A **scope** is a permission written in the token, such as `spark:messages_read`. A scope with `spark-admin:` concerns the administration, and one with `spark-compliance:` belongs to a compliance officer (chapter 56). `spark:all` covers the user's own account, not the `spark-admin` rights. Ask only for the scopes that the application needs.

A scope doesn't make anyone an administrator. The result is the part that the token **and** the person both allow: a user without an administrator role who approves `spark-admin:telephony_config_write` still can't change the telephony settings.

An integration follows these steps:

1. The application sends the user to Webex, with its client ID, the scopes, its redirect address and a random `state` value.
2. The user signs in on a Webex page. The application never sees the password.
3. The user approves the scopes.
4. Webex sends the browser back to the redirect address, with a **code** that can be used once.
5. The application checks `state`. Then its server exchanges the code and its client secret for an **access token** and a **refresh token**.
6. Before the access token expires, the refresh token gives a new one, without the user.

The redirect address must be exactly one of those registered. The client secret stays on the server, never in the code of a page or of a mobile application. When you generate a new secret, the previous one still works, so that you can replace it without a stop. If the newest secret has leaked, generate twice: the second time makes it invalid.

For a service app, the developer chooses the scopes and requests the authorization. A full administrator reads the list and authorizes the app in Control Hub. For a `spark-compliance:` scope, this person must also be a compliance officer. The developer can then obtain an access and a refresh token for that organization: one pair for each customer. In the notification of the authorization, the customer is in `data.authorizerOrgId`; the first `orgId` is the owner of the webhook. If the administrator removes the authorization, the machine account is deleted and the tokens stop working.

> **Exam trap.** The developer adds a scope to a service app. Requests that need it still fail, although the token is refreshed. A refreshed token keeps the scopes approved at the beginning. The administrator must authorize the app again, and the developer must obtain new tokens. Any change of the app, even of its description, can block a new pair of tokens until this new authorization.

<!-- section: capabilities | objectives: 5.7.3 -->
## What the APIs can do

| Family | Examples | Typical identity |
| --- | --- | --- |
| Messaging | Create spaces, add members, send messages, files and cards | Bot or integration |
| Meetings | Create meetings, invite people, list recordings and participants | Integration |
| Calling, configuration | Locations, numbers, permissions, call queues, trunks | Administrator's integration or service app |
| Calling, control | Dial, answer, hold, transfer a call of a Webex Calling user | Integration of this user |
| Administration | People, licenses, roles, devices, audit events | Administrator's integration or service app |
| Compliance | Events of the organization, for archiving and data loss prevention | Compliance officer |

The support of each kind of identity depends on the operation: check its reference page. For example, the ordinary **call control** API doesn't accept service apps, which use another API, Call Controls Members. Call control is made for Webex Calling users, not for users hosted on Unified CM. It is **third-party** control: the application gives orders, and the voice still flows through the user's phone or app. **Dial** first makes the user's devices ring, then calls the destination when the user answers.

The nightly check of the hospital reads the permissions of a location (chapter 54). An extract of the answer:

```json
{
  "callingPermissions": [
    { "callType": "NATIONAL", "action": "ALLOW", "transferEnabled": true },
    { "callType": "INTERNATIONAL", "action": "AUTH_CODE", "transferEnabled": true },
    { "callType": "PREMIUM_SERVICES_I", "action": "BLOCK", "transferEnabled": false }
  ]
}
```

The second line deserves an alert: calls abroad require a code, but a line may be forwarded abroad. Reading needs the scope `spark-admin:telephony_config_read`. Correcting needs `spark-admin:telephony_config_write`.

If users are synchronized by Directory Connector (chapter 58), the People API can't create them, delete them or change their synchronized attributes. Active Directory remains the source. When a script creates a person with calling data, a `400` can arrive although the person was created: check before you send the request again.

<!-- section: webhooks | objectives: 5.7.3, 5.7.1 -->
## Webhooks: Webex calls your application

Asking "is the recording ready?" every minute wastes requests. With a **webhook**, the application registers an address once, and Webex sends it an HTTPS `POST` when the event happens.

```json
{
  "name": "Recording ready",
  "targetUrl": "https://hooks.example.com/webex",
  "resource": "recordings",
  "event": "created",
  "ownedBy": "org",
  "secret": "a-long-random-value"
}
```

| Resource | Events | What it reports |
| --- | --- | --- |
| `messages` | `created`, `deleted` | A message in a space of the identity |
| `memberships` | `created`, `updated`, `deleted` | Someone joins or leaves a space |
| `meetings` | `created`, `updated`, `deleted`, `started`, `ended` | The life of a meeting |
| `recordings` | `created`, `updated`, `deleted` | A recording is available. `deleted` reports a permanent deletion, not a move to the trash |
| `telephony_calls` | `created`, `updated`, `deleted` | A call starts, changes, ends: Webex Calling users only |
| `serviceApp` | `authorized`, `deauthorized` | The decision of an administrator |

`filter` narrows the events, for example to one space (`roomId`) or to one meeting host (`hostEmail`, only with `ownedBy` set to `org`). `ownedBy` with the value `org` asks for the events of the organization, and needs an administrator or compliance officer with the right scopes. Without it, the webhook reports only what its creator can see. An update can't change `ownedBy`, the resource or the filter: create another webhook. A webhook announces only new events. To read past ones, use the Events API.

The creator of a webhook also needs the scope that **reads** the resource: `spark:messages_read` for messages.

> **Exam trap.** The notification of a message doesn't contain its text. Content is encrypted, and Webex doesn't put it in a webhook. The application takes the identifier in `data.id` and asks for `GET /messages/{id}` with its own token.

<!-- section: receive | objectives: 5.7.3, 5.7.2 -->
## Receiving events safely

The address is public, so anybody can send a false event. The `secret` solves this. It never travels in the notification: Webex uses it to sign the body. The signature is in `X-Spark-Signature` (HMAC-SHA1) or, for the resources that support it, in `X-Webex-Signature` (HMAC-SHA256 and SHA512). The application computes the same signature on the body **as received**, before reading the JSON, and compares.

```python
import hashlib
import hmac

def is_genuine(raw_body: bytes, header: str, secret: bytes) -> bool:
    expected = hmac.new(secret, raw_body, hashlib.sha1).hexdigest()
    return hmac.compare_digest(expected, header)
```

The bearer token of the application has no role here: it proves the application to Webex, and the signature proves Webex to the application.

| Symptom | Cause to check |
| --- | --- |
| No event at all | The address isn't reachable from the internet, or the filter is wrong. Some events of call queues and agents also need an **interest registration**, which expires |
| Events stopped after a failure of the server | Webex disabled the webhook. Repair the server, then update the webhook (`name`, `targetUrl` and `status` with the value `active`): it doesn't restart alone |
| Events stopped after an employee left | The webhook was created by this user. Webex disables it, even with `ownedBy` set to `org` |
| Every signature is refused | Secret of another webhook, or JSON rewritten before the calculation |
| The bot misses messages in a group space | They don't mention the bot |
| The same action happens twice | An event can be sent more than once: make the action safe to repeat. The first `id` identifies the webhook, not the event |
| `404` just after an event of a meeting | The data isn't ready yet: try again later |

The expiry of the token that created a webhook doesn't stop the notifications. It does stop the requests that the application sends next.

**Case.** The recording application of the hospital works for two months, then nothing arrives. The token is valid, and `GET /webhooks` answers `200`. The webhook has the status `inactive`: the server was unreachable for a weekend. It works again, but nobody reactivated the webhook. An update with the status `active` solves it. The application then lists the recordings of the last days, to find those that it missed.

<!-- section: key-points -->
## Key points

- Webex APIs: REST, JSON, `https://webexapis.com/v1`, bearer token. AXL is SOAP.
- Personal token for tests, bot for itself, integration for a user, service app for the organization.
- Rights = scopes of the token and rights of the person. New scopes need a new authorization.
- `429` with `Retry-After`; `Link` with `rel="next"` for the next page.
- A webhook is a `POST` from Webex to your public HTTPS address. Message text isn't in it.
- Verify the signature on the raw body, with the secret of that webhook.
- A disabled webhook stays disabled until you reactivate it.
