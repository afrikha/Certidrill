Topic 2.6 shows a script, a payload or an error reply and asks why the automation fails and what to change. Every failure sits in one layer: the service on the device, the transport, authentication and authorization, the URI or the XML namespace, the payload against the YANG model, the datastore, or IOS itself refusing the value. This chapter walks through those layers for IOS XE 17.18.x. Chapters 22 (ncclient) and 23 (RESTCONF) cover building the requests.

<!-- section: diagnosis-order | objectives: 2.6.1 -->
## Find the layer first

| Evidence in the script | Layer | Check first |
| --- | --- | --- |
| Connection refused or timeout on TCP 830 or 443 | Service or path | `netconf-yang`, `restconf`, `ip http secure-server`, process state, firewall, service-level ACL |
| `SSHUnknownHostError`, `SSLError` | Device identity | `known_hosts`, CA certificate |
| `AuthenticationError`, HTTP 401 | Credentials, AAA login | Username, AAA method list |
| Login works, then `access-denied` or HTTP 403 | Authorization | Privilege level, NACM rules |
| Empty `<data/>`, HTTP 404 | Namespace, module name, path | The YANG module, the advertised capabilities |
| `unknown-element`, `unknown-namespace`, `bad-element`, HTTP 400 | Payload against the model | Node names, nesting, types |
| `in-use`, `lock-denied`, HTTP 409 | Datastore state | Locks, synchronization, an object that already exists |
| `invalid-value` with "Device refused command" | IOS parser | The value itself, as IOS would accept it on the CLI |

A reply that contains an `error-tag` is good news: transport and login work, and only the request must be corrected.

> **Exam trap.** NETCONF and RESTCONF are enabled separately. A script that works with ncclient on port 830 proves nothing about RESTCONF: `restconf` and `ip http secure-server` are still needed for HTTPS requests.

<!-- section: service-state | objectives: 2.6.1 -->
## Service and process state

After `netconf-yang`, the full activation can take up to **90 seconds**. A provisioning script that configures the feature and connects at once fails for that reason alone: wait, or retry. The process list shows what is ready:

```text
R1# show platform software yang-management process
confd            : Running
nesd             : Running
syncfd           : Running
ncsshd           : Not Running
dmiauthd         : Running
vtyserverutild   : Running
opdatamgrd       : Running
nginx            : Running
ndbmand          : Running
```

| Process | If it is not running |
| --- | --- |
| `ncsshd` | NETCONF over SSH does not answer. RESTCONF is not affected |
| `nginx` | RESTCONF does not answer. NETCONF does not need it |
| `confd`, `dmiauthd` | Shared by both interfaces: neither works |

On `R1`, RESTCONF works and NETCONF does not: `restconf` is configured, `netconf-yang` is missing. If only `nginx` runs, neither feature is configured: `nginx` is the web server, started by `ip http server` or `ip http secure-server`.

Other checks at this layer:

- `ssh -s admin@198.51.100.1 -p 830 netconf` must return a `<hello>` with a capability list and a `session-id`. If it does and the script fails, the problem is in the script.
- `show netconf-yang sessions` lists active sessions with user, source host and global lock; `show netconf-yang statistics` counts bad RPCs, `out-rpc-errors` and dropped sessions.
- `no netconf legacy` removes the old NETCONF implementation, which prevents RFC-compliant clients from working.
- Enabling or disabling `netconf-yang feature candidate-datastore` restarts NETCONF and RESTCONF and ends the active sessions.

<!-- section: access-problems | objectives: 2.6.1 -->
## Access: ACL, AAA and NACM

**Service-level ACL.** `netconf-yang ssh ipv4 access-list name MGMT` and `restconf ipv4 access-list name MGMT` filter clients by source address. Only named ACLs work, and they do not log, so a blocked client leaves no trace there.

**AAA.** The user needs **privilege level 15**. With `aaa new-model`, login alone is not enough: the exec authorization list supplies the privilege level.

```text
R1(config)# aaa new-model
R1(config)# aaa authentication login default local
R1(config)# aaa authorization exec default local
R1(config)# username netauto privilege 15 secret example-password
```

If `aaa authorization exec default` is missing, or the RADIUS or TACACS+ server returns no privilege level, the account may open a CLI session and still be refused by NETCONF. To use named lists instead of `default`: `yang-interfaces aaa authentication method-list NAME` and `yang-interfaces aaa authorization method-list NAME`.

**NACM** (NETCONF Access Control Model) decides what an authenticated user may read, write or execute. The initial configuration denies everything except for the group `PRIV15`. Each privilege level maps to a group (`PRIV00` to `PRIV15`), and a rule for one level does **not** extend to higher levels. IOS command authorization is not consulted.

