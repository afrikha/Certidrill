Topic 3.1 asks you to construct a Python solution that reads and changes NX-OS configuration through NETCONF with `ncclient`. The exam shows a script with a missing line, an XML body or an error, and asks what it returns or changes. The library is the same as on IOS XE; what differs is the switch: the native model, a filter that is mandatory, a running datastore that stays writable next to the candidate, and matching rules that depart from the RFC. Values come from the NETCONF Agent chapter of the NX-OS 10.6(x) Programmability Guide.

<!-- section: session-capabilities | objectives: 3.1.1 -->
## Opening the session and reading capabilities

`feature netconf` starts the agent, which listens on TCP port 830 (SSH). Do not confuse it with the older XML server, which answers on port 22. `netconf idle-timeout` closes idle sessions after 5 minutes by default; 0 disables the timer.

```text
N9K-1(config)# feature netconf
N9K-1(config)# netconf idle-timeout 10
```

The other scripts of this chapter import this module, `nxos_nc.py`:

```python
import os

from ncclient import manager

DEV = "http://cisco.com/ns/yang/cisco-nx-os-device"


def connect(host, port=830):
    return manager.connect(
        host=host,
        port=port,
        username=os.environ["NXOS_USER"],
        password=os.environ["NXOS_PASSWORD"],
        hostkey_verify=True,
        allow_agent=False,
        look_for_keys=False,
        manager_params={"timeout": 60},
    )
```

With `hostkey_verify=True`, an unknown switch raises `SSHUnknownHostError`: add its key to `known_hosts`. Cisco's examples set `False`, which is acceptable in a lab only. The switch announces its capabilities in its `hello`, and `ncclient` stores them in `m.server_capabilities`:

| Capability in the guide's example | What it allows |
| --- | --- |
| `:writable-running` | `edit_config(target="running")`, effective at once |
| `:candidate` | Candidate datastore, `commit()`, `discard_changes()` |
| `:confirmed-commit:1.1` | Automatic rollback, `persist`, `cancel_commit()` |
| `:validate:1.1` | `validate()` |
| `:rollback-on-error` | `error_option="rollback-on-error"` |
| `:notification`, `:interleave` | Subscriptions, and other requests on the same session |
| `cisco-nx-os-device`, OpenConfig modules | The YANG models you may use |

`device_params={"name": "nexus"}` is optional. This handler adds `exec_command()`, written for the older XML agent (namespace `http://www.cisco.com/nxos:1.0`), and hides one error: "VLAN with the same name exists" no longer raises an exception. Cisco's examples for the current agent do not use it.

> **Exam trap.** The NX-OS candidate needs no feature command and does not replace the running datastore. On IOS XE, enabling the candidate makes running read-only over NETCONF; on NX-OS both targets are announced. A script written for one platform can therefore behave differently on the other.

<!-- section: native-filters | objectives: 3.1.1 -->
## Filters: mandatory, native and combined with OR

`get_config(source, filter)` returns configuration from one datastore; `get(filter)` returns configuration and operational state of the running system. On NX-OS, both need a filter with an explicit namespace, otherwise the switch answers "Request without namespace and filter is an unsupported operation".

Native paths follow the object model: a container ends in `-items`, a list in `-list`.

| Data | Path under `System` | List key |
| --- | --- | --- |
| VLANs | `bd-items/bd-items/BD-list` | `fabEncap`, for example `vlan-30` |
| Physical ports | `intf-items/phys-items/PhysIf-list` | `id`, for example `eth1/1` |
| Operational state of a port | `phys-items/operSt` under `PhysIf-list` | |
| Loopbacks | `intf-items/lb-items/LbRtdIf-list` | `id`, for example `lo10` |

The first function audits configuration, the second monitors state:

```python
def vlan_names(m, source="running"):
    criteria = f"""
    <System xmlns="{DEV}">
      <bd-items><bd-items><BD-list>
        <fabEncap/><name/>
      </BD-list></bd-items></bd-items>
    </System>"""
    data = m.get_config(source=source, filter=("subtree", criteria)).data_ele
    return {
        bd.findtext("{*}fabEncap"): bd.findtext("{*}name")
        for bd in data.iter(f"{{{DEV}}}BD-list")
    }


def port_state(m, port_id):
    criteria = f"""
    <System xmlns="{DEV}">
      <intf-items><phys-items><PhysIf-list>
        <id>{port_id}</id>
        <adminSt/>
        <phys-items><operSt/></phys-items>
      </PhysIf-list></phys-items></intf-items>
    </System>"""
    data = m.get(filter=("subtree", criteria)).data_ele
    return data.findtext(".//{*}adminSt"), data.findtext(".//{*}operSt")
```

