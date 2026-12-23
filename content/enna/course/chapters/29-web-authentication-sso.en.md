Many business applications don't check passwords themselves. They send the user to an identity service and accept its answer. For a test, this means several hosts, several redirects, and a login that may be designed to stop robots. This chapter explains OAuth, SAML and single sign-on at the level that a tester needs, then shows which test passes which login. Chapter 28 covers HTTP challenges and bearer tokens.

<!-- section: four-words | objectives: 2.6.2 -->
## Four names, four jobs

| Name | What it is | What travels | Typical use |
|---|---|---|---|
| **SSO** (single sign-on) | The *result*: one login opens several applications | Depends on the technology | Company portals |
| **SAML 2.0** | A standard that carries proof of a login from an identity provider to an application | A signed XML **assertion** | Browser access to business applications |
| **OAuth 2.0** | An **authorization** framework: an application gets limited access to a resource | An **access token** | APIs |
| **OpenID Connect** | A login layer built on OAuth 2.0 | An **ID token**, in addition to the access token | Web and mobile login |

An OAuth access token says what its holder *may do*. A SAML assertion says *who* logged in, how and when. SSO is not a protocol: SAML, OpenID Connect and Kerberos can all provide it.

The roles also have different names:

| Role | OAuth 2.0 | SAML 2.0 |
|---|---|---|
| Checks the user or client | Authorization server | Identity provider (IdP) |
| Holds the application or data | Resource server | Service provider (SP) |
| Wants access | Client | The user, through the browser |

> **Exam trap.** "The API accepts a token with scope `orders:read`" describes OAuth, even if the company calls it "SSO". "The browser posts a signed assertion to the application" describes SAML.

<!-- section: oauth-flow | objectives: 2.6.2 -->
## OAuth 2.0: get a token, then use it

