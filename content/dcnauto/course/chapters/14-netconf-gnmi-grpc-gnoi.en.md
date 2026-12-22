Topic 1.4 asks you to describe four names that candidates often mix up: NETCONF, gRPC, gNMI and gNOI. NETCONF is a complete management protocol. gRPC is only a way to call remote procedures. gNMI and gNOI are services defined on top of gRPC, one for configuration and state, the other for operational commands. This chapter says what each one does on a Nexus 9000 switch, what you enable, and which limits decide an exam answer. Building the gNMI message is chapter 15; subscriptions in detail are chapters 42 and 43.

<!-- section: protocol-map | objectives: 1.4.1 -->
## Who sits on top of what

| | NETCONF | gRPC | gNMI | gNOI |
| --- | --- | --- | --- | --- |
| What it is | Network management protocol (RFC 6241) | General RPC framework | gRPC service from OpenConfig | Set of gRPC services from OpenConfig |
| Purpose | Read and edit configuration, read state | Carry the calls of any service | Read and edit configuration, stream state | Run operations: reboot, file copy, certificate load |
| Data described by | YANG | Protocol buffers (`.proto`) | YANG data, carried in a `.proto` message | Protocol buffers only, no YANG tree |
| Transport | SSH, or TLS | HTTP/2 | gRPC over TLS | gRPC over TLS |
| Encoding | XML | Protocol buffers | Protocol buffers envelope; values in JSON or PROTO on NX-OS | Protocol buffers |
| NX-OS feature | `feature netconf` | `feature grpc` | `feature grpc` | `feature grpc` |
| Default port on NX-OS | 830 (SSH), 6513 (TLS) | 50051 | 50051 | 50051 |

Two consequences come back in questions:

- There is no `feature gnmi` and no `feature gnoi`. Both services appear when the gRPC agent runs, on the same port, with the same certificate.
- A YANG model does not choose the protocol. The same `Cisco-NX-OS-device` tree is reachable through NETCONF in XML and through gNMI in JSON.

> **Exam trap.** In the telemetry configuration (`feature telemetry`), "gRPC" means a dial-out stream that uses Cisco's own `.proto` file. It is not the gRPC agent that hosts gNMI and gNOI. The switch is the gRPC **client** in the first case and the gRPC **server** in the second.

<!-- section: netconf-nx-os | objectives: 1.4.1 -->
## NETCONF on NX-OS

```text
N9K-1(config)# feature netconf
N9K-1(config)# netconf idle-timeout 10
```

The agent listens on port 830 of the management address. The idle timeout is 5 minutes by default (0 to 1440; 0 disables it). NETCONF over TLS is optional and needs a server trustpoint (`netconf tls certificate`).

A session starts with a `hello` from each side that lists capabilities. The server's `hello` carries a `session-id`; the client's must not. When both sides announce `base:1.1`, messages use chunked framing instead of the older `]]>]]>` end marker.

| Operation | Effect |
| --- | --- |
| `get` | Running configuration **and** operational state |
| `get-config` | Configuration only, from the datastore you name |
| `edit-config` | Changes a datastore: `merge` (default), `replace`, `create`, `delete`, `remove` |
| `copy-config` | Replaces a whole datastore with another one |
| `lock`, `unlock` | Reserve a datastore for one session |
| `validate`, `commit`, `cancel-commit`, `discard-changes` | Work with the candidate datastore |
| `create-subscription` | Receives event notifications in the session |
| `close-session`, `kill-session` | End your session, or someone else's |

NX-OS has three datastores: **running**, **candidate** and **startup**. A change in the candidate has no effect until `commit`. A **confirmed commit** goes back to the previous configuration unless a second `commit` arrives in time; the default is 600 seconds. It also goes back if the session ends, unless the commit contains `persist`: any session can then confirm it with the same value in `persist-id`.

`create` fails if the node already exists and `merge` does not. `delete` fails if the node is absent and `remove` does not.

This request reads one VLAN with the native model:

```text
<rpc message-id="101" xmlns="urn:ietf:params:xml:ns:netconf:base:1.0">
  <get-config>
    <source><running/></source>
    <filter>
      <System xmlns="http://cisco.com/ns/yang/cisco-nx-os-device">
        <bd-items><bd-items>
          <BD-list><fabEncap>vlan-100</fabEncap></BD-list>
        </bd-items></bd-items>
      </System>
    </filter>
  </get-config>
</rpc>
```

> **Exam trap.** On NX-OS, `get` and `get-config` need an explicit namespace **and** a filter. Without them the switch answers `Request without namespace and filter is an unsupported operation`. A bare `get-config` that works on another platform is therefore a wrong answer here. A filter that is too wide can fail too: a request that covers more than 250,000 objects is refused.

