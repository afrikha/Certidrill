SD-WAN Manager (formerly vManage) exposes everything it shows in its GUI through a REST API, and it is also the place where software images are stored and pushed to the overlay. This chapter covers the two "Describe" objectives of that area: REST API monitoring (authentication, monitoring endpoints, pagination and rate limits) and software image management (repository, upgrade, activation, default version and the rules that protect the overlay during an upgrade).

<!-- section: rest-api-basics | objectives: 6.3.1 -->
## The SD-WAN Manager REST API

The Cisco Catalyst SD-WAN Manager API is a REST API for configuring and monitoring the devices of the overlay. Typical uses are provisioning, network visibility (feeding monitoring tools with device status and performance data), integration with third-party tools and "network as code".

| Point | Detail |
| --- | --- |
| Base path | `https://` + Manager address + `/dataservice/` + endpoint, for example `/dataservice/device` |
| Interactive documentation | `https://` + Manager address + `/apidocs`, where an administrator can browse and try the endpoints |
| Data format | JSON (`Content-Type: application/json`) |
| Data sources | Configuration database, statistics database, and the devices themselves (real-time queries) |

The three data sources explain most API behaviour: configuration objects (templates, policies) come from the configuration database, historical statistics from the statistics database, and real-time state is fetched from the device when you call the endpoint.

<!-- section: rest-api-authentication | objectives: 6.3.1 -->
## Authentication: JWT and sessions

Since Release **20.18.1**, SD-WAN Manager supports **JSON Web Token (JWT)** authentication; the older **session-based** method (JSESSIONID cookie) is still supported for backward compatibility.

| Step | JWT-based | Session-based |
| --- | --- | --- |
| Log in | `POST /jwt/login`, JSON body with `username`, `password` and optional `duration` (1 to 604800 seconds, default **1800**) | `POST /j_security_check`, form body `j_username` and `j_password` (`application/x-www-form-urlencoded`) |
| Result | JSON with `token` (access token), `refresh` (refresh token) and `csrf` | Empty body; `JSESSIONID` cookie in the response header. An HTML login page in the body means failure |
| XSRF token | Already in the `csrf` claim | `GET /dataservice/client/token` |
| API call | `Authorization: Bearer` + token; add `X-XSRF-TOKEN` for POST | `Cookie: JSESSIONID=...`; add `X-XSRF-TOKEN` for POST |
| Renew | `POST /jwt/refresh` with the refresh token | Log in again |
| End | **No logout endpoint**: request short-lived tokens | `POST /logout` to release the session |

A JWT login and a first monitoring call look like this (variables hold the Manager address and the token returned by the login):

```bash
curl -X POST "https://$MANAGER/jwt/login" \
  -H "Content-Type: application/json" \
  -d @login.json

curl -X GET "https://$MANAGER/dataservice/device" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN"
```

```json
{
  "username": "apiuser",
  "password": "REPLACE_WITH_PASSWORD",
  "duration": 1800
}
```

A failed JWT login returns HTTP **401**. GET requests are idempotent and need only the token or cookie; POST requests usually change state and need the XSRF token too.

> **Exam trap.** With JWT there is no logout call. If a question asks how to make sure a token cannot be reused after a script finishes, the answer is a short `duration`, not `POST /logout` (that belongs to session-based authentication).

<!-- section: rest-api-monitoring | objectives: 6.3.1 -->
## Monitoring endpoints, pagination and rate limits

| Need | Endpoint |
| --- | --- |
| Inventory and status of every connected device | `GET /dataservice/device` (fields such as `system-ip`, `host-name`, `reachability`, `status`, `personality`, `version`, `site-id`, `bfdSessionsUp`, `controlConnections`, `ompPeers`) |
| Control components and WAN Edge lists | `GET /dataservice/system/device/controllers`, `GET /dataservice/system/device/vedges` |
| Real-time device state | `/dataservice/device/control/connections`, `/dataservice/device/bfd/sessions`, `/dataservice/device/omp/peers`, `/dataservice/device/interface`, each with `?deviceId=` |
| Alarms | `GET /dataservice/alarms?query=...` if the query is under 2048 characters; otherwise, and **recommended**, `POST /dataservice/alarms` with the query in the body |
| Fields usable in an alarm query | `GET /dataservice/alarms/fields` |
| Events | `GET` or `POST /dataservice/events`, same query format |

An alarm query is a JSON rule set. This one, from the API reference, asks for critical alarms of the last 3 hours:

```json
{
  "query": {
    "condition": "AND",
    "rules": [
      {
        "value": ["3"],
        "field": "entry_time",
        "type": "date",
        "operator": "last_n_hours"
      },
      {
        "value": ["Critical"],
        "field": "severity",
        "type": "string",
        "operator": "in"
      }
    ]
  }
}
```

With `AND`, a record must match every rule; with `OR`, at least one. The `value` of an `in` rule is an array, so `["Critical", "Major"]` in one rule returns both severities.

Pagination depends on the data source, and works on a snapshot taken when the API is called:

| Data source | Pagination | Example |
| --- | --- | --- |
| Configuration database | `offset` and `limit` query parameters | `GET /template/feature?offset=1&limit=10` |
| Statistics database | `scrollId` and `count` | `GET /statistics/approute/page?scrollId=...&count=10` |
| Device (real-time) | Decided by the device | |

Sorting and filtering are available only for the device state and statistics APIs.