In every OAuth flow ([RFC 6749](https://www.rfc-editor.org/rfc/rfc6749)), the client first obtains an access token from the authorization server, then presents it to the resource server. The **grant type** decides how it obtains the token:

| Grant type | Who takes part | For a test? |
|---|---|---|
| **Client credentials** | The application only, with its client ID and secret | Yes: no human, no login page. The usual choice for API monitoring |
| **Authorization code** | A user logs in through the browser; the client exchanges a code for the token | In a transaction test, which drives the browser |
| Implicit | The token returns through the browser | Clients should no longer use it |
| Resource owner password | The client handles the user's password | Must not be used |

The last two judgments come from the security best practice, [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700).

A client credentials exchange looks like this:

```text
POST /oauth2/token HTTP/1.1
Host: login.example.com
Authorization: Basic b3JkZXJzLXByb2JlOnMzY3JldA==
Content-Type: application/x-www-form-urlencoded

grant_type=client_credentials&scope=orders%3Aread
```

```json
{
  "access_token": "2YotnFZFEjr1zCsicMWpAA",
  "token_type": "Bearer",
  "expires_in": 3600
}
```

The client then calls the API with `Authorization: Bearer 2YotnFZFEjr1zCsicMWpAA`. This token lives for 3,600 seconds. A **refresh token**, when one is issued, serves to obtain a new access token; it goes to the authorization server only, never to the API.

The client authenticates to the *authorization server*, here with Basic. The *API* sees only the bearer token.

<!-- section: test-oauth-api | objectives: 2.6.2 -->
## Testing an API protected by OAuth

A token pasted into a test expires. The test must request a new one in each round. Two test types do it without a browser script:

| | HTTP server test, scheme **OAuth** | API test, authentication **OAuth 2.0** |
|---|---|---|
| Structure | Two requests in one test: authentication, then measurement | Step 1 obtains the token; the following step uses it |
| You configure | Authentication URL, method, headers and body, and how the client authenticates | Token URL, client ID, client secret, scope, and where the client credentials go (header or body) |
| Passing the token | `%{json:access_token}` in a header or in the body of the second request | A variable created automatically |
| Condition | The authentication response must be JSON | Step 1 expects code 200 and the text `access_token` |
| Fits | One protected address, with availability and response time | A chain of several calls with checks on the data |

In the HTTP server test, the header of the measurement request is therefore:

```text
Authorization: Bearer %{json:access_token}
```

**When it fails**, find out which request failed. For the HTTP server test, a problem in the first request appears with the error type **Authentication**. Then aim a separate HTTP server test at the authentication URL, with the same scheme, to see the headers of that exchange.

| Observation | Place of the fault |
|---|---|
| Error type Authentication; the token address answers 401 `invalid_client` | Client ID or secret |
| Token address answers 400 `invalid_scope` | Requested scope |
| Token obtained; API answers 401 `invalid_token` | The API refuses this token: expired, or issued for another API |
| Token obtained; API answers 403 `insufficient_scope` | Rights of the token |
| Token obtained; API answers 500 | The API, not the authentication |

> **Exam trap.** "Error type Authentication" doesn't mean that the API refused the user. In a two-step test, it points to the first request, toward the authorization server.

<!-- section: saml-flow | objectives: 2.6.2 -->
## SAML: a login carried by the browser

SAML web SSO has two starting points. In the usual one, **SP-initiated**, the user opens the application first. Here is the common form, with a redirect to the IdP and a form post back:

| Step | Request by the browser | Response |
|---|---|---|
| 1 | `GET https://crm.example.com/` | 302 or 303 to the IdP, with `SAMLRequest` and often `RelayState` in the address |
| 2 | `GET https://idp.example.org/sso?SAMLRequest=...` | A login page, if there is no session at the IdP |
| 3 | Credentials sent to the IdP | A page with a hidden form that contains `SAMLResponse` |
| 4 | `POST https://crm.example.com/acs` with `SAMLResponse` | The application checks the assertion, opens a session, redirects |
| 5 | `GET https://crm.example.com/` | 200, the requested page |

In an **IdP-initiated** login, the user starts at the IdP's portal and clicks the application. Steps 1 and 2 disappear.

Useful for diagnosis:

- The IdP and the application **don't need to talk to each other** in this exchange: the browser carries the messages. The agent must therefore reach *both* hosts.
- The application's endpoint for the response is the **assertion consumer service** (ACS).
- An assertion that is posted must be **signed**. It names its **audience** (the application) and has a short validity period: five minutes after its issue in the [OASIS overview](https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html).
- `RelayState` lets the application return the user to the page first requested.
- If the IdP already has a session for the browser, no login page appears. That is the "single" in single sign-on.

A classic failure follows: when the clocks of the IdP and the application differ too much, a fresh assertion looks expired or not yet valid.

<!-- section: sso-in-transaction-tests | objectives: 2.6.2 -->
## Passing SSO in a test

An HTTP server test sends requests; it fills in no form. If it [follows redirects](https://docs.thousandeyes.com/product-documentation/tests/http-server-tests), it can even stay green while the application is down: the final 200 comes from the login page of the IdP. For SAML or OpenID Connect with a login page, use a **transaction test**, which drives a browser. The script has three parts:

1. **Open the application.** If the address identifies the company, as `https://acme.example.com` does, the redirect is automatic. Otherwise the script first types the user's e-mail address.
2. **Log in at the IdP**, by the method that it requests: form, HTTP challenge, one-time code.
3. **Wait for an element that exists only in the application**, such as the user's initials. Waiting for "page loaded" isn't enough: an error page also loads, even if SSO failed.

| Login requirement at the IdP | In a transaction test |
|---|---|
| Form with name and password | Yes |
| Basic or Kerberos challenge | Yes, with the test's authentication settings |
| **TOTP**, a time-based code computed from a shared secret | Yes: the script computes the code; the secret goes in the credentials repository |
| Secret question, simple text CAPTCHA | Yes |
| Code by SMS or e-mail | Only with an additional relay that the script can read |
| Push notification to a phone | No |
| Hardware token, fingerprint, face, passkey (WebAuthn) | No |
| Image CAPTCHA, phone call | No |

Multi-factor authentication exists to prove that a human is there. Don't try to defeat it; ask the identity team. Reasonable requests are a **dedicated test account** with minimal rights, TOTP for this account, or an exemption limited to this account or to the addresses of the agents.

**Page load tests** can pass SSO only in a narrow case: the address identifies the company, and the IdP authenticates with Kerberos (or NTLM, while it is supported). A login form needs a transaction.

> **Exam trap.** The test user must approve a push notification. A longer timeout or another agent changes nothing. The answer is another factor for this account (TOTP) or an exemption from the identity team.

<!-- section: kerberos | objectives: 2.6.2 -->
## SSO without a login page: Kerberos

If employees say that the application "opens without any login", the IdP probably uses their Windows session. In the waterfall, an agent that isn't configured for it receives:

```text
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Negotiate
```

`Negotiate` means Kerberos or NTLM, without saying which; plan for Kerberos, because NTLM support is ending (chapter 28). For Kerberos, two settings are needed: the Kerberos configuration of the **Enterprise Agent** (realm, user name, password, key distribution center and its port, usually 88, and the permitted domains), and the scheme **Kerberos** in the test. The agent must be able to resolve and reach the key distribution center.

The IdP may also choose the method from the client's address or its **User-Agent** header. That is why an agent can receive a form where employees receive a challenge.

<!-- section: diagnose-sso | objectives: 2.6.2 -->
## Diagnosing a login that breaks

A transaction test of `crm.example.com` worked until yesterday. The waterfall of the failed round, followed by the last step of the script:

| # | Host | Request | Code | Time |
|---|---|---|---|---|
| 1 | crm.example.com | GET / | 302 | 90 ms |
| 2 | idp.example.org | GET /sso | 200 | 140 ms |
| 3 | idp.example.org | POST /login | 200 | 160 ms |
| – | – | Script waits for the user's initials | Timeout | – |

The screenshot shows the IdP's page with the text "Approve the request on your phone". The redirect worked and the IdP answers quickly, so the network and the application aren't the cause. There is no POST to the application's ACS: the login never finished. The identity team has added a push factor to the account.

| The sequence stops at | Look at |
|---|---|
| No redirect to the IdP | The application, or the address typed in the test |
| IdP not resolved, connect failure | Path from the agent to the IdP, proxy, firewall rules |
| Login form shown again | User name, password, locked account |
| 401 with `Negotiate` at the IdP | Kerberos settings of the agent and the test |
| POST to the ACS, then an error from the application | Assertion refused: clock, audience, signing certificate; or a user unknown to the application |
| Everything correct but slow at the IdP | The identity service |

If the login takes 6 s and 5 s are spent waiting for `idp.example.org`, the CRM team can't repair it. Put a marker around the login (chapter 27), so that its time is separate from that of the application.

> **Exam tip.** One identity provider serves many applications. If the tests of several applications stop at the same IdP host in the same round, report one incident on the IdP.

<!-- section: key-points -->
## Key points

- OAuth authorizes with access tokens; SAML carries a signed login assertion; OpenID Connect adds login to OAuth; SSO is the result.
- For API tests, use client credentials and request a token in each round, with the OAuth scheme of an HTTP server test or an API test.
- Error type Authentication points to the token request, not to the API.
- In SAML, the browser carries the messages; the agent must reach the application and the IdP.
- Transaction tests pass forms, Kerberos and TOTP; push approval, hardware tokens and WebAuthn need another factor or an exemption.
- In the waterfall, find the last step that worked. A code 200 from the IdP's login page proves nothing about the application.
