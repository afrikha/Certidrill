A provider polls the interface counters of its core routers every five minutes. A customer complains about cuts of 20 seconds, and the graphs show nothing: each value is an average over 300 seconds. The provider wants the routers to **send** their measurements, often, in a format that a program reads directly. This chapter explains the transport (gRPC), the operations (gNMI), the streams (telemetry) and the certificates that protect them.

<!-- section: what-is-grpc | objectives: 5.7.1 -->
## gRPC and gNMI: two different layers

**gRPC** is a general framework: a client calls a method that runs on a server. It uses **HTTP/2** for transport and, by default, **protocol buffers** (protobuf) to describe the methods and to encode the messages in a compact binary form. It knows nothing about routers.

**gNMI** (gRPC Network Management Interface) is a service defined on top of gRPC, by the OpenConfig group. It says which methods a router offers to read, change and stream its data.

| Layer | In a gNMI exchange |
| --- | --- |
| Data model | YANG: OpenConfig or Cisco native (chapter 52) |
| Operations | gNMI: Capabilities, Get, Set, Subscribe |
| Framework | gRPC |
| Security | TLS |
| Transport | HTTP/2 over TCP |

A gRPC method can be a single question and a single answer, or a **stream** in which one side sends many messages on the same connection. Telemetry uses the second form.

> **Exam trap.** gRPC isn't gNMI. An IOS XR router can also use gRPC to push telemetry to a collector without any gNMI operation.

<!-- section: gnmi-operations | objectives: 5.7.1 -->
## The four operations of gNMI

| Operation | Role |
| --- | --- |
| **Capabilities** | Lists the models and the encodings that the router supports |
| **Get** | Reads data once |
| **Set** | Changes the configuration: `delete`, `replace`, `update` |
| **Subscribe** | Asks for a stream of data |

One Set can contain several changes. It is a **transaction**: all of them are applied, or none. The router processes the deletions first, then the replacements, then the updates. `update` merges with what exists, while `replace` also removes what the message leaves out: the same difference as PATCH and PUT in chapter 52.

A subscription has one of three modes:

| Mode | Behavior |
| --- | --- |
| ONCE | Sends the current values one time, then ends |
| POLL | Sends the values each time the client asks, on the open connection |
| STREAM | Keeps sending until the client stops |

In STREAM mode, each path has its own trigger:

| Trigger | The router sends | Good for |
| --- | --- | --- |
| **SAMPLE** | At a fixed interval | Counters, processor load |
| **ON_CHANGE** | When the value changes, and also at each *heartbeat* interval if one is requested | Interface state, BGP neighbor state |
| **TARGET_DEFINED** | At the interval or the event that the router chooses for each value | Mixed data |

The request names a path of the model. This one asks for the counters of an interface every 10 seconds; the interval is in nanoseconds:

```json
{
  "subscribe": {
    "mode": "STREAM",
    "encoding": "PROTO",
    "subscription": [
      {
        "path": {
          "origin": "openconfig-interfaces",
          "elem": [
            { "name": "interfaces" },
            { "name": "interface", "key": { "name": "HundredGigE0/0/0/1" } },
            { "name": "state" },
            { "name": "counters" }
          ]
        },
        "mode": "SAMPLE",
        "sample_interval": 10000000000
      }
    ]
  }
}
```

> **Exam trap.** ON_CHANGE on a traffic counter is a poor choice: the value changes all the time. SAMPLE on an interface state can miss a short cut between two samples.

<!-- section: grpc-xr | objectives: 5.7.1 -->
## The gRPC server on IOS XR

On IOS XR, one block starts the gRPC server, and gNMI uses it without another service:

```text
RP/0/RP0/CPU0:P1(config)#grpc
RP/0/RP0/CPU0:P1(config-grpc)#port 57400
RP/0/RP0/CPU0:P1(config-grpc)#address-family ipv4
RP/0/RP0/CPU0:P1(config-grpc)#commit
```

| Line under `grpc` | Role |
| --- | --- |
| `port` | TCP port on which the router listens |
| `address-family` | IPv4, IPv6 or both |
| `vrf` | Listens in a VRF, often the management one |
| `no-tls` | Removes the encryption |
| `tls-mutual` | Also requires a certificate from the client |
| `certificate-authentication` | Takes the user name from the client's certificate |

`show grpc` displays what is really active. Extract:

```text
RP/0/RP0/CPU0:P1#show grpc
Address family                 : ipv4
Port                           : 57400
VRF                            : global-vrf
TLS                            : enabled
TLS mutual                     : disabled
Trustpoint                     : none
Certificate Authentication     : disabled
```

Read the two TLS lines in this output instead of assuming a default: the first concerns encryption and the router's certificate, the second concerns the client's certificate.

<!-- section: tls-certificates | objectives: 5.7.2 -->
## TLS and mutual TLS

With ordinary **TLS**, the server proves its identity:

1. The server sends its **certificate**, signed by a **certificate authority** (CA).
2. The client checks the signature with the CA certificate that it already has. It also checks the dates, and that the name in the certificate is the name that it wanted to reach.
3. The two sides agree on keys, and the rest is encrypted.

The client isn't proven yet. It sends a user name and a password inside the encrypted connection.

With **mutual TLS** (mTLS), the server also asks for a certificate from the client, and checks it with a CA that it trusts. A stolen password is then not enough: the attacker also needs the client's private key.

| Mode on IOS XR | Configuration | The client needs |
| --- | --- | --- |
| Password, not encrypted | `no-tls` | User name, password |
| Password over TLS | Server certificate only | User name, password, CA certificate |
| Password over mutual TLS | `tls-mutual` | The same, plus its own certificate and private key |
| Certificate only | `tls-mutual` and `certificate-authentication` | CA certificate, its certificate and private key |

In the last mode, the router reads the user name in the **Common Name** (CN) of the client's certificate. This user must have rights on the router.

> **Exam trap.** `tls-mutual` alone doesn't replace the password. The certificate protects the connection, and the user is still identified by name and password until `certificate-authentication` is added.

<!-- section: which-file-where | objectives: 5.7.2 -->
## Which certificate goes where

Each side holds its **own** certificate and private key, and the **CA certificate of the other side**. With one CA for the whole provider:

| File | Router (server) | Collector (client) |
| --- | --- | --- |
| CA certificate | Yes, to check the collector (mutual TLS) | Yes, to check the router |
| Router's certificate and private key | Yes | No |
| Collector's certificate and private key | No | Yes |

The private key never leaves its owner. Only certificates are copied.

| Symptom | Probable cause |
| --- | --- |
| The client reports an unknown authority | It doesn't have the CA that signed the router's certificate |
| The client reports a wrong name | It connects to an address, but the certificate contains another name |
| Everything worked yesterday, every client fails today | The router's certificate has expired, or its clock is wrong |
| TLS works, mutual TLS fails for one collector | This collector sends no certificate, or one from a CA that the router doesn't trust |
| The connection opens, the operation is refused | The certificates are good: look at the user and its rights |

A tempting repair is `no-tls`, or a client option that skips the verification. The stream then works, but the password travels in clear text, or the client accepts any server.

<!-- section: gnmi-xe | objectives: 5.7.1, 5.7.2 -->
## gNMI on IOS XE

IOS XE names its service `gnxi`. The certificate comes from a **trustpoint**, the object in which IOS XE stores a certificate and its CA:

```text
R1(config)#gnxi
R1(config)#gnxi secure-trustpoint GNMI-CERT
R1(config)#gnxi secure-server
R1(config)#gnxi secure-client-auth
```

| Command | Role |
| --- | --- |
| `gnxi` | Starts the process |
| `gnxi secure-trustpoint` | Chooses the router's certificate |
| `gnxi secure-server` | Opens the TLS port, 9339 by default |
| `gnxi secure-client-auth` | Also checks the client's certificate: mutual TLS |

Depending on the configuration, the router identifies the client by a user name and a password (`gnxi secure-password-auth`), by its certificate, or by both. `show gnxi state` must show the state `Enabled` and the status `Up`.

Two points are specific to gNMI on IOS XE. The PROTO encoding works for Subscribe, but not for Get or Set, which use JSON. And a successful Set is also saved to the startup configuration, so it survives a restart.

<!-- section: dial-modes | objectives: 5.7.1 -->
## Telemetry: who opens the connection?

**Model-driven telemetry** (MDT) streams data chosen by YANG paths. The data always flows from the router to the collector. The two modes differ by the side that **opens the session**:

