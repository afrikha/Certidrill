Model-driven programmability puts three layers in front of you: a **YANG model** that describes the data, a **protocol** that carries it (NETCONF over SSH, RESTCONF over HTTPS) and an **encoding** (XML, or JSON for RESTCONF). Exam items show a YANG module or tree diagram, a RESTCONF URI with its response or error, or a NETCONF `rpc-reply`, and ask which node holds a value, which payload matches the model, what a status code or error tag means, or what the request did. How to enable the interfaces on IOS XE and NX-OS is in chapter 35, the protocols themselves in chapter 51.

<!-- section: yang-statements | objectives: 5.11.1 -->
## The YANG statements you must read

YANG (RFC 7950 for version 1.1) describes data as a tree. A module opens with its identity, then declares nodes:

```text
module example-vlans {
  yang-version 1.1;
  namespace "urn:example:vlans";
  prefix vl;

  revision 2026-11-20 {
    description "Initial revision.";
  }

  typedef vlan-id {
    type uint16 {
      range "1..4094";
    }
  }

  container vlans {
    list vlan {
      key "id";
      leaf id {
        type vlan-id;
      }
      leaf name {
        type string;
        mandatory true;
      }
      leaf shutdown {
        type boolean;
        default "false";
      }
      leaf-list tagged-ports {
        type string;
      }
      leaf status {
        config false;
        type enumeration {
          enum active;
          enum suspended;
        }
      }
    }
  }
}
```

| Statement | What it is | What the data looks like |
| --- | --- | --- |
| `module` / `submodule` | The unit of definition; one module per file | Its name prefixes the top-level nodes in RESTCONF JSON (`example-vlans:vlans`) |
| `namespace` / `prefix` | Unique URI of the module and its short local alias | XML elements carry `xmlns="urn:example:vlans"`; the prefix is used inside YANG only |
| `revision` | Date of a version of the module | Lets client and server agree on the version |
| `container` | Groups child nodes; no value of its own | One XML element or one JSON object |
| `list` + `key` | A sequence of entries, each identified by its key leaf (or leaves) | Repeated XML elements, or a JSON array of objects |
| `leaf` | One value of a given type | `<name>USERS</name>` or `"name": "USERS"` |
| `leaf-list` | Several values of the same type, no children | Repeated elements, or a JSON array of scalars |
| `typedef` | A reusable derived type (`vlan-id` above: uint16 from 1 to 4094) | Values outside the range are refused |
| `grouping` / `uses` | A reusable block of nodes, copied where `uses` appears | Nothing visible: the nodes appear as if written in place |
| `augment` | Another module adds nodes to this tree | The added nodes carry the other module's name or namespace |
| `config false` | State (operational) data: read-only counters and status | Returned by NETCONF `get`, not `get-config`; cannot be written |
| `mandatory true` / `default` | A value must be given / the value used when none is given | A create without `name` fails; `shutdown` is `false` if absent |
| `choice` / `case` | Mutually exclusive alternatives | Only the nodes of one case appear in the data |
| `rpc`, `action`, `notification` | Operations and events defined by the model | Not configuration data |

> **Exam trap.** A `container` is not a list: it appears once, has no key and holds no value. Only a `list` repeats, and its entries are told apart by the `key` leaf. A `leaf-list` also repeats, but holds plain values with no children and no key.

Built-in types include `string`, `boolean`, `int8` to `uint64`, `decimal64`, `enumeration`, `empty`, `leafref` and `identityref`; shared modules add types such as `inet:ipv4-address` and `yang:mac-address`.

<!-- section: tree-diagrams | objectives: 5.11.1 -->
## YANG tree diagrams

Documentation and tools (for example `pyang -f tree`) show a model as a tree diagram. RFC 8340 defines the notation, and RFC 8343 uses it for `ietf-interfaces`, the standard interface model that IOS XE supports:

```text
module: ietf-interfaces
  +--rw interfaces
     +--rw interface* [name]
        +--rw name                        string
        +--rw description?                string
        +--rw type                        identityref
        +--rw enabled?                    boolean
        +--rw link-up-down-trap-enable?   enumeration {if-mib}?
        +--ro admin-status                enumeration {if-mib}?
        +--ro oper-status                 enumeration
        +--ro phys-address?               yang:phys-address
        +--ro speed?                      yang:gauge64
        +--ro statistics
```

Each line reads `<status>--<flags> <name><opts> <type> <if-features>`:

| Symbol | Position | Meaning |
| --- | --- | --- |
| `+` | Status | Current node (`x` deprecated, `o` obsolete) |
| `rw` | Flags | Configuration data: readable and writable |
| `ro` | Flags | State data (`config false`): read-only |
| `-x` / `-n` | Flags | An rpc or action / a notification |
| `-w` | Flags | Input parameter of an rpc or action |
| `?` | After the name | Optional leaf or choice |
| `*` | After the name | A list or a leaf-list |
| `[name]` | After the name | The list's key leaves |
| `!` | After the name | Presence container: its existence alone carries meaning |
| `(name)` / `:(name)` | Name | A choice node / a case node |
| `{if-mib}?` | End of line | Node exists only if the server supports that feature |

Reading the diagram above: `interfaces` is a container, `interface` a list keyed by `name`, `enabled` an optional boolean (its YANG default is `true`), `oper-status` a read-only state leaf. Older devices also expose the separate `interfaces-state` tree; RFC 8343 deprecates it and puts state leaves under `interfaces`.

> **Exam trap.** `*` marks a list or a leaf-list, `[name]` only a list. A configuration leaf without `?` is a list key or a mandatory leaf: every interface entry needs `name` and `type`, while `enabled?` may be left out and then takes its default, `true`. And `ro` nodes cannot be written by `edit-config`, `PUT`, `PATCH` or `POST`.

<!-- section: restconf-results | objectives: 5.10.1, 5.11.1 -->
## Reading a RESTCONF request and response

RESTCONF (RFC 8040) maps the YANG tree onto URIs under a root that clients discover at `/.well-known/host-meta`; IOS XE uses `/restconf`. Configuration and state live under `/restconf/data`; operations under `/restconf/operations`. The media types are `application/yang-data+json` and `application/yang-data+xml`, sent in `Accept` (what you want back) and `Content-Type` (what you send).

```bash
curl -k -u admin:example-pass \
  -H "Accept: application/yang-data+json" \
  "https://198.51.100.10/restconf/data/ietf-interfaces:interfaces"
```

```json
{
  "ietf-interfaces:interfaces": {
    "interface": [
      {
        "name": "GigabitEthernet1",
        "description": "Management",
        "type": "iana-if-type:ethernetCsmacd",
        "enabled": true,
        "ietf-ip:ipv4": {
          "address": [
            {
              "ip": "198.51.100.10",
              "netmask": "255.255.255.0"
            }
          ]
        }
      },
      {
        "name": "GigabitEthernet2",
        "type": "iana-if-type:ethernetCsmacd",
        "enabled": false
      }
    ]
  }
}
```

How to read it, with the JSON rules of RFC 7951:

- The **top-level member** is qualified by the module name (`ietf-interfaces:interfaces`). Children of the same module are not (`interface`, `name`).
- A member from **another module** is qualified again: `ietf-ip:ipv4` is added to the interface by an `augment` in `ietf-ip`.
- A **list** is a JSON array of objects (`interface`, `address`); a leaf-list is an array of scalars.
- An **identityref** value carries the module that defines the identity (`iana-if-type:ethernetCsmacd`).
- `int64`, `uint64` and `decimal64` values are JSON **strings**; smaller integers are numbers. A leaf of type `empty` is `[null]`.
- GigabitEthernet2 has no `description`: an unset optional leaf is absent.

In Python, `data["ietf-interfaces:interfaces"]["interface"][0]["name"]` returns `GigabitEthernet1`: keep the prefix in the first key, then index the list.

URIs address deeper nodes. A list entry is `list=key` (several keys separated by commas), and reserved characters in a key are percent-encoded, so the `/` of an IOS XE interface name becomes `%2F`:

```text
/restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet1
/restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet1%2F0%2F1/enabled
/restconf/data/Cisco-IOS-XE-native:native/hostname
/restconf/data/ietf-interfaces:interfaces?depth=2
```

Query parameters shape the answer: `content=config`, `nonconfig` or `all` (default `all`), `depth` (1 to 65535 or `unbounded`, the default), `fields` to select nodes, `with-defaults`. IOS XE also has its own native model, `Cisco-IOS-XE-native`, next to the IETF and OpenConfig models.

