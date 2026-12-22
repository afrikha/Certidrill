Topic 2.2 asks you to construct Python solutions that manage and monitor IOS XE configurations with `ncclient`, the NETCONF client library. The exam shows a script with a missing line, a filter or an `edit-config` body, and asks what it returns, what it changes or why the device refuses it. The difficult part is not the connection: it is choosing the `operation` attribute, the datastore and the commit sequence that match the requirement. This chapter is written for IOS XE 17.18.x, RFC 6241 and ncclient 0.7; reading YANG trees is covered in chapters 11 and 12, troubleshooting NETCONF in chapter 26.

<!-- section: connection-capabilities | objectives: 2.2.1 -->
## Opening the session and reading capabilities

On the device, `netconf-yang` starts the NETCONF server (SSH, TCP port 830 by default) and the user needs privilege level 15, unless access rules open the service to other levels (NACM, chapter 26). On the client:

```python
import os

from ncclient import manager


def connect(host):
    return manager.connect(
        host=host,
        port=830,
        username=os.environ["IOSXE_USER"],
        password=os.environ["IOSXE_PASSWORD"],
        hostkey_verify=True,
        allow_agent=False,
        look_for_keys=False,
        device_params={"name": "iosxe"},
        manager_params={"timeout": 60},
    )


with connect("192.0.2.11") as m:
    print("session", m.session_id)
    for name in (":candidate", ":confirmed-commit", ":validate", ":xpath"):
        print(name, name in m.server_capabilities)
```

| Argument | Role |
| --- | --- |
| `port` | 830 is also the ncclient default |
| `hostkey_verify` | `True` by default: look the device key up in `~/.ssh/known_hosts` |
| `allow_agent`, `look_for_keys` | `False` stops ncclient from trying SSH agent and local keys before the password |
| `device_params` | Selects the device handler: `iosxe`, `csr`, `nexus`, `iosxr`, `default` |
| `manager_params={"timeout": 60}` | Time to wait for each RPC reply, 30 seconds by default |

`Manager` is a context manager: leaving the `with` block sends `close-session`. ncclient checks capabilities before it sends an operation that depends on them: `commit()` on a device without the candidate datastore raises `MissingCapabilityError` locally, and nothing reaches the device.

The list of YANG 1.1 modules is not in the `hello` message: read `modules-state` from `ietf-yang-library`, and download a model with `m.get_schema("Cisco-IOS-XE-native")`.

> **Exam trap.** The `iosxe` handler of ncclient accepts an **unknown** host key even with `hostkey_verify=True`, because it installs its own callback for that case. With the default handler, the same connection fails with `SSHUnknownHostError`. Seeing `hostkey_verify=True` in a script is therefore not proof that the device's identity is checked.

<!-- section: filters | objectives: 2.2.1 -->
## Reading configuration and state with filters

| Call | Returns |
| --- | --- |
| `m.get_config(source="running", filter=...)` | Configuration only, from the named datastore (`running`, or `candidate` when enabled) |
| `m.get(filter=...)` | Running configuration **and** operational state |

Without a filter, both return everything the user may read, which is slow and large. A filter takes one of these forms:

| Form | Example |
| --- | --- |
| Subtree | `("subtree", "<native xmlns='...'><hostname/></native>")` |
| XPath | `("xpath", ({"ios": "http://cisco.com/ns/yang/Cisco-IOS-XE-native"}, "/ios:native/ios:hostname"))` |

XPath needs the `:xpath` capability; a prefix used in the expression must be in the namespace dictionary. In a subtree filter, three kinds of nodes do the work:

- a **containment** node has children (`<interfaces>`, `<interface>`) and only gives the path;
- a **selection** node is empty (`<oper-status/>`) and asks for that node;
- a **content match** node holds a value (`<name>GigabitEthernet0/0/1</name>`) and keeps only the matching list entries.

This monitoring function returns the state and errors of one interface:

```python
OPER_NS = "http://cisco.com/ns/yang/Cisco-IOS-XE-interfaces-oper"


def interface_health(m, name):
    criteria = f"""
    <interfaces xmlns="{OPER_NS}">
      <interface>
        <name>{name}</name>
        <oper-status/>
        <statistics><in-errors/><in-crc-errors/></statistics>
      </interface>
    </interfaces>
    """
    data = m.get(filter=("subtree", criteria)).data_ele
    ns = {"o": OPER_NS}
    return {
        "status": data.findtext(".//o:oper-status", namespaces=ns),
        "crc": int(data.findtext(".//o:in-crc-errors", "0", ns)),
    }
```

An interface that is up returns `if-oper-state-ready` in this Cisco model. In the reply object, `data_ele` is the parsed `data` element, `data_xml` the same as a string, and `xml` the whole `rpc-reply`.

> **Exam trap.** Asking `get_config` for `oper-status` or counters returns an empty `data` element, not an error: operational leaves are not in a configuration datastore. Use `get`. An empty `data` also results from a wrong namespace in the filter, so check the `xmlns` value first.

<!-- section: edit-config-operations | objectives: 2.2.1 -->
## Edit-config operations

`m.edit_config(target=..., config=...)` sends XML whose root is `config`. What happens to each node depends on the `operation` attribute, written with the NETCONF base namespace, and otherwise on `default_operation`:

| `operation` | Node exists | Node does not exist |
| --- | --- | --- |
| `merge` (default) | Merged with the body | Created |
| `replace` | Replaced by the body: children not listed are removed | Created |
| `create` | Error `data-exists` | Created |
| `delete` | Deleted | Error `data-missing` |
| `remove` | Deleted | Silently ignored |

`default_operation` accepts `merge`, `replace` and `none`. With `none`, nodes without an `operation` attribute change nothing: they only give the path to the nodes that have one.

```python
NATIVE_NS = "http://cisco.com/ns/yang/Cisco-IOS-XE-native"
CONFIG = f"""
<config xmlns="urn:ietf:params:xml:ns:netconf:base:1.0"
        xmlns:nc="urn:ietf:params:xml:ns:netconf:base:1.0">
  <native xmlns="{NATIVE_NS}">
    <interface>
      <Loopback nc:operation="replace">
        <name>10</name>
        <description>Router ID</description>
        <ip><address><primary>
          <address>10.255.0.1</address>
          <mask>255.255.255.255</mask>
        </primary></address></ip>
      </Loopback>
      <Loopback nc:operation="remove">
        <name>99</name>
      </Loopback>
    </interface>
  </native>
</config>
"""
```

Loopback 10 becomes exactly what is written, whatever it held before. Loopback 99 disappears if it exists, and the script can run twice without error: that is why idempotent scripts prefer `remove` to `delete`, and `merge` or `replace` to `create`.

| Requirement | Choice |
| --- | --- |
| Add an access-list entry, keep the others | `merge` |
| The interface must have these settings and no others | `replace` on that interface |
| Create the object, and report an error if somebody already did | `create` |
| Delete the object in a job that runs every night | `remove`, with `default_operation="none"` so that no parent node is created |
| Load a complete saved configuration | `default_operation="replace"` |

> **Exam trap.** `default_operation="replace"` is not "replace this interface": it applies to the whole configuration in the target datastore. To replace one list entry, keep `merge` as the default and put `nc:operation="replace"` on that entry.

> **Exam trap.** The attribute needs its prefix. A plain `operation="delete"` is not in the NETCONF namespace, so it does not carry the instruction.

<!-- section: candidate-transaction | objectives: 2.2.1 -->
## Candidate datastore, locks and commits

By default, IOS XE edits the running datastore: `edit_config(target="running")` takes effect at once. `netconf-yang feature candidate-datastore` changes the model: the candidate is a shared working copy, the running datastore is **no longer writable** through NETCONF, and changes reach the device with `commit`. Turning the feature on or off restarts NETCONF and RESTCONF, and open sessions are lost.

Cisco's recommended order is: lock running, lock candidate, edit the candidate, commit, unlock both. A **confirmed commit** adds a safety net: the device rolls back unless a second commit arrives in time (600 seconds by default).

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
            raise RuntimeError("post-check failed, change rolled back")
        m.commit()
    m.save_config()
