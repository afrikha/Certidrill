When an API call fails, the status code is the first clue, and the exam expects you to know what each common code means, what in the request most likely caused it, and how to fix it using the API documentation. Most failures in practice are authentication mistakes, so this chapter also covers the three mechanisms the exam names: HTTP Basic authentication, custom tokens and API keys, with the bearer tokens that Cisco cloud APIs use.

<!-- section: status-codes | objectives: 2.4.1 -->
## HTTP status code classes and common codes

The first digit gives the class (RFC 9110):

| Class | Meaning | Who must act |
| --- | --- | --- |
| 1xx Informational | Interim response, the request continues | Nobody (rare in API work) |
| 2xx Successful | The request was received, understood and accepted | Nobody |
| 3xx Redirection | Further action is needed, usually another URL | The client follows `Location` |
| 4xx Client error | The request is wrong or not allowed | The client fixes the request |
| 5xx Server error | The server failed to fulfil a valid request | The server side; the client may retry later |

The codes to know by heart:

| Code | Reason phrase | Typical cause in API work |
| --- | --- | --- |
| `200` | OK | `GET` returned data; `PUT` or `POST` succeeded and returns a body |
| `201` | Created | `POST` created a resource; the body or `Location` gives it |
| `202` | Accepted | Accepted for asynchronous processing; check the task later |
| `204` | No Content | Success with no body (often `DELETE`); RFC 9110: a `204` cannot contain content |
| `301` / `302` | Moved Permanently / Found | Resource at another URL (`Location`), for example HTTP redirected to HTTPS |
| `304` | Not Modified | Cached copy still valid (conditional `GET` with `If-None-Match`); like `204`, it cannot contain content |
| `400` | Bad Request | Malformed syntax: invalid JSON, wrong parameter type, missing required field |
| `401` | Unauthorized | No credentials, wrong credentials, expired token |
| `403` | Forbidden | Authenticated, but not allowed to do this (role, scope, read-only account) |
| `404` | Not Found | Wrong path or version segment, or an ID that does not exist |
| `405` | Method Not Allowed | Method not supported on this resource; the `Allow` header lists the valid ones |
| `406` | Not Acceptable | The server cannot produce the format asked in `Accept` |
| `409` | Conflict | Conflicts with the current state: the name already exists, the resource is locked |
| `415` | Unsupported Media Type | The body format (`Content-Type`) is not accepted |
| `422` | Unprocessable Content | Syntax correct but the values are semantically invalid |
| `429` | Too Many Requests | Rate limit exceeded (RFC 6585); wait for `Retry-After` |
| `500` | Internal Server Error | Unexpected failure on the server |
| `502` | Bad Gateway | A proxy or gateway got an invalid response from the server behind it |
| `503` | Service Unavailable | Overloaded or in maintenance; may send `Retry-After` |
| `504` | Gateway Timeout | A proxy or gateway did not get a response in time |

> **Exam trap.** `401 Unauthorized` really means **unauthenticated**: the server does not know who you are (it sends `WWW-Authenticate`). `403 Forbidden` means it knows who you are and refuses: sending the same credentials again will not help; a different account, role or permission will.

> **Exam trap.** `400` is about the request syntax (the server could not parse it), `404` about the target (the URL names nothing), `415` about the body format, and `405` about the method. A typo in a JSON key name usually gives `400` or `422`; a typo in the path gives `404`.

<!-- section: troubleshoot-method | objectives: 2.5.1 -->
## Troubleshooting from the code, the request and the documentation

Work from the outside in, and compare each part of the request with the documentation of the operation:

1. **Is there a status code at all?** No code means the request never got an HTTP answer: DNS failure, connection refused, timeout, TLS certificate rejected, proxy or firewall in the path. These are network or client problems, not API errors.
2. **Class of the code**: 4xx, fix the request; 5xx, the request may be fine, retry later or escalate; 2xx with unexpected content, check what you parsed.
3. **Read the body and headers of the error**: most APIs return a JSON body with an error message, and headers such as `Retry-After`, `Allow` or `WWW-Authenticate` name the fix.
4. **Compare with the documentation**: method, full URL (version segment, path parameters), query parameters, headers, body fields and types.