| Rate limit | Value |
| --- | --- |
| Statistics bulk API `/dataservice/data/device/statistics/` | **2 concurrent requests** |
| Concurrent sessions on SD-WAN Manager | **250** on the rate limits page; the authentication page says 100, with the least recently used session invalidated |
| Bulk API (since 20.6) | **48 requests per minute** |
| All other APIs (since 20.6) | **100 requests per second** |

> **Exam tip.** Real-time monitoring APIs query the device on every call and are very CPU-intensive: use them for troubleshooting, not for continuous polling. For dashboards and trend collection, use the statistics and bulk APIs.

<!-- section: software-repository | objectives: 6.4.1 -->
## Software repository

Before any upgrade, the image must be in the repository: **Maintenance > Software Repository > Software Images > Add New Software**.

| Location | How devices download the image |
| --- | --- |
| **Manager** | Stored on SD-WAN Manager, downloaded over the **control plane** connection. Devices throttle that traffic, so for large files Manager may not be able to follow the installation |
| **Remote Server - Manager** | Stored on SD-WAN Manager, downloaded **out of band** through a Manager interface in the management VPN (typically VPN 512) |
| **Remote Server** (since 20.7.1, preferred) | Stored on a registered FTP, HTTP or SCP server; Manager sends the URL and the device downloads directly |

Remote servers are registered first with **Add Remote Server** on the same page. Virtual images (for example the DRE container used by AppQoE) go under **Virtual Images**. **Software Maintenance Upgrades (SMUs)**, supported since 17.9.1a, are point fixes for a released image: the SMU filename carries the base image version and the defect ID, and an SMU is either **hot** (non-reload, effective after activation) or **cold** (effective after a reload).

<!-- section: software-upgrade | objectives: 6.4.1 -->
## Upgrade, activation and default version

Under **Maintenance > Software Upgrade**, tabs **WAN Edge**, **Control Components** and **Manager** list devices with their current and available versions.

| Action | Effect |
| --- | --- |
| **Upgrade** | Downloads and installs a later image. With **Activate and Reboot** checked, the device reboots on it; unchecked, the image is only installed |
| **Activate** | Reboots the device on an image already installed; can be a later or an **earlier** release |
| **Set Default Version** | Overwrites the **factory-default** image with a chosen one; do it only after the image is verified in production |
| **Delete Available Software** | Deletes a chosen software image from the selected devices (on the CLI, the active image can never be removed) |

Rules that protect the overlay:

- In a group upgrade, the order is **SD-WAN Validator, then SD-WAN Controller, then edge devices**; up to **40 edge devices** are upgraded in parallel, depending on CPU. **SD-WAN Manager cannot be part of a group upgrade**: it is upgraded and rebooted by itself.
- If the control connection to SD-WAN Manager is not up within **5 minutes** after the reboot (12 minutes for vEdge devices), Manager **automatically reverts** the device to the previous image.
- The upgrade process installs only later releases; going back means activating an image still installed. Each installed release keeps the configuration it had when last active.
- Devices of the same site are upgraded **sequentially**; since 20.18.1, a failure skips the remaining devices of that site.
- SD-WAN Manager 20.18.x supports devices up to **N-2 long-lived** releases; an upgrade of SD-WAN Manager itself from the GUI is **blocked** if older devices exist. From the CLI it goes ahead, and a banner recommends upgrading those devices.
- **Workflows > Workflow Library** offers a Software Upgrade workflow for edges (20.8.1, schedulable since 20.9.1) and, since 20.18.1, a Control Components upgrade workflow that upgrades **Manager, then Validator, then Controller**.

From the CLI, the same steps are `request platform software sdwan software install` (file path in bootflash, optional `vpn`, `reboot`, `download-timeout` 1 to 1440 minutes, default 60), `... software activate`, `... software set-default`, `... software remove` (never the active image) and `... software upgrade-confirm`. With `sdwan system upgrade-confirm` configured, a manual upgrade must be confirmed in time or the device reverts; SD-WAN Manager issues the confirmation itself after its own upgrades.

```text
Edge1# show sdwan software
VERSION          ACTIVE  DEFAULT  PREVIOUS  CONFIRMED  TIMESTAMP
---------------------------------------------------------------------------
16.10.3.0.0      false   true     true      user       2020-06-08T13:32:21-00:00
17.03.05.0.6600  true    false    false     user       2022-07-19T23:35:54-00:00
Total Space:387M Used Space:130M Available Space:253M
```

The device runs 17.03.05 (ACTIVE true), which was confirmed; 16.10.3 is the previous image and is still the **default**, so `set-default` has not been run for the new release.

> **Exam trap.** An upgrade that reboots, comes back and then returns to the old image on its own is the automatic revert: the device did not rebuild its control connection to SD-WAN Manager in time. Check reachability and the control plane before retrying.

<!-- section: key-points -->
## Key points

- The API lives under `/dataservice`, documented at `/apidocs`; JWT since 20.18.1 (`/jwt/login`, Bearer token, `csrf`, no logout), sessions with `/j_security_check`, JSESSIONID, `/dataservice/client/token`, `/logout`.
- `GET /dataservice/device` for inventory; alarms through `POST /dataservice/alarms` with a JSON query; real-time endpoints for troubleshooting only.
- Pagination: offset/limit for configuration, scrollId/count for statistics; limits: 2 concurrent bulk statistics requests, 48 bulk requests per minute, 100 other requests per second.
- Repository: Manager (control plane), Remote Server - Manager (out of band), Remote Server (FTP, HTTP or SCP).
- Upgrade order Validator, Controller, edges; Manager alone; automatic revert after 5 minutes without a control connection; Set Default Version replaces the factory image.
