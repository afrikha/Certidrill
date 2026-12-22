Topic 1.4 asks you to construct a Python solution that manages VLANs, OSPF, asset data, interface settings and ACLs. The exam shows incomplete or broken code and asks which line, payload, method or library call completes it: a `requests` call to a RESTCONF resource on IOS XE, an `ncclient` session that edits the candidate datastore, or a call to a Cisco SDK (Catalyst Center, Meraki). CCNA Automation basics (Python syntax, JSON, `requests.get`) are assumed. This chapter is written for Cisco IOS XE 17.18.x, Catalyst Center API 3.1.6 (`dnacentersdk` keeps the old DNA Center name) and Meraki Dashboard API v1; RESTCONF URIs and methods in depth are in chapter 13, REST pagination, rate limits and token handling in chapter 16.

<!-- section: python-toolset | objectives: 1.4.1 -->
## Choosing the Python interface

| Requirement | Python tool | Interface |
| --- | --- | --- |
| Change one IOS XE device through its YANG models over HTTPS | `requests` | RESTCONF (RFC 8040), port 443, `application/yang-data+json` |
| Stage several changes and apply them all or none, with automatic rollback if the device becomes unreachable | `ncclient` | NETCONF over SSH, port 830, candidate datastore and confirmed commit |
| Manage many devices through a controller (inventory, templates, intent) | `dnacentersdk` | Catalyst Center Intent API |
| Configure cloud-managed switch ports, VLANs or switch ACLs | `meraki` | Meraki Dashboard API v1 |

A controller SDK wraps authentication, retries and pagination; a device interface (RESTCONF, NETCONF) gives full control of the YANG model but leaves those tasks to your code. CLI screen scraping over SSH stays the last resort, used only when no model-driven interface exists for the feature.

<!-- section: restconf-requests | objectives: 1.4.1 -->
## Configuring IOS XE with requests and RESTCONF

RESTCONF needs `restconf` and `ip http secure-server` on the device, with AAA for the user. A reusable `requests.Session` keeps the headers, credentials and TLS settings for every call:

```python
import os
from urllib.parse import quote

import requests

session = requests.Session()
session.auth = (os.environ["IOSXE_USER"], os.environ["IOSXE_PASSWORD"])
session.headers.update({
    "Accept": "application/yang-data+json",
    "Content-Type": "application/yang-data+json",
})
session.verify = "/etc/ssl/certs/netops-ca.pem"


def set_interface(host, name, description, enabled):
    url = (f"https://{host}/restconf/data/ietf-interfaces:interfaces"
           f"/interface={quote(name, safe='')}")
    current = session.get(url, timeout=10)
    current.raise_for_status()
    intf = current.json()["ietf-interfaces:interface"][0]
    if intf.get("description") == description and intf.get("enabled") == enabled:
        return "unchanged"
    body = {"ietf-interfaces:interface": [
        {"name": name, "description": description, "enabled": enabled}
    ]}
    session.patch(url, json=body, timeout=10).raise_for_status()
    return "changed"


print(set_interface("192.0.2.11", "GigabitEthernet1/0/10", "Camera uplink", True))
```

What the exam checks in such code:

- **Key encoding.** `GigabitEthernet1/0/10` must be percent-encoded in the URI (`GigabitEthernet1%2F0%2F10`), which `quote(name, safe='')` does; the IOS XE guide writes `interface/GigabitEthernet=0%2F0%2F2`.
- **JSON encoding (RFC 7951).** Top-level members are module-qualified (`"ietf-interfaces:interface"`), and a member is qualified again only when its module differs from its parent's (an augmentation). A list entry is a JSON **array**, even with one element, in the GET reply and in the PUT or PATCH body; its key (`name`) must match the URI.
- **Method.** PATCH merges the body into the target; PUT replaces the whole target (leaves you omit are removed); POST creates a child and fails with 409 Conflict if it already exists. Success is 201 Created when a resource is created, 204 No Content (or 200 OK) when an existing one is changed.
- **Idempotence.** Reading first and changing only on a difference makes the script safe to rerun and lets it report "changed" or "unchanged", like an Ansible module. `enabled` has no default here on purpose: with `enabled=True` as the default, a call that only updates a description would re-enable a port that was shut down deliberately.
- **Errors and TLS.** `raise_for_status()` turns 4xx and 5xx into a `requests.HTTPError`, but a certificate that is not trusted raises `requests.exceptions.SSLError` before any response; `timeout` avoids a script that hangs forever (Requests has no default timeout); `verify` points to the CA that signed the device certificate instead of `verify=False`.

