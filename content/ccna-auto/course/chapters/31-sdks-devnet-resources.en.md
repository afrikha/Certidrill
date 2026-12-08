A software development kit (SDK) wraps a REST API in a library: instead of building URLs, headers and JSON by hand, the script calls methods. The exam shows a short extract of SDK documentation and asks which line lists organizations, sends a Webex message or reads a device list, or what the SDK does for you. It also asks which DevNet resource fits a situation: a lab to test against, sample code, a tutorial, documentation, the community or support. This chapter covers the Meraki, Catalyst Center and Webex Python SDKs, then the DevNet resources.

<!-- section: sdk-benefits | objectives: 3.1.1 -->
## What an SDK adds to raw REST calls

| Task | With `requests` | With the SDK |
| --- | --- | --- |
| Authentication | Build the header; for Catalyst Center, request the token and renew it when it expires | Pass credentials once (or set an environment variable); the SDK sends and renews them |
| URLs | Write the base URL, version and path | Call a method named after the operation |
| Pagination | Follow `Link` headers or offsets yourself | One argument such as `total_pages="all"` |
| Rate limits | Catch `429`, read `Retry-After`, sleep | Retried automatically (Meraki and Webex SDKs) |
| Errors | Check `status_code`, parse the error body | The SDK raises its own exception with the status and message |
| Response data | `response.json()` | Already decoded: lists and dictionaries, or objects with attributes |

The price: one more dependency to install and keep up to date, a library version that must match the API version, and a layer that can hide what is sent on the wire. When a method is missing from the SDK, you are back to raw REST calls.

Cisco SDKs used in the exam's scenarios:

| Platform | Package (`pip install`) | Import and client | Credentials read from |
| --- | --- | --- | --- |
| Meraki Dashboard | `meraki` | `import meraki`, `meraki.DashboardAPI()` | `MERAKI_DASHBOARD_API_KEY` |
| Catalyst Center | `catalystcentersdk` | `from catalystcentersdk import api`, `api.CatalystCenterAPI(...)` | `CATALYST_CENTER_USERNAME`, `CATALYST_CENTER_PASSWORD` (or arguments) |
| Webex | `webexpythonsdk` | `from webexpythonsdk import WebexAPI`, `WebexAPI()` | `WEBEX_ACCESS_TOKEN` |

Install SDKs in a virtual environment and pin their versions, so that the script keeps working when a new SDK release changes method names or defaults:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install meraki catalystcentersdk webexpythonsdk
pip freeze > requirements.txt     # pin the exact versions for the next install
export MERAKI_DASHBOARD_API_KEY="..."   # secrets in the environment, never in the code
```

> **Exam trap.** The Webex package was previously published as `webexteamssdk`, whose client read the token from `WEBEX_TEAMS_ACCESS_TOKEN`. With `webexpythonsdk`, the variable is `WEBEX_ACCESS_TOKEN`; setting the old one leaves the client without a token.

<!-- section: meraki-sdk | objectives: 3.1.1 -->
## The Meraki Dashboard API Python library

The library mirrors the API reference: every operation has an operation ID such as `getOrganizationNetworks`, and the SDK exposes it as a method of a **scope** object (`organizations`, `networks`, `devices`, `appliance`, `switch`, `wireless`…). Path parameters become positional arguments; query and body parameters become keyword arguments with the same names.

```python
import meraki

# The key comes from the MERAKI_DASHBOARD_API_KEY environment variable
dashboard = meraki.DashboardAPI(output_log=False)

orgs = dashboard.organizations.getOrganizations()
org_id = orgs[0]["id"]

networks = dashboard.organizations.getOrganizationNetworks(org_id, total_pages="all")
switches = dashboard.organizations.getOrganizationDevices(
    org_id, total_pages="all", productTypes=["switch"])

for device in switches:
    print(device["name"], device["model"], device["serial"])
```

Reading the documentation extract "Get Organization Devices: `GET /organizations/{organizationId}/devices`, query parameters `perPage`, `startingAfter`, `productTypes`…" gives the call above: scope `organizations`, method `getOrganizationDevices`, `organizationId` positional, the rest as keywords.

| Behaviour | Default in the library |
| --- | --- |
| API key | Read from `MERAKI_DASHBOARD_API_KEY` unless passed as `api_key=` |
| Base URL | `https://api.meraki.com/api/v1` |
| `429` responses | Waits for `Retry-After` and retries (`wait_on_rate_limit` on) |
| Pagination | One page unless `total_pages` is set (`"all"` or `-1` for every page) |
| Logging | Every request logged to a file and to the console; `output_log=False` stops the log file, `suppress_logging=True` stops logging |
| Return values | Decoded JSON: lists of dictionaries, read with `device["name"]` |

