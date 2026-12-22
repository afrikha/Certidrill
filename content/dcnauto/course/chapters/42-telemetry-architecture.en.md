Topic 4.3 asks you to describe the architectural components of model-driven telemetry. Expect questions that show a design, or a symptom, and ask which component is concerned: where the data comes from, how it is encoded, what carries it, who opens the connection, and what receives it. This chapter explains the parts on NX-OS and compares dial-in with dial-out. Chapter 43 configures both.

<!-- section: push-model | objectives: 4.3.1 -->
## From polling to streaming

SNMP, CLI scripts and API requests are **pull** methods. The manager asks, the switch answers, and everything that happens between two questions is invisible. With hundreds of switches, short intervals also cost processor time on both sides.

Telemetry is a **push** method. A subscription is made once, then the switch sends the data by itself.

| | Polling | Streaming telemetry |
| --- | --- | --- |
| Who starts each exchange | The manager, every time | The switch, after one subscription |
| Rhythm | Limited by the poll interval | Fixed cadence, or at the moment of the change |
| Data format | MIB objects or text | Structured data described by a model |
| Typical failure | A short event between two polls is missed | The receiver is down, or the volume is too high |

**Model-driven** means that the data is selected by a path in a data model, not by a screen of text. The receiver knows the name and the type of each value before the first message arrives.

<!-- section: four-components | objectives: 4.3.1 -->
## The four components on NX-OS

The NX-OS guide describes telemetry with four elements. Everything else in a design is behind the receiver.

| Component | Question it answers | NX-OS choices |
| --- | --- | --- |
| Data collection | Which data, and when? | Sources: DME, YANG, NX-API, native; periodic or event-based |
| Data encoding | In which format? | GPB (default) or JSON |
| Data transport | Over which protocol? | gRPC (default), HTTP, UDP |
| Telemetry receiver | Who stores and decodes it? | Up to five remote receivers |

GPB is Google Protocol Buffers, a binary format. GPB travels over gRPC, and JSON over HTTP. UDP is another transport, and it carries JSON or GPB. NX-OS 10.6(3) also adds the HTTP Event Collector of Splunk (`hec`), with JSON only.

Behind the receiver, a usual platform adds:

- a **collector**, which decodes the messages and turns them into metrics, for example Telegraf;
- a **time-series database**, for example InfluxDB;
- **dashboards and alerts**, for example Grafana.

Cisco Nexus Dashboard can take this whole role for the fabrics it manages: it collects the telemetry of the switches, learns a baseline and raises anomalies.

> **Exam trap.** Encoding and transport are two different components. GPB and JSON are encodings. gRPC and HTTP are transports. "gRPC encoding" or "GPB transport" in an answer is enough to reject it.

<!-- section: data-sources | objectives: 4.3.1 -->
## Data sources: DME, YANG, NX-API and native

| Source | Path looks like | Choose it when |
| --- | --- | --- |
| **DME**, the object database of NX-OS | `sys/bgp`, `sys/intf/phys-[eth1/1]` | You want events, filters and a precise choice of objects |
| **YANG** | `Cisco-NX-OS-device:System/bgp-items/inst-items`, `openconfig-bgp:bgp` | The receiver works with YANG models, or the data must look the same on several platforms |
| **NX-API** | `"show system resources"` | The information exists only in a show command |
| **Native** | A keyword: `rib`, `mac`, `mac-all`, `adjacency` | You want all the routes, MAC addresses or adjacencies, then their changes |

With the native source, `mac` and `mac-all` have the same limit: after the first full reading, updates and deletions are sent only for the MAC addresses that have an IP adjacency.

The first three sources can describe the same thing: the state of BGP is `sys/bgp` in the DME, `System/bgp-items` in the device model and `show bgp ...` in the CLI. The cost isn't the same. With NX-API, the switch runs the command and converts the output each time. Cisco asks you to avoid commands that need more than 30 seconds to return JSON, and to set the interval to about five times the processing time of the command.

**Depth** says how far below the path the switch goes. It applies to DME paths:

| Depth | Data sent |
| --- | --- |
| `0` (default) | The object itself |
| `1` to `32` | The object and that number of levels below it |
| `unbounded` | The object and all its children |

NX-API paths accept depth 0 only. For YANG paths, the guide says that depth and filters don't apply.

> **Exam trap.** A subscription to `sys/bgp` that arrives but contains almost nothing usually has the default depth. The neighbors are child objects, several levels below. The transport isn't the problem: the messages do arrive.

<!-- section: cadence-events | objectives: 4.3.1 -->
## Periodic or event-based

| | Frequency-based | Event-based |
| --- | --- | --- |
| When data is sent | At each interval | When the object changes |
| Good for | Counters, temperature, processor load | Interface state, BGP session state, features enabled or disabled |
| Bad for | Rare events: most messages repeat the same value | Counters: they change all the time |
| In the telemetry configuration | `sample-interval` greater than 0 | `sample-interval 0` |
| In a gNMI subscription | `SAMPLE` | `ON_CHANGE` |

For periodic data, the smallest cadence that Cisco supports is **five seconds, for depth 0**. A larger depth or several paths need a longer interval. The rule is simple: collecting, encoding and sending must end before the next collection starts. Otherwise the queues grow and the data arrives late.

