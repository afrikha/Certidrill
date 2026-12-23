Telemetry is the raw material, health is the judgment you make from it. Objective 4.3.1 is about the first part: which data to collect from switches, NICs, GPUs and servers, how it travels, and how often it must be sampled to be useful in an AI cluster. Objective 4.3.2 is about the second: which indicators tell that a component is healthy, degraded or about to fail, and how to test one without disturbing a running job. The basics of NX-OS dial-out and dial-in telemetry are assumed known from DCCOR.

<!-- section: telemetry-choices | objectives: 4.3.1 -->
## Collection models and sampling

| Model | Who starts | Example in an AI cluster |
| --- | --- | --- |
| Poll | The manager asks, periodically | SNMP |
| Scrape | The collector reads an HTTP page of current values | Prometheus or Nexus Dashboard reading the DCGM Exporter |
| Stream, dial-out | The device connects and pushes | NX-OS `telemetry` to a collector |
| Stream, dial-in | The collector connects and subscribes | gNMI |
| Event | The source sends only when something changes | Syslog, event-based subscriptions, webhooks |

Two choices decide whether the data will answer your question.

**Interval.** Training alternates computation and communication, and congestion comes in bursts that last far less than a second. A counter read every 5 minutes gives an average that looks calm. A short interval shows more, but a **cumulative counter** has an advantage at any interval: drops, pauses and ECN marks that happened between two samples are still in the total. A **gauge**, such as queue depth, temperature or GPU utilization, shows only the instant of the sample or an average. For bursts on a switch, use microburst detection rather than faster polling.

**On change or periodic.** Send states (interface up or down, BGP neighbor, fan status) **on change**. Send values that always move (bytes, temperature) **periodically**. A periodic state wastes bandwidth and arrives late, and an event-based byte counter would never stop.

> **Exam trap.** A graph of average link utilization at 40 % doesn't exclude congestion. Look at the counters that congestion increments: ECN marks, PFC pauses, drops.

<!-- section: nxos-telemetry-ai | objectives: 4.3.1 -->
## What to stream from the switches

This dial-out example uses three groups, because the data doesn't have the same rhythm:

```text
N9K-1(config)# feature telemetry
N9K-1(config)# telemetry
N9K-1(config-telemetry)# destination-group 1
N9K-1(conf-tm-dest)# ip address 192.0.2.60 port 50051 protocol gRPC encoding GPB
N9K-1(conf-tm-dest)# sensor-group 10
N9K-1(conf-tm-sensor)# path interface query-condition counters=[detailed]
N9K-1(conf-tm-sensor)# sensor-group 20
N9K-1(conf-tm-sensor)# path environment
N9K-1(conf-tm-sensor)# path resources
N9K-1(conf-tm-sensor)# sensor-group 30
N9K-1(conf-tm-sensor)# data-source NX-API
N9K-1(conf-tm-sensor)# path "show queuing interface" depth 0
N9K-1(conf-tm-sensor)# subscription 1
N9K-1(conf-tm-sub)# dst-grp 1
N9K-1(conf-tm-sub)# snsr-grp 10 sample-interval 10000
N9K-1(conf-tm-sub)# snsr-grp 20 sample-interval 60000
N9K-1(conf-tm-sub)# snsr-grp 30 sample-interval 60000
```

- `interface`, `environment` and `resources` are **path labels**: short names that cover all interface counters and status, all chassis sensors (fans, temperature, power, line cards), and CPU and memory. `counters=[detailed]` returns only the counters that aren't zero. Only the label `interface` accepts such a filter, and no label accepts a depth.
- The **NX-API** source runs a `show` command and serves data that isn't in the DME. It accepts depth 0 only, and it costs more CPU than a DME path. Set its interval to about **five times the processing time** of the command.
- `sample-interval` is in **milliseconds**. The minimum is 5 seconds at depth 0. Telemetry can use up to 20 % of the CPU, and the switch accepts up to five receivers.
- **Syslog can be streamed too**, with `data-source YANG`, the path `Cisco-NX-OS-Syslog-oper:syslog/messages`, and a sample interval of **0**.

Verify in the order of the data flow:

| Command | Answers |
| --- | --- |
| `show telemetry control database sensor-groups` | Is the interval longer than the time needed to stream? |
| `show telemetry data collector details` | Which path is collected, failed or dropped? |
| `show telemetry transport` | Is the session to the receiver connected? |
| `show telemetry transport <session-id> errors` | Do transmissions fail? |

The collector details count four results. **Failed**: the path is invalid. **Skipped**: the interval is too short, or the switch lacks resources. **Dropped**: the payload was lost because of the transport or a lack of resources. **Successful**: the collection ended, but this doesn't mean that it returned data.

The interval of a YANG path must be longer than the **total streaming time**, the sum of the streaming times of all the sensor groups. Otherwise, the queues fill and the collector receives **stale** data. Lengthen the interval, or reduce the paths. After 20 errors, the client disables a gRPC receiver: remove its address from the configuration and add it again once the collector works.

