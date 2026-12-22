Topic 2.6 asks you to integrate a source of truth into a network automation solution. The exam names no product: items show a pipeline, an inventory file, an API call or a webhook and ask which system is authoritative, how the automation reads it, or why a run pushed the wrong value. Examples use NetBox (current documentation, v2 tokens), Nautobot and YAML files in Git, read by Python `requests` and the `netbox.netbox` Ansible collection. Ansible itself is in chapter 11, Terraform in chapter 12, the YANG data you render from the source of truth in chapter 27.

<!-- section: sot-role | objectives: 2.6.1 -->
## What a source of truth is, and what it is not

A **source of truth (SoT)** holds the **intended state** of the network: what should exist (devices, sites, VLANs, prefixes, addresses, roles) and how it should be configured. Automation compares it with the **operational state**, what the devices actually run.

| Notion | Meaning | Example |
| --- | --- | --- |
| Intended state | The design, decided by people through a change process | VLAN 20 `VOICE` must exist on every access switch of site `branch-12` |
| Operational state | What devices report now | `show vlan brief`, RESTCONF `GET`, telemetry |
| Drift | Operational state differs from intended state | Someone added VLAN 99 by hand |
| Reconciliation | Bringing the two states together | Re-run the pipeline, or update the SoT through a change if the hand change was right |

The integration loop is always the same: **read** intent from the SoT, **render** device data (CLI templates, resource-module variables, YANG payloads), **deploy**, **validate** (pyATS, chapter 33), then **report** drift instead of silently accepting it.

The rule is one **authoritative** source for each piece of data, not one database for everything:

| Data domain | Typical authoritative source | Consumed by |
| --- | --- | --- |
| Sites, racks, devices, roles, platforms, cabling | DCIM: NetBox or Nautobot | Inventory (Ansible, Terraform, pyATS testbeds) |
| Prefixes, VLANs, IP addresses, VRFs | IPAM: NetBox or Nautobot | Address assignment, interface configuration |
| Policy and feature intent (ACL entries, routing policy, QoS) | YAML or JSON files in Git, reviewed through merge requests | Templates and pipeline jobs |
| Controller-managed fabrics | The controller (Catalyst Center, Catalyst SD-WAN Manager) for what it manages | Its own API |
| Secrets (passwords, tokens, keys) | A secret manager or CI/CD masked variables, never the SoT | Injected at run time (chapter 35) |

> **Exam trap.** The running configuration of a device is not the source of truth: it is operational state. A design that "backs up configs every night and treats the backup as the truth" cannot detect drift, because every hand change becomes the new truth. The same goes for a CMDB filled only by discovery: it records what is there, not what should be there.

<!-- section: sot-options | objectives: 2.6.1 -->
## Choosing the source of truth

| Requirement | Best fit | Why |
| --- | --- | --- |
| Small team, few devices, every change reviewed as code | YAML files in Git (`host_vars`, `group_vars`, data files) | Version history, merge requests and CI come free; no extra server |
| Thousands of devices, IPAM, cabling, many consumers (Ansible, Terraform, monitoring) | NetBox or Nautobot | Relational data model, REST and GraphQL APIs, permissions, change log |
| Fabric managed through intent by a controller | The controller | Configuring its devices around it creates two writers for the same data |
| Automation must react when intent changes | SoT with event rules and webhooks | Push instead of polling (last section) |

NetBox concepts the exam can show:

- **Custom fields** extend a model with your own attributes (for example `maintenance_window` on a device). In REST filters they are prefixed `cf_`.
- **Tags** label objects across models (`automation`, `pci`) and are a common inventory filter.
- **Config contexts** attach arbitrary JSON (NTP servers, syslog servers, VLAN lists) to devices by region, site group, site, location, device type, role, platform, tenant group, tenant or tag. Contexts apply in order of increasing **weight** and are deep-merged: nested dictionaries merge, but any other value, **lists included, is replaced** by the higher-weight context (an empty dictionary `{}` also replaces). A device's **local context data** is merged last and always wins. A config context profile can enforce a JSON schema so that invalid data is refused on save.
- **Config templates** are Jinja2 templates; `POST /api/dcim/devices/{id}/render-config/` renders the template assigned to the device, else to its role, else to its platform (the request fails if none is assigned). The template sees `device` and the config context data; `Accept: text/plain` returns the plain configuration, `application/json` a JSON response.

Nautobot offers the same DCIM and IPAM core plus **Git repositories** as data sources (config contexts, schemas, export templates, Python Jobs), synchronized on demand with `POST /api/extras/git-repositories/<id>/sync/`. Syncing imports Job code onto the server: only trusted administrators should manage repositories.

> **Exam trap.** Config context merging replaces lists. If a global context (weight 1000) defines `ntp_servers: [a, b]` and a site context (weight 2000) defines `ntp_servers: [c]`, devices of that site get only `[c]`, not three servers.

<!-- section: sot-rest-api | objectives: 2.6.1 -->
## Reading and updating NetBox through its REST API

