Cisco's compute and security products are managed through APIs as much as through their consoles. For compute, the exam compares UCS Manager, which manages one UCS domain through an XML API, with Intersight, a cloud platform with a REST API. For security, it asks what each product does and how its API authenticates: Cisco XDR, Secure Firewall (Firepower in the exam topics), Secure Connect, Secure Endpoint, ISE and Secure Malware Analytics.

<!-- section: ucs-manager | objectives: 3.3.1 -->
## UCS Manager: the XML API

UCS Manager runs on the fabric interconnects of a UCS domain and manages its blade and rack servers, service profiles and policies. Its programmatic interface is the **XML API**: the client sends XML documents in HTTP or HTTPS `POST` requests, and every object lives in a **management information tree**, identified by a distinguished name (`sys/chassis-1/blade-2`) and belonging to a class (`computeBlade`, `computeRackUnit`, `lsServer` for service profiles). The UCS Manager GUI itself talks to the system through this XML API.

| Method | Purpose |
| --- | --- |
| `aaaLogin` | First call: user name and password, returns a session cookie (47 characters) |
| `aaaRefresh` | Keeps the session and its cookie active |
| `aaaLogout` | Ends the session and invalidates the cookie |
| `configResolveDn` | Reads one object by DN |
| `configResolveClass` | Reads every object of a class (`classId`, `inHierarchical` default `false`) |
| `configScope` | Class query below a given DN |
| `configConfMo` | Creates or modifies an object |
| `eventSubscribe` | Receives events instead of polling |

```text
<aaaLogin inName="netops" inPassword="example-password" />
<aaaLogin cookie="" response="yes" outCookie="1712345678/8c3f..." outRefreshPeriod="600" />

<configResolveClass cookie="1712345678/8c3f..." classId="computeBlade" inHierarchical="false" />
<configResolveClass cookie="1712345678/8c3f..." response="yes" classId="computeBlade">
  <outConfigs>
    <computeBlade dn="sys/chassis-1/blade-1" model="UCSB-B200-M5" serial="FCH2117J0AB" operState="ok" />
  </outConfigs>
</configResolveClass>
```

Every request after the login carries the cookie as an attribute. At most 256 sessions can be open at the same time, so scripts must log out. Python developers use the **UCS Manager Python SDK** (`ucsmsdk`), which wraps these methods in objects; PowerShell users have UCS PowerTool.

<!-- section: intersight | objectives: 3.3.1 -->
## Intersight: the cloud REST API

Intersight is Cisco's software-as-a-service platform for UCS servers (standalone or in Intersight Managed Mode), HyperFlex and other infrastructure, also available as a connected or private virtual appliance on premises. A **Device Connector** in each managed target opens the connection to Intersight, so many sites and UCS domains are managed from one place.

The API is REST and JSON at `https://intersight.com/api/v1`, described by an OpenAPI specification from which Cisco generates the SDKs (Python, PowerShell, Go) and the Ansible and Terraform integrations.

**Authentication:**

| Scheme | How it works |
| --- | --- |
| API key with HTTP signature | Create a key in Intersight settings: you get a **key ID** and a **secret key** (private key file). Each request is signed: a SHA-256 hash of the body goes in the `Digest` header, and the signature computed with the secret key goes in the `Authorization: Signature keyId="..."` header, with `Date` and `Host`. Version 3 keys are elliptic-curve (ECDSA) keys, version 2 keys RSA keys |
| OAuth 2.0 | Client credentials grant for applications, authorization code grant for apps acting for a user; then `Authorization: Bearer` |
| Session cookie | Browser sessions after single sign-on |

**Queries** use OData-style parameters: `$filter`, `$select`, `$top`, `$skip`, `$orderby`, `$expand`, `$count`, `$apply`.

```text
GET https://intersight.com/api/v1/compute/RackUnits?$select=Name,Model,Serial&$top=10&$filter=Model eq 'UCSC-C220-M7S'
```

