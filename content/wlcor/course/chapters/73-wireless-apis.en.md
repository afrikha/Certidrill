Three REST APIs give access to a Cisco wireless network: the Meraki dashboard API, the Catalyst Center API and RESTCONF on the Catalyst 9800. All of them use HTTPS and JSON, but the login, the paths and the way to report a result are different. The exam shows a request or an answer and asks what it means. This chapter gives the method, then reads real wireless examples from each API. NETCONF and YANG are in chapter 72.

<!-- section: compare-apis | objectives: 7.3.1 -->
## Three APIs, three places

| | Meraki dashboard API | Catalyst Center API | RESTCONF on the 9800 |
| --- | --- | --- | --- |
| Where the request goes | The cloud, `https://api.meraki.com/api/v1` | Your Catalyst Center | One controller |
| What it sees | Organizations, networks, devices, SSIDs | Sites, clients, issues, SSID design | The YANG tree of this controller |
| Authentication | `Authorization: Bearer` + API key | `X-Auth-Token` + token valid for one hour | Basic, with a user of privilege level 15 |
| Result of a change | Usually in the answer itself | `202` + a task to follow | `201` or `204` |
| Body format | JSON | JSON | JSON or XML |

A device in the wrong column can't be reached: the dashboard API doesn't configure a WLAN on a 9800 that Catalyst Center manages.

**The method for any exhibit:**

1. Read the **method**: `GET` reads, `POST` creates or starts an action, `PUT` and `PATCH` change, `DELETE` deletes.
2. Read the **path** from left to right: it names the object, from the largest to the smallest.
3. Read the **status code** before the body.
4. In the body, note whether the data is a list `[ ]` or an object `{ }`.

| Code | Meaning | First thing to check |
| --- | --- | --- |
| 200, 201, 204 | Success; created; success without a body | An empty body with 204 is normal |
| 202 | Accepted, **not finished** | The task |
| 400 | Bad request | Parameters, JSON body |
| 401 | Not authenticated | Key or token missing, wrong or expired |
| 403 | Authenticated, not allowed | The rights of the account |
| 404 | Not found | Path, identifier |
| 429 | Too many requests | Speed of the script |

<!-- section: dashboard-api | objectives: 7.3.1 -->
## Meraki dashboard: reading the SSIDs of a network

The identifiers follow the hierarchy of the dashboard: organization, network, device. You ask for the organizations first, then the networks of one organization, then the objects of a network.

```bash
curl -s https://api.meraki.com/api/v1/networks/N_1234/wireless/ssids \
  -H "Authorization: Bearer $MERAKI_DASHBOARD_API_KEY"
```

The answer, shortened to two SSIDs and to the useful fields:

```json
[
  {
    "number": 0,
    "name": "Corp",
    "enabled": true,
    "authMode": "8021x-radius",
    "wpaEncryptionMode": "WPA3 only",
    "ipAssignmentMode": "Bridge mode",
    "visible": true
  },
  {
    "number": 3,
    "name": "Scanners",
    "enabled": true,
    "authMode": "psk",
    "encryptionMode": "wpa",
    "wpaEncryptionMode": "WPA2 only",
    "ipAssignmentMode": "NAT mode",
    "visible": false
  }
]
```

- The body is a **list**: each SSID is an object.
- `number` identifies the SSID in the network, from 0 to 14. To change *Scanners*, the request is `PUT /networks/N_1234/wireless/ssids/3`. The **name** is never in the path.
- `authMode` is the association method: `psk`, `8021x-radius`, `open`, `open-enhanced` (OWE), and others.
- `visible: false` means that the name isn't broadcast. The SSID still works, because `enabled` is true.
- `ipAssignmentMode` tells who gives the addresses. In *Bridge mode*, it is the DHCP server of the LAN. In *NAT mode*, it is the access point.

> **Exam trap.** `"encryptionMode": "wpa"` doesn't mean WPA version 1. The version is in `wpaEncryptionMode`: here, `WPA2 only`.

Two monitoring calls are useful for a support team:

| Call | Answer |
| --- | --- |
| `GET /networks/{networkId}/wireless/connectionStats` | Counters: `assoc`, `auth`, `dhcp` and `dns` count the **failures** at each step; `success` counts the successful connections |
| `GET /networks/{networkId}/wireless/failedConnections` | One line per failure, with `clientMac`, `ssidNumber`, `failureStep` |

With `{"assoc": 1, "auth": 40, "dhcp": 0, "dns": 0, "success": 210}`, the network has 41 failures, and 40 of them are at authentication. Look at the RADIUS server or the keys, not at the DHCP scope.

