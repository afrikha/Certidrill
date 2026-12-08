Cisco's network management platforms all expose REST APIs, but each one authenticates, paginates and names its resources differently. The exam asks what each platform manages and which API fits a requirement, then shows code that lists network devices (Meraki, Catalyst Center, ACI, Catalyst SD-WAN, NSO) or the clients seen on a network (Meraki, Catalyst Center) and asks which line, header or path is right. Learn the login step and the device-list call of each platform: that is where the questions are decided.

<!-- section: platform-map | objectives: 3.2.1 -->
## What each platform manages

| Platform | Manages | Where it runs | API style |
| --- | --- | --- | --- |
| Meraki dashboard | Cloud-managed Meraki devices: MX appliances, MS switches, MR access points, MV cameras, MT sensors, Systems Manager | Cisco cloud (`api.meraki.com`, regional hosts in China, Canada, India and for government) | REST, JSON, base URL `https://api.meraki.com/api/v1` |
| Cisco Catalyst Center | Campus and branch networks: inventory, sites, templates, software images, assurance (device and client health) | Appliance or virtual appliance on premises | REST "Intent API", JSON, paths under `/dna/` |
| Cisco ACI (APIC) | Data center fabric: tenants, application profiles, EPGs, contracts, leaf and spine switches | APIC cluster | REST over the object model, JSON or XML, paths under `/api/` |
| Cisco Catalyst SD-WAN Manager | SD-WAN fabric: WAN edge routers, controllers, templates and policies | On premises or Cisco-hosted cloud | REST, JSON, paths under `/dataservice/` |
| Cisco NSO | Multivendor service orchestration: device configuration through NEDs, service models, transactions | Linux server | NETCONF, RESTCONF, JSON-RPC, CLI and Web UI northbound; Python and Java APIs |

| Requirement | Platform |
| --- | --- |
| Provision hundreds of branch sites with Meraki MX and MR devices from a script | Meraki Dashboard API (action batches for bulk changes) |
| Read the health of wireless clients on a campus managed by a controller on premises | Catalyst Center (Assurance APIs) |
| Create a tenant, an EPG and a contract in the data center fabric | ACI (APIC REST API) |
| List the WAN edge routers of a branch WAN and their reachability | Catalyst SD-WAN Manager |
| Push one service (for example a VPN) to Cisco and non-Cisco devices in a single transaction | NSO |

> **Exam tip.** Catalyst Center and SD-WAN Manager are controllers for one domain (campus, WAN); ACI's APIC is the controller of the fabric; NSO sits above them all and orchestrates services across vendors and domains. The Meraki dashboard is the only one that is purely cloud-hosted.

<!-- section: meraki-api | objectives: 3.2.1, 3.9.1, 3.9.3 -->
## Meraki Dashboard API

**Authentication.** Each dashboard administrator can generate up to two API keys (Organization > API & Webhooks, or My Profile). A key inherits the permissions of its administrator in every organization the administrator belongs to, does not expire, and is shown only once. SAML/SSO administrators cannot generate keys. Version 1 accepts `Authorization: Bearer <key>` (the legacy `X-Cisco-Meraki-API-Key` header is also defined). OAuth 2.0 grants give app-scoped access instead, with access tokens valid 60 minutes.

**Behaviours the exam tests:**

| Behaviour | Value |
| --- | --- |
| Missing or wrong API key | `404` ("rather than 403", says the Meraki page, whose status list also shows `401` for an invalid key) |
| Rate limit | 10 requests per second per organization, shared by every application, with a burst of 10 extra in the first second; then `429` with `Retry-After` |
| Claim endpoints | Stricter: 10 requests per 5 minutes per IP address |
| Pagination | `perPage`, `startingAfter`, `endingBefore`; the response carries a `Link` header with `first`, `prev`, `next`, `last` |
| Redirects | Any call can be redirected (`302`, or `307`/`308` for non-GET); follow them |
| Identifiers | Opaque strings (`N_24329156`, `Q234-ABCD-5678`): never parse them as numbers |

**Navigation.** Organizations contain networks, networks contain devices (identified by serial) and see clients:

| Goal | Call |
| --- | --- |
| Organizations visible to the key | `GET /organizations` |
| Networks of an organization | `GET /organizations/{organizationId}/networks` |
| Every device of an organization | `GET /organizations/{organizationId}/devices` (`perPage` 3–5000, default 1000; filters `networkIds`, `productTypes`, `serials`, `models`, `tags`) |
| Devices of one network | `GET /networks/{networkId}/devices` |
| Online/offline status of every device | `GET /organizations/{organizationId}/devices/statuses` |
| Clients seen on a network | `GET /networks/{networkId}/clients` (`timespan` in seconds, default 1 day, at most 31 days; `perPage` 3–5000, **default 10**) |
| Clients of one device | `GET /devices/{serial}/clients` |

A script that lists every device of an organization, following the pagination:

```python
import os
import time
import requests

BASE = "https://api.meraki.com/api/v1"
HEADERS = {"Authorization": f"Bearer {os.environ['MERAKI_API_KEY']}",
           "Accept": "application/json"}

def get_all(url, params=None):
    items = []
    while url:
        r = requests.get(url, headers=HEADERS, params=params, timeout=30)
        if r.status_code == 429:                      # rate limit: wait, then retry
            time.sleep(int(r.headers.get("Retry-After", "1")))
            continue
        r.raise_for_status()
        items.extend(r.json())                        # the body is a JSON list
        url = r.links.get("next", {}).get("url")      # requests parses the Link header
        params = None                                 # the next link already has the parameters
    return items

org_id = get_all(f"{BASE}/organizations")[0]["id"]
for d in get_all(f"{BASE}/organizations/{org_id}/devices", {"perPage": 1000}):
    print(d["serial"], d["model"], d["name"], d["productType"], d["lanIp"])
```

Listing the clients of a network over the last two hours, 1,000 per page:

```python
clients = get_all(f"{BASE}/networks/{network_id}/clients",
                  {"timespan": 7200, "perPage": 1000})
for c in clients:
    print(c["mac"], c["ip"], c["description"], c["vlan"], c["ssid"], c["status"])
```

Each client entry also carries `os`, `manufacturer`, `recentDeviceName`, `firstSeen`, `lastSeen` and `usage` (`sent`, `recv`).

> **Exam trap.** A call to `/networks/{networkId}/clients` without `perPage` returns only 10 clients and a `Link` header: a script that ignores pagination "loses" clients. And a `404` on a URL that looks correct is often a bad or missing API key, not a wrong path.

<!-- section: catalyst-center-api | objectives: 3.2.1, 3.9.1, 3.9.3 -->
## Cisco Catalyst Center API

Catalyst Center (formerly DNA Center) exposes the **Intent API**, northbound REST APIs (under `/dna/intent/api/` and `/dna/data/api/`, plus system calls such as authentication under `/dna/system/api/`), event notifications (for example Assurance and software image management events sent to external systems), and integration capabilities with IT systems such as ITSM, which its Platform User Guide calls **westbound** interfaces.

**Authentication in two steps:**

1. `POST /dna/system/api/v1/auth/token` with HTTP Basic authentication (base64 of `user:password`). The body returns `{"Token": "eyJ..."}`.
2. Every later request sends the token in the **`X-Auth-Token`** header. The token lives 60 minutes; after that, requests return `401` and the script requests a new token.

```python
import requests
from requests.auth import HTTPBasicAuth

BASE = "https://catalyst.example.com"
r = requests.post(f"{BASE}/dna/system/api/v1/auth/token",
                  auth=HTTPBasicAuth("netops", "example-password"), verify="ca.pem")
headers = {"X-Auth-Token": r.json()["Token"], "Accept": "application/json"}

r = requests.get(f"{BASE}/dna/intent/api/v1/network-device", headers=headers,
                 params={"family": "Switches and Hubs", "offset": 1, "limit": 500})
for dev in r.json()["response"]:
    print(dev["hostname"], dev["managementIpAddress"], dev["platformId"],
          dev["softwareVersion"], dev["reachabilityStatus"])
```