For a feature you have never configured through YANG (a VLAN, an OSPF process, an ACL), do not guess the payload: start from the YANG model the question gives, from `show running-config | format restconf-json` on a device already configured by CLI, or from Cisco YANG Suite, then build the same nested structure in Python. IOS XE native configuration lives under `Cisco-IOS-XE-native:native`; the standard `ietf-interfaces` model used above covers the common interface leaves.

> **Exam trap.** A body of `{"description": "x"}` sent to `.../interface=Gi1` is rejected or misapplied: the top-level member must carry the module name, and a list entry is an array. PUT on an interface with only the description deletes its other configured leaves; PATCH changes only the description.

<!-- section: netconf-ncclient | objectives: 1.4.1 -->
## Transactions with ncclient and the candidate datastore

On IOS XE, `netconf-yang` enables NETCONF (SSH, port 830 by default) and `netconf-yang feature candidate-datastore` adds the candidate datastore. Once the candidate is enabled, the running datastore is no longer writable over NETCONF: edits go to the candidate and reach the device only with a commit. Enabling or disabling the candidate restarts NETCONF and RESTCONF and ends open sessions.

```python
import os

from ncclient import manager
from ncclient.operations import RPCError

CONFIG = """
<config>
  <interfaces xmlns="urn:ietf:params:xml:ns:yang:ietf-interfaces">
    <interface>
      <name>GigabitEthernet1/0/10</name>
      <description>Camera uplink</description>
      <enabled>true</enabled>
    </interface>
  </interfaces>
</config>
"""
CHECK = """
<interfaces-state xmlns="urn:ietf:params:xml:ns:yang:ietf-interfaces">
  <interface><name>GigabitEthernet1/0/10</name><oper-status/></interface>
</interfaces-state>
"""

with manager.connect(host="192.0.2.11", port=830,
                     username=os.environ["IOSXE_USER"],
                     password=os.environ["IOSXE_PASSWORD"],
                     hostkey_verify=True,
                     device_params={"name": "iosxe"}) as m:
    with m.locked("candidate"):
        try:
            m.edit_config(target="candidate", config=CONFIG,
                          default_operation="merge")
            m.validate(source="candidate")
            m.commit(confirmed=True, timeout="120")
            state = m.get(filter=("subtree", CHECK)).data_ele
            if state.findtext(".//{*}oper-status") != "up":
                raise SystemExit("Check failed: not confirmed, rolled back")
            m.commit()
        except RPCError as err:
            m.discard_changes()
            raise SystemExit(f"Change rejected: {err.tag} {err.message}")
```

| Call or argument | Meaning |
| --- | --- |
| `device_params={"name": "iosxe"}` | ncclient device handler for IOS XE (`csr`, `nexus`, `iosxr`, `junos`, `default` also exist) |
| `hostkey_verify=True` (default) | Checks the device key in `~/.ssh/known_hosts`; `False` only in a lab. The `iosxe` handler installs a callback that accepts an unknown key anyway: with the `default` handler, `connect()` raises `SSHUnknownHostError` |
| `m.locked("candidate")` | Context manager: lock on entry, unlock on exit, so no other session edits the candidate meanwhile |
| `default_operation` | `merge`, `replace` or `none` |
| `test_option` | `test-then-set`, `set` or `test-only` |
| `error_option` | `stop-on-error`, `continue-on-error` or `rollback-on-error` (needs the `:rollback-on-error` capability) |
| `commit(confirmed=True, timeout="120")` | Confirmed commit: rolled back unless confirmed within the timeout (600 seconds by default on IOS XE and in ncclient); ncclient writes `timeout` as the element text, so pass a string |
| Second `commit()` | Confirms the change; run it only after post-checks pass. Without it, the device rolls back at the timeout, or as soon as the session closes (unless `persist` was set) |
| `discard_changes()` | Reverts the candidate to the running configuration; it does not cancel a confirmed commit already sent (`cancel_commit()` does) |
| `get_config(source="running", filter=("subtree", xml))` | Reads part of a datastore; `("xpath", expr)` is the other filter form |

