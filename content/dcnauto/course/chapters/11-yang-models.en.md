A YANG model defines the names, types and hierarchy of the data that a switch accepts and returns. NETCONF, RESTCONF, gNMI and telemetry then carry this data. On a Nexus 9000, choosing the model comes before choosing the protocol: the same port has a different path, different leaf names and even different values in each model. This chapter covers objective 1.1.1 with the models published for NX-OS 10.6(x). Protocols are in chapter 14 and complete messages in chapter 15.

<!-- section: three-families | objectives: 1.1.1 -->
## Three families, and what NX-OS implements

| | Native (device) model | OpenConfig models | IETF models |
| --- | --- | --- | --- |
| Author | Cisco, for NX-OS | A group of network operators | IETF working groups, published as RFCs |
| Modules | One large module, `Cisco-NX-OS-device` | One module per function: `openconfig-interfaces`, `openconfig-vlan`, `openconfig-network-instance`, `openconfig-routing-policy`... | `ietf-interfaces` (RFC 8343), `ietf-ip` (RFC 8344)... |
| Root | `/System` | `/interfaces`, `/network-instances`, `/system`, `/acl`... | `/interfaces`, `/routing`... |
| Coverage of NX-OS | Full access to the switch | A subset, limited by deviations | Not a configuration interface of NX-OS |
| Needs on the switch | Only the feature of the protocol | The same, plus `feature openconfig` | |
| Portable to other vendors | No | Yes, where the vendor supports the path | Yes, where the vendor supports the module |

The NX-OS programmability guide describes two models only, the device model and OpenConfig. The NETCONF `hello` message that Cisco publishes with the 10.6(4) models confirms it. It announces `Cisco-NX-OS-device` and about thirty `openconfig-*` modules, and no `ietf-*` data model. Here are two of its lines, shortened:

```text
http://cisco.com/ns/yang/cisco-nx-os-device?revision=2026-08-11&module=Cisco-NX-OS-device
http://openconfig.net/yang/interfaces?revision=2024-12-05&module=openconfig-interfaces
    &deviations=cisco-nx-openconfig-interfaces-deviations
```

IETF work is still present in three ways: the YANG language (RFC 7950), the NETCONF protocol and its capabilities (`urn:ietf:params:netconf:...`), and common types. The files `ietf-yang-types`, `ietf-inet-types` and `ietf-interfaces` are in Cisco's directory because OpenConfig modules import them.

> **Exam trap.** Finding `ietf-interfaces.yang` in a model directory doesn't prove that the switch accepts it. An imported module only supplies types and identities. The capabilities announced by the device say which models it implements.

<!-- section: native-model | objectives: 1.1.1 -->
## The native model: the object tree of NX-OS

NX-OS stores its configuration and state in the **Data Management Engine** (DME), a tree of managed objects. NX-API REST exposes this tree directly, and the device YANG model is its translation, with fixed rules:

| DME (NX-API REST) | Device YANG model |
| --- | --- |
| Root `sys` | Container `System` |
| Object `intf` | Container `intf-items` |
| Several objects of one class, such as `l1PhysIf` | List `PhysIf-list` inside a container `phys-items` |
| Object `phys-[eth1/5]` | Entry `PhysIf-list[id='eth1/5']` |
| Property `descr`, `adminSt`, `accessVlan` | Leaf with the same name |

So `sys/intf/phys-[eth1/5]` becomes `/System/intf-items/phys-items/PhysIf-list[id='eth1/5']`. This is an excerpt of the tree that `pyang -f tree` prints for the published module, with lines removed at the dots:

```text
module: Cisco-NX-OS-device
  +--rw System
     +--rw intf-items
        +--rw phys-items
        |  +--rw PhysIf-list* [id]
        |     +--rw descr?         naming_Descr1024
        |     +--rw id             nw_IfId
        |     +--rw adminSt?       l1_AdminSt
        |     +--rw mtu?           l1_Mtu
        |     +--rw mode?          l1_Mode
        |     +--rw layer?         l1_Layer
        |     +--rw trunkVlans?    l1_l1IfTrunkVlans
        |     +--rw accessVlan?    l1_l1IfAccessVlan
        |     +--rw phys-items
        |     |  ...
        |     |  +--ro operSt?     l1_OperSt
```

