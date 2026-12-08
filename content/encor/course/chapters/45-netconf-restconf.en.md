NETCONF and RESTCONF are the two model-driven management interfaces of IOS XE. Both read and change the same YANG-modelled data, but NETCONF runs over SSH and exchanges XML remote procedure calls, while RESTCONF maps YANG data to HTTPS URLs and methods with XML or JSON bodies. ENCOR asks you to enable each interface on a router or switch, to verify that it is running, and to read the requests and replies: which port, which datastore, which HTTP method, why a client is refused.

<!-- section: model-driven-protocols | objectives: 4.6.1 -->
## Model-driven management: NETCONF and RESTCONF compared

CLI output is written for people and SNMP does not separate configuration from operational data. With **YANG** data models, a client reads and writes structured data whose tree, types and constraints are defined by the model. IOS XE exposes Cisco native models (for example `Cisco-IOS-XE-native`, the running configuration as a tree) and IETF standard models. Since IOS XE 17.10.1, Cisco's models are YANG 1.1, and the modules a device supports are listed through the `ietf-yang-library` model.

| Item | NETCONF | RESTCONF |
| --- | --- | --- |
| Standard | RFC 6241 (protocol), RFC 6242 (over SSH) | RFC 8040 |
| Transport | SSH subsystem `netconf`, TCP port **830** by default (configurable) | HTTPS (TLS) on the device web server, port 443 by default |
| Encoding | XML only | XML or JSON: `application/yang-data+xml`, `application/yang-data+json` |
| Interaction | Session-based RPCs: `hello` exchange, then `rpc` / `rpc-reply` | Stateless HTTP methods on URLs (GET, POST, PUT, PATCH, DELETE) |
| Datastores | running, and candidate when enabled; lock, commit, confirmed commit | One conceptual datastore; no confirmed commit |
| IOS XE command | `netconf-yang` | `restconf` plus `ip http secure-server` |
| Typical client | Python `ncclient`, orchestration tools | `curl`, Postman, any HTTP library |

RFC 6241 describes NETCONF in four layers: **Secure Transport** (SSH), **Messages** (`rpc`, `rpc-reply`, `notification`), **Operations** (`get-config`, `edit-config`...) and **Content** (the configuration or state data, modelled in YANG).

> **Exam trap.** NETCONF is not "XML over HTTP": it is XML over SSH on port 830. RESTCONF is the HTTP-based one, and it is the only one of the two that can carry JSON.

<!-- section: configure-netconf | objectives: 4.6.1 -->
## Enabling and verifying NETCONF on IOS XE

The configuration guide requires a user with **privilege level 15**. It marks `aaa new-model` as optional, but once `aaa new-model` is configured, AAA login authentication **and** exec authorization are required (the default lists before IOS XE 17.9.1; named lists are accepted from 17.9.1 with `yang-interfaces aaa authentication method-list` and `yang-interfaces aaa authorization method-list`). The example below uses AAA with the local database.

```text
R1(config)# username netops privilege 15 algorithm-type scrypt secret N3tc0nf-Pa55
R1(config)# aaa new-model
R1(config)# aaa authentication login default local
R1(config)# aaa authorization exec default local
R1(config)# netconf-yang
R1(config)# netconf-yang feature candidate-datastore
R1(config)# end
```

| Element | Rule |
| --- | --- |
| `netconf-yang` | Enables the NETCONF interface and starts the data model processes; full activation can take up to 90 seconds |
| Privilege 15 | Required for NETCONF and RESTCONF users, whether defined locally or on a RADIUS or TACACS+ server |
| `aaa authentication login default local` | Replace `local` with a server group to authenticate against TACACS+ or RADIUS |
| `netconf-yang feature candidate-datastore` | Optional. Edits then go to the candidate datastore and the running datastore is no longer writable through NETCONF. Changing this setting restarts NETCONF and RESTCONF, and open sessions are lost |
| `no netconf legacy` | If the legacy (pre-RFC) NETCONF is enabled, the RFC-compliant NETCONF does not work |
| SSH public keys | Users can also authenticate with RSA keys from `ip ssh pubkey-chain`, but still need a matching AAA configuration |

Verify that the processes run and who is connected:

```text
R1# show platform software yang-management process
confd            : Running
nesd             : Running
syncfd           : Running
ncsshd           : Running
dmiauthd         : Running
vtyserverutild   : Running
opdatamgrd       : Running
nginx            : Running
ndbmand          : Running
R1# show netconf-yang sessions
R: Global-lock on running datastore
C: Global-lock on candidate datastore
S: Global-lock on startup datastore
Number of sessions : 1
session-id  transport    username   source-host     global-lock
-----------------------------------------------------------------
19          netconf-ssh  netops     10.10.10.50     None
```