| Symptom | Most likely cause | Fix |
| --- | --- | --- |
| `401` on the first call | Missing or misspelled authentication header, wrong key | Use the header the documentation names, check the key |
| `401` after the script ran fine for a while | Token expired (a Catalyst Center token lasts one hour) | Request a new token, then retry |
| `403` on a `PUT`, `GET` works | The account or key has read-only rights | Use an account with write permission |
| `404` on every call | Wrong base URL or version (`/api/v0` instead of `/api/v1`); with Meraki, also a missing or wrong API key | Copy the base URI from the documentation; check the key |
| `404` on one resource | Wrong or stale ID in the path | List the collection to get a valid ID |
| `405` | `POST` to an item URL, `PUT` to a collection | Use the method the documentation gives; read `Allow` |
| `415` or `400` on a `POST` | Body sent as form data, or `Content-Type` missing | Send JSON with `Content-Type: application/json` |
| `400` naming a field | Required field missing, string instead of number, invalid JSON | Match the body schema |
| `409` | Creating something that already exists | Use a new name or update the existing resource |
| `429` | Too many calls per second | Wait `Retry-After` seconds, throttle the script |
| `500`, `502`, `503`, `504` | Server, gateway or overload problem | Retry with back-off; idempotent methods only, or check first |

A typical exhibit: a script reads the Catalyst Center device list every ten minutes with a token it obtained at start-up. After about an hour, the same call returns this:

```text
GET /dna/intent/api/v1/network-device HTTP/1.1
Host: catalyst-center.example.com
Accept: application/json
X-Auth-Token: eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiI2NWE...

HTTP/1.1 401 Unauthorized
```

The request uses the documented method, path and header, and it worked before, so the token itself is the problem: it has expired, and the script must call `POST /dna/system/api/v1/auth/token` again and retry with the new token. Sending the same token again, changing the method or adding a `Content-Type` header would not help.

> **Exam tip.** Look for the single detail that differs from the documentation: `X-Auth-Token` written as `Authorization: X-Auth-Token`, `Bearer` missing before a Webex token, `-d` data without `Content-Type`, `/api/v1/` missing from the path. The status code tells you which part of the request to look at.

<!-- section: basic-auth | objectives: 2.7.1 -->
## HTTP Basic authentication

The client sends the user name and password with **every** request, in the `Authorization` header: the word `Basic`, a space, then the Base64 encoding of `username:password` (RFC 7617).

```bash
echo -n 'netops:Cisco123!' | base64
# bmV0b3BzOkNpc2NvMTIzIQ==

curl -s -u 'netops:Cisco123!' https://sw1.example.com/restconf/data/ietf-interfaces:interfaces \
  -H "Accept: application/yang-data+json"
# curl -u builds the header: Authorization: Basic bmV0b3BzOkNpc2NvMTIzIQ==
```

- **Base64 is an encoding, not encryption**: anyone who captures the header decodes the password at once. Basic authentication is acceptable only over HTTPS (TLS).
- It is used directly by device APIs such as RESTCONF on IOS XE, and as the **first step** of token-based APIs: Catalyst Center expects Basic credentials on its token request.
- A missing or wrong header gives `401`; a server that expects Basic credentials names the scheme in its `WWW-Authenticate` response header.

> **Exam trap.** "Basic authentication protects the password because it is Base64-encoded" is false. Decoding needs no key. Confidentiality comes from TLS, not from Basic authentication.

<!-- section: api-keys | objectives: 2.7.1 -->
## API keys

An **API key** is a long random string generated in the platform for a user or an application. The client sends it with every request; there is no login call.

- **Meraki Dashboard API**: the API is enabled by default on every organization; a key is generated under **Organization > Configure > API & Webhooks**, tab **API keys and access** (or from **My Profile**). Every request carries `Authorization: Bearer` followed by the key. The key has the permissions of the dashboard administrator who created it. Unlike most APIs, the Meraki documentation says the API returns `404` (rather than `403`) to a request with a missing or incorrect API key, although its status-code list also shows `401` for an invalid key: with Meraki, a `404` on every call can be a key problem as well as a wrong URL.
- Other APIs take a key in a custom header (often named like `X-API-Key`) or, less safely, in the query string.

