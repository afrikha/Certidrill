A script that reads the text of a `show` command breaks when a column moves. Model-driven programmability replaces text with data whose names and types are described in advance. This chapter covers objective 4.1.3 as a design choice: which models, which protocol, and when streaming should replace polling. DCNAUTO teaches the messages themselves. Chapter 41 covered NX-API, which uses commands or Cisco's own object model, and chapter 111 the place of monitoring in the management network.

<!-- section: why-models | objectives: 4.1.3 -->
## What a model brings, and what it costs

A **YANG** model describes data: names, types, limits, and what is configuration or state. It isn't a protocol and it isn't an encoding. Keep three layers apart:

| Layer | Question | Choices on a Nexus 9000 |
| --- | --- | --- |
| Model | What are the data called? | Cisco native model, OpenConfig |
| Protocol | How are they read or changed? | NETCONF, RESTCONF, gNMI |
| Encoding | How are they written in the message? | XML, JSON, protocol buffers |

| Benefit | Cost |
| --- | --- |
| No parsing of text; many errors are detected before a change is applied | The team must learn the models and the paths |
| The same structure for configuration, state and telemetry | An agent to enable and protect on each switch |
| Tools can generate code and documentation from the model | A new software release can bring a new version of the model: test before each upgrade |

For three switches and one change a year, the CLI remains reasonable. The benefit grows with the number of devices, of vendors and of changes.

> **Exam trap.** "Model-driven" doesn't mean "controller". A program can use YANG directly with each switch. And a controller can work without exposing YANG.

<!-- section: native-or-openconfig | objectives: 4.1.3 -->
## Native model or OpenConfig

| | Native (`Cisco-NX-OS-device`) | OpenConfig |
| --- | --- | --- |
| Written by | Cisco; it reflects the internal objects of NX-OS | A group of network operators, for several vendors |
| Coverage | The widest: Cisco suggests it for full access to the device | Functions common to several platforms |
| Portable to another vendor | No | Largely, for the parts that each vendor supports |
| Activation | With the protocol agent | `feature openconfig` in addition |
| Fits | An all-Nexus fabric, functions specific to NX-OS | Several vendors with one program |

A project often needs both: OpenConfig for interfaces and BGP, native for the rest. The [NX-OS guide](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-yang.html) shows why the boundary must be written down: port channels created through OpenConfig must continue to be managed by OpenConfig. Choose **one model for each kind of object**, and document it.

Models also have **deviations**: a device may support only a part of a model, or a different range of values. Before you promise portability, list the paths that you need and check them on each platform and release.

> **Exam trap.** OpenConfig isn't a protocol. "Replace NETCONF with OpenConfig" compares a protocol with a set of models.

<!-- section: protocols | objectives: 4.1.3 -->
## NETCONF, RESTCONF or gNMI

| | NETCONF | RESTCONF | gNMI |
| --- | --- | --- | --- |
| Transport | SSH (port 830), or TLS | HTTPS, on the web server of NX-API | gRPC over TLS (port 50051) |
| Encoding on NX-OS | XML | XML or JSON | JSON; protocol buffers for subscriptions |
| Prepare a change without applying it | **Yes**: candidate datastore | No: each edit is applied when it succeeds | No |
| Lock the configuration | **Yes** | No | No |
| Several changes, all or nothing, on one device | Yes, with the commit of the candidate | At most what one request contains | Yes, within one `Set` of at most 20 paths |
| Automatic return if nobody confirms | Yes: confirmed commit, 600 seconds by default | No | Yes, for one `Set`: commit confirmed extension, delay given in the request |
| Streaming | Notifications, five subscriptions at most | Not the choice | **Yes**: the usual choice |
| Skills | XML, YANG | Any web developer | gRPC tools and libraries |