Errors raise `meraki.APIError`, whose attributes include `status`, `reason` and `message` (the error body):

```python
try:
    dashboard.networks.getNetwork("L_000000000000000000")
except meraki.APIError as err:
    print(err.status, err.reason, err.message)
```

The library also ships an asynchronous client, `meraki.aio.AsyncDashboardAPI`, for many concurrent calls with `asyncio`.

<!-- section: catalyst-center-sdk | objectives: 3.1.1 -->
## The Catalyst Center Python SDK

`catalystcentersdk` wraps the Catalyst Center intent API. The client takes the base URL, the API version that matches the appliance release, the credentials and the TLS verification flag. It obtains the token itself and, as its documentation says, generates a new one each time the token becomes invalid: no `X-Auth-Token` handling in the script.

```python
import os
from catalystcentersdk import api

catalyst = api.CatalystCenterAPI(
    base_url="https://catalyst-center.example.com:443",
    version="2.3.7.6",
    username="netops",
    password=os.environ["CC_PASSWORD"],
    verify=False,          # lab appliance with a self-signed certificate
)

devices = catalyst.devices.get_device_list(family="Switches and Hubs")
for device in devices.response:
    print(device.hostname, device.managementIpAddress, device.softwareVersion)
```

- Methods are grouped by API category (`devices`, `sites`, `clients`…) and named in `snake_case` after the operation: "Get Device list" becomes `devices.get_device_list()`.
- Query parameters are keyword arguments, named as the SDK documentation lists them (`family=` above).
- The returned object keeps the API's JSON shape (the list is under `response`) and allows attribute access: `devices.response[0].hostname`.
- `version` must be one the SDK supports for your appliance; a mismatch selects the wrong set of operations.
- Errors raise the SDK's `ApiError`.

The longer-standing package **`dnacentersdk`** (still named after DNA Center, and still documented for current Catalyst Center API versions) works the same way: `from dnacentersdk import DNACenterAPI`, then `DNACenterAPI(username=..., password=..., base_url=..., version=..., verify=...)`, or no arguments at all if the `DNA_CENTER_USERNAME`, `DNA_CENTER_PASSWORD`, `DNA_CENTER_BASE_URL`, `DNA_CENTER_VERSION` and `DNA_CENTER_VERIFY` environment variables are set; without credentials the constructor raises `AccessTokenError`, and an unknown `version` raises `VersionError`. Its methods carry the same names, such as `devices.get_device_list()`.

<!-- section: webex-sdk | objectives: 3.1.1 -->
## The Webex Python SDK

`webexpythonsdk` maps each Webex API resource to an attribute of the client: `api.rooms`, `api.memberships`, `api.messages`, `api.people`, `api.webhooks`, `api.teams`. Methods are `list()`, `get()`, `create()`, `update()` and `delete()`.

```python
from webexpythonsdk import WebexAPI

api = WebexAPI()                              # token from WEBEX_ACCESS_TOKEN

me = api.people.me()
room = api.rooms.create("NOC changes")
api.memberships.create(roomId=room.id, personEmail="operator@example.com")
api.messages.create(roomId=room.id, markdown="Change **CHG0042** completed")

for space in api.rooms.list():                # pages are fetched as you iterate
    print(space.title)
```

| Point | Behaviour |
| --- | --- |
| Return values | Objects with attributes named like the JSON fields: `room.id`, `room.title`, `me.emails` |
| Lists | `list()` returns a generator container that requests the next pages automatically; wrap it in `list(...)` to get all items at once |
| Errors | `webexpythonsdk.ApiError` with `status_code`, `message` and `tracking_id`; `RateLimitError` carries `retry_after` |
| Token | `WEBEX_ACCESS_TOKEN` or `WebexAPI(access_token=...)` |