Other limits to recognize: ten parallel requests, one per client session; five notification subscriptions, one per session; notification filters are subtree only, not XPath, and there is no replay.

<!-- section: grpc-agent | objectives: 1.4.1 -->
## gRPC and the NX-OS gRPC agent

gRPC lets a client call a method on a server as if it were a local function. The interface is written in a `.proto` file: a `service` with `rpc` methods, and the `message` types they exchange. A compiler (`protoc`) generates client and server code from it, so both sides must share the same `.proto`. On the wire, fields are identified by number, not by name, which makes the message small and unreadable without the definition.

| Method kind | Exchange | Example |
| --- | --- | --- |
| Unary | One request, one response | gNMI `Get` and `Set`, gNOI `System.Time` |
| Server streaming | One request, a stream of responses | gNOI `System.Ping`, `File.Get` |
| Client streaming | A stream of requests, one response | gNOI `File.Put` |
| Bidirectional streaming | Both sides stream | gNMI `Subscribe` |

A client can set a **deadline** (otherwise it may wait for a long time) and send **metadata**, key-value pairs next to the message. gNMI uses metadata for the username and the password. When the deadline passes, the client gets `DEADLINE_EXCEEDED`. That doesn't prove that nothing happened: a `Set` may have been applied, so read the configuration again.

On the switch, prepare a certificate, then enable the agent:

```text
N9K-1(config)# crypto ca trustpoint GRPC-SRV
N9K-1(config-trustpoint)# exit
N9K-1(config)# crypto ca import GRPC-SRV pkcs12 bootflash:n9k-1.pfx <password>
N9K-1(config)# feature grpc
N9K-1(config)# grpc certificate GRPC-SRV
N9K-1(config)# grpc use-vrf default
N9K-1(config)# grpc gnmi max-concurrent-calls 16
```

| Setting | Default | Notes |
| --- | --- | --- |
| Port (`grpc port`) | 50051 | 1024 to 65535 |
| VRF | management | `grpc use-vrf` adds a second server in one more VRF; two servers at most |
| Certificate | Temporary, valid **one day** | Generated again at a reload or a supervisor switchover; replace it with your own |
| Client certificate | Not required | `grpc client root certificate <trustpoint>` turns on certificate authentication of clients |
| Concurrent gNMI calls | 8 | 1 to 16, per VRF |

Changing the port, the certificate or the root certificate for clients can restart the gRPC server, which drops the active subscriptions. Check the result with `show grpc gnmi service statistics`: VRF, address and port, validity dates of the certificate.

> **Exam trap.** "gNMI worked yesterday in the lab, and today every client reports a certificate error" is the one-day default certificate, not a gNMI problem. The fix is `grpc certificate` with an imported trustpoint. Reading "Not running - Initializing... Port not available or certificate invalid" leads to the same check.

<!-- section: gnmi-service | objectives: 1.4.1 -->
## gNMI: four RPCs

| RPC | Role | What NX-OS adds |
| --- | --- | --- |
| `Capabilities` | Lists the models, the encodings and the gNMI version | Encodings announced: JSON and PROTO |
| `Get` | Returns a snapshot of paths | JSON only; a response above 12 MB fails with `RESOURCE_EXHAUSTED` |
| `Set` | Deletes, replaces or updates paths | JSON, plus ASCII for a CLI `replace`; up to 20 paths per request |
| `Subscribe` | Streams values | JSON or PROTO; modes below |

**Paths.** A gNMI path has an `origin` that names the schema tree. NX-OS uses `openconfig` and `device` (the native model) for data, `DME` for subscriptions to the object model, and `nxos_cli` or `cli` to replace the configuration with CLI text. One `Get` cannot mix OpenConfig and device paths, and NX-OS does not support the path `prefix` in `Get` or `Set`. The specification says that a missing origin means `openconfig`: write it explicitly.

**Get.** The `type` field asks for `ALL` (the default), `CONFIG` or `STATE`. `Get` is meant for small sets of data; for a large table, the specification recommends `Subscribe` in `ONCE` mode.

**Set.** One `SetRequest` is one transaction: everything succeeds, or the switch returns to its original state. There is no candidate datastore and no `lock`. The specification applies the fields in a fixed order, whatever the order in your script: `delete`, `replace`, then `update`. An optional extension adds a **commit confirmed**: the change is rolled back unless a second `Set`, without data, confirms it before the duration expires. The confirmation carries the identifier of the first `Set`, and a cancel action goes back at once. No other `Set` is accepted meanwhile.

| Set field | Effect on nodes you do not mention |
| --- | --- |
| `update` | They stay as they are |
| `replace` | Under the path, they go back to their default or disappear |
| `delete` | The path and all its children disappear; a path that does not exist is not an error |

NX-OS also accepts `union_replace`, which replaces the switch configuration with the union of a CLI part and an OpenConfig part. If they overlap, the CLI wins.