One request covers **7 days** at most. For a month, send several requests, each with its own `t0` and `t1`, and add the counters.

Two other calls answer frequent questions:

- `GET /networks/{networkId}/wireless/airMarshal` lists the foreign SSIDs that were heard. The type `rogue` was seen on your LAN and isn't on the allow list; `spoof` has the name of one of your SSIDs.
- `GET /devices/{serial}/wireless/status` shows each SSID of one access point. With `enabled: true` and `broadcasting: false`, the SSID is outside its availability schedule.

<!-- section: limits-pagination | objectives: 7.3.1 -->
## Meraki dashboard: limits, pages and batches

**Rate limit.** An organization accepts **10 requests per second**, shared by all applications that use it, with 10 more in the first second. A source IP address can send 100 per second. Beyond that, the answer is **429**, and the `Retry-After` header gives the number of seconds to wait.

A script that works alone can therefore fail when a colleague starts another one. A new API key doesn't help: the limit belongs to the organization, not to the key.

**Pagination.** Long lists arrive in pages. `perPage` gives the size, and `startingAfter` or `endingBefore` the position. The simplest way is to read the **`Link`** header and to follow the address marked `next`, until there is none.

> **Exam trap.** A script reports 1,000 clients at every site, always exactly 1,000. The code is 200 and there is no error. It reads only the first page. An incomplete list isn't a rate problem, which would give a 429.

This function handles both limits:

```python
def get_all(url, headers):
    rows = []
    while url:
        resp = requests.get(url, headers=headers, timeout=10)
        if resp.status_code == 429:
            time.sleep(int(resp.headers["Retry-After"]))
            continue
        resp.raise_for_status()
        rows.extend(resp.json())
        url = resp.links.get("next", {}).get("url")
    return rows
```

After a 429, `continue` sends the **same** request again, because `url` hasn't changed. `resp.links` is the `Link` header, already decoded. Without `continue`, the script would read `Link` in the 429, find no `next`, and return an incomplete list without an error. On the last page there is no `next` either: `url` becomes `None`, and the loop stops. If you delete the last line of the loop, the script asks for the first page forever.

**Action batches.** One `POST` to `/organizations/{organizationId}/actionBatches` can hold many changes. All of them succeed, or none is applied. A synchronous batch holds up to 20 actions, an asynchronous one up to 100. The batch runs only when `confirmed` is true.

| Need | Answer |
| --- | --- |
| Read 5,000 clients | Pagination |
| Change 60 objects without a 429 | Asynchronous action batch |
| Know at once that something happens | Webhook, instead of a `GET` every minute |

<!-- section: catalyst-center | objectives: 7.3.1 -->
## Catalyst Center: clients, SSIDs and tasks

The script first asks for a token, with a user name and a password in Basic authentication:

`POST /dna/system/api/v1/auth/token`

The answer contains `Token`. All the other calls send it in the header `X-Auth-Token`. After one hour, it isn't valid any more, and the answer is 401.

| Call | Use |
| --- | --- |
| `GET /dna/intent/api/v1/client-health` | Share of clients in good health, wired and wireless |
| `GET /dna/intent/api/v1/client-detail?macAddress=...` | One client in detail |
| `GET /dna/data/api/v1/assuranceIssues` | Issues, with priority, status and suggested actions |
| `GET /dna/intent/api/v1/sites/{siteId}/wirelessSettings/ssids` | SSIDs of a site |
| `POST` on the same path | Creates an SSID; the site must be **Global** |
| `POST /dna/intent/api/v1/wirelessControllers/{deviceId}/provision` | Sends the design to a controller |

Times are in **milliseconds** since 1970, not in seconds. Without `startTime` and `endTime`, `assuranceIssues` covers the last 24 hours only. Its `offset` starts at 1: with pages of 100, the second page starts at 101.

Part of a `client-detail` answer:

```json
{
  "detail": {
    "hostType": "WIRELESS",
    "connectionStatus": "CONNECTED",
    "ssid": "Corp",
    "clientConnection": "AP1",
    "rssi": "-79.0",
    "avgRssi": "-64.0",
    "snr": "12.0",
    "avgSnr": "29.0",
    "issueCount": 0
  }
}
```

The client is connected through AP1. `rssi` and `snr` are the **minimum** values, and `avgRssi` and `avgSnr` the averages. This client had a weak moment, but its usual signal is good. Note the quotes: these numbers are strings, so a script must convert them before a comparison.

