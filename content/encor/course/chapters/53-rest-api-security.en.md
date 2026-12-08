Controllers such as Cisco Catalyst Center and Catalyst SD-WAN Manager, and every IOS XE device that runs RESTCONF, expose REST APIs that can read and change the whole network. A stolen token or an unprotected API endpoint is therefore as dangerous as a stolen administrator password. Objective 5.3 asks you to describe how REST APIs are secured: protecting the transport with TLS, proving who the client is (Basic authentication, API keys, tokens, OAuth 2.0 bearer tokens, certificates), limiting what it may do (authorization, least privilege), and the controls around them (input validation, rate limiting, logging). This chapter also shows how RESTCONF access is locked down on an IOS XE device.

<!-- section: api-security-pillars | objectives: 5.3.1 -->
## What REST API security has to protect

A REST API is reached over HTTP, often from scripts that run unattended, so the classic security services all apply to each request:

| Goal | Threat if it is missing | Control |
| --- | --- | --- |
| Confidentiality and integrity in transit | Credentials and configurations read or modified on the path (man-in-the-middle) | HTTPS (TLS) only; verify the server certificate |
| Authentication | Anyone can call the API, or impersonate a user | Basic credentials over TLS, API key, token, OAuth 2.0, client certificate |
| Authorization | An authenticated user reads or changes what is not theirs | Role-based access control (RBAC), scopes, least privilege |
| Accounting (auditing) | Changes cannot be traced to a user or script | Log every call with identity, time and result; send logs to a central system |
| Availability | Floods of requests exhaust the controller | Rate limiting (`429 Too Many Requests`, `Retry-After`), quotas |
| Input validation | Injection, malformed objects, mass assignment | Validate type, length and allowed values on the server side |

TLS (RFC 8446) gives three properties: the server side of the channel is **always** authenticated (its certificate), the client side **optionally**; data after the handshake is visible only to the two endpoints (confidentiality); and it cannot be modified without detection (integrity). TLS does not say **who the user is** or **what the user may do**: that is the job of the API's authentication and authorization.

The **OWASP API Security Top 10 (2023 edition)** is the reference list of API-specific risks:

| Code | Risk | In one line |
| --- | --- | --- |
| API1:2023 | Broken Object Level Authorization | The API returns or changes an object by ID without checking that the caller may access that object |
| API2:2023 | Broken Authentication | Weak or badly implemented authentication lets attackers steal tokens or impersonate users |
| API3:2023 | Broken Object Property Level Authorization | Excessive data exposure and mass assignment of properties the caller should not see or set |
| API4:2023 | Unrestricted Resource Consumption | No limits on requests, sizes or costly operations: denial of service or high cost |
| API5:2023 | Broken Function Level Authorization | A regular user reaches administrative functions |
| API6:2023 | Unrestricted Access to Sensitive Business Flows | A legitimate flow is automated and abused |
| API7:2023 | Server Side Request Forgery | The API fetches a URL supplied by the user without validating it |
| API8:2023 | Security Misconfiguration | Missing hardening, verbose errors, unnecessary methods enabled |
| API9:2023 | Improper Inventory Management | Old API versions and debug endpoints still exposed |
| API10:2023 | Unsafe Consumption of APIs | Data from third-party APIs trusted without validation |

> **Exam trap.** HTTPS protects the request on the wire; it does not authenticate the user and it does not authorize the action. An answer that says "the API is secure because it uses HTTPS" misses authentication and authorization.

<!-- section: authentication-methods | objectives: 5.3.1 -->
## Authentication methods

| Method | What the client sends | Strengths | Weaknesses | Cisco example |
| --- | --- | --- | --- | --- |
| HTTP Basic (RFC 7617) | `Authorization: Basic` + Base64 of `user:password`, in each request that carries credentials | Simple, supported everywhere | Scripts usually resend the password with each call; Base64 is not encryption | RESTCONF on IOS XE; the Catalyst Center token request |
| API key | A long random string in a header (or, worse, in the URL) | No login step; can be revoked | Long-lived; whoever copies it acts with its rights | Meraki Dashboard API (`Authorization: Bearer` + key) |
| Custom token | Credentials once, then a temporary token in a vendor header | The password is not repeated; the token expires | A stolen token works until it expires | Catalyst Center: `X-Auth-Token`, valid 1 hour |
| OAuth 2.0 bearer token (RFC 6749, RFC 6750) | `Authorization: Bearer` + access token issued by an authorization server | Delegated, scoped, short-lived access; no password shared with the client | Bearer tokens can be replayed by whoever holds them | Webex integrations |
| Client certificate (mutual TLS) | An X.509 certificate during the TLS handshake | Strong, no shared secret in the request | Certificate lifecycle (issuing, renewing, revoking) | Machine-to-machine APIs |

