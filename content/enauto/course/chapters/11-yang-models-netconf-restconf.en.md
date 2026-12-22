Model-driven automation separates three things: a **YANG model** that defines the data, a **protocol** that carries it (NETCONF or RESTCONF) and an **encoding** (XML or JSON). Topics 1.1, 1.2 and 1.5 test the first two. You must know which model family fits a requirement, what each protocol can and can't do on IOS XE, and how to read a tree diagram written per RFC 8340. A tree question usually shows 10 to 15 lines and asks which node is writable, which one is mandatory, or what a symbol means. Turning the tree into a payload is chapter 12.

<!-- section: model-families | objectives: 1.1.1 -->
## Native, OpenConfig and IETF models

An IOS XE device implements several families of YANG models at the same time. They describe overlapping data with different trees:

| | Native | OpenConfig | IETF |
| --- | --- | --- | --- |
| Written by | Cisco, for IOS XE | A working group of network operators | The IETF, published in RFCs |
| Main example | `Cisco-IOS-XE-native` for the configuration, `Cisco-IOS-XE-...-oper` modules for operational data | `openconfig-interfaces` | `ietf-interfaces` (RFC 8343), `ietf-ip` (RFC 8344) |
| Coverage on IOS XE | The most complete: configuration and operational data, including Cisco-specific features | A vendor-neutral subset | A smaller vendor-neutral subset |
| Portability | IOS XE only | Same tree on every vendor that supports it | Same tree on every vendor that supports it |
| Structure | Follows the CLI: one list per interface type (`interface/GigabitEthernet[name]`) | `config` (writable) and `state` (read-only) containers under each entry | One `interface` list, with settings as direct leaves |
| Choose it when | The feature is Cisco-specific or missing elsewhere | A multivendor network needs one operational model | A standard function such as an interface address is enough |

The same intent, "describe GigabitEthernet2", therefore has three paths:

| Model | Path of the description |
| --- | --- |
| Native | `/native/interface/GigabitEthernet[name='2']/description` |
| OpenConfig | `/interfaces/interface[name='GigabitEthernet2']/config/description` |
| IETF | `/interfaces/interface[name='GigabitEthernet2']/description` |

In the native model, the key is the interface number only. In OpenConfig, the list key `name` is a leafref to `config/name`.

Two more distinctions appear in questions:

- **Configuration versus operational data.** Configuration nodes (`config true`, the default) can be written. Operational nodes (`config false`) can only be read. On IOS XE, many operational values live in separate `-oper` modules.
- **Module, revision and namespace.** A module is identified by its name and namespace URI, and dated by its `revision`. Two releases can implement different revisions of the same module. In RFC 8343, for example, the read-only nodes sit under `/interfaces`, and the older `/interfaces-state` tree is deprecated. IOS XE 17.18.1 still implements the previous revision (2014-05-08, RFC 7223): on these devices, the operational data of `ietf-interfaces` is under `/interfaces-state`.

> **Exam trap.** "Vendor-neutral" doesn't mean "complete". If the requirement names a Cisco-only feature, OpenConfig and IETF are wrong answers. If it says "the same payload on devices from two vendors", native is wrong, even though it covers more.

<!-- section: deviations | objectives: 1.1.1 -->
## Deviations, augmentations and what the device really supports

A standard model describes an ideal device. A server that can't implement a node as written declares it in a **deviation module** (IOS XE files with `-deviation` in their name). RFC 7950 defines four arguments of `deviate`:

| Argument | Effect on the target node |
| --- | --- |
| `not-supported` | The node doesn't exist on this server |
| `add` | Adds a property, for example a `default` |
| `replace` | Replaces a property, for example the `type` |
| `delete` | Removes a property |

An **augment** does the opposite of `not-supported`: it adds nodes to another module's tree, as `ietf-ip` adds `ipv4` and `ipv6` to each `ietf-interfaces` interface. A **feature** marks optional nodes that exist only if the server announces the feature.

To know what one device supports, ask the device:

- `ietf-yang-library` lists the implemented modules. Cisco recommends it for this purpose, because modules in YANG 1.1 (used by Cisco models since 17.10.1) aren't listed in the NETCONF `hello` message. Cisco's guide reads its `modules-state` container, which RFC 8525 deprecates in favour of `yang-library`.
- `ietf-netconf-monitoring` lists the schemas, and its `get-schema` RPC downloads a module from the device.

From IOS XE 17.18.1, **deprecated** model elements are disabled by default. The command `yang-interfaces feature deprecated enable` brings them back.

> **Exam trap.** A payload that is valid against the published OpenConfig module can still be refused. The deviation module of the device, not the public module, has the last word.

<!-- section: tree-symbols | objectives: 1.5.1 -->
## The symbols of a tree diagram

