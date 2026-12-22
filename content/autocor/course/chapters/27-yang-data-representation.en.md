Topic 2.7 asks you to construct a YAML or JSON representation of a network configuration given a YANG-based data model. The exam shows a YANG module, a tree diagram or a documentation extract, then a requirement ("interface GigabitEthernet2 with address 10.1.12.1/24", "an ACL that permits SSH from 192.0.2.0/24"), and asks which payload is valid, which line is wrong, or what goes in a blank. The rules come from RFC 7951 (JSON encoding of YANG data) and RFC 7950 (YANG 1.1); YAML is the same tree written in YAML syntax. Reading YANG statements and tree symbols is a CCNA Automation skill and is only recalled here; sending the payload with RESTCONF methods is chapter 13.

<!-- section: yang-json-rules | objectives: 2.7.1 -->
## From YANG nodes to JSON and YAML

Every YANG data node maps to one JSON construct. YAML uses the same structure (a mapping for an object, a sequence for an array), so one table covers both:

| YANG node (tree symbol) | JSON | YAML |
| --- | --- | --- |
| `container` (no `*`) | Object, appears once | Mapping |
| `list` (`*` and `[key]`) | Array of objects, even with a single entry; each entry carries its key leaves | Sequence of mappings (`- name: ...`) |
| `leaf-list` (`*`, no key) | Array of scalars | Sequence of scalars |
| `leaf` | Scalar member | `key: value` |
| `choice` / `case` (`(name)`, `:(name)`) | Not present: only the nodes of the chosen case appear | Same |
| Presence container (`!`) | Object; `{}` alone already means "configured" | `{}` |
| `config false` (`ro`) | Never in a configuration payload | Same |

Names and namespaces (RFC 7951 section 4):

- A **top-level** member is always qualified with the **module name**, not the prefix: `"ietf-interfaces:interfaces"`, never `"if:interfaces"`.
- A child is qualified only when its module differs from its parent's, which happens with `augment`: `"ietf-ip:ipv4"` inside an `ietf-interfaces` interface entry.
- Nodes that a module adds with `uses` of another module's `grouping` take the namespace of the module where `uses` appears (RFC 7950 section 7.13), so they are not qualified. An identity does not move: it stays in the module that defines it.

Values (RFC 7951 section 6):

| YANG type | JSON value | Example |
| --- | --- | --- |
| `int8` to `int32`, `uint8` to `uint32` | Number | `"prefix-length": 24` |
| `int64`, `uint64`, `decimal64` | String | `"bandwidth": "10000000000"` |
| `string`, `enumeration`, `bits`, `inet:*` addresses | String (bits: names separated by spaces) | `"operator": "eq"`, `"ip": "10.1.12.1"` |
| `boolean` | `true` or `false` literal | `"enabled": false` |
| `identityref` | String; prefixed with the module name if the identity is defined in another module than the leaf, optional otherwise. For a leaf that comes from a grouping, the leaf's module is the one that contains `uses` | `"type": "iana-if-type:ethernetCsmacd"` |
| `empty` | `[null]` | `"some-flag": [null]` |
| `binary` | Base64 string | |
| `union` | Value of one member type, chosen by its JSON type | `"1"` is read as a string, `1` as a number |

> **Exam trap.** The prefix declared inside the module (`prefix if;`) is never used in JSON. JSON uses the module name: `ietf-interfaces:`, `ietf-ip:`, `Cisco-IOS-XE-native:`. XML uses the namespace URI instead (`xmlns="urn:ietf:params:xml:ns:yang:ietf-interfaces"`).

<!-- section: construct-interface | objectives: 2.7.1 -->
## Constructing an interface payload from ietf-interfaces and ietf-ip

Requirement: GigabitEthernet2, description "Uplink to SW1", enabled, IPv4 address 10.1.12.1/24. The models (RFC 8343 for interfaces, RFC 8344 for IP, both supported on IOS XE):