Reading reminder: `rw` is configuration, `ro` is state, `?` marks an optional leaf, `*` a list, and `[id]` its key.

Three habits help you find a path:

- **Names follow the object model, not the CLI.** A VLAN is a bridge domain (`bd-items/bd-items/BD-list`, key `fabEncap`), a VRF is an entry of `inst-items/Inst-list`, and features are under `fm-items`.
- **Configuration and state share the module.** The wanted state of a port is `adminSt`. Its real state, `operSt`, is one level deeper, in a second `phys-items` container.
- **Containers end in `-items`, lists in `-list`.** A path that jumps from `intf-items` to `PhysIf-list` is wrong.

Some high-volume data is marked "Ephemeral data" in the module. It isn't persistent, and a request must target it with a precise filter. The command `show telemetry yang direct-path cisco-nxos-device` lists the device paths that telemetry can read directly.

<!-- section: openconfig-model | objectives: 1.1.1 -->
## OpenConfig on NX-OS

OpenConfig support is a feature of its own, in addition to the protocol:

```text
N9K-1(config)# feature openconfig
N9K-1(config)# feature grpc
N9K-1(config)# end
N9K-1# show running-config openconfig
```

The structure is regular. Each list entry holds a `config` container (the intent, writable) and a `state` container (read-only: the applied values, plus counters and operational status):

```text
module: openconfig-interfaces
  +--rw interfaces
     +--rw interface* [name]
        +--rw name      -> ../config/name
        +--rw config
        |  +--rw name?           string
        |  +--rw type            identityref
        |  +--rw mtu?            uint16
        |  +--rw description?    string
        |  +--rw enabled?        boolean
        +--ro state
        |  +--ro enabled?        boolean
        |  +--ro admin-status    enumeration
        |  +--ro oper-status     enumeration
        |  +--ro counters
        |     +--ro in-octets?   oc-yang:counter64
```

A client that compares `config` with `state` sees whether the intent was applied. Other modules **augment** this tree. `openconfig-if-ethernet` adds `ethernet`, `openconfig-vlan` adds `switched-vlan` under it, and `openconfig-if-ip` adds addresses to the subinterfaces.

OpenConfig requests are translated to NX-OS objects, and the translation has visible effects:

- **Trunks need two requests.** Set `interface-mode` to `TRUNK` first, then send `native-vlan` or `trunk-vlans`. NX-OS creates a default entry `1..4094`, to be deleted before you add your own ranges.
- **Some names change.** A standard community set gets the suffix `_std` in the CLI, an expanded one `_exp`.
- **Some operations remain in the CLI**, such as removing the BGP routing instance itself.

> **Exam trap.** gNMI answers for `Cisco-NX-OS-device` paths but refuses `openconfig` paths? The transport works, so `feature grpc` isn't the problem: check `feature openconfig`.

<!-- section: deviations | objectives: 1.1.1 -->
## Deviations and revisions

The public OpenConfig module describes an ideal device. Cisco publishes a **deviation module** next to each one, such as `cisco-nx-openconfig-interfaces-deviations`, and the `hello` message names it. It contains statements like this one:

```text
deviation /oc-if:interfaces/oc-if:interface/oc-if:state/oc-if:counters/oc-if:last-clear {
  deviate not-supported;
}
```

Load it with the public module to see the tree without the unsupported nodes (lines removed at the dots):

```bash
pyang -p . -f tree --tree-path interfaces/interface/state/counters \
  --deviation-module cisco-nx-openconfig-interfaces-deviations.yang \
  openconfig-interfaces.yang
```

```text
module: openconfig-interfaces
  +--rw interfaces
     +--rw interface* [name]
        +--ro state
           +--ro counters
              ...
              +--ro out-errors?          oc-yang:counter64
              +--ro in-unknown-protos?   oc-yang:counter64
              ...
```