**Subscribe.** The list mode is `ONCE`, `POLL` or `STREAM`. In a stream, each path is `SAMPLE` (every 1 to 604,800 seconds, 10 by default), `ON_CHANGE`, or `TARGET_DEFINED`, where the switch chooses. The collector opens the connection, so this is **dial-in** telemetry.

> **Exam trap.** Wildcards are refused in `Set` and in `ON_CHANGE` subscriptions. If a `SetRequest` contains `interface[name=*]`, that is the error, even when the JSON value is valid.

<!-- section: gnoi-services | objectives: 1.4.1 -->
## gNOI: operational commands

gNOI covers what is neither configuration nor telemetry. It is a family of small services, each with its own `.proto`. The gRPC agent enables them: there is nothing else to configure.

| Service | RPCs supported on NX-OS | Use and limits |
| --- | --- | --- |
| `System` | `Ping`, `Traceroute`, `Time`, `Reboot`, `RebootStatus`, `CancelReboot`, `SwitchControlProcessor`, `SetPackage` | Reachability tests, delayed reload, supervisor switchover, image or RPM on bootflash |
| `OS` | `Activate`, `Verify` | `Activate` installs an image already on the switch and **reboots** it; `Verify` then gives the running version. `Install` is **not** supported |
| `Cert` | `LoadCertificate` | `Rotate` and `Install` are **not** supported |
| `File` | `Get`, `Put`, `Stat`, `Remove` | `Get` up to 32 MB; `Put` up to 3.5 GB, to bootflash only |
| `FactoryReset` | `Start` | Erases the switch but must keep the current boot image |
| `Containerz` | `Deploy`, `ListContainer`, `StartContainer`, `StopContainer` and others | Life cycle of containers on the switch; needs `feature dockerbox` |

At most 16 gNOI RPCs can be active. Some answers may never arrive: after `SwitchControlProcessor`, or when `SetPackage` reloads the device at once, the session is cut before the response. Reconnect and check (`OS.Verify`, `RebootStatus`) before you call the lost connection a failure.

> **Exam tip.** Look at the verb. "Set the description", "read the counters", "stream the changes" is gNMI. "Reboot in 60 seconds", "copy a file", "load a certificate", "ping from the switch" is gNOI. If the stem says "lock", "validate" or "candidate", it is NETCONF.

<!-- section: choosing-protocol | objectives: 1.4.1 -->
## From the requirement to the protocol

| Requirement | Answer | Why |
| --- | --- | --- |
| Prepare changes in several messages, validate them, then apply them together | NETCONF | Candidate datastore, `validate`, `commit` |
| Prevent another session from editing during the change | NETCONF `lock` | gNMI has no lock |
| Several changes that must all succeed or all fail, in one message and in JSON | gNMI `Set` | One request is one transaction |
| Stream interface counters to a collector that opens the session | gNMI `Subscribe` | Dial-in |
| Stream to a collector when the switch must open the connection | Model-driven telemetry with gRPC dial-out | Cisco `.proto`, `feature telemetry` |
| Reload a switch from a program, without a CLI session | gNOI `System.Reboot` | An operation, not data |
| Remove one VLAN whether or not it exists | gNMI `delete`, or NETCONF `remove` | NETCONF `delete` returns an error if it is absent |

If a firewall blocks port 50051 but allows HTTPS, the switch can relay gRPC through the NGINX server of NX-API: enable both `feature grpc` and `feature nxapi`, and give NX-API its own certificate. The relay adds some latency.

> **Exam trap.** "gRPC" alone is never the answer to "which protocol reads the configuration described by a YANG model?". gRPC knows nothing about YANG or configuration; gNMI does.

<!-- section: key-points -->
## Key points

- NETCONF: SSH port 830, XML, `feature netconf`. gNMI and gNOI: gRPC over TLS, port 50051, `feature grpc`, nothing else to enable.
- NETCONF on NX-OS needs a namespace and a filter in `get` and `get-config`; it has running, candidate and startup; confirmed commit lasts 600 seconds by default.
- gRPC: `.proto` contract, protocol buffers, HTTP/2, four kinds of methods; metadata carries the credentials of gNMI.
- The default gRPC certificate lasts one day; the default VRF is management; 8 concurrent gNMI calls, 16 at most.
- gNMI: `Capabilities`, `Get` (JSON only), `Set` (one transaction; delete, replace, update), `Subscribe` (`ONCE`, `POLL`, `STREAM`).
- gNOI: `System`, `OS`, `Cert`, `File`, `FactoryReset`, `Containerz`; no `OS.Install`, no `Cert.Rotate`, no `Cert.Install` on NX-OS.
- "gRPC" in the telemetry configuration is dial-out with Cisco's `.proto`, not gNMI.