- An operation that is not permitted returns `access-denied`. Data that the user may not **read** is silently left out of the reply (RFC 8341), so a permitted `get-config` can return an empty `<data/>`.
- To give a limited user access, add rules under `/nacm`, for the operation and for the data; a new session is needed, because a session keeps the rules that existed when it was opened.
- If a wrong rule has locked out the automation account, `request platform software yang-management nacm reset-config` restores the initial configuration.

> **Exam trap.** A privilege-7 user who can run the matching `show` command over SSH still gets nothing through NETCONF or RESTCONF. The cure is privilege 15 or a NACM rule, not a `privilege exec level 7 show ...` command.

**Client side.** ncclient verifies the SSH host key by default (`hostkey_verify=True`), so an unknown device raises `SSHUnknownHostError` (except with the `iosxe` handler, chapter 22): add the key to `known_hosts`. For RESTCONF, `verify` should point to the CA that signed the device certificate. Disabling either check only hides the problem.

<!-- section: namespace-model | objectives: 2.6.1 -->
## Namespaces, module names and models

| Symptom | Cause | Fix |
| --- | --- | --- |
| `get-config` with a subtree filter returns `<data/>` and no error | The filter's `xmlns` is missing or wrong, the device does not have the model, nothing matches, or NACM hides the data | Copy the namespace from the YANG module, not from memory; repeat the request with a privilege-15 user |
| `unknown-namespace` on `edit-config` | The model is not on this device or release, or the URI has a typo | Compare with `ietf-yang-library` |
| `unknown-element` | Node from another model, wrong level of nesting, missing parent | Check the tree with pyang or YANG Suite |
| `missing-element` or an error on the key | List entry without its key leaf | Add the leaf shown between brackets, as in `interface* [name]` |
| Error on a write to a counter or a state | Node marked `ro` in the tree | Read it only; write the `rw` node |
| Node in the model, refused by the device | A **deviation** removes it on this platform | Use another model |

In this request, the filter has no namespace on `<interfaces>`:

```text
<filter type="subtree">
  <interfaces>
    <interface><name>GigabitEthernet1</name></interface>
  </interfaces>
</filter>
```

The element inherits the NETCONF base namespace from the RPC, matches no data, and the device answers with an empty `<data/>`. The correct line is `<interfaces xmlns="urn:ietf:params:xml:ns:yang:ietf-interfaces">`.

In **RESTCONF** the namespace becomes the **module name**: `ietf-interfaces:interfaces` in the URI, and a module-qualified top-level member in the JSON body. The prefix (`if:`, `ios:`) or the XML URI in that position gives an error. In a URI, a `/` inside a key must be encoded: `interface=GigabitEthernet1%2F0%2F1`.

```python
from ncclient import manager

with manager.connect(host="198.51.100.1", port=830, username="netauto",
                     password=password, hostkey_verify=True,
                     device_params={"name": "iosxe"}) as m:
    for cap in m.server_capabilities:
        if "ietf-interfaces" in cap or "deviation" in cap:
            print(cap)
```

This search works for `ietf-interfaces`. Cisco modules use YANG 1.1 since 17.10.1 and are not in the `hello`, so a `Cisco-IOS-XE-...` module that is missing here can still be supported: read `ietf-yang-library`.

> **Exam trap.** An empty `<data/>` is not proof that the device has no such configuration. Check the namespace, the path and the user's read access before concluding that the object is missing.

<!-- section: netconf-errors | objectives: 2.6.1 -->
## Reading a NETCONF rpc-error

```text
<rpc-error>
  <error-type>application</error-type>
  <error-tag>invalid-value</error-tag>
  <error-severity>error</error-severity>
  <error-message xml:lang="en">inconsistent value: Device refused command
  "logging buffered bogus" at column 20</error-message>
</rpc-error>
```

`error-tag` gives the class, `error-path` (when present) the node, `error-message` the detail. Here the payload matched the model, was translated to a CLI command, and IOS refused the word at column 20. Test the command on the CLI.

| `error-tag` | Meaning | Typical correction |
| --- | --- | --- |
| `data-missing` | `delete` on something that is not there, or a mandatory node that is not configured | Use `remove` instead of `delete`; create the parent with its mandatory leaves |
| `data-exists` | `create` on something that exists | Use `merge` or `replace` |
| `in-use` | The datastore or resource is busy (`error-app-tag` `config-locked`) | Retry after the lock is released |
| `lock-denied` | `lock` refused; `error-info` holds the owner's `session-id`, `0` for a holder outside NETCONF | Wait, or clear that session |
| `access-denied` | NACM or privilege | Fix authorization, not the payload |
| `operation-not-supported` | The server does not implement the operation | Check the capability, for example `:candidate` |
| `operation-failed` | No other tag fits | Read `error-message` |