```text
module: ietf-interfaces
  +--rw interfaces
     +--rw interface* [name]
        +--rw name           string
        +--rw description?   string
        +--rw type           identityref
        +--rw enabled?       boolean

module: ietf-ip
  augment /if:interfaces/if:interface:
    +--rw ipv4!
    |  +--rw enabled?      boolean
    |  +--rw forwarding?   boolean
    |  +--rw mtu?          uint16
    |  +--rw address* [ip]
    |  |  +--rw ip               inet:ipv4-address-no-zone
    |  |  +--rw (subnet)
    |  |  |  +--:(prefix-length)
    |  |  |  |  +--rw prefix-length?   uint8
    |  |  |  +--:(netmask)
    |  |  |     +--rw netmask?         yang:dotted-quad
    |  |  |             {ipv4-non-contiguous-netmasks}?
    |  |  +--ro origin?          ip-address-origin
```

Walk the tree from the top: container, list entry with its key, mandatory leaves (`name` is the key, `type` has no `?`), optional leaves you need, then the augmented container with its own list.

```json
{
  "ietf-interfaces:interfaces": {
    "interface": [
      {
        "name": "GigabitEthernet2",
        "description": "Uplink to SW1",
        "type": "iana-if-type:ethernetCsmacd",
        "enabled": true,
        "ietf-ip:ipv4": {
          "address": [
            {
              "ip": "10.1.12.1",
              "prefix-length": 24
            }
          ]
        }
      }
    ]
  }
}
```

The same configuration in YAML:

```yaml
ietf-interfaces:interfaces:
  interface:
    - name: GigabitEthernet2
      description: Uplink to SW1
      type: iana-if-type:ethernetCsmacd
      enabled: true
      ietf-ip:ipv4:
        address:
          - ip: 10.1.12.1
            prefix-length: 24
```

What each detail answers:

- `interface` and `address` are lists, so they are arrays (YAML sequences) even with one entry; `ipv4` is a container, so an object.
- `ietf-ip:ipv4` is qualified because `ietf-ip` augments `ietf-interfaces`; `address`, `ip` and `prefix-length` are not, because their parent is already in `ietf-ip`.
- `type` is an identityref whose identity lives in `iana-if-type`, so the prefix is mandatory.
- `(subnet)` is a choice: write `prefix-length` **or** `netmask` (`"netmask": "255.255.255.0"`, only if the device supports the feature), never both, and never a member called `subnet`.
- `origin` is `ro`: it appears in a `GET` response, not in this payload. `ipv4/enabled` defaults to `true` and `forwarding` to `false`, so they can be omitted.

> **Exam trap.** `"interface": {"name": "GigabitEthernet2", ...}` (an object instead of an array) and `"address": "10.1.12.1/24"` (a string instead of a list entry with `ip` and `prefix-length`) are the two most common wrong options. A prefix written as the module prefix (`"ip:ipv4"`) is the third.

<!-- section: construct-acl | objectives: 2.7.1 -->
## Constructing an ACL from ietf-access-control-list

RFC 8519 defines the standard ACL model. Requirement: ACL `MGMT-IN` permits SSH (TCP 22) from 192.0.2.0/24, logs matches to syslog, and applies inbound on GigabitEthernet1. The relevant branches:

```text
module: ietf-access-control-list
  +--rw acls
     +--rw acl* [name]
     |  +--rw name    string
     |  +--rw type?   acl-type
     |  +--rw aces
     |     +--rw ace* [name]
     |        +--rw name          string
     |        +--rw matches
     |        |  +--rw (l3)?
     |        |  |  +--:(ipv4)
     |        |  |     +--rw ipv4 {match-on-ipv4}?
     |        |  |        +--rw protocol?  uint8
     |        |  |        +--rw (source-network)?
     |        |  |           +--:(source-ipv4-network)
     |        |  |              +--rw source-ipv4-network?  inet:ipv4-prefix
     |        |  +--rw (l4)?
     |        |     +--:(tcp)
     |        |        +--rw tcp {match-on-tcp}?
     |        |           +--rw destination-port
     |        |              +--rw (destination-port)?
     |        |                 +--:(range-or-operator)
     |        |                    +--rw (port-range-or-operator)?
     |        |                       +--:(range)
     |        |                       |  +--rw lower-port   inet:port-number
     |        |                       |  +--rw upper-port   inet:port-number
     |        |                       +--:(operator)
     |        |                          +--rw operator?   operator
     |        |                          +--rw port        inet:port-number
     |        +--rw actions
     |           +--rw forwarding    identityref
     |           +--rw logging?      identityref
     +--rw attachment-points
        +--rw interface* [interface-id]
           +--rw interface-id    if:interface-ref
           +--rw ingress
              +--rw acl-sets
                 +--rw acl-set* [name]
                    +--rw name    -> /acls/acl/name
```