> **Exam trap.** Each SDK returns data in its own way. Meraki gives dictionaries (`device["name"]`), Webex gives objects (`room.title`), and Catalyst Center keeps the `response` wrapper (`devices.response`). Code that uses the wrong access style fails with `TypeError` or `AttributeError` even though the API call succeeded.

> **Exam tip.** To build a call from SDK documentation, find the client class and how it gets credentials, the scope or category, the method name, which arguments are positional (path parameters) and which are keywords, and the shape of the return value.

<!-- section: devnet-resources | objectives: 3.7.1 -->
## DevNet resources

Cisco DevNet (`developer.cisco.com`) is Cisco's developer program. The exam topic names six resources:

| Resource | What it gives | Choose it when |
| --- | --- | --- |
| **Sandbox** | Free lab environments on real Cisco platforms, provisioned with credentials and APIs | You need a platform (Catalyst Center, IOS XE on Catalyst 8000V, NX-OS, Meraki, ACI, NSO…) to test code against without touching production |
| **Code Exchange** | A catalog of sample solutions, scripts, SDKs and tools in Git repositories, from Cisco and the community | You want existing code to reuse or adapt before writing your own |
| **Learning Labs** | Step-by-step tutorials grouped into modules and learning tracks | You need to learn a technology or an API from the start |
| **API documentation** | Reference of each platform's operations, parameters, schemas, authentication and SDKs, under `developer.cisco.com/docs` | You need the exact path, parameters or response format of an operation |
| **Community** (forums) | The DevNet area of the Cisco Community, where developers and Cisco staff discuss API questions, problems and workarounds | You have a "how do I…" question or want to see whether others hit the same problem |
| **Support** | DevNet's developer support page now leads to the Cisco Community DevNet area; a defect of a Cisco product you own goes through that product's support contract | You found a problem and need help from Cisco or the community |

Sandboxes come in two kinds:

| Kind | Access | Use |
| --- | --- | --- |
| **Always-on** | Open right away: no booking, no waiting, no setup | Quick API tests, exploring responses |
| **Reservable** (on demand) | Reserved for yourself for the hours or days you need, up to seven days; the reservation can be extended or ended early | Configuration changes on devices held for you alone, longer projects |

Worked scenarios:

| Scenario | Resource |
| --- | --- |
| A team wants to check that a provisioning script works against Catalyst Center before the change window, and must change configurations | Reservable Sandbox |
| An engineer wants to see the JSON a Meraki call returns, today, in a few minutes | Always-on Sandbox, or the API documentation's example responses |
| A developer looks for an existing script that exports Webex space members | Code Exchange |
| A newcomer must learn what NETCONF and YANG are before using them | Learning Labs |
| A script needs the name of the query parameter that filters devices by family | API documentation |
| An API keeps returning `500` to a documented, valid request | The community, to see whether others report it and to get Cisco staff's attention; the product's support contract if you own the product |

> **Exam trap.** An always-on sandbox is the wrong answer when the scenario requires changing the configuration on devices that nobody else uses, or keeping them for days: reserve a sandbox. And Code Exchange gives code, not a test environment; the Sandbox gives the environment, not the code.

> **Exam tip.** Map the verb of the scenario: *test* or *try* code against a platform, Sandbox; *find* or *reuse* sample code, Code Exchange; *learn*, Learning Labs; *look up* an endpoint or parameter, API documentation; *ask* or *discuss*, the community.

<!-- section: key-points -->
## Key points

- An SDK handles authentication (including token renewal), URLs, pagination, rate-limit retries, errors and decoding; the cost is a dependency tied to an API version.
- Meraki: `meraki.DashboardAPI()`, key from `MERAKI_DASHBOARD_API_KEY`, `dashboard.<scope>.<operationId>()`, `total_pages="all"`, dictionaries, `meraki.APIError`.
- Catalyst Center: `api.CatalystCenterAPI(base_url=, version=, username=, password=, verify=)`, `devices.get_device_list()`, result under `.response`, token handled by the SDK.
- Webex: `WebexAPI()`, token from `WEBEX_ACCESS_TOKEN`, `api.rooms/memberships/messages.create()`, objects with attributes, lists paged automatically.
- DevNet: Sandbox (test environment; always-on or reservable up to seven days), Code Exchange (sample code), Learning Labs (tutorials), API documentation (reference), community (questions, problems and workarounds, where DevNet support now leads).