To delete or replace one node inside a merge, set the NETCONF attribute `operation` (`delete`, `remove`, `replace`, `create`) on its XML element. `delete` returns an error if the node does not exist; `remove` ignores it.

An `RPCError` exposes the `rpc-error` fields: `tag` (`in-use`, `lock-denied`, `invalid-value`...), `severity`, `message`, `path`, `info`. A commit fails with `in-use` when another session holds a lock on the candidate or running datastore. Changes reach the running configuration; to persist them, the IOS XE guide sends the `cisco-ia:save-config` RPC.

> **Exam trap.** With the candidate datastore enabled, `edit_config(target="running", ...)` is refused: target the candidate and commit. RESTCONF on IOS XE does not support confirmed commit, so "roll back automatically if the device stops answering after the change" points to NETCONF.

<!-- section: controller-sdks | objectives: 1.4.1 -->
## Asset data, VLANs and ACLs through Cisco SDKs

**Catalyst Center (asset management).** `DNACenterAPI` takes `base_url`, `username`, `password` (or `encoded_auth`), `version` (default `3.1.6.0` in `dnacentersdk` 2.11.5), `verify` (default `True`), `single_request_timeout` (60) and `wait_on_rate_limit` (`True`); each can also come from `DNA_CENTER_*` environment variables. The SDK obtains the token for you and raises `ApiError` with the status code on an error response.

```python
from dnacentersdk import DNACenterAPI

api = DNACenterAPI(base_url="https://catalyst-center.example.com:443",
                   version="3.1.6.0")


def inventory(page_size=500):
    offset = 1
    while True:
        page = api.devices.get_device_list(offset=offset, limit=page_size)
        for dev in page.response:
            yield dev.hostname, dev.managementIpAddress, dev.serialNumber
        if len(page.response) < page_size:
            break
        offset += page_size
```

`GET /dna/intent/api/v1/network-device` returns at most 500 records per page; `offset` is **1-based** and `limit` ranges from 1 to 500. Filters (`hostname`, `platform_id`, `serial_number`, `software_version`...) narrow the list; `get_device_count()` gives the total.

**Meraki (VLANs, ports, ACLs).** `meraki.DashboardAPI()` reads the key from `MERAKI_DASHBOARD_API_KEY`; useful arguments include `simulate=True` (POST, PUT and DELETE are only simulated), `suppress_logging`, `output_log`, `wait_on_rate_limit` (`True`) and `maximum_retries` (5). The SDK retries 429 responses and paginates with `total_pages`.

```python
import meraki

dashboard = meraki.DashboardAPI(suppress_logging=True)
devices = dashboard.organizations.getOrganizationDevices("549236", total_pages="all")
dashboard.switch.updateDeviceSwitchPort("Q2QN-9J8L-SLPD", "12", type="access",
                                        vlan=30, voiceVlan=40, enabled=True)
dashboard.switch.updateNetworkSwitchAccessControlLists("N_24329156", rules=[
    {"comment": "Deny SSH from cameras", "policy": "deny", "ipVersion": "ipv4",
     "protocol": "tcp", "srcCidr": "10.1.30.0/24", "srcPort": "any",
     "dstCidr": "10.1.10.0/24", "dstPort": "22", "vlan": "30"},
])
```