The device list (`GET /dna/intent/api/v1/network-device`) filters on any attribute (`hostname`, `managementIpAddress`, `serialNumber`, `family`, `role`, `reachabilityStatus`…), accepts `.*` wildcards (`hostname=bldg1.*`), and pages with `offset` (starts at **1**) and `limit` (at most 500). The list is wrapped in `response`, alongside a `version` field.

**Clients:**

| Goal | Call |
| --- | --- |
| List clients with filters and sorting | `GET /dna/data/api/v1/clients` (`type=Wired` or `Wireless`, `ssid`, `siteId`, `macAddress`, `ipv4Address`, `osType`, `band`; `startTime`/`endTime` in epoch milliseconds; `limit`, `offset` from 1) |
| One client by MAC address | `GET /dna/intent/api/v1/client-detail?macAddress=...` (optional `timestamp`) |
| Overall client health, wired and wireless | `GET /dna/intent/api/v1/client-health` (optional `timestamp`) |

**Asynchronous operations.** Catalyst Center APIs use a task-based response architecture: all `PUT`, `POST` and `DELETE` requests have a task-based response. A `202 Accepted` body includes a task ID and a URL to query for the task's progress, so the script keeps the task ID and polls with `GET` (since 2.3.7.6, `GET /dna/intent/api/v1/tasks/{id}`) until the task has completed or failed.

> **Exam trap.** Catalyst Center does not use `Authorization: Bearer`. The Basic header is used once, on the token request; every other call needs `X-Auth-Token`. A `401` in the middle of a long script usually means the 60-minute token expired.

<!-- section: aci-api | objectives: 3.2.1, 3.9.1 -->
## Cisco ACI: the APIC REST API

Everything in ACI is an object of the **management information tree** (MIT). Each object has a class (`fvTenant`, `fvAp`, `fvAEPg`, `fabricNode`, `topSystem`…) and a distinguished name (DN) built from relative names: `uni/tn-ExampleCorp/ap-Web/epg-Frontend`. The GUI itself uses the REST API; the **API Inspector** shows the calls it makes, and **Visore** browses the objects.

| Task | Request |
| --- | --- |
| Log in | `POST /api/aaaLogin.json` with `{"aaaUser": {"attributes": {"name": "...", "pwd": "..."}}}`; the token comes back as the cookie **`APIC-cookie`** |
| Keep the session | `GET /api/aaaRefresh.json` (default session timeout 600 seconds) |
| Read one object by DN | `GET /api/mo/uni/tn-ExampleCorp.json` |
| Read every object of a class | `GET /api/class/fvTenant.json`, or `/api/node/class/...` |
| Scope and filter | `query-target=self`, `children` or `subtree`; `target-subtree-class=`; `query-target-filter=eq(fvTenant.name,"ExampleCorp")`; `rsp-subtree=no`, `children` or `full`; `page` (from 0) and `page-size` |

The URL must end with **`.json` or `.xml`**: that suffix, not the `Accept` header, selects the format. Listing the switches and controllers of the fabric:

```python
import requests

APIC = "https://apic1.example.com"
s = requests.Session()                     # keeps the APIC-cookie between calls
login = {"aaaUser": {"attributes": {"name": "netops", "pwd": "example-password"}}}
s.post(f"{APIC}/api/aaaLogin.json", json=login, verify="ca.pem").raise_for_status()

r = s.get(f"{APIC}/api/class/fabricNode.json", verify="ca.pem")
for obj in r.json()["imdata"]:
    node = obj["fabricNode"]["attributes"]
    print(node["id"], node["name"], node["role"], node["model"], node["serial"])
```

Responses wrap the objects in `imdata`, each keyed by its class name, with the values under `attributes`. `role` tells controllers, leaf and spine switches apart; the class `topSystem` gives the same nodes with their management addresses. Beyond raw REST: the Cobra Python SDK, Ansible's `cisco.aci` collection and a Terraform provider.

<!-- section: sdwan-nso-api | objectives: 3.2.1, 3.9.1 -->
## Catalyst SD-WAN Manager and NSO APIs

**Catalyst SD-WAN.** SD-WAN Manager (formerly vManage) is the management plane and the API endpoint; SD-WAN Controller (formerly vSmart) distributes routes and policies; SD-WAN Validator (formerly vBond) authenticates and orchestrates; WAN edge routers carry the traffic. The session-based login:

1. `POST /j_security_check` with a form body `j_username=...&j_password=...`; the session comes back in the **`JSESSIONID`** cookie.
2. `GET /dataservice/client/token` returns the cross-site request forgery token in the body; send it in the **`X-XSRF-TOKEN`** header with the session cookie on every later request, `GET` included, unless the endpoint is on an allowed list (the Getting Started Guide's examples send it on a `GET` and a `POST`).
3. A session expires after 30 minutes of inactivity or 24 hours in total. Log out (`GET /logout`, with the token) to free it.

```python
import requests

VMANAGE = "https://sdwan-manager.example.com"
s = requests.Session()
s.post(f"{VMANAGE}/j_security_check",
       data={"j_username": "netops", "j_password": "example-password"}, verify="ca.pem")
s.headers["X-XSRF-TOKEN"] = s.get(f"{VMANAGE}/dataservice/client/token", verify="ca.pem").text

r = s.get(f"{VMANAGE}/dataservice/device", verify="ca.pem")
r.raise_for_status()
inventory = r.json()
```

`GET /dataservice/device` returns the device inventory as JSON. Field names and the shape of the response depend on the release: read them in the API reference of your SD-WAN Manager version before indexing the result.

**Cisco NSO.** NSO keeps the configuration of every device and service in its database (CDB), talks to devices through **NEDs** (network element drivers, for CLI, NETCONF or SNMP devices) and applies changes as transactions: all devices or none. Northbound, it offers NETCONF, RESTCONF, a JSON-RPC API, the CLI and the Web UI; Python and Java APIs serve code running inside NSO. RESTCONF is enabled in `ncs.conf` (the documentation's example listens on TCP 8080), with Basic authentication and YANG media types. Listing the managed devices:

```bash
curl -u admin:example-password \
  -H "Accept: application/yang-data+json" \
  "http://nso.example.com:8080/restconf/data/tailf-ncs:devices/device?fields=name;address"
```

```json
{
  "tailf-ncs:device": [
    { "name": "R1", "address": "198.51.100.11" },
    { "name": "SW1", "address": "198.51.100.12" }
  ]
}
```

Without `fields` (or `depth`), the same GET returns the full configuration of every device. In the NSO CLI, `show devices list` gives the same inventory.

> **Exam trap.** SD-WAN Manager authenticates with a form post to `j_security_check` and a session cookie, not with Basic authentication on each call or a bearer token; a `POST` that only carries `JSESSIONID` is refused without `X-XSRF-TOKEN`. NSO's RESTCONF path starts with the module name `tailf-ncs:`.

<!-- section: key-points -->
## Key points

- Meraki: `https://api.meraki.com/api/v1`, `Authorization: Bearer <API key>`, key tied to an administrator, `404` for a bad key, 10 requests per second per organization, `Link` header pagination with `perPage`/`startingAfter`.
- Meraki lists: `GET /organizations/{id}/devices` for devices, `GET /networks/{id}/clients?timespan=` for clients (default 1 day, maximum 31 days, 10 per page by default).
- Catalyst Center: `POST /dna/system/api/v1/auth/token` with Basic, then `X-Auth-Token` (60 minutes); devices `GET /dna/intent/api/v1/network-device` (offset from 1, limit 500), clients `GET /dna/data/api/v1/clients` and `client-detail?macAddress=`; changes return `202` with a task ID to poll.
- ACI: `POST /api/aaaLogin.json`, `APIC-cookie`, `/api/mo/<dn>.json` and `/api/class/<class>.json`, mandatory `.json`/`.xml` suffix, results in `imdata`; `fabricNode` lists the fabric.
- SD-WAN Manager: `j_security_check` form login (`j_username`, `j_password`), `JSESSIONID`, `X-XSRF-TOKEN` from `/dataservice/client/token` on every later request (unless allow-listed), devices at `/dataservice/device`.
- NSO: multivendor orchestration with NEDs and transactions; RESTCONF `GET /restconf/data/tailf-ncs:devices/device` with `fields` to trim the output.