The defaults and limits are those of NX-OS 10.6(x). A confirmed commit is also reverted if its session ends, [unless it uses `persist`](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-netconf-agent.html). Another session can then confirm it with the same identifier. [RFC 8040](https://www.rfc-editor.org/rfc/rfc8040) describes RESTCONF as a subset of NETCONF, without explicit datastores or locks. That makes it simple, and it is also its limit.

**No protocol coordinates several devices alone.** A commit is valid for one switch. If a VLAN must exist on 40 leaves, the program decides what happens when leaf 23 refuses. With NETCONF it can prepare and validate the candidate on the 40 leaves, then commit with confirmation on each, and confirm only if all have succeeded. If one fails, the others return to their previous state after the delay.

> **Exam trap.** RESTCONF and NX-API REST look alike: HTTPS, JSON, the same web server. RESTCONF uses YANG paths. NX-API REST uses the DME objects of Cisco.

<!-- section: telemetry-or-polling | objectives: 4.1.3 -->
## Polling or streaming telemetry

With polling (SNMP, NX-API, `get`), the manager asks each time. With streaming, a subscription is made once, then the switch sends.

| Need | Method | Reason |
| --- | --- | --- |
| Version, serial number, daily inventory | Polling | The data rarely change |
| Counters every 10 seconds on 200 switches | Streaming, **periodic** | No request at each interval |
| Loss of a BGP session, known at once | Streaming, **on change** | Nothing is sent while nothing changes |
| Old devices without telemetry | Polling | No choice |

An event shorter than the polling interval can be invisible: an interface that fails for 20 seconds between two readings, five minutes apart, shows the same state twice. On-change streaming reports both transitions. Counters aren't suited to it, since they always change.

The second choice is who opens the connection:

| | Dial-in (gNMI) | Dial-out (NX-OS telemetry) |
| --- | --- | --- |
| Opens the session | The collector | The switch |
| Subscription stored | In the collector | In the configuration of the switch |
| Firewall rule | Collector to switches | Switches to collector |
| Change the data collected | Without touching the switches | A change on each switch |
| Two collectors | Two sessions from outside; at most 16 simultaneous calls in each VRF, 8 by default | Two destinations; five at most |
| On change | Subscription mode in the request | Sample interval of 0 |

Dial-out suits a network that refuses connections toward its switches. Dial-in suits a platform that serves several vendors with a standard interface.

For on-change data, choose **one** of the two on each switch. The gNMI guide of NX-OS says that both agents support it, but not at the same time: a subscription made from one overwrites the existing one.

<!-- section: sizing | objectives: 4.1.3 -->
## Sizing a telemetry design

The volume depends on four figures: the devices, the paths, the size of the messages and the interval. Measure the size in a pilot, then multiply:

```text
150 switches, 12 paths, 40 kB per path (measured), every 10 s, 2 collectors

One switch, one collector   12 x 40 kB / 10 s   =  48 kB/s = 384 kbps
150 switches                150 x 384 kbps      =  57.6 Mbps per collector
Two collectors                                    115.2 Mbps
Received per day            7.2 MB/s x 86,400 s = 622 GB for one collector
```

The network carries this easily on 1 Gbps management links. **Storage** is the real cost: a month at full detail is 18.7 TB for each collector, before compression. Reduce it in this order: remove the paths that nobody reads, use on-change for states, lengthen the interval, then keep old data in a summarized form.

Check also the limits of the switch, according to the NX-OS guides for [telemetry](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/chapter-3.html) and [gNMI](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-gnmi.html):

- For dial-out, the smallest supported interval is **5 seconds**, for a path with depth 0. Deeper paths need more time.
- The telemetry process may use up to 20 % of the CPU.
- For gNMI, all the subscriptions together support up to 250,000 objects.

**Failure modes.**

| Failure | Effect | Design answer |
| --- | --- | --- |
| A collector stops | A hole in the history | Two collectors, in two places |
| A gRPC receiver returns 20 errors | The switch disables the connection until the destination is configured again | Supervise the arrival of data, not only the server |
| Supervisor switchover | Short loss, then dial-out restarts from the configuration | Accept it, or use a second source for alarms |
| Certificate expires | gNMI sessions refused | Your own certificates, with a renewal date; the default one of the gRPC agent lasts one day |

<!-- section: decision | objectives: 4.1.3 -->
## Decision table

| Requirement in the stem | Choice | Why not the neighbor |
| --- | --- | --- |
| Validate, then apply several changes together, and return automatically if access is lost | NETCONF | RESTCONF applies each edit immediately |
| Web developers read and change a few values, in JSON | RESTCONF | NETCONF needs XML and an SSH session |
| Stream from several vendors with one interface | gNMI and OpenConfig | Dial-out on NX-OS uses Cisco's own format |
| No inbound session to the switches | Dial-out telemetry | gNMI in its usual form is opened by the collector |
| Full access to the functions of Nexus switches | Native model | OpenConfig covers the common functions |
| Reuse tested CLI commands this month | NX-API CLI (chapter 41) | A model must first be learned |

<!-- section: worked-example | objectives: 4.1.3 -->
## Worked example: an operator with two vendors

```text
40 Nexus 9000 switches and 20 switches of another vendor
Tested in a pilot on both: NETCONF with candidate and confirmed commit,
RESTCONF, gNMI with on-change for BGP, the OpenConfig models needed

R1  One program and one set of paths for interfaces and BGP
R2  A change is validated on the device before it becomes active
R3  If a change cuts access to the switch, it returns alone
    within 10 minutes
R4  BGP state changes reach the collector without waiting for a poll
R5  The collector may open sessions to the switches
```

| Option | Result |
| --- | --- |
| A. NX-API REST for changes, SNMP polling every 5 minutes | Fails R1 (Cisco objects only) and R4 |
| B. RESTCONF with OpenConfig, gNMI on-change | Meets R1, R4 and R5. Fails R2 and R3: no candidate that the client controls, no confirmed commit |
| C. NETCONF with the native model, gNMI on-change | Meets R2 to R5. Fails R1 |
| D. NETCONF with OpenConfig and a confirmed commit, gNMI on-change | Meets all |

The default delay of the confirmed commit on NX-OS, 600 seconds, is exactly the 10 minutes of R3. The design still writes the value in the request, because the other vendor may have another default.

**Costs of option D.** Two agents, two ports and two sets of certificates or keys on 60 switches, and a table of the OpenConfig paths tested on each platform.

**What changes the answer.** If R5 becomes "no inbound session", gNMI in its usual form is excluded. Dial-out from the Nexus switches replaces it, and the other vendor needs its own method: R1 then applies only to the configuration. The Nexus switches then use dial-out for BGP on change, without gNMI beside it.

<!-- section: key-points -->
## Key points

- YANG describes, a protocol carries, an encoding writes. OpenConfig is a set of models.
- Native model for full access to NX-OS, OpenConfig for common functions on several vendors. One model per kind of object.
- NETCONF: candidate, validation, lock, confirmed commit. RESTCONF: simple web requests, applied at once. gNMI: one transaction per `Set`, and streaming.
- No commit covers several devices: the program must plan partial failures.
- Periodic streaming for counters, on-change for states, polling for data that rarely change.
- Dial-in if the collector may connect, dial-out if only the switch may.
- Size telemetry with devices × paths × message size ÷ interval. Storage usually costs more than bandwidth.
