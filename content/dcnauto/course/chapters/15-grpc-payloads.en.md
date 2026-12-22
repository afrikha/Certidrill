Topic 1.5 asks you to **construct** a gRPC payload from a YANG module. In practice the payload is a gNMI message: a path that points into the module, and a value that respects it. An exhibit shows a tree or a piece of the module, then a requirement such as "name VLAN 100", and you complete the message or find the wrong line. This chapter goes from the module to the message in four steps: read the tree, write the path, write the value, choose the operation. Chapter 14 describes the protocols, and chapter 43 builds subscriptions.

<!-- section: message-anatomy | objectives: 1.5.1 -->
## What a gNMI message contains

The messages are defined in `gnmi.proto`. This extract shows the ones you need for a change:

```text
message SetRequest {
  Path prefix = 1;
  repeated Path delete = 2;
  repeated Update replace = 3;
  repeated Update update = 4;
}
message Update {
  Path path = 1;
  TypedValue val = 3;
}
message Path {
  string origin = 2;
  repeated PathElem elem = 3;
}
message PathElem {
  string name = 1;
  map<string, string> key = 2;
}
```

The YANG module never appears in the `.proto`. The `.proto` says "a path is a list of named elements"; the module says which names, keys and types exist. You need both.

| In the YANG module | In the gNMI message |
| --- | --- |
| `container` on the way to the target | One `elem` with a `name` |
| `list` entry | **One** `elem`: the list name, with the key leaf and its value in `key` |
| List with two keys | One `elem` with two entries in `key` |
| `choice`, `case` | Nothing: they are not data nodes |
| `leaf` you set | Member of the JSON value, or last `elem` of the path with a bare value |
| `config false` (`ro`) node | Never in a `SetRequest`; allowed in `Get` and `Subscribe` |

Key values are always **strings** in the path, even if the key leaf is a number in YANG, because the `.proto` declares `map<string, string>`.

> **Exam trap.** A list key is not a separate path element. `BD-list` followed by an `elem` named `fabEncap` or `vlan-100` is wrong. The right element is `BD-list` with the key `fabEncap` equal to `vlan-100`.

<!-- section: reading-module-pyang | objectives: 1.5.1 -->
## Reading the module with pyang

`pyang` checks a YANG module and converts it to other formats. It works on files and never connects to a switch. The native NX-OS module `Cisco-NX-OS-device` has more than 200,000 lines, so always limit the output to a subtree:

```bash
pip install pyang
pyang -f tree --tree-path /System/bd-items/bd-items --tree-depth 5 Cisco-NX-OS-device.yang
```

Extract of the output (the list has many more nodes):

```text
module: Cisco-NX-OS-device
  +--rw System
     +--rw bd-items
        +--rw bd-items
           +--rw BD-list* [fabEncap]
              +--rw fabEncap                   string
              +--rw accEncap?                  string
              +--ro BdOperName?                string
              +--rw name?                      naming_Name256
              +--rw adminSt?                   l2_DomAdminSt
              +--ro operSt?                    l2_DomOperSt
```

Read it from the left: `rw` or `ro`, the name, `*` with `[key]` for a list, `?` for an optional node, then the type. Here `naming_Name256` and `l2_DomAdminSt` are typedefs. Open the module to find what they accept: a string of 256 characters at most, and the enumeration `suspend` or `active`, with `active` as its default.

| Command | Use |
| --- | --- |
| `pyang module.yang` | Validates the syntax and the imports; silent if all is well |
| `pyang --lint module.yang` | Also checks the YANG guidelines of RFC 8407 |
| `pyang -f tree` | Tree diagram; `--tree-path` and `--tree-depth` limit it |
| `pyang -f sample-xml-skeleton --sample-xml-skeleton-doctype=config` | Empty XML document without the `ro` nodes: a starting point for NETCONF, not for gNMI |
| `pyang -p <directory>` | Where to look for imported modules |

An error such as `module "openconfig-transport-types" not found in search path` means that an imported file is missing, not that your module is wrong. The skeleton also leaves out the leaves that have a default value, unless you add `--sample-xml-skeleton-defaults`.

> **Exam trap.** The tree shows the module as published. It does not prove that your switch supports each node. Only the device can tell you: `Capabilities` for the list of models, then a `Get` on the path.

<!-- section: native-payload | objectives: 1.5.1 -->
## A payload for the native NX-OS model

Requirement: VLAN 100 must be named `WEB`. In the tree, the path is `System`, `bd-items`, `bd-items`, then the entry of `BD-list` whose key `fabEncap` is `vlan-100`. The name `bd-items` really appears twice. The value holds the `name` leaf.

```text
update {
  path {
    origin: "device"
    elem { name: "System" }
    elem { name: "bd-items" }
    elem { name: "bd-items" }
    elem {
      name: "BD-list"
      key { key: "fabEncap" value: "vlan-100" }
    }
  }
  val { json_val: "{\"name\": \"WEB\"}" }
}
```