> **Exam trap.** The transport is "Connected" but a graph is empty: the network path is fine. Check the collector details for a wrong sensor path, or a path that needs another data source.

<!-- section: gpu-nic-telemetry | objectives: 4.3.1 -->
## What to collect from GPUs, NICs and servers

The switch sees frames. It doesn't see a GPU that waits, nor a NIC that asks for a retransmission. Complete the picture with:

| Source | Useful data | Access |
| --- | --- | --- |
| **DCGM Exporter** on the GPU server | `DCGM_FI_DEV_GPU_TEMP`, `DCGM_FI_DEV_POWER_USAGE`, `DCGM_FI_DEV_GPU_UTIL`, `DCGM_FI_DEV_FB_USED`, `DCGM_FI_DEV_XID_ERRORS` | HTTP `/metrics`, port 9400 in NVIDIA's examples |
| **DTS** on the GPU server | NIC counters: CNP, RDMA NACK, discards, errors | Prometheus endpoint, relayed by Fluent Bit to Nexus Dashboard |
| **Device connector** of UCS devices | Temperature, power, energy, fans, GPU, ports | Intersight |
| **Slurm or Kubernetes** | Which job, on which nodes, from when to when | Integration |

Read the utilization metrics carefully. **GPU utilization** is the percentage of time during which the GPU was executing work, not how much of its capacity the work used. A GPU can show 100 % and still be far from its best throughput. The profiling metrics are more precise: `DCGM_FI_PROF_PIPE_TENSOR_ACTIVE` shows how busy the tensor cores are, and `DCGM_FI_PROF_DRAM_ACTIVE` the GPU memory interface.

The exporter publishes only the fields listed in its **counters file** (CSV). The ECC fields, for example, aren't active in NVIDIA's default list: if the alert you want depends on them, enable them in the file. The exporter watches this file and **reloads it automatically**; only a change to its YAML configuration needs a restart.

Counters that make sense **together**:

| Together | Meaning |
| --- | --- |
| ECN marks on the switch, CNPs on the NIC | The congestion loop works |
| ECN marks on the switch, no CNP | The receiver doesn't react: ECN disabled on the NIC, or the CNPs are lost |
| RDMA NACK on the NIC, drops on the switch | Packets are lost in the "lossless" class |
| Low GPU utilization, busy storage links | The job waits for data |
| Low GPU utilization on one server only | A straggler: look at that server |

<!-- section: health-indicators | objectives: 4.3.2 -->
## Health indicators by component

A component is rarely just up or down. The dangerous state in an AI cluster is **degraded**: a GPU that throttles or a link with errors keeps working, no alarm says "down", and the entire synchronous job slows to its speed.

| Component | Degraded sign | Where to read it |
| --- | --- | --- |
| Link and optics | CRC errors that increase, received power that falls | `show interface`, Nexus Dashboard optics, Intersight transceiver metrics |
| No-drop queue | A queue shut by the PFC watchdog | `show queuing pfc-queue` |
| Switch hardware | Fan, power supply, failed diagnostic test | `show environment`, `show diagnostic result module all` |
| Switch control plane | CPU or memory high for a long time | `show system resources` |
| GPU | Temperature near its slowdown limit, clocks that fall, ECC errors, Xid events | DCGM, `nvidia-smi -q`, Intersight |
| PCIe | Under load, fewer lanes or lower generation than the maximum; replays that increase. An **idle** GPU may reduce both values, which is normal | Intersight, DCGM, `nvidia-smi -q` |
| Server memory | Correctable ECC errors that increase | Intersight |
| Power | One supply lost, or consumption at the budget limit | Intersight |
| Time | NTP not synchronized | `show ntp peer-status` |

An extract of the watchdog detail, after a stuck queue on Ethernet1/23:

```text
Ethernet1/23 Interface PFC watchdog: [Enabled]
| QOS GROUP 3 [Shutdown] PFC [YES] PFC-COS [3]
|                       Shutdown|                   1|
|                       Restored|                   0|
|     Total Ingress pkts dropped|                1924|
```

The queue was shut once and **never restored**: RoCEv2 traffic to this port is still being dropped, while the interface itself is up. An "interface up" check misses this completely.

The NX-OS **online diagnostics** test the hardware in three ways. **Bootup** tests run before a module comes online; the default level is **complete**, which Cisco recommends. **Health monitoring** tests are non-disruptive and run in the background. **On-demand** tests are started by you to localize a fault. Failures go to syslog and to onboard failure logging (OBFL).

<!-- section: gpu-health-checks | objectives: 4.3.2 -->
## Checking GPUs: passive and active

NVIDIA DCGM offers both kinds of check, and the difference is a classic question:

| | Background health check | Active diagnostic |
| --- | --- | --- |
| Command | `dcgmi health` | `dcgmi diag` |
| Effect on jobs | Non-invasive, runs while jobs run | Invasive, needs **exclusive access** to the GPUs |
| Covers | PCIe, memory, InfoROM, thermal and power, NVLink, driver | Software, then bandwidth, memory and stress tests, depending on the level |
| Use | Permanent monitoring | Acceptance, after a repair, before returning a node to the cluster |

```bash
# Watch all subsystems of GPU group 1, then read the result
dcgmi health -g 1 -s a
dcgmi health -g 1 -c

# On a drained node: long hardware diagnostic
dcgmi diag -r 3
```

- Health results: **Warning** means a problem that doesn't stop the current work but must be examined. **Error** means that the current work is probably compromised.
- Diagnostic levels: `-r 1` (quick) checks the software in seconds, so it suits a readiness check before a job; `-r 2` (medium) adds PCIe, NVLink and memory tests; `-r 3` (long) adds stress and power tests; `-r 4` (extended) adds the longest memory tests, and can take hours on a node with 8 GPUs.
- When clocks fall, read the reason in `nvidia-smi -q`: **SW Power Cap** (power limit of the GPU), **SW or HW Thermal Slowdown** (temperature), **HW Power Brake** (external signal, for example from the server power supply).
- A **pending row remapping** needs a GPU reset to take effect.

The normal sequence for a suspect node is: **drain** it in Slurm or Kubernetes so that no new job arrives, wait for the current job or stop it, run the active diagnostic, repair, run the diagnostic and a short NCCL test again, then return it to service. Slurm can run a check on every node periodically (`HealthCheckProgram`), but the script itself must call `scontrol` to drain the node.

> **Exam trap.** Never choose `dcgmi diag -r 3` to check a GPU "without interrupting the training job". The answer is the background health check.

<!-- section: health-summary | objectives: 4.3.2, 4.3.1 -->
## Health in the management tools

- **Intersight** calculates the health of a server **only from its known alarms**. Acknowledging or suppressing an alarm recalculates it, so a green server may hide a suppressed critical alarm. Slow performance with no alarm also leaves the server green. The metric **Hardware Status** doesn't help either: it is 1 for `ok` and for `degraded`, and 0 only for `failed`.
- **Nexus Dashboard** gives an anomaly level to each object: switch, interface, AI cluster, scalable unit, server, GPU and job. Start at the job, and go down to the worst member. The status of a scalable unit is calculated from its leaf switches and servers; the state of a single link doesn't count directly.
- Both show the current state. To know whether a value is **normal**, compare it with the baseline: the same port last week, or the seven other GPUs of the same server.

The three goals of topic 4.3 use the same data in different ways:

| Goal | Question to the data |
| --- | --- |
| Reliability | Which component degrades and must be replaced before it stops a job? |
| Scalability | How close are links, storage, power and memory to their limit, and when will they reach it? |
| Performance | Which component limits the job now? |

> **Exam tip.** Peers are the best reference in an AI cluster. The servers are identical and do the same work, so one GPU 12 °C hotter than the seven others is a finding, even below every threshold.

<!-- section: key-points -->
## Key points

- Cumulative counters keep what happened between two samples; gauges don't. Send states on change, values periodically.
- NX-OS path labels: `interface`, `environment`, `resources`; NX-API for `show` commands, depth 0; minimum interval 5 seconds; syslog streams through YANG with interval 0.
- Verify telemetry: sensor groups, collector, transport, errors. Interval too short = stale data.
- GPUs through the DCGM Exporter, NICs through DTS, servers through Intersight, jobs through Slurm.
- GPU utilization is a share of time, not of capacity.
- Degraded is worse than down: CRC errors, throttled GPU, PCIe at reduced width, queue shut by the watchdog.
- `dcgmi health` is passive; `dcgmi diag` needs exclusive access, on a drained node.
- Intersight server health comes from alarms only.

Sources: NX-OS 10.6(x): [Telemetry](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/chapter-3.html), [Priority Flow Control](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-priority-flow-control.html), [Online Diagnostics](https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-online-diagnostics-10x.html); NVIDIA: [DCGM feature overview](https://docs.nvidia.com/datacenter/dcgm/latest/user-guide/feature-overview.html), [DCGM diagnostics](https://docs.nvidia.com/datacenter/dcgm/latest/user-guide/dcgm-diagnostics.html), [DCGM Exporter metrics](https://docs.nvidia.com/datacenter/dcgm/latest/reference/dcgm-exporter-metrics.html), [Install DCGM Exporter](https://docs.nvidia.com/datacenter/dcgm/latest/installation/install-dcgm-exporter.html), [nvidia-smi](https://docs.nvidia.com/deploy/nvidia-smi/index.html); Slurm: [slurm.conf](https://slurm.schedmd.com/slurm.conf.html); Intersight: [GPU metrics](https://intersight.com/apidocs/introduction/hw-gpu/), [Servers](https://intersight.com/help/saas/operate/servers).