```json
{
  "ietf-access-control-list:acls": {
    "acl": [
      {
        "name": "MGMT-IN",
        "type": "ipv4-acl-type",
        "aces": {
          "ace": [
            {
              "name": "permit-ssh",
              "matches": {
                "ipv4": {
                  "protocol": 6,
                  "source-ipv4-network": "192.0.2.0/24"
                },
                "tcp": {
                  "destination-port": {
                    "operator": "eq",
                    "port": 22
                  }
                }
              },
              "actions": {
                "forwarding": "accept",
                "logging": "log-syslog"
              }
            }
          ]
        }
      }
    ],
    "attachment-points": {
      "interface": [
        {
          "interface-id": "GigabitEthernet1",
          "ingress": {
            "acl-sets": {
              "acl-set": [
                { "name": "MGMT-IN" }
              ]
            }
          }
        }
      ]
    }
  }
}
```

The decisions behind it:

- The choices `(l3)`, `(l4)`, `(source-network)`, `(destination-port)` and `(port-range-or-operator)` vanish: `ipv4` sits directly under `matches`, `source-ipv4-network` directly under `ipv4`, and `operator` plus `port` (the operator case) directly under `destination-port`. A range would use `lower-port` and `upper-port` instead.
- `ipv4`, `tcp` and their leaves come from groupings of `ietf-packet-fields` used inside `ietf-access-control-list`, so they carry no prefix.
- `type`, `forwarding` and `logging` are identityrefs whose identities (`ipv4-acl-type`, `accept`, `drop`, `reject`, `log-syslog`, `log-none`) are defined in the leaf's own module, so the prefix is optional: `"ietf-access-control-list:accept"` is equally valid. `logging` defaults to `log-none`.
- `operator` is an enumeration (`lte`, `gte`, `eq`, `neq`), so a string; `port` and `protocol` are numbers.
- `ace` is `ordered-by user`: the array order is the evaluation order. The `acl-set` `name` is a leafref and must match an existing ACL name.
- Nodes marked `{match-on-ipv4}?` or `{match-on-tcp}?` exist only if the server announces that feature.

> **Exam tip.** To find the error in a candidate payload, check in this order: top-level name qualified by the module, every list an array, every list entry has its key, no choice or case name used as a member, value types (number, string, boolean, identity), no `ro` node, and feature-dependent nodes supported.

<!-- section: vendor-models | objectives: 2.7.1 -->
## The same intent in native and OpenConfig models

IOS XE exposes three families: IETF models, OpenConfig models and its native model `Cisco-IOS-XE-native`. The construction rules are identical; the tree differs.

| Model | Interface entry | Key and value style |
| --- | --- | --- |
| `ietf-interfaces` | `interfaces/interface[name]` | Full name `"GigabitEthernet2"`; settings as direct leaves |
| `openconfig-interfaces` | `interfaces/interface[name]` with `config` (rw) and `state` (ro) containers | The key `name` is a leafref to `config/name`: write it in both places |
| `Cisco-IOS-XE-native` | `native/interface/GigabitEthernet[name]` | One list per interface type; the key is the number only, `"name": "2"` |

```json
{
  "openconfig-interfaces:interfaces": {
    "interface": [
      {
        "name": "GigabitEthernet2",
        "config": {
          "name": "GigabitEthernet2",
          "type": "iana-if-type:ethernetCsmacd",
          "description": "Uplink to SW1",
          "enabled": true
        }
      }
    ]
  }
}
```

```json
{
  "Cisco-IOS-XE-native:native": {
    "hostname": "R1",
    "interface": {
      "GigabitEthernet": [
        {
          "name": "2",
          "description": "Uplink to SW1"
        }
      ]
    }
  }
}
```