RFC 8340 prints each node as `<status>--<flags> <name><opts> <type> <if-features>`:

| Field | Symbol | Meaning |
| --- | --- | --- |
| Status | `+` | Current |
| | `x` | Deprecated |
| | `o` | Obsolete |
| Flags | `rw` | Configuration data, readable and writable |
| | `ro` | Non-configuration data, output of an RPC or action, content of a notification |
| | `-w` | Input parameter of an RPC or action |
| | `-x` | RPC or action |
| | `-n` | Notification |
| | `-u` | `uses` of a grouping, not expanded |
| | `mp` | Mount point |
| Name | `(name)` | Choice |
| | `:(name)` | Case of a choice; it has no flags |
| | `prefix:name` | Node augmented from another module |
| Options | `?` | Optional leaf, choice, anydata or anyxml |
| | `!` | Presence container |
| | `*` | List or leaf-list |
| | `[key]` | Key leaves of the list |
| Type | `-> /path` | Leafref: the value must match an instance at that path |
| Features | `{name}?` | The node exists only if the feature is supported |

The sections of a module always come in the same order: data nodes, then `augment`, `rpcs:`, `notifications:`, `grouping` and `yang-data`.

> **Exam trap.** A leaf **without** `?` is not simply "present". It is mandatory, or it is a list key. A container never shows `?`: with `!` it is a presence container, whose existence means something by itself, and without `!` it only groups nodes.

<!-- section: reading-a-tree | objectives: 1.5.1 -->
## Reading a complete tree

This tree was printed by pyang from two teaching modules, `example-site` and `example-site-poe`, whose prefix is `poe`:

```text
module: example-site
  +--rw site!
     +--rw name              string
     +--rw role?             identityref
     +--rw committed-rate?   uint64
     +--rw dns-server*       inet:ipv4-address
     x--rw legacy-code?      string
     +--rw guest-access!
     |  +--rw vlan?   uint16
     +--rw uplink* [interface]
     |  +--rw interface         -> /if:interfaces/interface/name
     |  +--rw cost?             decimal64
     |  +--rw backup?           empty {backup-link}?
     |  +--rw (addressing)
     |  |  +--:(static)
     |  |  |  +--rw address?    inet:ipv4-prefix
     |  |  +--:(dynamic)
     |  |     +--rw dhcp?       boolean
     |  +--ro oper-state        enumeration
     |  +---x clear-counters
     |     +--ro output
     |        +--ro cleared-at?   string
     +--rw poe:poe-budget?   uint32

  rpcs:
    +---x site-check
       +---w input
       |  +---w name    string
       +--ro output
          +--ro result?   string

  notifications:
    +---n uplink-change
       +--ro interface?   -> /if:interfaces/interface/name
```

| Question | Answer from the tree |
| --- | --- |
| What must exist in every site? | `name`: a leaf without `?` that isn't a key |
| How many DNS servers? | Any number: `dns-server*` is a leaf-list (a type, no key) |
| How many uplinks, and what identifies one? | Any number: `uplink*` is a list; `[interface]` is the key |
| Which values can `uplink/interface` take? | Only names of interfaces that exist in `ietf-interfaces` (leafref) |
| Must an uplink have an address? | One case of `(addressing)` is required, since the choice has no `?`: `address` or `dhcp`, never both |
| Can a script set `oper-state`? | No, it is `ro` |
| Is `backup` always available? | Only if the server supports the `backup-link` feature |
| What does an empty `guest-access` mean? | Guest access is on: the container has `!`, so its presence is the information |
| Where does `poe-budget` come from? | Another module augmented it, so its namespace differs |
| `clear-counters` or `site-check`? | The first is an **action**, tied to one `uplink` entry; the second is an **RPC**, for the whole device |

If pyang receives only the augmenting module, the same leaf appears as a separate section instead:

```text
module: example-site-poe

  augment /site:site:
    +--rw poe-budget?   uint32
```

> **Exam tip.** Read the left margin first. The indentation gives the parent, and the path of a node is the list of its ancestors without the choice and case names: `/site/uplink/address`, not `/site/uplink/addressing/static/address`.

<!-- section: netconf | objectives: 1.2.1 -->
## NETCONF

NETCONF (RFC 6241) exchanges XML remote procedure calls over an **SSH** session, on TCP port **830** by default. Client and server first send a `hello` with their capabilities; then the client sends `rpc` messages and reads `rpc-reply` messages with the same `message-id`.

| Operation | Purpose |
| --- | --- |
| `get-config` | Reads the configuration of one datastore |
| `get` | Reads the running configuration **and** operational state |
| `edit-config` | Changes a datastore. Per-node `operation`: `merge` (default), `replace`, `create`, `delete`, `remove` |
| `copy-config`, `delete-config` | Work on a whole datastore |
| `lock`, `unlock` | Reserve and release a datastore |
| `validate`, `commit`, `discard-changes` | Check, apply or drop the candidate |
| `close-session`, `kill-session` | End your own session; end another one |

