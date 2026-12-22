Topic 4.4 asks you to configure a subscription for model-driven telemetry on NX-OS, with gNMI and with gRPC. In practice this means two configurations. With gNMI (dial-in), you prepare the gRPC agent on the switch and write the subscription in the collector. With gRPC (dial-out), you write the whole subscription on the switch, with `feature telemetry`. Chapter 42 explains when to choose each one. Exhibits show an incomplete configuration, a unit error, or a `show` output that explains why no data arrives.

<!-- section: dial-out-objects | objectives: 4.4.1 -->
## Dial-out: three objects and their links

| Object | Contains | Identifier |
| --- | --- | --- |
| **Destination group** | Address, port, protocol and encoding of the receivers; VRF and other sending options | Number or name |
| **Sensor group** | Data source and paths | Number or name |
| **Subscription** | Links to sensor groups and destination groups, and the sample interval | Number only |

The two groups do nothing alone. Data flows only when a subscription links both. One subscription can link several groups of each kind.

```text
N9K-1(config)# feature telemetry
N9K-1(config)# telemetry
N9K-1(config-telemetry)# destination-group 100
N9K-1(conf-tm-dest)# ip address 192.0.2.60 port 57000 protocol gRPC encoding GPB
N9K-1(conf-tm-dest)# use-vrf management
N9K-1(conf-tm-dest)# sensor-group 200
N9K-1(conf-tm-sensor)# data-source DME
N9K-1(conf-tm-sensor)# path sys/bgp depth unbounded
N9K-1(conf-tm-sensor)# path sys/intf depth unbounded
N9K-1(conf-tm-sensor)# subscription 300
N9K-1(conf-tm-sub)# dst-grp 100
N9K-1(conf-tm-sub)# snsr-grp 200 sample-interval 30000
```

This configuration sends the BGP and interface objects, with all their children, every 30 seconds. The interval is in **milliseconds**, and it belongs to the link between the subscription and the sensor group, not to the sensor group itself. The same sensor group can therefore have two rhythms in two subscriptions.

| Setting | Default |
| --- | --- |
| Protocol | gRPC |
| Encoding | GPB |
| Depth | 0 |
| VRF used to reach the receiver | management |

> **Exam trap.** `destination-group`, `sensor-group` in the telemetry mode, but `dst-grp` and `snsr-grp` in the subscription. A line `sensor-group 200 sample-interval 30000` under `subscription 300` isn't valid.

> **Exam trap.** If you omit `use-vrf`, the switch uses the management VRF. A collector connected to the fabric, behind the default VRF, receives nothing until you add `use-vrf default` in the destination group.

<!-- section: sensor-paths | objectives: 4.4.1 -->
## Sensor paths for each data source

```text
N9K-1(config-telemetry)# sensor-group 210
N9K-1(conf-tm-sensor)# data-source YANG
N9K-1(conf-tm-sensor)# path Cisco-NX-OS-device:System/bgp-items/inst-items
N9K-1(conf-tm-sensor)# sensor-group 220
N9K-1(conf-tm-sensor)# data-source NX-API
N9K-1(conf-tm-sensor)# path "show system resources" depth 0
```

| `data-source` | Rules |
| --- | --- |
| `DME` | Distinguished name, `sys/...`; `depth`, `filter-condition` and `query-condition` available |
| `YANG` | `module_name:path`, with a device module or an OpenConfig module; no filter |
| `NX-API` | The show command in quotes; an interval of about five times the processing time of the command; `depth 0` only; enable `feature nxapi`, as the guide's procedure does; the command must support NX-API |

All the paths of a sensor group share its data source. To collect a DME path and a show command, create two sensor groups and link both to the subscription, each with its own interval:

```text
N9K-1(config-telemetry)# subscription 300
N9K-1(conf-tm-sub)# dst-grp 100
N9K-1(conf-tm-sub)# snsr-grp 200 sample-interval 30000
N9K-1(conf-tm-sub)# snsr-grp 220 sample-interval 300000
```

`alias` gives a path a short name for the receiver, for example `path sys/ch/ftslot-1/ft alias fan_1`.

<!-- section: event-subscription | objectives: 4.4.1 -->
## An event-based subscription

`sample-interval 0` makes the subscription event-based. The switch sends the object when it changes. A filter can reduce the events:

```text
N9K-1(config-telemetry)# sensor-group 230
N9K-1(conf-tm-sensor)# data-source DME
N9K-1(conf-tm-sensor)# path sys/bd/bd-[vlan-100] depth 0 filter-condition eq(l2BD.operSt,"down")
N9K-1(conf-tm-sensor)# subscription 310
N9K-1(conf-tm-sub)# dst-grp 100
N9K-1(conf-tm-sub)# snsr-grp 230 sample-interval 0
```