In the native model the list is named after the interface type and its key holds `"2"` (or `"0/0/2"`); in a RESTCONF URI the slashes of that key are percent-encoded (`GigabitEthernet=0%2F0%2F2`). OpenConfig payloads that set only `state` leaves are invalid for writes: `state` is `config false`.

<!-- section: yaml-and-code | objectives: 2.7.1 -->
## YAML pitfalls and turning YAML into a payload

Engineers keep intent in YAML because it is easier to review; the pipeline converts it to JSON. PyYAML follows YAML 1.1 implicit typing, and `yaml.safe_load` turns some unquoted values into something else:

| Unquoted YAML | PyYAML result | Problem in a YANG payload | Fix |
| --- | --- | --- | --- |
| `name: on` / `off` / `yes` | `True` / `False` / `True` | A string leaf becomes a boolean | `name: "on"` |
| `vlan-name: 010` | `8` (octal) | Wrong number, or a number for a string leaf | Quote it |
| `window: 22:30` | `1350` (base 60) | A time-like string becomes an integer | Quote it |
| `speed: 10000000000` | Python `int`, then a JSON number | `int64`/`uint64` must be a JSON string | `speed: "10000000000"` |
| `ratio: 1.50` | `1.5` (float) | `decimal64` must be a string, and the digits are lost | `ratio: "1.50"` |
| `description: ~` or empty value | `None`, JSON `null` | `null` is not a valid leaf value (only `empty` uses `[null]`) | Omit the leaf |

Loading a YAML file already in YANG shape and sending it:

```python
import json
import os

import requests
import yaml

with open("intf.yaml", encoding="utf-8") as f:
    body = yaml.safe_load(f)  # never yaml.load on untrusted files

resp = requests.patch(
    f"https://{os.environ['DEVICE']}/restconf/data/ietf-interfaces:interfaces",
    auth=(os.environ["DEVICE_USER"], os.environ["DEVICE_PASSWORD"]),
    headers={
        "Content-Type": "application/yang-data+json",
        "Accept": "application/yang-data+json",
    },
    data=json.dumps(body),
    timeout=30,
)
resp.raise_for_status()
```

The body's top-level member (`ietf-interfaces:interfaces`) is the target resource of the URI, as RFC 8040 requires for `PUT` and `PATCH`. `data=json.dumps(body)` with an explicit `Content-Type` keeps the YANG media type; the server answers `415 Unsupported Media Type` to a body type it does not support. Tools such as Cisco YANG Suite browse a module's tree and build sample RESTCONF, NETCONF and gNMI payloads, a quick way to check the structure before writing the template.

> **Exam trap.** A YAML representation is the same tree, not a flatter "friendly" one. If the stem's model has `interfaces/interface[name]`, a YAML answer that starts with `interface:` at the top, drops the module name, or writes `GigabitEthernet2:` as a mapping key instead of a list entry with `name: GigabitEthernet2` does not represent that model.

<!-- section: key-points -->
## Key points

- Container = object (mapping); list = array of objects with their keys (sequence of mappings), even with one entry; leaf-list = array of scalars; choice and case names never appear.
- Qualify the top-level member and every augmented node with the module name (`ietf-interfaces:interfaces`, `ietf-ip:ipv4`); never the YANG prefix. Nodes from groupings take the using module's namespace.
- Numbers up to 32 bits are JSON numbers; `int64`, `uint64` and `decimal64` are strings; booleans are literals; enumerations strings; `empty` is `[null]`.
- Identityrefs need the module prefix when the identity is in another module (`iana-if-type:ethernetCsmacd`); optional otherwise (`accept`).
- No `ro` (`config false`) nodes in writes; feature-dependent nodes only if supported; `ordered-by user` lists keep your order.
- Native IOS XE lists are per interface type with numeric keys (`"name": "2"`); OpenConfig puts settings under `config` and repeats the key.
- YAML via PyYAML: quote `on`/`off`/`yes`, leading zeros, time-like values, 64-bit and decimal64 values; load with `safe_load`; send with `application/yang-data+json`.