On a switch with VLANs 10 and 20, an active Ethernet1/1 and an unplugged Ethernet1/2:

```text
>>> vlan_names(m)
{'vlan-10': 'WEB', 'vlan-20': 'APP'}
>>> port_state(m, "eth1/1"), port_state(m, "eth1/2")
(('up', 'up'), ('up', 'down'))
```

`operSt` is not configuration (`config false` in the model): asking `get_config` for it cannot return it. A port that does not exist gives `(None, None)`, not an exception, so test the value before you use it.

> **Exam trap.** RFC 6241 combines sibling content match nodes with AND. NX-OS documents an exception: they are combined with **OR**. A filter holding `<id>eth1/1</id>` and `<adminSt>down</adminSt>` in one `PhysIf-list` can return ports that satisfy only one of the two. Match on the key, then test the other values in Python.

Prefer `subtree`: the capabilities that Cisco publishes for release 10.6(4) contain neither `:xpath` nor `:url`. An empty `data` element usually means a wrong path, key format (`Ethernet1/1` instead of `eth1/1`) or namespace. The NX-API Developer Sandbox generates native payloads from CLI commands, which avoids guessing the path. One `get` can return 250,000 objects at most: on a large switch, split the request into several narrower filters.

<!-- section: edit-operations | objectives: 3.1.1 -->
## Building the edit-config body

The root element is `config`; the content uses the native namespace; the `operation` attribute belongs to the NETCONF base namespace.

```python
from nxos_nc import DEV

VLANS = f"""
<config xmlns="urn:ietf:params:xml:ns:netconf:base:1.0"
        xmlns:nc="urn:ietf:params:xml:ns:netconf:base:1.0">
  <System xmlns="{DEV}">
    <bd-items><bd-items>
      <BD-list>
        <fabEncap>vlan-30</fabEncap>
        <name>DB</name>
      </BD-list>
      <BD-list nc:operation="remove">
        <fabEncap>vlan-99</fabEncap>
      </BD-list>
    </bd-items></bd-items>
  </System>
</config>"""
```

VLAN 30 is merged (created or renamed). VLAN 99 is deleted if present, and nothing happens if it is absent.

| Requirement | Choice |
| --- | --- |
| Add or change values, keep the rest | `merge`, the default |
| Exactly these children under one entry | `nc:operation="replace"` on that entry |
| Fail if the entry already exists | `create` (error `data-exists`) |
| Repeatable cleanup job | `remove`; `delete` fails when the entry is absent |
| Change only the nodes that carry an operation | `default_operation="none"` |

The guide warns that `replace` can fail because of default values that a component sets at run time. Build the payload from the answer of `get_config`, so that it already contains the values to keep.

> **Exam trap.** `edit_config()` in ncclient has `target="candidate"` as its default. A script that omits `target` and never calls `commit()` ends without error, `vlan_names(m, "candidate")` shows VLAN 30, and `vlan_names(m)` does not. Add the commit, or name `target="running"` if an immediate change is intended.

<!-- section: candidate-commit | objectives: 3.1.1 -->
## Candidate, locks and confirmed commit

This function changes the switch only if a check of your choice passes:

```python
from ncclient.operations import RPCError


def apply_change(m, config, check):
    with m.locked("running"), m.locked("candidate"):
        try:
            m.edit_config(target="candidate", config=config)
            m.validate(source="candidate")
            m.commit(confirmed=True, timeout="120")
        except RPCError:
            m.discard_changes()
            raise
        if not check(m):
            m.cancel_commit()
            m.discard_changes()
            raise RuntimeError("check failed, change cancelled")
        m.commit()
        m.copy_config(source="running", target="startup")
```

A call such as `apply_change(m, VLANS, lambda m: vlan_names(m).get("vlan-30") == "DB")` runs it. Why each line is there:

| Line | Purpose |
| --- | --- |
| `m.locked("running")` | No other session can write running. If another one holds the lock, the switch answers `lock-denied`: "Lock failed, lock is already held." |
| `m.locked("candidate")` | The candidate is shared: without the lock, your commit also applies the edits of others |
| `commit(confirmed=True, timeout="120")` | Applies the change for 120 seconds; without `timeout`, 600 seconds. ncclient needs a string |
| `cancel_commit()` then `discard_changes()` | The first restores running; the second empties the candidate, so that a later commit does not bring the edits back |
| Second `commit()` | Confirms. Without it, the switch restores the previous configuration when the 120 seconds are over |
| `copy_config(...)` | Equivalent of `copy running-config startup-config`; a commit never saves |

A confirmed commit is also reverted when the session ends, even before the timer. If the confirmation comes from another job, for example after an approval, add a token. The commit then survives the end of the session, but not the end of the timer:

```python
m.commit(confirmed=True, timeout="900", persist="CHG-1042")
# later, from a new session
m2.commit(persist_id="CHG-1042")
```

Once a property has been edited in the candidate, do not edit the same property in running: the guide forbids mixing the two.

> **Exam trap.** The rollback of a confirmed commit covers the candidate workflow only. An `edit_config(target="running")` takes effect at once and no timer undoes it: if that change cuts the management path, the session is lost with the change in place. Use the candidate, or create a checkpoint first (next section).

<!-- section: device-rpcs | objectives: 3.1.1 -->
## Checkpoints, CLI commands and other RPCs

The device module defines its own RPCs, such as `checkpoint`, `rollback`, `cli`, `copy` and `reload`. ncclient has no method for them: send the XML with `dispatch()`. A call such as `m.checkpoint("pre")` raises no error in Python, but ncclient builds an element without the namespace of the device module and turns `pre` into an empty child element, which is not the RPC that the switch expects.

```python
from ncclient.xml_ import to_ele

from nxos_nc import DEV


def checkpoint(m, name):
    return m.dispatch(to_ele(f'<checkpoint xmlns="{DEV}"><name>{name}</name></checkpoint>'))


def run_cli(m, commands, mode="EXEC"):
    rpc = f"""
    <cli xmlns="{DEV}">
      <mode>{mode}</mode>
      <cmdline>{commands}</cmdline>
    </cli>"""
    return m.dispatch(to_ele(rpc)).xml
```

`mode` is `EXEC` or `CONFIG`, and several commands are separated by semicolons only. `rollback` takes the checkpoint name and an option: `atomic` (the default in the model), `best-effort` or `stop-at-first-failure`. A checkpoint survives the session, unlike an unconfirmed commit: use it when the validation takes hours. Keep `cli` for what the model does not offer, since its output is text to parse.

<!-- section: errors-scale | objectives: 3.1.1 -->
## Errors and running at scale

| Exception or symptom | Cause and action |
| --- | --- |
| `SSHError`: could not open socket | `feature netconf` missing, or port 830 filtered |
| `AuthenticationError` | Account refused |
| `RPCError`, `err.tag` = `lock-denied` | Wait and retry with a limit, never loop forever |
| `RPCError`, `err.tag` = `data-missing` | `delete` on an absent entry: use `remove` |
| `MissingCapabilityError` | ncclient refused locally: capability absent from the `hello` |
| `TimeoutExpiredError` | Result unknown: read the configuration back before you repeat the change |
| Session dropped between two calls | Idle timeout of 5 minutes: open the session later, or raise the timer |
| Somebody asks who changed what | `show accounting log` on the switch also records the changes made through NETCONF |
| Write refused, reads work | Role: accounts other than network-admin need an explicit edit permission on the path |

A session belongs to one switch: open one per device, in its own `try` block, and use threads for a large fabric. The agent processes up to ten requests in parallel, one per client session, so ten threads against the **same** switch are the limit. Notifications have limits too: the `NETCONF` stream only, subtree filters only, no replay, and a subscription ends with its session.

Compare values rather than XML strings to detect drift:

```python
intended = {"vlan-10": "WEB", "vlan-20": "APP", "vlan-30": "DB"}


def vlan_drift(m):
    actual = vlan_names(m)
    return {
        vlan: (name, actual.get(vlan))
        for vlan, name in intended.items()
        if actual.get(vlan) != name
    }
```

Before the change of this chapter, it returns `{'vlan-30': ('DB', None)}`; after it, an empty dictionary. It ignores VLANs that exist only on the switch: compare `actual.keys() - intended.keys()` to find them.

<!-- section: key-points -->
## Key points

- `feature netconf`, SSH port 830, idle timeout 5 minutes; namespace `http://cisco.com/ns/yang/cisco-nx-os-device`.
- `get` and `get_config` need a namespace and a filter on NX-OS; sibling match values combine with OR, not AND.
- VLANs: `bd-items/bd-items/BD-list`, key `fabEncap`. Ports: `intf-items/phys-items/PhysIf-list`, key `id`. State needs `get`.
- `edit_config()` targets the candidate by default: no `commit()`, no change. `target="running"` acts at once.
- Lock both datastores, edit, validate, confirmed commit, check, commit, `copy_config` to startup.
- A confirmed commit reverts at the timeout (600 seconds by default), and also when the session ends, unless `persist` is used. `persist` does not stop the timer.
- `dispatch()` sends device RPCs: `checkpoint`, `rollback`, `cli` (modes `EXEC` and `CONFIG`, commands separated by semicolons).