Current NetBox authenticates with **v2 tokens** in a Bearer header, `Authorization: Bearer nbt_<key>.<token>`; the legacy `Authorization: Token <token>` form (v1 tokens) is deprecated since NetBox 4.6 and scheduled for removal in 5.0. Every write needs a token.

List endpoints are paginated. The response is an object with `count`, `next`, `previous` and `results`; the default page size is 50 (`PAGINATE_COUNT`), `limit` and `offset` override it per request, up to `MAX_PAGE_SIZE` (1000 by default). Filters are query parameters (`site` takes a slug, `site_id` an ID; several values of the same filter are combined with OR, except for fields that hold several values: `tag=a&tag=b` means both tags, `tag__any` means either).

```python
import os

import requests

NETBOX_URL = os.environ["NETBOX_URL"]  # for example https://netbox.example.com

session = requests.Session()
session.headers.update({
    "Authorization": f"Bearer {os.environ['NETBOX_TOKEN']}",
    "Accept": "application/json",
})


def get_all(url, params=None):
    """Follow the 'next' links until every page is read."""
    results = []
    while url:
        resp = session.get(url, params=params, timeout=10)
        resp.raise_for_status()
        page = resp.json()
        results.extend(page["results"])
        url = page["next"]  # absolute URL of the next page, or None
        params = None  # 'next' already carries the query string
    return results


devices = get_all(
    f"{NETBOX_URL}/api/dcim/devices/",
    params={"site": "branch-12", "status": "active", "tag": "automation", "limit": 200},
)
for dev in devices:
    primary = dev["primary_ip4"]["address"] if dev["primary_ip4"] else None
    print(dev["name"], dev["role"]["slug"], primary)
```

Reading only `results` of the first response is the classic bug: with 180 devices and the default page size, the script silently configures 50. Related objects arrive nested (`role`, `site`, `primary_ip4`); `?brief=true` returns a minimal representation.

Writes follow REST semantics: `POST` to the list endpoint creates, `PATCH` on the detail endpoint changes only the attributes sent, `PUT` requires a complete representation; NetBox recommends `PATCH` for most purposes.

```python
resp = session.patch(
    f"{NETBOX_URL}/api/dcim/devices/{dev['id']}/",
    json={"custom_fields": {"last_validated": "2026-12-22"}},
    timeout=10,
)
resp.raise_for_status()
```

> **Exam tip.** Writing back to the SoT is fine for data the automation owns (a validation date, an allocated address). Writing operational state over intended state (copying the VLANs found on a switch into the SoT after every run) turns the SoT into a backup and hides drift.

<!-- section: sot-graphql | objectives: 2.6.1 -->
## GraphQL: one request for nested data

A REST client that needs a device, its interfaces and their addresses makes several calls. GraphQL returns exactly the fields requested, across related objects, in one `POST`.

| | NetBox | Nautobot |
| --- | --- | --- |
| Endpoint | `/graphql/` | `/api/graphql/` |
| Writes | No: read-only, REST for changes | Queries for reading; changes through REST |
| Authentication | Same tokens as REST (`Authorization: Bearer ...`) | Same token authentication as its REST API |

A NetBox query, as its documentation shows it (only enabled interfaces of each device):

```text
query {
  device_list {
    id
    name
    interfaces(filters: {enabled: {exact: true}}) {
      name
    }
  }
}
```

Nautobot's equivalent, `devices(name: "nyc-sw01")` with nested `interfaces` and `ip_addresses`, returns a device, its interfaces and their addresses in one answer.

In Python: `session.post(f"{NETBOX_URL}/graphql/", json={"query": query}, timeout=10)`; the result is under `data`.

<!-- section: sot-ansible | objectives: 2.6.1 -->
## Ansible: dynamic inventory and variables from NetBox

The `netbox.netbox.nb_inventory` inventory plugin builds the Ansible inventory from NetBox at run time, so a device added in NetBox is targeted by the next run without editing a file. `api_endpoint` (or `NETBOX_API`) is required; the token comes from `NETBOX_TOKEN` or `NETBOX_API_KEY`, which keeps it out of the file. A plain token is sent with the legacy `Token` header; a v2 token needs a dictionary with `type: Bearer` and `value`, as below.

```yaml
plugin: netbox.netbox.nb_inventory
api_endpoint: https://netbox.example.com
token:
  type: Bearer
  value: "{{ lookup('ansible.builtin.env', 'NETBOX_TOKEN') }}"
validate_certs: true
config_context: true
flatten_config_context: true
plurals: false
group_by:
  - site
  - role
query_filters:
  - tag: automation
device_query_filters:
  - has_primary_ip: 'true'
  - status: active
```