**Changes are asynchronous.** A `POST` that creates an SSID answers `202` with a task:

```json
{
  "response": {
    "taskId": "0193d7a2-8e40-7b16-a5c9-61e0f4b27c38",
    "url": "/api/v1/task/0193d7a2-8e40-7b16-a5c9-61e0f4b27c38"
  },
  "version": "1.0"
}
```

Then `GET /dna/intent/api/v1/tasks/{id}` gives the `status`: `PENDING`, `SUCCESS` or `FAILURE`. A task created a moment ago can answer 404 for a short time: wait for `Retry-After`, then ask again. After a failure, the call `/tasks/{id}/detail` gives the `failureReason`.

> **Exam trap.** `202` isn't "the SSID is on the air". First, the task can still fail. Second, creating an SSID is a **design** step: it must be in a wireless network profile, and the controller must be provisioned (chapter 48).

<!-- section: restconf | objectives: 7.3.1 -->
## RESTCONF on the Catalyst 9800

RESTCONF (RFC 8040) gives access to the YANG models of the controller over HTTPS. It needs the same AAA configuration as NETCONF, and these commands:

```text
WLC-1(config)# ip http secure-server
WLC-1(config)# restconf
```

The web server process, `nginx`, must be running for RESTCONF. NETCONF doesn't need it.

This request reads the policy tag of each access point:

```bash
curl -s -u netops https://wlc-1.example.com/restconf/data/Cisco-IOS-XE-wireless-ap-cfg:ap-cfg-data/ap-tags \
  -H "Accept: application/yang-data+json"
```

```json
{
  "Cisco-IOS-XE-wireless-ap-cfg:ap-tags": {
    "ap-tag": [
      {"ap-mac": "00:00:5e:00:53:01", "policy-tag": "OFFICE"},
      {"ap-mac": "00:00:5e:00:53:02", "policy-tag": "WAREHOUSE"}
    ]
  }
}
```

The path has fixed parts: `/restconf/data/`, then the **module name**, a colon, and the first container. The next names go down the tree. Configuration is in `-cfg` modules; for live client data, use `Cisco-IOS-XE-wireless-client-oper:client-oper-data`, where `traffic-stats` contains `most-recent-rssi` and `most-recent-snr`. The parameter `fields` limits the answer: `?fields=ap-tag(ap-mac;policy-tag)` returns only these two leaves of each entry.

| Method on `ap-tags` | Effect | Code |
| --- | --- | --- |
| `GET` | Reads the tags | 200 |
| `PATCH` | **Merges**: changes the access points in the body, keeps the others | 204 |
| `PUT` | **Replaces** the whole resource: entries that aren't in the body disappear | 204 |
| `POST` | Creates a child entry; if it already exists, 409 | 201 |
| `DELETE` | Deletes the resource | 204 |

To move one access point to another policy tag, send a `PATCH` with this access point only, and the header `Content-Type: application/yang-data+json`. The access point then leaves the controller and joins again, as after the same change in the CLI (chapter 41).

> **Exam trap.** `PUT` with one access point in the body looks harmless. On the container `ap-tags`, it removes the tag assignments of all the other access points.

RESTCONF has no `lock` and no confirmed commit. If the change can cut your own access, NETCONF is the better tool.

<!-- section: diagnose | objectives: 7.3.1 -->
## Which API, and what went wrong

| Situation | Answer |
| --- | --- |
| Disable an SSID in 40 networks of the dashboard | Dashboard API, action batch |
| Read the open issues of all buildings | Catalyst Center, `assuranceIssues` |
| Read the live SNR of clients on one 9800 | RESTCONF, `client-oper` |
| 401 on a dashboard call that uses `X-Auth-Token` | Wrong header: use `Authorization: Bearer` |
| 401 from Catalyst Center after an hour of work | Expired token: ask for a new one |
| 200, but some clients are missing | Read the next pages |
| RESTCONF doesn't answer, SSH works | `restconf` or `ip http secure-server` missing |

<!-- section: key-points -->
## Key points

- Dashboard: `Authorization: Bearer`. Catalyst Center: `X-Auth-Token`, one hour. RESTCONF: Basic, level 15.
- The path of an SSID on the dashboard uses its **number**, 0 to 14.
- 10 requests per second for each organization; 429 means wait for `Retry-After`.
- Follow the `Link` header, or the list is incomplete.
- `202` starts a task: read its status, then its failure reason.
- In RESTCONF, `PATCH` merges and `PUT` replaces.
- `connectionStats` counts failures by step: the largest one tells where to look.