Tools show the same message in JSON, with the value decoded so that you can read it:

```json
{
  "update": [
    {
      "path": {
        "origin": "device",
        "elem": [
          {"name": "System"},
          {"name": "bd-items"},
          {"name": "bd-items"},
          {"name": "BD-list", "key": {"fabEncap": "vlan-100"}}
        ]
      },
      "val": {"jsonVal": {"name": "WEB"}}
    }
  ]
}
```

In the real message, `json_val` has the type `bytes`: it contains JSON **text**. A generic converter from protocol buffers to JSON therefore prints `"jsonVal": "eyJuYW1lIjogIldFQiJ9"`, which is the same text in Base64, not an encrypted value.

**Where you cut between path and value is your choice.** These three updates have the same effect:

| Path ends at | Value |
| --- | --- |
| `.../BD-list[fabEncap=vlan-100]` | `{"name": "WEB"}` |
| `.../BD-list[fabEncap=vlan-100]/name` | `"WEB"` (a bare JSON string, with its quotes) |
| `/System/bd-items/bd-items` | `{"BD-list": [{"fabEncap": "vlan-100", "name": "WEB"}]}` |

In the third form the list is inside the value, so it becomes a JSON **array**, and each entry carries its key as an ordinary member. A list inside a list follows the same rule: `{"If-list": [{"id": "lo10", "addr-items": {"Addr-list": [{"addr": "10.1.1.1/32"}]}}]}`. The value never repeats the last element of the path: `{"BD-list": {"name": "WEB"}}` under the first path is wrong.

The same method gives an access port. The list is `/System/intf-items/phys-items/PhysIf-list[id=eth1/10]`, on a port that is already in Layer 2 mode:

```json
{"descr": "to web-01", "mode": "access", "accessVlan": "vlan-100"}
```

`accessVlan` is a **string** in the module, with the form `vlan-100`. The number `100` is the wrong type.

<!-- section: openconfig-payload | objectives: 1.5.1 -->
## The same intent with OpenConfig

NX-OS serves the OpenConfig models after `feature openconfig`. The origin changes, and so does the shape: configuration leaves are in a `config` container, and `state` is read-only.

```text
module: openconfig-interfaces
  +--rw interfaces
     +--rw interface* [name]
        +--rw config
           +--rw name?            string
           +--rw type             identityref
           +--rw mtu?             uint16
           +--rw loopback-mode?   oc-opt-types:loopback-mode-type
           +--rw description?     string
           +--rw enabled?         boolean
```

```json
{
  "update": [
    {
      "path": {
        "origin": "openconfig",
        "elem": [
          {"name": "interfaces"},
          {"name": "interface", "key": {"name": "eth1/10"}},
          {"name": "config"}
        ]
      },
      "val": {"jsonVal": {"description": "to web-01", "enabled": true}}
    }
  ]
}
```

| Detail | Native (`device`) | OpenConfig |
| --- | --- | --- |
| First element | `System` | A top container such as `interfaces` |
| Interface key | `id`, `eth1/10` | `name`, `eth1/10` |
| Admin state | `"adminSt": "up"` (enumeration) | `"enabled": true` (boolean, no quotes) |
| Where you write | Directly in the list entry | In `config`, never in `state` |

If the leaf `name` is also in the value, it must equal the key of the path. The specification treats two different values as an error (`InvalidArgument`).

NX-OS adds one rule for trunks: the trunk mode and the trunk VLAN settings cannot be in the same OpenConfig request. Send `interface-mode` first, then the VLANs.

> **Exam trap.** Do not mix the trees. `origin: "openconfig"` with a first element `System`, or `accessVlan` inside an OpenConfig `config` container, is syntactically correct JSON and still wrong. Check the origin against the first element before you read the rest.

<!-- section: operation-encoding | objectives: 1.5.1 -->
## Operation, encoding and value types

The same path and value give very different results with `update` and `replace`. Suppose VLAN 100 already has `accEncap` set to `vxlan-10100` (its VNI):

| Request on `BD-list[fabEncap=vlan-100]` with `{"name": "WEB"}` | Result by the gNMI specification |
| --- | --- |
| In `update` | The name changes; the VNI stays |
| In `replace` | The name changes; `accEncap` is not in the value and has no default, so the VNI is **removed** |
| Path alone in `delete` | The VLAN is removed; `delete` takes a path and no value |

A `replace` one level higher, on the `bd-items` container, removes every VLAN that the value does not list. A leaf that has a default goes back to it: after a `replace` of a port without `accessVlan`, the access VLAN is `vlan-1` again.

Encoding rules on NX-OS:

- Use `json_val`. NX-OS announces the JSON and PROTO encodings, and `Set` accepts JSON. `json_ietf_val`, seen in many examples for other platforms, is a different encoding.
- Write element and member names without a module prefix, as Cisco's own examples do: `System`, not `Cisco-NX-OS-device:System`.
- Repeat the full path in each update: NX-OS does not support `prefix` in `Get` or `Set`.
- Strings and enumerations take quotes; numbers and booleans do not.

> **Exam tip.** "Without affecting the other settings" means `update`. "The object must contain exactly these settings" means `replace`. A `delete` that carries a value is wrong in every case.

<!-- section: yang-suite | objectives: 1.5.1 -->
## Building the payload with Cisco YANG Suite

Cisco YANG Suite is a free web application, installed with Docker or `pip`. It explores modules, and it is also a client that talks to devices. Its additional plugins include a gNMI client for `Capabilities`, `Get`, `Set` and `Subscribe`.

1. **Setup, Device profile**: address, credentials and protocols. Enable NETCONF to download the modules, and gNMI, which is off by default, with its TLS certificates.
2. **Setup, YANG files and repositories**: upload the modules, or download them from the device over NETCONF.
3. **Setup, YANG module sets**: choose the modules that you want to load together. Large native models need several gigabytes of memory.
4. **Explore, YANG**: search a node, then read its path, type, keys and description.
5. In the gNMI plugin, select the module, enter values in the tree, choose the operation, the **origin** and the **encoding**, build the message, then run it against the device.

Choose `device` or `openconfig` as the origin and JSON as the encoding for a Nexus switch. Messages in Cisco's YANG Suite slides use `rfc7951` and `jsonIetfVal`, because they target IOS XE.

| Need | pyang | YANG Suite |
| --- | --- | --- |
| Validate a module in a pipeline | Yes, from the command line | Not its purpose |
| Print a tree without a device | Yes | Yes, in the browser |
| Download the modules from a switch | No | Yes |
| Build and send a gNMI message | No | Yes |

<!-- section: send-and-diagnose | objectives: 1.5.1 -->
## Sending the message and finding the error

`protoc` turns `gnmi.proto` into Python classes with the same names as the messages (the import path follows the folders of the `.proto`). The script builds the payload of this chapter:

```python
import json
import os

import grpc
from github.com.openconfig.gnmi.proto.gnmi import gnmi_pb2, gnmi_pb2_grpc

path = gnmi_pb2.Path(origin="device", elem=[
    gnmi_pb2.PathElem(name="System"),
    gnmi_pb2.PathElem(name="bd-items"),
    gnmi_pb2.PathElem(name="bd-items"),
    gnmi_pb2.PathElem(name="BD-list", key={"fabEncap": "vlan-100"}),
])
value = gnmi_pb2.TypedValue(json_val=json.dumps({"name": "WEB"}).encode())
request = gnmi_pb2.SetRequest(update=[gnmi_pb2.Update(path=path, val=value)])

with open(os.environ["GNMI_CA"], "rb") as f:
    creds = grpc.ssl_channel_credentials(root_certificates=f.read())
login = [("username", os.environ["GNMI_USER"]), ("password", os.environ["GNMI_PASSWORD"])]
with grpc.secure_channel(os.environ["GNMI_TARGET"], creds) as channel:
    reply = gnmi_pb2_grpc.gNMIStub(channel).Set(request, metadata=login, timeout=30)
print(gnmi_pb2.UpdateResult.Operation.Name(reply.response[0].op))
```

It prints `UPDATE` when the switch accepts the change. The credentials travel in the metadata, not in the payload.

| Symptom | gRPC status in the specification | Look at |
| --- | --- | --- |
| Wrong username or password | `Unauthenticated` | Metadata |
| The user may not change this path | `PermissionDenied` | Role of the user |
| Path that cannot be parsed, or value of the wrong type | `InvalidArgument` | Keys, quotes, `accessVlan` as a number |
| Path that does not exist in the model | `NotFound` | Spelling, missing second `bd-items`, origin |
| Encoding not supported | `Unimplemented` | `json_ietf_val` instead of `json_val` |

One wrong update cancels the whole request, because a `SetRequest` is one transaction. If nine changes out of ten are valid, none is applied.

<!-- section: key-points -->
## Key points

- The `.proto` gives the envelope, the YANG module gives the names, keys and types.
- Container = one `elem`; list entry = one `elem` with its keys, always strings; choices never appear; `ro` nodes never in a `Set`.
- `pyang -f tree --tree-path ... --tree-depth ...` reads the module offline; YANG Suite also downloads modules, builds the message and sends it.
- Native model: origin `device`, first element `System`, `BD-list[fabEncap=vlan-100]`, `PhysIf-list[id=eth1/10]`. OpenConfig: origin `openconfig`, leaves in `config`.
- On NX-OS: `json_val`, no module prefix, no path `prefix`.
- `update` merges, `replace` removes what the value omits, `delete` has a path only.
- One error cancels the complete `SetRequest`.