| Option | Default | Effect |
| --- | --- | --- |
| `config_context` | `false` | Adds config context data to host variables |
| `flatten_config_context` | `false` | Puts its keys directly on the host (`vlans`) instead of under `config_context` |
| `plurals` | `true` | Legacy behaviour: host variables in single-element lists and plural group names (`sites_<slug>` instead of `site_<slug>`). `group_by` keys follow it: `sites`, `device_roles` when `true`; `site`, `role` when `false` |
| `query_filters` / `device_query_filters` | `[]` | NetBox filters for devices and VMs / devices only; repeated keys are combined with OR (tags: AND) |

`ansible_host` is taken from the primary IP address. With `has_primary_ip`, patch panels and other passive devices drop out of the inventory.

A play then consumes intent straight from the context (the inventory already limits the run to active, tagged devices with a primary IP). Assume a site context holds `{"vlans": [{"vlan_id": 10, "name": "USERS"}, {"vlan_id": 20, "name": "VOICE"}]}`, the shape the `cisco.ios.ios_vlans` resource module expects:

```yaml
- name: Enforce VLANs defined in NetBox config contexts
  hosts: all
  gather_facts: false
  tasks:
    - name: Merge the intended VLANs
      cisco.ios.ios_vlans:
        config: "{{ vlans }}"
        state: merged
```

`merged` never removes; `overridden` also deletes VLANs the SoT does not list, removing drift once the SoT is trusted (chapter 11).

The collection also writes to NetBox. `netbox.netbox.netbox_ip_address` (`netbox_url`, `netbox_token`, `data`, `state`) allocates addresses: with a `prefix` and an `interface` in `data`, `state: present` allocates the next free address only if the interface has none in this prefix; without an `interface`, it takes the next free address. By contrast, `state: new` always allocates a new one (useful for anycast, dangerous in a re-run).

> **Exam trap.** Re-running a playbook that allocates with `state: new` takes another address on every run: it is not idempotent. Use `present` with the interface (or a fixed `address`) when the task must converge.

<!-- section: sot-events | objectives: 2.6.1 -->
## Event-driven integration: webhooks from the source of truth

Polling the SoT reacts late. NetBox **event rules** watch object types for events (object created, updated or deleted, with optional conditions) and run an action, typically a **webhook**: an HTTP request to a receiver such as a CI/CD trigger or an automation service.

- Webhooks are queued in Redis and sent by the background worker (`rqworker`), so the user's change is not slowed down. A 2XX response counts as success; failed requests can be requeued.
- The default body is JSON with `event`, `timestamp`, `object_type`, `data`, `snapshots` (`prechange` and `postchange`, to compute what changed), `request` (`id`, `method`, `path`, `user`) and `object_change_ids`. A Jinja2 `body_template` can replace it; the URL and additional headers are templatable too.
- If a **secret** is set, NetBox adds `X-Hook-Signature`: the hex HMAC-SHA512 of the body, keyed with the secret. The receiver must recompute and compare it before acting.

```python
import hashlib
import hmac


def valid_signature(secret: bytes, body: bytes, received: str) -> bool:
    """Check NetBox's X-Hook-Signature (hex HMAC-SHA512 of the raw body)."""
    expected = hmac.new(secret, body, hashlib.sha512).hexdigest()
    return hmac.compare_digest(expected, received)
```

Compute the HMAC on the raw bytes received, not on re-serialized JSON, and compare in constant time. A receiver that skips the check lets anyone who can reach it start a deployment.

A complete flow: a VLAN changes in NetBox, the event rule fires, the receiver checks the signature and starts a pipeline for that device only, and post-validation writes the result back (for example a custom field). If that write updates an object type the event rule watches, it starts the flow again: ignore events whose `request.user` is the automation account, or whose `snapshots` show no change of intent.

> **Exam tip.** Choose the trigger from the requirement: "react within seconds to a change of intent" points to event rules and webhooks; "detect changes made outside the SoT" needs a scheduled comparison of operational state with the SoT, because a hand change on a device never fires a SoT event.

<!-- section: key-points -->
## Key points

- The SoT holds intended state; devices hold operational state; the difference is drift, reported and reconciled, never silently copied back.
- One authoritative source per data domain: DCIM/IPAM in NetBox or Nautobot, policy intent in Git, controller-managed fabrics in the controller, secrets outside the SoT.
- NetBox REST: `Authorization: Bearer nbt_...` (v2 tokens; `Token` is legacy), pages of 50 by default with `count`/`next`/`previous`/`results`, `limit` up to 1000, follow `next`; `PATCH` for partial updates, `PUT` for full replacement.
- Config contexts merge by weight, lists are replaced, local context data always wins; config templates render through `render-config` (device, then role, then platform template).
- GraphQL: NetBox `/graphql/` (read-only), Nautobot `/api/graphql/`; one request for nested data.
- `netbox.netbox.nb_inventory`: dynamic inventory, `config_context` and `flatten_config_context` for variables, `plurals: false` for singular group names; `netbox_ip_address` `present` converges when an interface or an address is given, `new` always allocates.
- Event rules send asynchronous webhooks with pre- and post-change snapshots; verify `X-Hook-Signature` (HMAC-SHA512) before acting.