An event-based DME path can also carry a filter, for example "send only when the operational state changes to down". The switch then discards the rest, which costs less than sorting in the collector.

> **Exam tip.** "Within a second of the failure" and "no traffic when nothing happens" both point to event-based. "One value every 30 seconds for a graph" points to periodic, even if the interval is short.

<!-- section: dial-in-dial-out | objectives: 4.3.1 -->
## Dial-in and dial-out

The data flows from the switch to the collector in both cases. The difference is **who opens the connection**.

| | Dial-in | Dial-out |
| --- | --- | --- |
| Opens the session | The collector | The switch |
| gRPC server | The switch | The collector |
| Interface | gNMI `Subscribe`, an OpenConfig specification | Cisco's own service, `gRPCMdtDialout`, in `mdt_dialout.proto` |
| Feature on NX-OS | `feature grpc` | `feature telemetry` |
| Where the subscription lives | In the collector, for the life of the session | In the running configuration of the switch |
| After a restart of the collector | The collector subscribes again | The switch still has the subscription and connects again |
| Address list | The collector must know every switch | Every switch must know the collector |
| Firewall between them | Allows collector to switch, port 50051 by default | Allows switch to collector, on the port of the collector |
| Encodings | JSON or PROTO | GPB or JSON |
| Credentials | The collector logs in to the switch | The switch checks the certificate of the collector |

Neither is "better". A design chooses from the constraints:

| Requirement | Choice |
| --- | --- |
| One collector for switches of several vendors, with a standard interface | Dial-in |
| Change what is collected without touching the switches | Dial-in |
| The security team refuses any inbound session to the switches | Dial-out |
| The subscription must be reviewed in Git with the rest of the configuration | Dial-out |
| Read operational data and change the configuration through one session type | Dial-in: gNMI also has `Get` and `Set` |
| Send DME events with a filter evaluated on the switch | Dial-out |

> **Exam trap.** "Dial-in is pull, dial-out is push" is a common shortcut, and Cisco uses it to say who starts the session. In a gNMI `STREAM` subscription, the switch still pushes updates without being asked again. Don't conclude that gNMI polls.

> **Exam trap.** gRPC appears on both sides. In the telemetry configuration, `protocol gRPC` means Cisco's dial-out service. A gNMI collector can't receive it, and `feature grpc` isn't needed for it.

<!-- section: decoding-security | objectives: 4.3.1 -->
## Decoding and protecting the stream

A GPB message identifies its fields by number, so the receiver needs the `.proto` file. In **self-describing** GPB (key-value GPB), the names of the values travel in the message, and one generic `.proto` file decodes every path. Compact GPB is smaller, but the receiver needs the exact definition of each path, and NX-OS offers it for the native source only. JSON needs no definition and is the largest.

| Symptom in the collector | Component to check |
| --- | --- |
| Bytes arrive but can't be decoded | Encoding: `.proto` file, compact or self-describing |
| Nothing arrives, session down | Transport: address, port, VRF, firewall, certificate |
| Messages arrive without the expected values | Collection: path, depth, filter |
| Data arrives late, then later and later | Collection volume and cadence, or a slow receiver |
| Data arrives but the graph is empty | Behind the receiver: database, metric name, time zone |

Telemetry describes your network in detail, so treat it as sensitive data. Use TLS for both methods. With dial-in, the switch presents a certificate and the collector sends a username and a password, or a client certificate. With dial-out, a certificate configured in the telemetry section lets the switch check the collector.

<!-- section: limits-availability | objectives: 4.3.1 -->
## Limits and availability

- Telemetry needs no license. Switches with less than 8 GB of memory don't support it.
- The process may use up to 20 percent of the processor.
- Up to five remote receivers.
- One gRPC transmission carries up to 12 MB; more data needs chunking.
- If a receiver returns 20 errors, the switch disables the connection to it. You must remove its address from the configuration and add it again.
- After a reload or a supervisor switchover, dial-out telemetry starts again from the configuration. During a switchover, data is lost for a short time, because telemetry has no hot standby.
- From release 10.6(4)M, `no grpc-retry` stops the automatic retries of gRPC toward a destination.
- For dial-in, a restart of the gRPC agent drops the subscriptions, and the collector must subscribe again.

> **Exam trap.** The collector was repaired an hour ago, the port answers, and the switch still sends nothing. The connection was disabled after 20 errors: remove the destination and configure it again.

<!-- section: key-points -->
## Key points

- Four components: data collection, data encoding, data transport, telemetry receiver.
- Defaults of the telemetry configuration: gRPC transport, GPB encoding. JSON goes over HTTP.
- Sources: DME (`sys/...`), YANG (`module:path`), NX-API (`"show ..."`, depth 0 only), native.
- Depth 0 is the object alone; `unbounded` adds all its children.
- Periodic for counters, event-based for states; five seconds is the minimum cadence, at depth 0.
- Dial-in: the collector connects, gNMI, `feature grpc`. Dial-out: the switch connects, Cisco's `.proto`, `feature telemetry`.
- 20 errors from a receiver disable its connection until you configure it again.