```json
{
  "ObjectType": "compute.RackUnit.List",
  "Results": [
    { "Name": "esx-01", "Model": "UCSC-C220-M7S", "Serial": "WZP27000AB1" }
  ]
}
```

| Need | UCS Manager | Intersight |
| --- | --- | --- |
| Scope | One UCS domain (one pair of fabric interconnects) | Many domains, standalone servers and sites |
| Location | On the fabric interconnects | Cisco cloud (or on-premises appliance) |
| API | XML over HTTP(S) `POST`, methods on the object tree | REST, JSON, OpenAPI, OData queries |
| Authentication | `aaaLogin` cookie | Signed requests with an API key, or OAuth 2.0 |

> **Exam trap.** An Intersight API key is not sent as a bearer token or in an `X-API-Key` header: the request is signed with the secret key, and the signature covers the `Date`, `Host` and `Digest` headers and the request target, so any change to them, or a wrong body hash, invalidates it. This complexity is why the SDKs are the usual way in. And UCS Manager's API is XML method calls, not REST resources with GET and PUT.

<!-- section: security-platforms | objectives: 3.5.1 -->
## What each security platform does

| Product | Role | Main API |
| --- | --- | --- |
| **Cisco XDR** (replaces SecureX) | Extended detection and response: correlates telemetry from Cisco and third-party security products, investigations, incidents and automated response | REST APIs with OAuth 2.0 client credentials; threat response APIs to **inspect** text for observables, **enrich** them across integrated products and run **response** actions; incident and automation APIs |
| **Cisco Secure Firewall** (Firepower) | Next-generation firewall: access control, intrusion prevention, malware and URL filtering, managed by the Secure Firewall Management Center (FMC) | FMC REST API: objects, access policies, devices, deployment; built-in API Explorer |
| **Cisco Secure Connect** | Cloud-delivered SASE for Meraki networks, configured from the Meraki dashboard on top of a Cisco Umbrella organization. Cisco now offers an upgrade from Secure Connect to **Cisco Secure Access**, a cloud-native Security Service Edge (SSE) platform, to simplify its SASE portfolio | Meraki dashboard integration; check the current Cisco API documentation before automating it, since customers are being moved to Secure Access |
| **Cisco Secure Endpoint** (formerly AMP for Endpoints) | Endpoint protection, detection and response: malware detection, file trajectory, endpoint isolation | REST API (v0/v1 and v3) at `https://api.amp.cisco.com`: computers, events, groups, isolation, file lists |
| **Cisco ISE** | Network access control: 802.1X/MAB authentication and authorization, guest, profiling, posture, TrustSec | ERS REST API (CRUD on endpoints, network devices, guest users, identity groups), OpenAPI (from ISE 3.1), MnT API (sessions), **pxGrid** (publish/subscribe sharing of context with other products) |
| **Cisco Secure Malware Analytics** (formerly Threat Grid) | Sandbox that detonates suspicious files and URLs and produces a behavioural report and indicators | REST API with an API key: submit samples, read their state, download reports and indicators, search |

| Requirement | API |
| --- | --- |
| Add 200 switches as network devices in the access control policy server | ISE ERS (`networkdevice`) |
| Share the user and device of each session with a firewall in real time | ISE pxGrid |
| Isolate a compromised laptop from the network but keep it reachable by the console | Secure Endpoint (isolation) |
| Submit an email attachment for dynamic analysis and get its threat score | Secure Malware Analytics |
| Add a host to a network object used by firewall access rules | Secure Firewall Management Center REST API |
| Look up a suspicious domain across every integrated security product | Cisco XDR (inspect, then enrich) |

<!-- section: security-api-auth | objectives: 3.5.1 -->
## Authenticating to security APIs

**Secure Firewall Management Center.** `POST https://fmc.example.com/api/fmc_platform/v1/auth/generatetoken` with Basic authentication and an empty body. The tokens come back in **response headers** (`X-auth-access-token`, `X-auth-refresh-token`) along with the domain UUID, which then appears in configuration paths (`/api/fmc_config/v1/domain/{domainUUID}/...`). A token is valid 30 minutes and can be refreshed three times through `POST /api/fmc_platform/v1/auth/refreshtoken`; after that, authenticate again.