```bash
curl -s https://api.meraki.com/api/v1/organizations \
  -H "Authorization: Bearer $MERAKI_DASHBOARD_API_KEY"
```

| Property | API key |
| --- | --- |
| Lifetime | Long-lived until revoked or regenerated |
| Identifies | A user account or an application |
| Risk | Anyone who gets the key acts with its rights until it is revoked |
| Good practice | Store it in an environment variable or a secrets vault, never in code or Git; prefer a header to the query string (URLs end up in logs and browser history) |

<!-- section: custom-tokens | objectives: 2.7.1 -->
## Custom tokens and bearer tokens

With a **token**, the client authenticates once with its credentials, receives a temporary token, and sends the token instead of the password on the following calls. Catalyst Center is the classic exam example:

1. `POST /dna/system/api/v1/auth/token` with `Authorization: Basic` (user name and password).
2. The response body is `{"Token": "eyJ0eXAi..."}`.
3. Every following call sends the token in the **custom** header `X-Auth-Token`.
4. The token is valid for one hour; after that the API returns `401` and the client requests a new token.

```bash
TOKEN=$(curl -s -k -X POST -u 'netops:Cisco123!' \
  https://catalyst-center.example.com/dna/system/api/v1/auth/token | jq -r .Token)

curl -s -k https://catalyst-center.example.com/dna/intent/api/v1/network-device \
  -H "X-Auth-Token: $TOKEN" -H "Accept: application/json"
```

A **bearer token** is sent in the standard `Authorization` header with the `Bearer` scheme: whoever holds ("bears") it is authorized. Webex uses bearer access tokens for people, bots and integrations: a personal access token for testing (it acts as you, expires 12 hours after you sign in to the Developer Portal and is not for production), a bot token for a bot (the bot's own identity, not a user's), and OAuth 2.0 access tokens (with refresh tokens) for integrations acting on behalf of users.

| Mechanism | How credentials travel | Obtained by | Expiry | Cisco example |
| --- | --- | --- | --- | --- |
| Basic | `Authorization: Basic` + Base64(`user:password`) on every call | Known user name and password | Until the password changes | RESTCONF on IOS XE; Catalyst Center token request |
| API key | `Authorization: Bearer` + key, or a custom header | Generated in the platform UI | Until revoked | Meraki Dashboard API |
| Custom token | A vendor header such as `X-Auth-Token` | A login call with Basic credentials | Short (one hour for Catalyst Center) | Catalyst Center |
| Bearer / OAuth token | `Authorization: Bearer` + token | Developer portal, bot creation or OAuth flow | Short for access tokens, renewed with a refresh token | Webex |

> **Exam trap.** Catalyst Center documents its token in the `X-Auth-Token` header, not in `Authorization: Bearer`. Meraki and Webex expect `Authorization: Bearer`. An answer that sends the right secret in the wrong header still gets `401`.

> **Exam tip.** All these secrets are equivalent to a password while they are valid. Send them only over HTTPS, read them from environment variables or a vault, and give the account behind them the least privilege the script needs.

<!-- section: key-points -->
## Key points

- 2xx success, 3xx redirection, 4xx fix the request, 5xx server side (retry later).
- `201` created, `202` accepted for later processing, `204` success without body.
- `401` = not authenticated (missing, wrong or expired credentials); `403` = authenticated but not allowed.
- `400` bad syntax, `404` wrong URL or ID, `405` wrong method (`Allow`), `415` wrong body format, `409` state conflict, `429` rate limit (`Retry-After`).
- No status code at all means a network, DNS, TLS or proxy problem, not an API error.
- Basic = Base64(`user:password`), encoded not encrypted, HTTPS only.
- API key = long-lived secret, Meraki sends it as `Authorization: Bearer`.
- Custom token = login call then custom header: Catalyst Center `X-Auth-Token`, one hour.
- Webex = `Authorization: Bearer` access token.