The filter names the **class** and its property, `l2BD.operSt`. The switch sends a message when VLAN 100 goes down, but also when another property of the object changes while the VLAN stays down. To get the transition only, add `updated()`:

```text
path sys/bd/bd-[vlan-100] depth 0 filter-condition and(updated(l2BD.operSt),eq(l2BD.operSt,"down"))
```

An event-based path accepts depth `0` or `unbounded` only: any other value is treated as 0.

| Value of `sample-interval` | Meaning |
| --- | --- |
| `0` | On change |
| `5000` | Every 5 seconds: the smallest supported cadence, for depth 0 |
| `10` | Every 10 milliseconds: far below the minimum, usually written by someone who thinks in seconds |
| `30000000000` | A gNMI value in nanoseconds, in the wrong place |

> **Exam trap.** `sample-interval 0` doesn't disable the subscription, and it doesn't mean "as fast as possible". It means "on change". To stop the stream, remove the link or the subscription.

<!-- section: dial-out-options | objectives: 4.4.1 -->
## Security and options of the destination

| Requirement | Command | Where |
| --- | --- | --- |
| Receiver known by its name | `host <name> port <port> protocol gRPC encoding GPB`; `host` also accepts an IP address | Destination group |
| Reach the receiver in another VRF | `use-vrf <vrf>` | Destination group |
| Fixed source address | `source-interface <interface>` | Destination group; the interface must be in the VRF that is used |
| More than 12 MB in one collection | `use-chunking size <64-4096>` | Destination group |
| Identify the switch by a chosen name | `use-nodeid <string>` | Destination group, or `destination-profile` for all of them; the value of the destination has priority |
| TLS toward the receiver | `certificate trustpoint <trustpoint> <hostname>` | Telemetry mode |

The hostname in the `certificate` command is the one associated with the certificate. For an IPv6 receiver, use `ipv6 address` instead of `ip address`.

On the collector, the listener must match the destination group: same port, gRPC, self-describing GPB. With Telegraf:

```text
[[inputs.cisco_telemetry_mdt]]
  transport = "grpc"
  service_address = ":57000"
  tls_cert = "/etc/telegraf/collector.pem"
  tls_key = "/etc/telegraf/collector.key"

  [inputs.cisco_telemetry_mdt.aliases]
    bgp = "sys/bgp"
```

By default, this plugin listens on `127.0.0.1:57000`: it runs, but no switch can reach it. Also, TLS must be on at both ends or at neither.

The same configuration can be code. The `cisco.nxos.nxos_telemetry` resource module takes `destination_groups`, `sensor_groups` and `subscriptions`, with the states `merged`, `replaced`, `overridden`, `deleted` and `gathered`.

<!-- section: dial-in-switch | objectives: 4.4.1 -->
## Dial-in: prepare the switch

For gNMI, the switch has **no** sensor group, destination group or subscription. It only needs the gRPC agent, a certificate and a user.

```text
N9K-1(config)# crypto ca trustpoint GRPC-SRV
N9K-1(config-trustpoint)# exit
N9K-1(config)# crypto ca import GRPC-SRV pkcs12 bootflash:n9k-1.pfx <password>
N9K-1(config)# feature openconfig
N9K-1(config)# feature grpc
N9K-1(config)# grpc certificate GRPC-SRV
N9K-1(config)# grpc use-vrf default
N9K-1(config)# grpc gnmi max-concurrent-calls 16
```

- `feature openconfig` is needed only if the collector subscribes to OpenConfig paths.
- Without `grpc use-vrf default`, the agent answers in the management VRF only.
- The default port is 50051. The default limit is 8 concurrent calls for each VRF, 16 at most. Each collector that keeps a stream open uses one.
- Without your own certificate, the switch uses a temporary one, valid for one day.

> **Exam trap.** `feature telemetry` isn't a prerequisite of gNMI, and `feature grpc` isn't a prerequisite of dial-out. An answer that enables both "to be safe" shows that the two methods are confused.

<!-- section: dial-in-collector | objectives: 4.4.1 -->
## Dial-in: the subscription in the collector

The subscription is a `SubscribeRequest`. This one asks for the native interface objects every 30 seconds:

```json
{
  "subscribe": {
    "subscription": [
      {
        "path": {
          "origin": "device",
          "elem": [
            {"name": "System"},
            {"name": "intf-items"},
            {"name": "phys-items"}
          ]
        },
        "mode": "SAMPLE",
        "sampleInterval": "30000000000"
      }
    ],
    "mode": "STREAM",
    "encoding": "PROTO"
  }
}
```