`ncsshd` is the NETCONF SSH daemon, `confd` the configuration daemon, `dmiauthd` the data model interface authentication daemon. `nginx` runs only when `ip http server` or `ip http secure-server` is configured and is not needed by NETCONF. Other checks: `show netconf-yang datastores` (which session holds a global lock), `show netconf-yang sessions detail` (counters such as `in-bad-rpcs`), `show netconf-yang statistics`.

A client opens the session as an SSH subsystem on port 830 (RFC 6242 form), and both sides send a `hello` listing their capabilities:

```bash
ssh -s netops@10.0.0.1 -p 830 netconf
```

```text
<hello xmlns="urn:ietf:params:xml:ns:netconf:base:1.0">
  <capabilities>
    <capability>urn:ietf:params:netconf:base:1.1</capability>
    <capability>urn:ietf:params:netconf:capability:candidate:1.0</capability>
  </capabilities>
  <session-id>19</session-id>
</hello>
]]>]]>
```

The `hello` always ends with the `]]>]]>` marker. If both peers advertise `base:1.1`, the rest of the session uses **chunked framing** (`#308` before a chunk, `##` at the end of a message); otherwise the old `]]>]]>` end-of-message marker is kept. The candidate capability appears only when the candidate datastore is enabled.

> **Exam tip.** To learn the XML or JSON for a CLI line, IOS XE 17.7.1 and later translate the configuration: `show running-config | format netconf-xml` or `show running-config | format restconf-json` (NETCONF-YANG must be configured first).

<!-- section: netconf-operations | objectives: 4.6.1 -->
## NETCONF operations, datastores and locks