Without the deviation module, the same command also prints `last-clear`, between these two leaves. A request for `last-clear` is valid against the public model, but this switch doesn't support it. The rule is the same for a writable leaf: a payload that contains an unsupported node is invalid on the switch.

Each NX-OS release comes with one collection of models, published per release in the `YangModels/yang` repository, under `vendor/cisco/nx`. NX-OS doesn't keep older versions for compatibility. Before an upgrade, compare the two directories: paths can be added, change type or disappear. For example, `tcp-flags` in `openconfig-acl` gave way to `explicit-tcp-flags` in release 10.6(3)F, so a tool that manages both releases must adapt its payload to the revision that each switch announces. If an OpenConfig path disappears, use the device model instead.

<!-- section: same-intent | objectives: 1.1.1 -->
## One intent, several paths

Intent: port 1/5, already a Layer 2 port, is described "host-23", enabled, in access VLAN 100. The native paths start at `/System/intf-items/phys-items/PhysIf-list[id='eth1/5']`, the OpenConfig paths at `/interfaces/interface[name='eth1/5']`.

| Setting | Native leaf and value | OpenConfig leaf and value |
| --- | --- | --- |
| Description | `descr` = `host-23` | `config/description` = `host-23` |
| Enabled | `adminSt` = `up` | `config/enabled` = `true` |
| Access mode | `mode` = `access` | `ethernet/switched-vlan/config/interface-mode` = `ACCESS` |
| VLAN | `accessVlan` = `vlan-100` | `ethernet/switched-vlan/config/access-vlan` = `100` |
| Operational state | `phys-items/operSt` | `state/oper-status` |

The native version, as the content of a NETCONF `config` element:

```text
<System xmlns="http://cisco.com/ns/yang/cisco-nx-os-device">
  <intf-items>
    <phys-items>
      <PhysIf-list>
        <id>eth1/5</id>
        <descr>host-23</descr>
        <adminSt>up</adminSt>
        <mode>access</mode>
        <accessVlan>vlan-100</accessVlan>
      </PhysIf-list>
    </phys-items>
  </intf-items>
</System>
```

In RFC 8343, the description would be `/interfaces/interface[name='...']/description`: a direct leaf, with no `config` container. That detail separates an IETF path from an OpenConfig path when both start with `/interfaces/interface`.

> **Exam trap.** Values change with the model, not only names. `vlan-100` is a string in the native model, `100` an integer in OpenConfig, and `up` isn't a boolean. A script that changes only the path still fails.

<!-- section: choosing | objectives: 1.1.1 -->
## Choosing a model

| Requirement in the stem | Model |
| --- | --- |
| An NX-OS feature such as vPC, a feature toggle, every property of the switch | Native |
| The same data collected from switches of several vendors | OpenConfig |
| Separate the intended and the applied value of a setting | OpenConfig (`config` and `state`) |
| The path is marked `not-supported` in Cisco's deviations | Native |
| Reuse the property names of an NX-API REST payload | Native |
| `ietf-interfaces` on a Nexus switch | None: choose one of the two others |

You can use both models on one switch, for example OpenConfig for interfaces and the native model for vPC, because both read and write the same DME database. Keep one owner per object: Cisco recommends, for example, that port channels created through OpenConfig stay managed through OpenConfig. In one gNMI Get request, device and OpenConfig paths can't be mixed: send two requests.

<!-- section: key-points -->
## Key points

- NX-OS implements the native module `Cisco-NX-OS-device` and a set of OpenConfig modules. IETF modules appear as imported types, not as a configuration interface.
- The native model translates the DME tree: `sys` becomes `System`, containers end in `-items`, lists in `-list`, and leaves keep the property names.
- OpenConfig needs `feature openconfig` in addition to `feature netconf`, `feature restconf` or `feature grpc`. Under each entry, `config` is the intent and `state` the reality.
- The deviation module says which OpenConfig nodes the switch doesn't support. Load it in `pyang`.
- Models belong to a release: check them before an upgrade.
- Native: full access. OpenConfig: portability. Paths, leaf names and values all differ.