```bash
curl -sk -X POST -u apiuser:example-password -D - -o /dev/null \
  https://fmc.example.com/api/fmc_platform/v1/auth/generatetoken | grep -i "x-auth\|domain_uuid"
```

**Secure Endpoint.** Two generations:

- v0/v1: Basic authentication with the **client ID and API key** generated in the console (Accounts > Organization Settings > Configure API Credentials), or a bearer token. Responses use a JSON envelope (`version`, `metadata`, `data`, `errors`). Requests per hour are limited; the headers `X-RateLimit-Limit`, `X-RateLimit-Remaining` and `X-RateLimit-Reset` show the budget, and `429` means it is spent.
- v3: register an API client in Cisco XDR (or Secure Client Cloud Management), exchange its client ID and secret for an OAuth 2.0 token (`grant_type=client_credentials`), then exchange that token at `/v3/access_tokens` for a Secure Endpoint token.

**Cisco XDR.** API clients are created in Administration > API Clients with a set of scopes; the token endpoint (for North America `https://visibility.amp.cisco.com/iroh/oauth2/token`) returns a bearer token with `expires_in: 600`, so scripts renew it every 10 minutes.

```bash
curl -s https://visibility.amp.cisco.com/iroh/oauth2/token \
  --user "$CLIENT_ID:$CLIENT_SECRET" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -H "Accept: application/json" \
  -d "grant_type=client_credentials"
```

**ISE ERS.** ERS is disabled by default: enable it in Administration > System > Settings > API Settings. The API user belongs to **ERS Admin** (full CRUD) or **ERS Operator** (GET only), and authenticates with Basic authentication over HTTPS, on port 9060 or, from ISE 3.1, on 443 through the API gateway. Open API endpoints are documented on the node at `/api/swagger-ui/index.html`.

**Secure Malware Analytics.** Each user has an API key, which scripts send with their requests to submit samples (files or URLs), follow their analysis and download the reports and indicators.

> **Exam trap.** Secure Endpoint v1 Basic authentication uses the API client ID and API key, not a console user name and password. An FMC script that looks for the token in the JSON body finds nothing: it is in the response headers. A call to ISE ERS on port 9060 that times out usually means ERS was never enabled, not that the credentials are wrong.

> **Exam tip.** Match the verb: *detonate* or *sandbox* a file, Secure Malware Analytics; *isolate* an endpoint or read file trajectory, Secure Endpoint; *authorize* or *profile* network access and share session context, ISE; *block* traffic with rules, Secure Firewall; *correlate* and *investigate* across products, XDR; *secure remote users and branches from the Meraki dashboard*, Secure Connect (being upgraded to Cisco Secure Access).

<!-- section: key-points -->
## Key points

- UCS Manager: one domain, XML API over HTTP(S) `POST`, management information tree (DN, classes such as `computeBlade`), `aaaLogin` cookie, `configResolveClass`/`configResolveDn`, at most 256 sessions; SDK `ucsmsdk`.
- Intersight: SaaS for many domains, REST/JSON at `https://intersight.com/api/v1`, OpenAPI-generated SDKs, API keys that sign each request (`Digest`, `Authorization: Signature`) or OAuth 2.0, OData queries (`$filter`, `$select`, `$top`).
- Cisco XDR: OAuth 2.0 client credentials, 10-minute tokens, inspect/enrich/response APIs.
- Secure Firewall Management Center: `generatetoken` with Basic, tokens in headers, 30 minutes, three refreshes, domain UUID in paths.
- Secure Endpoint: v1 Basic with client ID and API key, hourly rate limit with `X-RateLimit-*` headers; v3 through XDR OAuth.
- ISE: ERS disabled by default, ERS Admin or ERS Operator, Basic over HTTPS 9060 or 443; pxGrid shares context. Secure Malware Analytics: API key, sample submission and reports. Secure Connect: SASE from the Meraki dashboard, which Cisco offers to upgrade to Cisco Secure Access (SSE).