`updateDeviceSwitchPort` is `PUT /devices/{serial}/switch/ports/{portId}`: `vlan` is the access VLAN (the native VLAN on a trunk), `voiceVlan` applies to access ports, `allowedVlans` to trunks. `updateNetworkSwitchAccessControlLists` sends the **complete ordered** list of rules (the default rule is not included); an empty array clears all rules.

> **Exam trap.** The Meraki switch ACL call replaces the list: sending only the new rule deletes the existing ones. Read the current rules (`getNetworkSwitchAccessControlLists`), insert the new rule at the right position, and send the whole list back. For Catalyst Center, a loop that starts at `offset=0`, or stops after the first call, misses devices.

<!-- section: data-driven-scripts | objectives: 1.4.1 -->
## Building a maintainable configuration script

A professional script separates the **intent** (data) from the **logic** (code), so the same code manages fifty switches:

```python
import logging

import yaml

logging.basicConfig(level=logging.INFO,
                    format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger("vlan-push")

with open("intent/access-switches.yml", encoding="utf-8") as f:
    intent = yaml.safe_load(f)

for switch in intent["switches"]:
    for port in switch["ports"]:
        result = set_interface(switch["address"], port["name"],
                               port["description"], port["enabled"])
        log.info("%s %s %s", switch["hostname"], port["name"], result)
```

| Practice | Why |
| --- | --- |
| Intent in YAML or JSON files (or a source of truth), loaded with `yaml.safe_load` | Reviewable in Git, reusable; `safe_load` builds only plain Python objects |
| Compare desired and current state before writing | Idempotent reruns, a meaningful "changed" report, fewer API calls |
| Dry run (`simulate=True` with Meraki, a candidate that is validated then discarded with NETCONF) | Shows the change without applying it |
| Credentials from environment variables or a vault, never in the code or the Git repository | The script can be shared and scanned safely |
| `logging` instead of `print`, without logging passwords or tokens | Levels, timestamps and destinations (syslog, file) that operations can use |
| Catch library exceptions (`requests.HTTPError`, `RPCError`, `ApiError`, `meraki.APIError`) per device | One failing switch does not stop the run, and the report says which one failed and why |
| Post-change check (read back the value, or a pyATS diff) | Proves the change, triggers rollback if it fails |

> **Exam tip.** In "complete the code" items, check four things in order: the URI or method matches the requirement (merge versus replace), the payload follows the model (module prefix, list as array, key in the body), the call handles failure (`raise_for_status()`, `except RPCError`), and secrets come from configuration, not literals.

<!-- section: key-points -->
## Key points

- RESTCONF from Python: a `requests.Session` with `application/yang-data+json` in `Accept` and `Content-Type`, credentials from the environment, `verify` set to the CA bundle, a `timeout` on every call and `raise_for_status()`.
- Payloads: module-qualified top-level member, list entries as arrays, list key in the body equal to the URI key, slashes in keys percent-encoded; PATCH merges, PUT replaces, POST creates (409 if it exists).
- ncclient: `manager.connect(host, port=830, username, password, hostkey_verify, device_params={"name": "iosxe"})`; lock the candidate, `edit_config`, `validate`, `commit(confirmed=True, timeout="120")`, check, then `commit()`; `discard_changes()` on `RPCError`.
- IOS XE: `netconf-yang feature candidate-datastore` makes running read-only for NETCONF edits; confirmed commit defaults to 600 seconds; RESTCONF has no confirmed commit.
- `dnacentersdk`: token handled by the SDK, `get_device_list(offset, limit)` with offset from 1 and at most 500 per page; `ApiError` on failure.
- `meraki`: key from `MERAKI_DASHBOARD_API_KEY`, `simulate=True` for a dry run, `total_pages="all"`, automatic 429 retries; switch ACL updates send the complete ordered rule list.
- Keep intent in data files, compare before writing, log without secrets, and handle errors per device.