`create` fails with `data-exists` if the node is there; `delete` fails with `data-missing` if it isn't; `remove` ignores a missing node.

On IOS XE, `netconf-yang` enables the service. The user needs privilege level 15, because the initial access rules (NACM, chapter 26) deny everything to the other levels; you can add rules for them. Points to know:

- With `netconf-yang feature candidate-datastore`, edits go to the **candidate** and take effect at `commit`. The running datastore is then no longer writable through NETCONF. Enabling or disabling the feature restarts NETCONF and RESTCONF, and sessions in progress are lost.
- A **confirmed commit** rolls back automatically unless a second `commit` arrives within the timeout (600 seconds by default).
- A lock on running blocks the changes of other NETCONF sessions, the CLI and SNMP. Reads continue.
- All sessions share one candidate, and a `commit` applies everything in it. A lock on the candidate is refused while it contains changes that are neither committed nor discarded.

<!-- section: restconf | objectives: 1.2.1 -->
## RESTCONF

RESTCONF (RFC 8040) maps the same YANG data to HTTP resources. On IOS XE, it needs `restconf` and `ip http secure-server`. A URI is built from the tree:

```bash
curl -s -u "$DEVICE_USER:$DEVICE_PASSWORD" \
  -H "Accept: application/yang-data+json" \
  "https://r1.example.com/restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet2?content=config"
```

The first node carries the module name, a list entry is `list=key`, and reserved characters in a key are percent-encoded: `GigabitEthernet=0%2F0%2F2`.

| Method | Effect | NETCONF equivalent | Success |
| --- | --- | --- | --- |
| `GET` | Reads | `get`, `get-config` | 200 |
| `POST` on the parent | Creates a child; 409 if it exists | `edit-config` with `create` | 201 |
| `PUT` on the resource | Creates it or replaces it completely | `create` or `replace` | 201 or 204 |
| `PATCH` on the resource | Merges the body; a plain patch never deletes | `merge` | 204 |
| `DELETE` | Deletes; the resource must exist | `delete` | 204 |
| `POST` on `/restconf/operations/...` | Invokes an RPC | The RPC | 200 or 204 |

The media types are `application/yang-data+json` and `application/yang-data+xml`. `GET /restconf/data/ietf-yang-library:modules-state` lists the modules of the device. The IOS XE implementation doesn't support notifications or event streams.

<!-- section: netconf-or-restconf | objectives: 1.2.1 -->
## Choosing between NETCONF and RESTCONF

| Requirement | NETCONF | RESTCONF |
| --- | --- | --- |
| Transport and session | SSH, session kept open | HTTPS, stateless requests |
| Encoding | XML only | XML or JSON |
| Explicit datastore choice | Yes: running, candidate | No: `/restconf/data` is a unified view |
| Lock, validate, commit, confirmed commit | Yes | No |
| Several changes applied together | Yes, in one `edit-config` or `commit` | Only within one request |
| Dynamic telemetry subscriptions opened by the client | Yes | No: RESTCONF can only configure a subscription |
| Client | `ncclient` or another NETCONF library | Any HTTP client |
| Typical use | Large or risky changes, automatic rollback | Small changes, web applications, quick reads |

Both protocols can run at the same time, and they interact. RFC 8040 says that a RESTCONF edit fails with **409 Conflict** (error tag `in-use`) while a NETCONF client holds a lock on the datastore. If the running datastore isn't writable, RESTCONF edits go through the candidate and are committed at once, together with whatever another session left there.

> **Exam trap.** RESTCONF doesn't replace NETCONF. When the stem asks for a rollback that protects management access, a lock or validation before the change, the answer is NETCONF with the candidate datastore, whatever the preference for JSON.

<!-- section: key-points -->
## Key points

- Native: most complete, IOS XE only. OpenConfig: written by operators, `config` and `state` containers. IETF: RFC models. Only the last two are vendor-neutral, and both are subsets.
- Deviations say how a device departs from a standard model; augments add nodes from another module; features make nodes optional.
- Tree flags: `rw` writable, `ro` read-only, `-w` RPC input, `-x` RPC or action, `-n` notification. Options: `?` optional, `!` presence, `*` several instances, `[key]` list key. Status `x` means deprecated.
- Choices and cases never appear in paths or data. A leaf without `?` is mandatory or a key.
- NETCONF: XML, SSH, port 830, `hello`, datastores, lock, commit, confirmed commit (600 seconds).
- RESTCONF: HTTPS, JSON or XML, stateless. `POST` creates on the parent, `PUT` replaces, `PATCH` merges, `DELETE` removes. No lock and no confirmed commit.
