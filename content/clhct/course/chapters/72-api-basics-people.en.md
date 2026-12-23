Alder Bay Water hires sixty people for the summer. The human resources tool must create their Webex accounts, give a phone number to some of them, and correct the names that arrive badly spelled. The first version of the script stops after one page, tries to create one person twice, and removes the licences of a manager. Each accident has a simple cause. This chapter gives the rules that every Webex API shares: token, scope, pages, status codes. Then it applies them to the **People API**.

<!-- section: request-parts | objectives: 7.3.4 -->
## Build a request in five parts

A Webex request always has the same parts. Learn to check them in this order.

| Part | Question | Example |
| --- | --- | --- |
| **Method** | Read, create, change or delete? | `GET`, `POST`, `PUT` or `PATCH`, `DELETE` |
| **Path** | Which resource, and which one of them? | `/people/{personId}` |
| **Query** | Which filter or option? | `?email=ines@example.com` |
| **Headers** | Who calls, and in which format? | `Authorization: Bearer <token>` |
| **Body** | Which values, for a creation or a change? | JSON |

The base address is `https://webexapis.com/v1`. A request with a JSON body also carries `Content-Type: application/json`.

```bash
curl "https://webexapis.com/v1/people/me" \
  -H "Authorization: Bearer <token>"
```

This small request is an excellent first test. `GET /people/me` answers a question that solves many problems: **whose token is this?** If the answer shows a bot when you expected an administrator, stop searching for an error in the body.

An identifier in the *path* designates one object. A filter in the *query* searches in a list. So `GET /people/{personId}` returns one person, and `GET /people?email=…` returns a list in `items`, even when it contains one person, or none. A list with zero item isn't an error: the status is still `200`.

<!-- section: choose-token | objectives: 7.3.4 -->
## Choose the token

CLCOR describes the four identities. For the exam, choose from the sentence of the requirement.

| The requirement says… | Token | Limit to remember |
| --- | --- | --- |
| "try", "test this afternoon" | **Personal access token** | Your own rights, a few hours. Never in production |
| "post an alert", "answer in a space" | **Bot** | A member of its own. In a group space, it sees only the messages that mention it |
| "in the name of the user who signs in" | **Integration** | It follows this user: rights, departure, consent |
| "every night, for the organization, without a user" | **Service app** | A full administrator authorizes it. Not every operation accepts it |

A bot isn't an administrator. It can't create the sixty accounts of Alder Bay Water. The good answer is a service app, or an integration that an administrator authorizes.

> **Exam trap.** "The integration of an administrator works, then stops after this person leaves the company." The scopes are correct. The token depended on one person. A service app doesn't have this weakness.

<!-- section: scopes-roles | objectives: 7.3.4 -->
## Scope and role: two locks

A **scope** says what the *token* may do. A **role** says what the *person* may do. A request passes only if both locks open.

| Prefix of the scope | Concerns | Also necessary |
| --- | --- | --- |
| `spark:` | What the user can see and do | Only the ordinary rights of this user |
| `spark-admin:` | The organization | An administrator role |
| `spark-compliance:` | Content of the organization, for control | The compliance officer role |
| `meeting:` | Meetings (chapter 73) | Administrator role for the `meeting:admin_…` scopes |

For the People API:

| Action | Scopes |
| --- | --- |
| Search and read people | `spark:people_read` |
| List everybody in the organization | `spark-admin:people_read` |
| Create, change, delete | `spark-admin:people_write` **and** `spark-admin:people_read` |

Three wrong ideas come back in the answers:

- "A `spark-admin` scope makes the user an administrator." No. It lets the token use rights that the person *already* has.
- "`spark:all` contains everything." No. It contains no administration right.
- "A refreshed token receives the new scopes." No. It keeps those of the consent. Ask for a new consent.

> **Exam trap.** A user without any role accepts `spark-admin:people_write`, and the creation is refused. Adding scopes doesn't help. The person who authorizes must be an administrator.

<!-- section: paging | objectives: 7.3.4 -->
## Read all the pages

A long list arrives in pages. The body contains only the first items. The address of the next page is in a **header**:

```text
GET /v1/people?displayName=Mar&max=50 HTTP/1.1
Host: webexapis.com
Authorization: Bearer <token>

HTTP/1.1 200 OK
Link: <https://webexapis.com/v1/people?displayName=Mar&max=50&after=…>; rel="next"
```

The rule is short: **while there is a `rel="next"`, call this address as it is, with the same token.** Don't build the address yourself, and don't count on the links `first` or `prev`. Only `next` is guaranteed.

Two details cause errors:

- A page can be **empty** and still have a `next` link, because some items were filtered after the page was prepared. An empty `items` isn't the end. The end is the absence of `next`.
- `max` is the size of a page, not the size of the result. A value above the limit of the operation isn't refused. You receive smaller pages than you asked for.

> **Exam trap.** The report shows exactly the same number of users every night, although the company grows, and every status is `200`. It isn't a question of scope. The script reads only the first page.

<!-- section: status-codes | objectives: 7.3.4 -->
## Let the status code speak

| Code | Meaning | First action |
| --- | --- | --- |
| `200`, `201`, `204` | Success. `204` has no body | Don't try to read JSON after a `204` |
| `400` | Bad request | Read the message in the body: a field is missing or invalid |
| `401` | Credentials missing or incorrect | Look at the token: expired, truncated, `Bearer` forgotten |
| `403` | Understood, but refused | Look at the rights: role, scope, policy |
| `404` | Address or object not found | Look at the path and the identifier |
| `409` | Conflict with the current state | The object already exists: read it |
| `429` | Too many requests | Wait for the number of seconds in `Retry-After` |
| `500`, `502`, `503` | Problem on the Webex side | Try again later. The request may be correct |