**HTTP Basic.** The header carries the Base64 encoding of `username:password`. Once a request has been accepted, RFC 7617 lets the client send the same header preemptively with later requests for the same protection space, without waiting for a new challenge (a MAY, not a protocol obligation); scripts that call RESTCONF with `curl -u` simply send it every time. RFC 7617 also states that Basic "is not a secure method of user authentication" unless used with an external secure system such as TLS, because the user-id and password are passed over the network as cleartext.

```bash
echo -n 'apiuser:Ex4mple!' | base64
# YXBpdXNlcjpFeDRtcGxlIQ==   ->   Authorization: Basic YXBpdXNlcjpFeDRtcGxlIQ==
```

**Token-based authentication with Catalyst Center.** The client sends a `POST` to `/dna/system/api/v1/auth/token` with Basic credentials; the JSON response holds the token in the `Token` field; every later call carries it in the `X-Auth-Token` header; the token remains valid for one hour, after which the API answers `401` and the client requests a new one.

```bash
curl -s -X POST -u 'apiuser:Ex4mple!' \
  https://catalyst-center.example.com/dna/system/api/v1/auth/token
# {"Token":"eyJ0eXAiOiJKV1Qi..."}

curl -s https://catalyst-center.example.com/dna/intent/api/v1/network-device \
  -H "X-Auth-Token: eyJ0eXAiOiJKV1Qi..." -H "Accept: application/json"
```

**JSON Web Token (JWT, RFC 7519).** Many API tokens are JWTs, easy to recognize because they start with `eyJ` (Base64url for `{"`): three Base64url parts, header, claims and signature, separated by dots. The claims (user, expiry, roles) are **signed, not encrypted**: anyone can decode them, but nobody can change them without breaking the signature.

> **Exam trap.** Base64 and Base64url are encodings. Decoding a Basic header or the claims of a JWT needs no key. Confidentiality always comes from TLS.

<!-- section: oauth | objectives: 5.3.1 -->
## OAuth 2.0 and bearer tokens

OAuth 2.0 (RFC 6749) is an **authorization framework**: it lets an application obtain limited access to a resource without receiving the user's password. It defines four roles:

| Role | Definition (RFC 6749) | Example |
| --- | --- | --- |
| Resource owner | The entity that can grant access to a protected resource (the end user, when it is a person) | The network administrator |
| Client | The application that makes requests on behalf of the resource owner, with its authorization | A reporting application |
| Authorization server | Issues access tokens to the client after authenticating the resource owner and obtaining authorization | The identity provider |
| Resource server | Hosts the protected resources and accepts requests that carry access tokens | The API |

RFC 6749 defines four grant types: **authorization code**, **implicit**, **resource owner password credentials** and **client credentials**. The OAuth 2.0 Security Best Current Practice (RFC 9700, January 2025) updates it: clients **should not** use the implicit grant, the resource owner password credentials grant **must not** be used, and public clients must use PKCE with the authorization code grant. The **client credentials** grant fits machine-to-machine automation, where no user is involved.

Tokens:

- The **access token** is short-lived and carries **scopes** that limit what it allows.
- The **refresh token** is used only with the authorization server, to get a new access token without asking the user again.
- RFC 6750 defines the **bearer token**: any party in possession of it can use it, without proving possession of a key. It is sent as `Authorization: Bearer <token>` and must therefore be protected like a password: TLS only, short lifetime, never in URLs or logs.

> **Exam tip.** OAuth answers "may this application act for this user, and within which scope?"; it is not a password protocol. Look for the words delegated, consent, scope, access token and refresh token in the stem.

<!-- section: authorization-hardening | objectives: 5.3.1 -->
## Authorization, least privilege and operational controls

Authentication proves identity; **authorization** decides what that identity may do. The HTTP status codes show the difference:

| Situation | Status code |
| --- | --- |
| No credentials, wrong credentials or an expired token | `401 Unauthorized` (the server cannot identify the client) |
| Valid identity, but the role does not allow the operation | `403 Forbidden` |
| Too many requests in a period | `429 Too Many Requests` (RFC 6585), optionally with `Retry-After` |

Good practices for API clients and API servers:

- **Least privilege**: one account, key or OAuth client per application, with only the roles or scopes it needs (a monitoring script gets a read-only role, never an administrator role).
- **Secret handling**: no credentials or tokens in the code or in Git; read them from environment variables or a vault; rotate keys and revoke them when a person leaves or a leak is suspected.
- **Short token lifetimes** and re-authentication on `401`.
- **Certificate validation**: keep verification on in clients (`curl` without `-k`, Python `requests` with the default `verify=True`). Disabling it keeps the encryption but removes server authentication, so a man-in-the-middle can read the credentials.
- **Input validation and output filtering** on the server: reject unknown fields and wrong types, return only the properties the caller may see (API1, API3).
- **Rate limiting and quotas**, and **logging** of who called what, for accounting and incident response.
- **Restrict who can reach the API**: management network, ACLs, firewall rules; disable unused API services and old API versions (API9).

> **Exam trap.** `401` means "authenticate (again)"; `403` means "you are known, and the answer is no". Retrying with the same valid token after a `403` never helps: the account needs a different role.

<!-- section: restconf-hardening | objectives: 5.3.1 -->
## Securing RESTCONF on an IOS XE device

On IOS XE, RESTCONF is served by an internal NGINX web server that provides TLS-based HTTPS. The RESTCONF chapter of the configuration guide says that NETCONF and RESTCONF connections must be authenticated using **AAA** and that users defined with **privilege level 15** are allowed. The Model Based AAA chapter (NACM) explains why level 15 matters: on a device with no NACM configuration, the initial rules deny read, write and execute access to everyone except privilege level 15 users; with `aaa new-model` the level comes from the methods of `aaa authorization exec default`, without it from the locally configured level. A hardened configuration enables AAA, creates a privilege 15 account (or uses RADIUS/TACACS+ users with privilege 15), enables the HTTPS server and RESTCONF, keeps the plain HTTP server off, and limits the clients with a **service-level ACL**:

```text
R1(config)# aaa new-model
R1(config)# aaa authentication login default local
R1(config)# aaa authorization exec default local
R1(config)# username apiuser privilege 15 secret Ex4mple!
R1(config)# ip http secure-server
R1(config)# no ip http server
R1(config)# restconf
R1(config)# ip access-list standard RESTCONF-CLIENTS
R1(config-std-nacl)# permit 10.10.50.0 0.0.0.255
R1(config-std-nacl)# exit
R1(config)# restconf ipv4 access-list name RESTCONF-CLIENTS
```

- Service-level ACLs filter NETCONF and RESTCONF connection requests by **source IP address**; only **named** ACLs are supported. If no service-level ACL is configured, all connection requests are permitted. NETCONF has its own command, `netconf-yang ssh ipv4 access-list name`.
- The client uses HTTPS and Basic credentials, and the YANG media types: `Accept: application/yang-data+json` (or `+xml`).
- The configuration guide's examples use `curl -k`, which skips certificate validation: acceptable in a lab, not in production, where the device should present a certificate the client trusts.

> **Exam tip.** For RESTCONF on IOS XE, three things must be true: `restconf` is configured, the HTTPS server is enabled with `ip http secure-server`, and the client logs in with an account of privilege level 15 (the guide's procedure authenticates it through AAA). Give RESTCONF clients a privilege level 15 account and protect it accordingly: it has full control of the device.

<!-- section: key-points -->
## Key points

- REST API security = TLS in transit + authentication + authorization + accounting, plus validation and rate limiting.
- TLS always authenticates the server, optionally the client (mutual TLS); it never authorizes the API call.
- Basic = Base64(`user:password`) in the `Authorization` header, which clients usually resend with each request; cleartext without TLS.
- Catalyst Center: `POST /dna/system/api/v1/auth/token` with Basic credentials, then `X-Auth-Token`, valid one hour.
- OAuth 2.0 roles: resource owner, client, authorization server, resource server. Grants: authorization code, implicit, password, client credentials; RFC 9700 discourages implicit and forbids password.
- Bearer token: whoever holds it can use it; protect it like a password.
- JWT claims are signed, not encrypted.
- `401` = not authenticated, `403` = not authorized, `429` = rate limited.
- OWASP API Security Top 10 2023: API1 Broken Object Level Authorization is the top risk.
- IOS XE RESTCONF: `restconf` + `ip http secure-server`, privilege 15 users (AAA in the guide, NACM initial rules), service-level ACL with `restconf ipv4 access-list name` (named ACLs only).