| Operation | Purpose |
| --- | --- |
| `get-config` | Read configuration from a datastore (`running`, `candidate`) |
| `get` | Read configuration **and** operational state data |
| `edit-config` | Change a target datastore; `default-operation` is `merge` unless set to `replace` or `none` |
| `copy-config`, `delete-config` | Replace or delete a whole datastore |
| `lock`, `unlock` | Exclusive write access to a datastore for this session |
| `commit`, `discard-changes` | Copy the candidate to running, or drop the candidate changes |
| `validate` | Check a configuration without applying it |
| `close-session`, `kill-session` | End this session, or force another one to end (it releases that session's locks) |

An `edit-config` that changes the hostname, from the IOS XE guide:

```text
<rpc xmlns="urn:ietf:params:xml:ns:netconf:base:1.0" message-id="101">
  <edit-config>
    <target>
      <running/>
    </target>
    <config>
      <native xmlns="http://cisco.com/ns/yang/Cisco-IOS-XE-native">
        <hostname>R1-BRANCH</hostname>
      </native>
    </config>
  </edit-config>
</rpc>
```

A successful change returns `rpc-reply` with an empty `ok` element; a failure returns `rpc-error`. The `message-id` of the reply matches the request.

**Global lock.** A `lock` on running locks the configuration parser and running configuration: other NETCONF sessions can still read but cannot edit, and CLI changes are refused with a message naming the NETCONF global lock. Find the holder with `show netconf-yang sessions`, end it with `clear netconf-yang session` (clears both the NETCONF lock and the configuration lock) or a `kill-session` RPC; `clear configuration lock` clears only the parser lock.

**Candidate workflow** recommended by Cisco: lock running, lock candidate, `edit-config` with target candidate, `commit`, unlock both. If session A has modified the candidate and not committed, a `lock` of the candidate from session B fails: B must first send `discard-changes` to remove the outstanding changes (RFC 6241 §7.5 gives the same rule). A **confirmed commit** (`commit` with `confirmed`) applies the candidate and starts a timer: without a confirming commit before the timeout, the device rolls back, which protects remote access against a bad change. The candidate is shared by all sessions, so lock it before editing.

> **Exam trap.** With the candidate datastore enabled, an `edit-config` whose target is `running` fails: the running datastore is not writable through NETCONF, every change goes through candidate and `commit`.

<!-- section: configure-restconf | objectives: 4.6.1 -->
## Enabling RESTCONF and reading its requests

RESTCONF needs the IOS HTTP services: enable RESTCONF and the HTTPS server, with the same AAA prerequisites as NETCONF (privilege 15 user, login authentication and exec authorization).

```text
R1(config)# aaa new-model
R1(config)# aaa authentication login default local
R1(config)# aaa authorization exec default local
R1(config)# restconf
R1(config)# ip http secure-server
R1(config)# end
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

`ncsshd` is not running because NETCONF is not configured: that is normal for a RESTCONF-only device. NGINX is the internal proxy web server that terminates TLS and passes the request to `confd`; it restarts when `restconf` is configured.

**URL structure.** The root is found with `GET /.well-known/host-meta` and is `/restconf` on IOS XE. Data resources sit under `/restconf/data/`, followed by `module:container` and the path. List keys follow `=`, and a `/` inside a key is percent-encoded:

```text
https://10.0.0.1/restconf/data/Cisco-IOS-XE-native:native/hostname
https://10.0.0.1/restconf/data/Cisco-IOS-XE-native:native/interface/GigabitEthernet=0%2F0%2F2
https://10.0.0.1/restconf/data/Cisco-IOS-XE-native:native/interface/GigabitEthernet?depth=1
```

A read and an update, as in the IOS XE guide (basic authentication; `-k` accepts the self-signed certificate):

```bash
curl -k -u netops:N3tc0nf-Pa55 -H 'Accept: application/yang-data+json' \
  https://10.0.0.1/restconf/data/Cisco-IOS-XE-native:native/logging/monitor/severity

curl -k -u netops:N3tc0nf-Pa55 -X PATCH \
  -H 'Content-Type: application/yang-data+json' \
  -H 'Accept: application/yang-data+json' \
  -d '{"native": {"logging": {"monitor": {"severity": "informational"}}}}' \
  https://10.0.0.1/restconf/data/Cisco-IOS-XE-native:native
```

The GET returns `200 OK` and a body such as:

```json
{
  "Cisco-IOS-XE-native:severity": "informational"
}
```

| Method | Effect | Success code (RFC 8040) |
| --- | --- | --- |
| GET | Read a resource | 200 OK |
| POST | Create a child resource that does not exist yet | 201 Created, with a `Location` header |
| PUT | Create or **replace** the target resource | 201 Created (new) or 204 No Content (replaced) |
| PATCH | **Merge** the body into the target | 200 OK or 204 No Content |
| DELETE | Delete the target | 204 No Content |
| OPTIONS, HEAD | Allowed methods; headers without a body | 200 OK |

Errors follow the same RFC: 401 when authentication fails, 403 when the user is not authorized, 404 for a path that does not exist, 409 Conflict when a POST targets a resource that already exists or a lock is held. IOS XE does not support token-based RESTCONF authentication, nor confirmed commit over RESTCONF.

> **Exam trap.** PUT and PATCH are not interchangeable: PUT replaces the target, so list entries missing from the body disappear; PATCH merges and leaves the rest of the configuration in place.

<!-- section: troubleshooting-netconf-restconf | objectives: 4.6.1 -->
## Troubleshooting NETCONF and RESTCONF

| Symptom | Likely cause |
| --- | --- |
| Client gets a connection refused on TCP 830 | `netconf-yang` missing, or the processes are still starting (up to 90 seconds) |
| SSH to 830 succeeds, then the session is refused | User below privilege 15, or no `aaa authorization exec` list that authorizes the user |
| HTTPS request refused on 443 | `ip http secure-server` missing, or `restconf` missing (no `/restconf` root) |
| RESTCONF returns 401 | Wrong credentials, or AAA rejects the user |
| `edit-config` on running fails, reads work | Another session holds a global lock, or the candidate datastore is enabled |
| CLI change refused with a lock message | A NETCONF session holds the global lock: find it with `show netconf-yang sessions` |

<!-- section: key-points -->
## Key points

- NETCONF: RFC 6241/6242, SSH subsystem on TCP 830, XML RPCs, `hello` capability exchange, running and candidate datastores, lock and confirmed commit.
- RESTCONF: RFC 8040, HTTPS, XML or JSON (`application/yang-data+json`), URLs under `/restconf/data/module:container`, stateless methods.
- Enable NETCONF: privilege 15 user and `netconf-yang`; with `aaa new-model`, both `aaa authentication login` and `aaa authorization exec` lists are required.
- Enable RESTCONF: the same AAA, then `restconf` and `ip http secure-server`.
- Verify with `show platform software yang-management process` (`ncsshd` for NETCONF, `nginx` for HTTPS) and `show netconf-yang sessions`.
- POST creates (201, 409 if it exists), PUT replaces (201 or 204), PATCH merges (200 or 204), DELETE removes (204).
- `show running-config | format netconf-xml` or `| format restconf-json` shows the model-driven form of the configuration.