| Method and outcome | Status code (RFC 8040) |
| --- | --- |
| `GET` succeeds | 200 OK with the data |
| `GET` on a node that does not exist | 404 Not Found |
| `POST` creates a child resource | 201 Created |
| `POST` but the resource already exists | 409 Conflict (§4.4.1 names the error-tag `resource-denied`; the RFC's own error example, and many servers, use `data-exists`) |
| `PUT` creates the resource | 201 Created |
| `PUT` replaces an existing resource | 204 No Content |
| `PATCH` (merge) succeeds | 204 No Content, or 200 OK if a body is returned |
| `DELETE` succeeds | 204 No Content |
| Bad credentials / authenticated but not allowed | 401 / 403 (`access-denied`) |
| Malformed payload, unknown or invalid element | 400 Bad Request |
| Method not supported for the resource | 405 Method Not Allowed |

> **Exam trap.** `PUT` **replaces** the target resource with the body (children not in the body are removed), `PATCH` **merges** the body into it, `POST` **creates** a child and fails with 409 if it exists. A 204 after `PUT` or `PATCH` is success, not an error: the body is empty by design.

Errors come back as a structured body that names the YANG-level problem:

```json
{
  "ietf-restconf:errors": {
    "error": [
      {
        "error-type": "protocol",
        "error-tag": "data-exists",
        "error-path": "/example-vlans:vlans/vlan[id='20']",
        "error-message": "Data already exists; cannot create new resource"
      }
    ]
  }
}
```

Read `error-tag` for the cause and `error-path` for the node (this body follows RFC 8040's own `data-exists` example, answered with `409 Conflict`). RFC 8040 maps tags to codes: `invalid-value` to 400 (or 404/406), `data-exists`, `data-missing`, `in-use`, `lock-denied` and `resource-denied` to 409, `access-denied` to 401 or 403, `operation-not-supported` to 405 or 501, `malformed-message` and the bad or unknown element and attribute tags to 400.

<!-- section: netconf-results | objectives: 5.10.1 -->
## Reading a NETCONF exchange

NETCONF (RFC 6241) runs over SSH (port 830, RFC 6242) and always encodes in XML. The client sends an `rpc` with a `message-id`; the server answers with an `rpc-reply` carrying the **same** `message-id`. Every element of the base protocol is in the namespace `urn:ietf:params:xml:ns:netconf:base:1.0`.

```text
<rpc message-id="101" xmlns="urn:ietf:params:xml:ns:netconf:base:1.0">
  <get-config>
    <source><running/></source>
    <filter type="subtree">
      <interfaces xmlns="urn:ietf:params:xml:ns:yang:ietf-interfaces">
        <interface>
          <name>GigabitEthernet2</name>
        </interface>
      </interfaces>
    </filter>
  </get-config>
</rpc>

<rpc-reply message-id="101" xmlns="urn:ietf:params:xml:ns:netconf:base:1.0">
  <data>
    <interfaces xmlns="urn:ietf:params:xml:ns:yang:ietf-interfaces">
      <interface>
        <name>GigabitEthernet2</name>
        <type xmlns:ianaift="urn:ietf:params:xml:ns:yang:iana-if-type">ianaift:ethernetCsmacd</type>
        <enabled>false</enabled>
      </interface>
    </interfaces>
  </data>
</rpc-reply>
```

The subtree filter returned only the list entry whose key matched. The reply wraps data in `data`; a list entry is one repeated `interface` element; the model's namespace replaces the JSON module prefix.

| Operation | What it does |
| --- | --- |
| `get-config` | Configuration data only, from a named datastore (`running`, `candidate`, `startup`) |
| `get` | Configuration **and** state data (`config false` nodes) from the running datastore |
| `edit-config` | Changes a target datastore; the `operation` attribute is `merge` (default), `replace`, `create`, `delete` or `remove` |
| `copy-config` / `delete-config` | Replace a whole datastore / delete one (never `running`) |
| `lock` / `unlock` | Prevent other sessions from changing a datastore |
| `close-session` / `kill-session` | End this session / force another one closed |
| `commit` | Copy `candidate` to `running` (candidate capability) |

`running` always exists; `candidate` and `startup` exist only if the server announces the matching capability in its `hello`.

A successful `edit-config` returns no data, only `ok`. A failure returns `rpc-error`:

```text
<rpc-reply message-id="102" xmlns="urn:ietf:params:xml:ns:netconf:base:1.0">
  <rpc-error>
    <error-type>application</error-type>
    <error-tag>data-exists</error-tag>
    <error-severity>error</error-severity>
    <error-path>/vl:vlans/vl:vlan[vl:id='20']</error-path>
    <error-message>object already exists</error-message>
  </rpc-error>
</rpc-reply>
```

| `rpc-error` child | Content |
| --- | --- |
| `error-type` | Layer: `transport`, `rpc`, `protocol` or `application` |
| `error-tag` | The condition: `data-exists`, `data-missing`, `invalid-value`, `lock-denied`, `access-denied`... |
| `error-severity` | `error` or `warning` |
| `error-path` | XPath of the node concerned |
| `error-message` | Human-readable text |
| `error-app-tag` / `error-info` | Model- or implementation-specific details |

> **Exam trap.** `create` fails with `data-exists` if the node is already there, `delete` fails with `data-missing` if it is not, while `remove` silently succeeds when the node is absent. And `get` versus `get-config`: only `get` returns state such as `oper-status` or counters.

<!-- section: model-to-payload | objectives: 5.10.1, 5.11.1 -->
## Matching a model, a request and a payload

Most items combine the two skills: a model fragment and a payload, and the question asks whether the payload is valid or what the request will change. Work through these checks in order:

| Check | Example with `example-vlans` | Wrong if... |
| --- | --- | --- |
| Path follows containers and lists in order | `/restconf/data/example-vlans:vlans/vlan=20` | The list is skipped (`vlans=20`) or the module prefix is missing at the top |
| The list key is present in each entry | `{"id": 20, "name": "VOICE"}` | An entry has no `id` |
| Mandatory leaves are present | `name` given | A create omits `name` |
| Types and ranges match | `id` 1 to 4094, `shutdown` true or false | `"id": 4095`, `"shutdown": "no"` |
| Lists are arrays, containers are objects | `"vlan": [ {...} ]` | `"vlan": {...}` in a collection, `"vlans": [...]` |
| Leaf-lists hold scalars | `"tagged-ports": ["Gi1/0/1", "Gi1/0/2"]` | Objects inside a leaf-list |
| No state data in a write | `status` omitted | The payload sets `status` (`config false`) |
| Method fits the intent | `POST` to add VLAN 30, `PATCH` to rename, `DELETE` to remove | `PUT` on the whole `vlans` container to add one VLAN: it replaces every entry |

A valid body to create VLAN 30 with `POST` to `/restconf/data/example-vlans:vlans`:

```json
{
  "example-vlans:vlan": [
    {
      "id": 30,
      "name": "CAMERAS",
      "tagged-ports": ["GigabitEthernet1/0/48"]
    }
  ]
}
```

The same entry in a NETCONF `edit-config` payload would be a `vlan` element inside `vlans xmlns="urn:example:vlans"`, with `operation="create"` on the `vlan` element to fail rather than overwrite if VLAN 30 exists.

> **Exam tip.** When asked which protocol, port or encoding produced an exhibit: XML with `rpc-reply` and `message-id` is NETCONF (SSH, 830); a URI under `/restconf/data` with `application/yang-data+json` is RESTCONF (HTTPS, 443 by default on IOS XE); `ietf-restconf:errors` is a RESTCONF error, `rpc-error` a NETCONF one.

<!-- section: key-points -->
## Key points

- YANG: `container` (once, no key), `list` with `key` (repeats), `leaf` (one value), `leaf-list` (several values), `config false` (state, read-only), `mandatory`, `default`, `typedef`, `grouping`/`uses`, `augment`.
- Tree diagrams: `rw` config, `ro` state, `?` optional, `*` list or leaf-list, `[key]` list key, `-x` rpc, `-n` notification.
- RESTCONF: `/restconf/data/module:node/list=key`, `%2F` for `/` in keys, `application/yang-data+json`; GET 200, missing 404, POST 201 or 409 if it exists, PUT 201 (created) or 204 (replaced), PATCH and DELETE 204; errors in `ietf-restconf:errors`.
- JSON: module prefix at the top and on augmented nodes, lists as arrays, identityrefs prefixed, 64-bit integers as strings.
- NETCONF: SSH port 830, XML only, `rpc`/`rpc-reply` with matching `message-id`, `data` for results, `ok` for success, `rpc-error` with type, tag, severity, path, message.
- `get` = config + state, `get-config` = config from a datastore; `edit-config` default operation `merge`; `create` fails if present, `delete` fails if absent, `remove` does not.