ncclient raises `RPCError` for these replies, with `tag`, `type`, `path`, `message` and `info`. `MissingCapabilityError` is raised by the **client**, before anything is sent, when the server did not advertise the capability that the call requires (for example `commit()` without `:candidate`). `TimeoutExpiredError` means that no reply came in time: read the state before sending the change again.

<!-- section: restconf-errors | objectives: 2.6.1 -->
## Reading a RESTCONF error

RFC 8040 maps each tag to a status code. The body, `ietf-restconf:errors`, carries the same fields as a NETCONF error:

```json
{
  "ietf-restconf:errors": {
    "error": [
      {
        "error-type": "application",
        "error-tag": "data-exists",
        "error-path": "/Cisco-IOS-XE-native:native/hostname",
        "error-message": "object already exists: /ios:native/ios:hostname"
      }
    ]
  }
}
```

| Status | Look at |
| --- | --- |
| 400 | Body against the model; a JSON list written as an object instead of an array; `depth`, `fields` or `content` used with a method other than GET |
| 401 / 403 | 401: credentials. 403: known user, not authorized |
| 404 | Module name, spelling, key encoding, or an instance that does not exist |
| 405 | Method not allowed on this resource |
| 406 / 415 | `Accept` / `Content-Type`: use `application/yang-data+json`, not `application/json` |
| 409 | POST on an existing resource, or a locked datastore |

- **PATCH never creates its target.** For a new list entry, use PUT on the entry, or POST or PATCH on the parent.
- **PUT replaces.** Child nodes that the body leaves out are removed: when settings disappear after a successful 204, a PUT was used where a PATCH was needed.
- In **YANG Patch**, edits run in order; after a failed edit, the following ones are not attempted.
- `r.json()` raises an exception on a 204, which has no body. The change succeeded; the script is wrong.

<!-- section: datastore-sync | objectives: 2.6.1 -->
## Datastores, locks and synchronization

| Symptom | Explanation | Action |
| --- | --- | --- |
| `edit-config` on `running` refused after the candidate feature was enabled | `running` is no longer writable through NETCONF | Edit `candidate`, then `commit` |
| Edit accepted, `show running-config` unchanged | The change is still in `candidate` | `commit()` |
| Change disappears after 10 minutes | A confirmed commit rolled back (default timer **600 s**) | Send the confirming `commit` in time |
| Change lost after a reload | `running` was never saved | `cisco-ia:save-config` RPC, or `copy running-config startup-config` |
| `in-use` right after a CLI change | The DMI datastore is synchronizing | Wait for the `SYNC_COMPLETE` message, then retry |

A lock left by a crashed script blocks every other writer, while reads continue. Find the owner, then clear it:

```text
R1# show netconf-yang datastores
Datastore Name             : running
Globally Locked By Session : 42
Globally Locked Time       : 2026-12-15T14:25:14+00:00
R1# clear netconf-yang session 42
```

`clear netconf-yang session` releases both the NETCONF lock and the configuration lock; `clear configuration lock` clears only the parser lock. In a script, `with m.locked("running"):` releases the lock even when an exception occurs.

<!-- section: device-evidence | objectives: 2.6.1 -->
## Evidence on the device

| Syslog message | Reading |
| --- | --- |
| `%DMI-5-CONFIG_I: ... Configured from NETCONF/RESTCONF by netauto, transaction-id 31332` | The change arrived through the API |
| `%SYS-5-CONFIG_I: Configured from console by console` | Somebody used the CLI: possible drift |
| `%DMI-5-SYNC_START` then `%DMI-5-SYNC_COMPLETE` | A CLI change is being copied to the DMI datastore, then finished |

For deeper analysis, `debug netconf-yang level debug` and `debug restconf level debug` raise the log level, and `debug netconf-yang diagnostics diag-level basic` or `maximum` records each transaction. `show netconf-yang diagnostics summary` then lists them. Turn these off afterwards.

> **Exam tip.** To separate "wrong payload" from "wrong script", configure the feature once on the CLI, read it back with GET or `get-config`, and compare the returned structure with yours.

<!-- section: key-points -->
## Key points

- Order: service, transport, credentials, authorization, namespace, payload, datastore, IOS parser. An `error-tag` proves that transport and login work.
- `ncsshd` serves NETCONF, `nginx` serves RESTCONF.
- Privilege 15 through `aaa authorization exec`; NACM denies everyone else, and new rules apply only to new sessions.
- Empty `<data/>`: suspect the namespace, then the read rights. HTTP 404: suspect the module name or an unencoded key.
- `delete` fails on missing data, `create` on existing data; PATCH does not create, PUT removes what the body omits.
- Candidate enabled: `running` is not writable, `commit` is required; confirmed commit rolls back after 600 s.
- Locks: `show netconf-yang datastores`, then `clear netconf-yang session`.
