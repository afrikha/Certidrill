A test that stops at the login proves little about the application behind it. To go further, the agent must authenticate, and the engineer must know which method the server expects. This chapter covers the methods that live in HTTP headers: basic, digest and bearer tokens. For each one, it shows what crosses the network, how a test can use it, and how a failure looks. Chapter 29 continues with OAuth, SAML and single sign-on.

<!-- section: http-authentication-framework | objectives: 2.6.1 -->
## The challenge and the answer

HTTP has a general framework for authentication ([RFC 9110](https://www.rfc-editor.org/rfc/rfc9110)). The **scheme** (`Basic`, `Digest`, `Bearer`…) changes, but the exchange stays the same:

1. The client requests a protected resource without credentials.
2. The server answers `401 Unauthorized` with a `WWW-Authenticate` header. This is the **challenge**: it names the scheme, and often a **realm**, the protected area.
3. The client repeats the request with an `Authorization` header.
4. The server returns the resource, or refuses again.

Three status codes are easily confused:

| Code | Meaning | Header to read |
|---|---|---|
| 401 | Valid credentials are missing: none sent, or refused | `WWW-Authenticate`, which the server must send |
| 403 | The server understood the request and refuses it; if credentials were sent, they aren't sufficient | None required |
| 407 | The **proxy**, not the server, wants authentication | `Proxy-Authenticate`; the client answers with `Proxy-Authorization` |

Despite its name, 401 is about authentication ("who are you?") and 403 mostly about authorization ("you may not"). A 403 can also have a cause unrelated to the credentials.

> **Exam trap.** A web test through a proxy returns 407. Changing the user name in the test's HTTP authentication settings has no effect, because the server never saw the request. Correct the proxy credentials.

<!-- section: basic | objectives: 2.6.1 -->
## Basic authentication

**Basic** ([RFC 7617](https://www.rfc-editor.org/rfc/rfc7617)) sends the user name and password with the request. The client joins them with a colon and encodes the result in Base64. For the user `probe` and the password `Check-2026`:

```text
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Basic realm="Status portal"

GET /status HTTP/1.1
Host: portal.example.com
Authorization: Basic cHJvYmU6Q2hlY2stMjAyNg==
```

Base64 is an encoding, not encryption: anyone who sees the header can decode it. The RFC says that Basic is not a secure method by itself, and that it should not protect sensitive information without an addition such as HTTPS.

Details that explain strange failures:

- The first colon separates name and password, so a **user name can't contain a colon**. A password can.
- The same credentials are sent with each request in the protected area. There is no session and no built-in logout.
- Accented characters depend on the character encoding of both sides. Prefer plain ASCII characters for a test account.

Basic remains common for internal status pages, device interfaces and simple APIs. It is also the easiest scheme for a test: one name, one password, no expiry date in the header.

<!-- section: digest | objectives: 2.6.1 -->
## Digest authentication

**Digest** ([RFC 7616](https://www.rfc-editor.org/rfc/rfc7616)) proves that the client knows the password without sending it. The server gives a one-time value, the **nonce**. The client returns a hash computed from the user name, realm, password, nonce, HTTP method and requested address.

```text
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Digest realm="lab@example.com", qop="auth",
    algorithm=SHA-256, nonce="9fK2...", opaque="Qx71..."

GET /config HTTP/1.1
Host: device.example.com
Authorization: Digest username="probe", realm="lab@example.com",
    uri="/config", algorithm=SHA-256, nonce="9fK2...", nc=00000001,
    cnonce="a81c...", qop=auth, response="6be0...", opaque="Qx71..."
```

| Parameter | Role |
|---|---|
| `nonce` | Chosen by the server; makes each hash different |
| `nc` | Counter of the requests sent with this nonce; a repeated value reveals a replay |
| `cnonce` | Chosen by the client; protects against chosen plaintext attacks |
| `qop` | Quality of protection: `auth`, or `auth-int`, which includes the body in the hash |
| `algorithm` | SHA-256 or SHA-512/256; MD5 remains for compatibility and is not recommended. If absent, MD5 is assumed |
| `stale` | `true`: the nonce is too old, but the password isn't in question. Retry with the new nonce |
| `response` | The hash that proves knowledge of the password |

What Digest does **not** do: it doesn't encrypt the page, most headers aren't protected, and a weak password can be found by a dictionary attack. The RFC asks for a secure channel such as HTTPS here too.

> **Exam trap.** A 401 that contains `stale=true` is not a wrong password. The client retries with the new nonce, without asking the user again.

**Digest and ThousandEyes.** The authentication schemes documented for ThousandEyes web tests don't include Digest. Know how it works, then look for another way to monitor the application:

- Ask the application team for a status page that uses another scheme, or none.
- Use an HTTP server test whose **Desired Status Code** is 401. It proves that the name resolves, the connection and TLS work, and the server still challenges. It proves nothing about the login or the pages behind it. State this limit in the test's description.

From a computer, `curl` can check the three schemes by hand:

```bash
curl -v -u probe https://portal.example.com/status
curl -v --digest -u probe https://device.example.com/config
curl -v -H "Authorization: Bearer $TOKEN" https://api.example.com/v1/orders
```

The option `-v` shows the request and response headers. Without a password after `-u`, `curl` asks for it, so that it doesn't stay in the command history.

<!-- section: bearer | objectives: 2.6.1 -->
## Bearer tokens

A **bearer token** ([RFC 6750](https://www.rfc-editor.org/rfc/rfc6750)) is a string that gives access to whoever holds it. No password or proof goes with it. An authorization server usually issues it (chapter 29), for a limited time and a limited **scope**.

```text
GET /v1/orders HTTP/1.1
Host: api.example.com
Authorization: Bearer mF_9.B5f-4.1JqM
```

The `Authorization` header is the recommended place, and every resource server must support it. The RFC also describes two other places: a form field in the body, for special cases, and the address itself (`?access_token=`). The last one is discouraged, because addresses are written to logs. TLS is mandatory, and the client must validate the certificate; otherwise an attacker who redirects the name can collect tokens.

The error in the challenge tells you what to repair:

| Response | `error` value | Cause | Repair |
|---|---|---|---|
| 401, `Bearer realm="example"` | None | No token arrived | Add the header, check its name and the word `Bearer` |
| 401 | `invalid_token` | Expired, revoked or malformed token | Get a new token |
| 403 | `insufficient_scope` | Valid token, not enough rights | Request a token with the right scope |
| 400 | `invalid_request` | Malformed request, for instance a token sent in two places | Correct the request |

> **Exam trap.** An API test with a pasted token worked for an hour, then every agent began to receive 401 with `invalid_token`. The API is healthy. Pasting a new token repairs the test for another hour only; the test must obtain its token in each round (chapter 29).

<!-- section: compare-schemes | objectives: 2.6.1 -->
## The three methods side by side

| | Basic | Digest | Bearer |
|---|---|---|---|
| Sent in each request | Name and password, in Base64 | Hash based on the password and a nonce | Token |
| If captured without TLS | Password is known | Password must be guessed; replay is limited by nonce and counter | Token is usable until it expires |
| Ends when | The password changes | The nonce is refused; the client computes a new hash | The token expires or is revoked |
| Rights | Those of the account | Those of the account | Those of the token's scope |
| Typical failure after weeks of success | Password changed or account locked | Server requires another algorithm | Token expired |
| Needs HTTPS | Yes | Yes | Yes |

<!-- section: configure-in-tests | objectives: 2.6.1 -->
## Configuring authentication in web tests

| Test | Documented choices |
|---|---|
| HTTP server | **Basic**, **Kerberos**, **OAuth** |
| Page load, transaction | **Basic**, **Kerberos** (plus the script's own login, for transactions) |
| API, per step | **None**, **Basic**, **Bearer Token**, **OAuth 2.0** |
| Endpoint Agent scheduled HTTP server | **None**, **Basic** |

Some pages and older tests still show **NTLM**, the Windows challenge-response method. ThousandEyes ends its support by January 2027 and recommends Kerberos for Enterprise Agents: don't build a new test on it.

Points that decide between two similar answers:

- **A fixed bearer token** has its own field in an API test. In an HTTP server test, a **custom header** can carry it.
- **Custom headers have a target**: the root request only, one domain, or all domains. For a page load test, "all domains" also covers the objects that come from third parties. Never send a token there; choose the root request or the specific domain.
- **A client certificate is not an HTTP scheme.** It authenticates the client during the TLS handshake (mutual TLS), before any HTTP header. It is a separate option, in PEM format, with the private key first and then the certificate.
- **Verify SSL Certificate** checks the *server*. Turning it off removes a protection for your credentials; it doesn't solve a 401.
- **A login form is not Basic authentication.** If the page returns 200 with fields for name and password, no HTTP challenge was sent, and the test's authentication scheme isn't used. A transaction must fill in the form.

> **Exam tip.** Read the first response. `401` with `WWW-Authenticate: Basic` calls for the scheme Basic in the test. A `200` with an HTML form calls for a transaction. A `302` to another host suggests single sign-on.

<!-- section: protect-credentials | objectives: 2.6.1 -->
## Protecting the test's credentials

- **Dedicated account**, with minimal rights and known to the application owner. A shared personal account breaks the test at the next password change.
- **Credentials repository.** Transaction and API tests refer to a stored credential by its name instead of containing it. The repository belongs to an account group. Viewing a value needs a specific permission, and an administrator can disable retrieval for everyone.
- **No secret in ordinary variables, addresses or logs.** API test variables aren't secret, and a proxy or a server may log an address.
- **Results.** Agents mask authorization headers and cookies for browser tests. You can also hide all headers in the waterfall. In an API test, clear **Collect Response** for a step whose response contains a secret.

<!-- section: diagnose | objectives: 2.6.1 -->
## Diagnosing a failed authentication

An HTTP server test of `https://portal.example.com/status` uses the scheme Basic. In the 14:00 round, the table shows:

| Agent | Response code | DNS, connect, SSL | Error type |
|---|---|---|---|
| Enterprise Agent, Lyon | 200 | Completed | None |
| Enterprise Agent, Oslo | 401 | Completed | HTTP |
| Cloud Agent, London | 401 | Completed | HTTP |

The network and TLS work everywhere, since an HTTP answer came back. The credentials work too, because one agent gets a 200 with the same test. So the difference is the origin of the request: the server, or a device in front of it, treats these agents differently. If the 401 has **no** `WWW-Authenticate` header, although the standard requires one, ThousandEyes gives a possible cause: the agent's address isn't on the server's allow list.

If all three agents had received 401 with `WWW-Authenticate: Basic`, the first suspect would be the account: password changed, account locked. If the header named another scheme, the server's configuration would have changed.

A general order: phase reached (DNS, connect, SSL, HTTP), then code, then challenge header, then one agent or all agents. An authentication problem is an HTTP error; it can't explain a failure in the connect phase.

<!-- section: key-points -->
## Key points

- 401 comes with `WWW-Authenticate`; 407 comes from the proxy; 403 means refused, not unidentified.
- Basic is readable Base64: use it over HTTPS only.
- Digest sends a hash with a nonce, not the password; it doesn't encrypt, and no documented ThousandEyes scheme covers it.
- A bearer token works for whoever holds it; `invalid_token` means renew, `insufficient_scope` means more rights.
- HTTP server tests offer Basic, Kerberos and OAuth; API tests add a bearer token field.
- Form login needs a transaction; a client certificate belongs to TLS.
- Store secrets in the credentials repository, and send custom headers only to the domain that needs them.