| | Dial-out | Dial-in |
| --- | --- | --- |
| Session opened by | The router | The collector |
| Destination | Written in the router's configuration | Not configured: the client that connects |
| After a break | The router tries again | The collector must connect again |
| Firewall | Allows router to collector | Allows collector to router |
| Transport on IOS XR | gRPC, TCP or UDP | gRPC only |
| Typical use | Permanent monitoring | gNMI Subscribe, a session on demand |

In both modes, the data produced during a break is lost. With UDP, the router sees no break: the destination is always shown as active.

gNMI on IOS XR can also **dial out**: the router opens a gRPC tunnel, protected by TLS, and the collector sends its Subscribe in it. This suits a router that no connection can reach from outside.

> **Exam trap.** "Dial-in" doesn't mean that data enters the router. The collector calls the router, and the measurements still leave the router.

<!-- section: dial-out-xr | objectives: 5.7.1, 5.7.2 -->
## Dial-out on IOS XR

The configuration has three objects: *where* to send, *what* to send, and the subscription that joins them with a rhythm.

```text
telemetry model-driven
 destination-group COLLECTOR
  address-family ipv4 10.0.99.30 port 57500
   encoding self-describing-gpb
   protocol grpc tls-hostname collector.example.com
  !
 !
 sensor-group CPU
  sensor-path Cisco-IOS-XR-wdsysmon-fd-oper:system-monitoring/cpu-utilization
 !
 subscription CPU-30S
  sensor-group-id CPU sample-interval 30000
  destination-id COLLECTOR
  source-interface Loopback0
 !
!
```

- `sample-interval` is in **milliseconds**: 30000 is 30 seconds. The value **0** means event-driven: the router sends when the data changes.
- `tls-hostname` is the name that the certificate must carry. Without it, the router compares with the destination IP address.
- `encoding` must be the one that the collector decodes: self-describing GPB, compact GPB or JSON. GPB is the binary format of protocol buffers.
- If the destination is in a VRF, the source interface must be in the same VRF.

One day, no data arrives. Extract of the verification:

```text
RP/0/RP0/CPU0:P1#show telemetry model-driven subscription CPU-30S
Subscription:  CPU-30S
  State:       NA
  Source Interface:       Loopback0
  Sensor groups:
  Id: CPU
    Sample Interval:      30000 ms
    Sensor Path:          Cisco-IOS-XR-wdsysmon-fd-oper:system-monitoring/cpu-utilization
    Sensor Path State:    Resolved
  Destination Groups:
  Group Id: COLLECTOR
    Destination IP:       10.0.99.30
    Destination Port:     57500
    Encoding:             self-describing-gpb
    Transport:            grpc
    State:                NA
```

Read the two halves separately. `Resolved` says that the path exists in the models of this router. The destination isn't `Active`: the session with the collector isn't open. The search concerns the route, the VRF, the port, a firewall or the certificate, not the sensor path.

With dial-in, the router needs only the `grpc` block: the gNMI client chooses the paths itself, and its subscription disappears with its session.

<!-- section: dial-out-xe | objectives: 5.7.1 -->
## Dial-out on IOS XE

On IOS XE, one subscription contains everything. The period is in **hundredths of a second**: 6000 is one minute.

```text
telemetry ietf subscription 101
 encoding encode-kvgpb
 filter xpath /memory-ios-xe-oper:memory-statistics/memory-statistic
 stream yang-push
 update-policy periodic 6000
 receiver ip address 10.0.99.30 57500 protocol grpc-tcp
```

`grpc-tcp` isn't encrypted. `grpc-tls` is, and needs a **profile** with the trustpoint of the authority that signed the collector's certificate. For mutual TLS, the profile also names the trustpoint of the router's own certificate.

<!-- section: key-points -->
## Key points

- gRPC is the framework (HTTP/2, protobuf); gNMI is the management service on top; YANG is the model.
- gNMI has Capabilities, Get, Set and Subscribe; a Set succeeds entirely or not at all.
- Subscribe: ONCE, POLL or STREAM; in a stream, SAMPLE for counters and ON_CHANGE for states.
- IOS XR: `grpc` block, `show grpc`. IOS XE: `gnxi` commands, `show gnxi state`.
- TLS proves the server; mutual TLS also proves the client. Each side checks with the CA of the other.
- Dial-out: the router opens the session and tries again. Dial-in: the collector opens it, with gRPC only.
- On IOS XR, `sample-interval` is in milliseconds, and 0 means on event.