The families help: `4xx` means that *you* must change something, and `5xx` that you may try again. The exception is `429`: the request is good, but it came too fast.

```text
HTTP/1.1 429 Too Many Requests
Retry-After: 12
```

Wait twelve seconds, then send the same request. A second script with the same user doesn't help, because the limits are shared for this user. For a big job, use a dedicated account.

> **Exam trap.** `401` and `403` don't ask for the same repair. With `401`, renew the token. With `403`, a new token of the same person, with the same scopes, gives the same answer.

<!-- section: people-read | objectives: 7.3.4 -->
## Search and read people

`GET /people` accepts, among others, these filters:

| Filter | Effect |
| --- | --- |
| `email` | One address, in your organization |
| `displayName` | Names that **start with** this text |
| `id` | Several identifiers, separated by commas |
| `locationId` | People of a location |
| `callingData=true` | Adds the Webex Calling details for an administrator |

A normal user must give `email` or `displayName`. An administrator can omit both and list everybody.

An administrator also sees more fields, such as `licenses` and `roles`. They appear when you read **one** person with `GET /people/{personId}`, but not with `GET /people?id=…`. To check the licences of ten people, send ten requests. A safe change also begins with this request, not with the result of a search.

Don't use this API to follow presence. A script that asks the status of all users every minute quickly receives `429`.

<!-- section: people-create | objectives: 7.3.4 -->
## Create a person, with or without a number

The body needs `emails` and at least one name field. `emails` is a list, but only one address is used.

```text
POST https://webexapis.com/v1/people?callingData=true
Authorization: Bearer <token>
Content-Type: application/json
```

```json
{
  "emails": ["ines@example.com"],
  "displayName": "Ines Falk",
  "firstName": "Ines",
  "lastName": "Falk",
  "licenses": ["<callingLicenseId>"],
  "locationId": "<locationId>",
  "phoneNumbers": [{ "type": "work", "value": "+15550100" }],
  "extension": "2104"
}
```

For a **Webex Calling** user, one request must contain three things: a phone number **or** an extension, the `locationId`, and the calling licence. The licence and the location are written as identifiers. Read them first with `GET /licenses` and `GET /locations`.

After the answer, two checks:

- **Compare the licences.** If one of them can't be assigned, the operation continues with the others. A success status doesn't prove that the person has everything.
- **After an error, search before you repeat.** The API speaks to several services behind it. An invalid number can produce a `400` although the person *was created*. Send `GET /people?email=…`, then decide.

This second check was missing at Alder Bay Water. The first request had failed only in part, so the second one met an account that already existed.

<!-- section: people-update | objectives: 7.3.4 -->
## Change a person: PUT replaces everything

`PUT /people/{personId}` expects **all** the details of the person, not only the new value. The manager lost licences because the script sent a body with a corrected name and nothing else about them.

The safe method has three steps:

1. `GET /people/{personId}`, with `callingData=true` for a calling user.
2. Change one value in the object that you received.
3. `PUT` the whole object, with the unchanged values too.

| Detail | Consequence |
| --- | --- |
| `displayName` is required | A body with only `licenses` is refused |
| `callingData=true` | The calling licence must be in `licenses` |
| `extension` | Write it without the routing prefix of the location. The value `work_extension` seen in an answer contains the prefix |
| `locationId` | You set it with the calling licence. This request doesn't move an existing calling user |
| `nickName` | You can't write it: each update sets it to the first name |
| `loginEnabled` set to `false` | The person can't sign in, and the account remains |
| Error after a `PUT` | Some values may have changed: read again |

`DELETE /people/{personId}` deletes the account. The answer is `204`, without a body.

**Another way for licences.** `PATCH /licenses/users` adds or removes a licence for an existing user, and leaves the rest alone. You give the `email` or the `personId`, then each licence with the operation `add` or `remove`. A calling licence also needs a `phoneNumber`, or an `extension` with a `locationId`. The status `206` means that only a part of the licences was assigned: compare the list in the answer with your request.

**And synchronized accounts?** If a directory feeds Webex, the directory is the source. For example, the People API can't create or delete the users of Directory Connector (chapter 12). Correct the directory. For a new identity tool, the People page itself recommends the **SCIM 2.0** API to manage users, then `PATCH /licenses/users` to license the accounts that SCIM created.

> **Exam trap.** "Send a PUT with only the new title, because the other fields don't change." This is the behavior of a partial change. Here, a field that you forget is a field that you risk losing.

<!-- section: key-points -->
## Key points

- Five parts: method, path, query, headers, body. `GET /people/me` tells you whose token you hold.
- Test: personal token. Space: bot. Signed-in user: integration. Organization without a user: service app.
- The scope limits the token and the role limits the person. You need both. `spark:all` gives no administration right.
- Follow `rel="next"` until it disappears, even after an empty page.
- `401`: the token. `403`: the rights. `404`: the path or the identifier. `409`: it already exists. `429`: wait for `Retry-After`.
- Calling user: number or extension, location and calling licence in the same request.
- After an error of `POST` or `PUT`, read the person before you try again.
- `PUT` on a person replaces everything: `GET`, change, `PUT`.
- `PATCH /licenses/users` changes a licence without touching the rest. `206`: some licences are missing.
