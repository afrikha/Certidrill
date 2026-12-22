Monitoring answers two different needs: following a value over time, and knowing at once that something changed. Model-driven telemetry serves both, with two publication policies whose cost and failure modes are not the same. This chapter explains how each one affects devices, network and collector, then what gRPC and gNMI add. How to type a subscription is out of scope.

<!-- section: polling-to-streaming | objectives: 5.3.1, 5.3.2 -->
## From polling to publication

With SNMP polling, a manager asks each device for its values at each cycle. [RFC 8641](https://www.rfc-editor.org/rfc/rfc8641) lists the weaknesses that led to subscriptions: latency up to the length of the cycle, requests lost when the network is under stress (exactly when data matters), irregular intervals that make samples hard to compare, and wasted load when little changes.

With **model-driven telemetry**, a collector or an administrator subscribes once to a part of the YANG tree, and the device **pushes** updates. The device controls the timing, and the data is structured and typed.

| Aspect | Effect on the network |
|---|---|
| Device | No repeated requests to answer, but a publishing process that uses CPU and memory according to data volume and period |
| Links | Steady, predictable traffic; significant on low-speed WAN links |
| Collector | The new bottleneck: receives everything, from all devices, all the time |
| Storage | Grows with devices × objects ÷ period |
| Operations | Someone must maintain collectors, a time-series database, dashboards and certificates |

Telemetry does not make SNMP or syslog disappear in one day. Older devices speak nothing else, and syslog still explains *why* something happened. A migration normally runs both, and removes the duplicate polling once dashboards are validated; keeping both forever doubles the load.

<!-- section: periodic | objectives: 5.3.1 -->
## Periodic publication

The device sends the **full content** of the subscribed data at a fixed interval, changed or not.

- **Meets**: trends, capacity planning, baselines, anomaly detection. Counters and gauges, such as interface octets, CPU and memory, change constantly and only make sense as a series.
- **Limits**: an event between two samples is seen late, or not at all if the value returns. A link that fails for five seconds between two 60-second samples leaves no trace in its state (its flap counter may show it).
- **Cost**: proportional to the number of objects and inversely proportional to the period, even at night.
- **Failure mode**: gentle. A lost sample is replaced by the next one (a counter is cumulative, so the difference across the gap still includes the traffic), and silence is a signal: if nothing arrives for two or three periods, something is broken.

On IOS XE the period has no default and cannot be shorter than one second. That a one-second period is possible is not a reason to choose it. Do the arithmetic first:

| 400 switches × 48 ports = 19,200 interface records | Records per second at the collector |
|---|---|
| Every 60 seconds | 320 |
| Every 30 seconds | 640 |
| Every 10 seconds | 1,920 |
| Every second | 19,200 |

Choose the period from the decision that the data supports. A capacity report needs minutes; the detection of microbursts needs seconds, on a few interfaces only. Three or four classes of period are easier to operate than one value per object.

<!-- section: on-change | objectives: 5.3.2 -->
## On-change publication

The device sends the full subscribed data once, for synchronization, then only the records that change.

- **Meets**: fast notification of **states and events** that change rarely, such as neighbor relations, interface status or inventory.
- **Limits**: not every object supports it. RFC 8641 names the reasons: a counter changes too often, a temperature gauge moves by meaningless tenths, or the platform cannot detect the change. Check per platform and path before promising it.
- **Cost**: almost nothing on a calm network, but unpredictable. The load arrives **with the incident**, when a failure changes hundreds of states together.
- **Failure mode**: ambiguous silence. "No update" means "no change" or "the subscription is dead". RFC 8641 makes the device report a suspended subscription or an incomplete update, but a receiver that lost its connection learns nothing. A missed update leaves a wrong state in the database until the next change.

Four design answers follow:

1. **Prove that the source is alive.** gNMI defines a heartbeat interval that resends an unchanged value; check that the device supports it. Without it, add a slow periodic subscription, or supervise the subscription and its connection.
2. **Resynchronize.** A slow periodic copy of the same states, for example every 15 minutes, corrects a missed change.
3. **Control flapping.** The standard defines a *dampening period* that groups rapid changes. At its end the current value is sent, even if it is back to the original, which reveals the instability. On IOS XE, the [telemetry guide](https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/model-driven-telemetry.html) accepts only 0, no dampening, for YANG push. An oscillating interface is then sent at every change, and the collector must group the alerts.
4. **Size for the storm.** When a collector returns, all devices send their full initial state at the same time.

Selection also needs care: on IOS XE an on-change subscription names one object and doesn't follow changes in its child lists. Several narrow subscriptions replace a wide one. All platforms support at least 100, so the number is a budget to plan.

> **Exam trap.** On-change is not "the better, more modern" option. For a byte counter it degenerates into a permanent flow, or is refused. For a neighbor state, a periodic subscription is either late or wasteful. The nature of the data decides.

<!-- section: choose-policy | objectives: 5.3.1, 5.3.2 -->
## Decision table: periodic or on-change

| Requirement | Policy | Why the other fails |
|---|---|---|
| Interface utilization trend | Periodic | Counters change all the time |
| CPU and memory baseline | Periodic | Small meaningless changes; a regular series is needed |
| Alert when a routing neighbor is lost | On-change | Detection would wait for the period |
| Track inventory changes, such as a removed module | On-change | Full copies of data that hardly ever changes |
| Low-speed WAN link, state data only | On-change | Repeats unchanged data on a scarce link |
| Regular evidence that a device still reports | Periodic, slow | Silence is ambiguous |
| State needed fast **and** always correct | On-change plus slow periodic | Each covers the weakness of the other |

One subscription has one policy, so the last line needs two subscriptions on the same data.

<!-- section: collection-design | objectives: 5.3.1, 5.3.2 -->
## Designing the collection

**Collector redundancy.** On IOS XE 17.18, a configured subscription sends only to the first valid receiver, even if several are listed (an older white paper says otherwise: check your release). Two active collectors therefore need two subscriptions, and double the load on the device. The alternative is one resilient receiving address, with a cluster or a message bus behind it.

**Persistence.** A subscription kept in the device configuration survives a reload and reconnects by itself. One that a collector opens in its own session disappears with that session, so the collector must open it again. The first suits permanent monitoring; the second suits a troubleshooting session.

**Loss.** Don't assume that a device stores updates while the collector is unreachable. If a gap is unacceptable, place collectors near the devices, and keep syslog as a second source.

**Security.** Telemetry describes the whole network. Send it in the management VRF, over TLS rather than clear-text TCP, with certificates whose renewal has an owner: an expired certificate stops monitoring everywhere on the same day. Restrict who may subscribe, too. The IOS XE guide states that the authorization to read the requested data is **not** checked for each subscription.

**QoS.** Mark telemetry as management traffic, and give it a bounded share: it must survive congestion without causing it.

<!-- section: grpc | objectives: 5.4.1 -->
## gRPC: the transport framework

**gRPC** is a general framework for remote procedure calls, created at Google and used far beyond networking. It knows nothing about routers or YANG. It provides:

- a service definition, by default in **protocol buffers** (protobuf), from which client and server code is generated in many languages;
- **HTTP/2** as the transport, with many calls on one connection, and TLS;
- four kinds of call: one request with one response, a stream in either direction, or streams in both.

Streaming calls and compact binary messages are what telemetry needs: one long-lived connection instead of thousands of requests. The price is less visibility for humans: a binary message can't be read in a packet capture as JSON can, and both ends need compatible definitions. HTTP/2 also has to pass every firewall or proxy between device and collector.

On IOS XE, gRPC appears in two ways: as the direct transport of configured telemetry subscriptions, with compact key-value protobuf encoding, and as the layer under gNMI. "The device uses gRPC" therefore doesn't mean "the device uses gNMI".

<!-- section: gnmi | objectives: 5.4.1 -->
## gNMI: the management service on top

**gNMI** (gRPC Network Management Interface) is a service specified by [OpenConfig](https://github.com/openconfig/reference/blob/master/rpc/gnmi/gnmi-specification.md). It defines four calls, for configuration **and** telemetry in one protocol:

| Call | Purpose | Design remark |
|---|---|---|
| `Capabilities` | Lists models, versions and encodings of the device | First step in a multivendor network |
| `Get` | Reads a snapshot | For small sets; the specification advises `Subscribe` for large ones |
| `Set` | Deletes, replaces, updates, in this order | One `Set` is one transaction: everything applies or everything is rolled back. `update` changes only the listed elements; `replace` also removes the omitted ones |
| `Subscribe` | Telemetry: `ONCE`, `POLL` or `STREAM` | A stream is sampled (periodic) or on-change. A sampled one can suppress unchanged values, with a heartbeat as proof of life |

gNMI was designed by the OpenConfig project but is not limited to its models: native models work too.

| | NETCONF | RESTCONF | gNMI |
|---|---|---|---|
| Transport | SSH | HTTPS | gRPC, over HTTP/2 with TLS |
| Data on the wire | XML | XML or JSON | Protobuf messages, often with JSON values |
| Streaming telemetry on IOS XE | Yes | No | Yes |
| Transaction | Candidate, lock, confirmed commit | One request | One `Set` |
| Best argument | Safest changes | Simplest client | One interface for configuration and telemetry |

A `Set` protects against a half-applied change, not against a complete but wrong one. The base specification has no lock, no candidate and no automatic return. A [*commit confirmed*](https://github.com/openconfig/reference/blob/master/rpc/gnmi/gnmi-commit-confirmed.md) extension adds a rollback, after 10 minutes by default; verify support before relying on it.

The specification requires TLS, with mutual certificate authentication. IOS XE can also run an insecure server: a laboratory convenience, never a design. Certificates for hundreds of devices are the main operating cost of gNMI, so plan enrollment and renewal first. Software images, reboots and certificate operations belong to a sister set of services, **gNOI**.

> **Exam trap.** gRPC is the framework, gNMI is one service that uses it, OpenConfig is a family of models that gNMI often carries. An option that calls gNMI a "data model", or gRPC a "telemetry protocol defined by YANG", mixes the layers.

<!-- section: worked-example | objectives: 5.3.1, 5.3.2, 5.4.1 -->
## Worked example: a hospital campus

**Requirements.** 400 access switches with 48 ports each. Utilization graphs with one point every 30 seconds. The loss of an uplink neighbor must reach the operations screen within two seconds. The collector accepts 5,000 records per second. A wrong neighbor state must never stay on the screen longer than 15 minutes.

| Option | Verdict |
|---|---|
| SNMP polling every 30 seconds | Graphs are fine; the neighbor loss is seen up to 30 seconds late |
| All interface and neighbor data periodic, every 2 seconds | 9,600 interface records per second: exceeds the collector |
| Everything on-change | Counters don't fit; no regular points for the graphs |
| Counters every 30 seconds, neighbors on-change | Fast and light, but a missed change stays wrong with no time limit |
| **Same, plus a periodic copy of the neighbors every 10 minutes** | Meets all |

**Choice.** Counters generate 640 records per second. Neighbor changes are rare, and their periodic copy adds little: two uplinks per switch give 800 records every 10 minutes. The transport is gRPC with TLS toward one clustered receiving address. gNMI would also work; it becomes the better choice if the hospital later wants the same tool to configure two vendors.

**What to test.** Restart the collector during working hours, and watch 400 switches resynchronize at once.

<!-- section: key-points -->
## Key points

- Telemetry moves the load from requests on the device to the collector; size it with devices × objects ÷ period.
- Periodic: full copy, regular, for counters and trends; misses short events; loss heals itself.
- On-change: initial copy, then changes, for states and events; ambiguous silence, bursts during incidents, not supported by every object.
- Combine both when a state must be fast and always correct.
- One receiver per configured subscription on IOS XE; protect telemetry with TLS and restrict subscribers.
- gRPC: general framework, HTTP/2, protobuf, streaming. gNMI: `Capabilities`, `Get`, `Set`, `Subscribe` on top of it.
- One gNMI `Set` is all or nothing, but isn't a confirmed commit.