```

What each step protects against:

| Step | Without it |
| --- | --- |
| `locked("candidate")` | Another session's edits are committed together with yours: the candidate is shared |
| `locked("running")` | A CLI user or another session changes the running configuration during your change |
| `validate()` | An invalid candidate is discovered only at commit |
| `commit(confirmed=True, timeout="120")` | A change that cuts the management path stays in place |
| `check(m)` then `commit()` | Nobody confirms, and the device rolls back after 120 seconds |
| `discard_changes()` | Your rejected edits stay in the candidate until the lock is released. In a script that takes no lock, they remain there: another session can commit them, and nobody can lock the candidate |

`m.locked(target)` locks on entry and unlocks on exit, even after an exception. `timeout` is passed as a **string** because ncclient writes it directly as the XML text of `confirm-timeout`. `cancel_commit()` restores the previous configuration immediately instead of waiting for the timer.

The confirming commit must come from the **same session**. If the script crashes, or the session closes, before it, the device restores the previous configuration; the `persist` argument (a token repeated as `persist_id` in the second commit) lifts that restriction. A second `commit(confirmed=True)` before the deadline confirms nothing: it restarts the timer, at 600 seconds if you give no `timeout`.

The commit changes the running configuration only. `save_config()`, available with the `iosxe` handler, sends the `cisco-ia:save-config` RPC, which copies running to startup. Saving is the last step: a configuration saved before its confirmation could survive in startup after a rollback.

> **Exam trap.** A script that calls `commit(confirmed=True)` once and ends successfully leaves no change on the device: the rollback comes when the session closes. The missing line is a second, plain `m.commit()`.

> **Exam trap.** `lock` on the candidate is refused when another session left uncommitted changes in it. Send `discard_changes()` first, then lock. It erases those pending edits, so find out whose they are.

<!-- section: errors-drift | objectives: 2.2.1 -->
## Handling errors and monitoring drift

| Exception | Meaning |
| --- | --- |
| `AuthenticationError` | SSH refused the credentials |
| `SSHError`, `SSHUnknownHostError` | Port closed, negotiation failed, host key not trusted |
| `MissingCapabilityError` | The operation needs a capability the device did not announce |
| `RPCError` | The device answered with `rpc-error`: read `err.tag`, `err.message`, `err.path`, `err.info` |
| `TimeoutExpiredError` | No reply within the RPC timeout: the result of the change is **unknown**, so read the configuration back |

`lock-denied` means the lock is held, and `err.info` contains the session ID of the owner (0 when it is not a NETCONF session). `in-use` on a commit means another session has locked the candidate or the running datastore.

A monitoring script compares what the device has with what it should have. Compare values, not XML strings, because element order and whitespace differ:

```python
def hostname_drift(m, expected_hostname):
    criteria = f'<native xmlns="{NATIVE_NS}"><hostname/></native>'
    reply = m.get_config(source="running", filter=("subtree", criteria))
    actual = reply.data_ele.findtext(".//{*}hostname")
    return None if actual == expected_hostname else actual
```

Run it for each device in its own `try` block, so that one unreachable router does not stop the audit. To see changes as they happen instead of polling, use telemetry subscriptions (chapter 44).

> **Exam tip.** In "complete the script" items, check in this order: is the candidate feature enabled (target and commit), does the filter call match the data (`get` for state), which `operation` is needed when the object may already exist or be absent, and is there a final `commit()` followed by a save?

<!-- section: key-points -->
## Key points

- `manager.connect(host, port=830, username, password, hostkey_verify, device_params={"name": "iosxe"})`; the `iosxe` handler adds `save_config()` but accepts unknown host keys.
- `get_config` reads configuration from one datastore; `get` also returns operational state. Subtree filters: containment, selection (empty) and content match (value) nodes.
- `merge` keeps unlisted children, `replace` removes them, `create` fails if the node exists, `delete` fails if it is absent, `remove` never fails for absence.
- `default_operation="none"` changes only the nodes that carry an `operation`; `default_operation="replace"` targets the whole configuration.
- With the candidate feature: lock, `edit_config(target="candidate")`, `validate`, `commit(confirmed=True, timeout="120")`, check, `commit()`, unlock, `save_config()`.
- An unconfirmed commit rolls back at the timeout (600 seconds by default), when the session ends, or at once with `cancel_commit()`.
- Catch `RPCError` and discard the candidate; treat `TimeoutExpiredError` as an unknown result and read back.