There are two modes, at two levels. The list has a mode: `STREAM`, `ONCE` or `POLL`. In a stream, each path has its own: `SAMPLE`, `ON_CHANGE` or `TARGET_DEFINED`. With `TARGET_DEFINED`, the switch chooses the best subscription that it can create, and samples every 30 seconds by default; `grpc gnmi subscription target-defined min-interval` changes this value. The interval is in **nanoseconds**, and NX-OS accepts 1 to 604,800 seconds, 10 by default. NX-OS asks that all the paths of one subscription request have the same interval: for two rhythms, create two subscriptions.

In Telegraf, the plugin writes this message for you:

```text
[[inputs.gnmi]]
  addresses = ["192.0.2.11:50051", "192.0.2.12:50051"]
  username = "${GNMI_USERNAME}"
  password = "${GNMI_PASSWORD}"
  encoding = "proto"
  redial = "10s"
  tls_ca = "/etc/telegraf/ca.pem"

  [[inputs.gnmi.subscription]]
    name = "ifcounters"
    origin = "openconfig"
    path = "/interfaces/interface/state/counters"
    subscription_mode = "sample"
    sample_interval = "30s"
```

| Requirement | Setting |
| --- | --- |
| Send only when the value changes | `ON_CHANGE`; no wildcard in the path |
| Periodic, but skip values that didn't change | `SAMPLE` with `suppress_redundant` |
| The same, and prove from time to time that the value is still valid | Add `heartbeat_interval` |
| One complete reading, then close | List mode `ONCE` |
| Don't send the initial state, only later updates | `updates_only`, on NX-OS with `ON_CHANGE` only |

At the start of a stream, the switch sends the current values, then a message with `sync_response` set to true. After that, the collector knows that it has a complete picture. A client can't modify a subscription in an open session: it closes it and creates a new one.

> **Exam trap.** Three units for the same idea: nanoseconds in the gNMI message, milliseconds in `sample-interval`, and a text such as `"30s"` in Telegraf. For 30 seconds: `30000000000`, `30000`, `"30s"`.

<!-- section: verify-troubleshoot | objectives: 4.4.1 -->
## Verify and troubleshoot

```text
N9K-1# show telemetry transport
Session Id      IP Address      Port       Encoding   Transport  Status
0               192.0.2.60      57000      GPB        gRPC       Connected
```

| Command | Shows |
| --- | --- |
| `show running-config telemetry` | The three objects and their links |
| `show telemetry transport` | Dial-out sessions and their state; add the session number and `errors` or `stats` for details |
| `show telemetry data collector details` | For each path: successful, failed, skipped and dropped collections |
| `show telemetry control database` | What the process understood: subscriptions, sensor groups, paths, destinations |
| `show grpc gnmi service statistics` | gNMI: VRF, address and port, certificate dates, active calls, number of subscriptions |
| `show grpc gnmi transactions` | gNMI: the 50 most recent transactions |

In the details of the collector, a collection that returned no data isn't a failure. `Skipped` points to an interval that is too short or to missing resources. `Dropped` counts payloads lost because of resources or of the state of the transport.

Read from the receiver back to the source:

| What you see | Probable cause |
| --- | --- |
| Transport not connected | Wrong port, VRF or firewall; listener on 127.0.0.1; TLS on one side only |
| Transport connected, collections failed | Wrong path, or a show command without structured output |
| Transport connected, collections successful, few values | Depth 0 on a parent object |
| No session in the table at all | No subscription links the destination group |
| Receiver repaired, session still disabled | 20 errors were returned: remove the destination address and add it again |
| gNMI: the client is refused in the default VRF | `grpc use-vrf default` is missing |
| gNMI: certificate error since this morning | The temporary certificate expired |
| gNMI: one more collector can't connect | `max-concurrent-calls` reached |

> **Exam tip.** `show telemetry transport` is empty for a gNMI collector, and that is normal. Dial-in sessions appear only in the `show grpc gnmi` commands.

<!-- section: key-points -->
## Key points

- Dial-out: `feature telemetry`, then `destination-group`, `sensor-group`, `subscription`; the subscription links them with `dst-grp` and `snsr-grp ... sample-interval`.
- `sample-interval` in milliseconds; 0 is event-based; minimum cadence 5 seconds at depth 0.
- Defaults: gRPC, GPB, depth 0, management VRF.
- One data source for each sensor group: `DME`, `YANG` or `NX-API` (quotes, depth 0, `feature nxapi`).
- Dial-in: `feature grpc`, certificate, `grpc use-vrf`; the subscription is in the collector, with the interval in nanoseconds.
- List mode (`STREAM`, `ONCE`, `POLL`) and path mode (`SAMPLE`, `ON_CHANGE`, `TARGET_DEFINED`) are two different fields.
- `show telemetry transport` for dial-out, `show grpc gnmi service statistics` for dial-in.
