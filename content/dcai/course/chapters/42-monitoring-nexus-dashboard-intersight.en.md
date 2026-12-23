An AI cluster has two halves that Cisco monitors with two products: Cisco Nexus Dashboard sees the fabric and, for AI fabrics, the jobs and the GPUs connected to it; Cisco Intersight sees the servers, their power, their temperature and their GPUs. Objective 4.2.1 asks you to **implement** this monitoring: what must be installed or enabled before data appears, where to read it, and what each tool can't show. Nexus Dashboard facts follow Release 4.3.1; Intersight facts follow the SaaS Help Center of December 2026.

<!-- section: which-tool | objectives: 4.2.1 -->
## Which tool answers which question

| Question | Tool |
| --- | --- |
| Which interface is congested, with how many ECN marks and PFC pauses? | Nexus Dashboard |
| Which job uses which GPUs, NICs and switch ports, and is one of them unhealthy? | Nexus Dashboard, AI job views |
| Did the configuration of the fabric change since yesterday? | Nexus Dashboard |
| Why is this server drawing more power, or running hotter, than its neighbors? | Intersight |
| Is a GPU running with fewer PCIe lanes than it supports? | Intersight |
| Is the server and firmware combination validated by Cisco? | Intersight, Hardware Compatibility List |
| Which device needs a field notice or a security fix? | Both, each for its own devices |
| How do GPU, server, switch and application metrics look on one screen? | An observability platform, such as Splunk, fed by the others |

> **Exam tip.** Start from the object in the question. Switch, interface, fabric, AI job: Nexus Dashboard. Server, chassis, fabric interconnect, power supply: Intersight.

<!-- section: nd-fabric-monitoring | objectives: 4.2.1 -->
## Nexus Dashboard: watching congestion

Telemetry must be **enabled in the settings of the fabric** before Nexus Dashboard can analyze it. In a **monitored** fabric, Nexus Dashboard doesn't write to the switches: it shows the expected telemetry configuration, and you copy it to each switch yourself. A monitored fabric that stays empty is usually waiting for this step. Flow telemetry on NX-OS also needs NTP configured on the switches, and PTP enabled. **Traffic analytics** (latency, congestion and drops) has the same two needs, and flow telemetry must first be disabled, and its rules removed, in all the fabrics.

For an AI fabric, the key view is the **congestion** of each interface. Nexus Dashboard combines three symptoms, namely pause frames sent and received, ECN-marked packets, and traffic on the link, into a **congestion score**, and classes it as **mild, moderate or severe** (described by Cisco with Release 4.1). The interface statistics give the detail: PFC, ECN, drops, errors. Only the RoCEv2 queue matters here. If a view gives totals for the whole interface, read the counters of each queue on the switch with `show queuing interface`.

| Pattern on the RoCEv2 queue | Reading |
| --- | --- |
| Some ECN marks, almost no PFC, no drops | Healthy under load: senders slow down in time |
| Many ECN marks and many PFC pauses, no drops | ECN acts too late or senders don't react; review the thresholds and the CNP path |
| PFC pauses without ECN marks | ECN isn't configured on that queue, or the packets aren't ECN-capable |
| Drops | The class isn't lossless end to end: check classification, PFC and MTU |
| Pauses **received** from a server | The host can't absorb the traffic: check the NIC, the PCIe link, the server |

Cisco's AI blueprint gives a tuning order: first tune WRED or AFD until drops stop in normal conditions; then tune PFC with them for bursts where many servers send to one destination; and when drops are gone, use the ECN and PFC counters to optimize.

To find what changed, **Delta Analysis** compares two snapshots of a fabric: the difference in health (anomalies) and in configuration.

> **Exam trap.** The direction of the pause frames matters. A port that **receives** pauses is told to stop by its neighbor: the congestion is downstream, toward that neighbor. A port that **sends** pauses is itself filling up.

<!-- section: nd-ai-jobs | objectives: 4.2.1 -->
## Nexus Dashboard: AI jobs, GPUs and server NICs

For AI fabrics (Routed and VXLAN EVPN, and External since 4.3.1), Nexus Dashboard links a job to its GPUs, its NICs and its switch interfaces. Nothing of this comes from the switches alone. Each kind of data has its own source:

| Data | Source to install or enable | Collection |
| --- | --- | --- |
| Which server is behind which port | **LLDP** on the hosts (already on by default on the switches) | Discovery |
| Jobs, state, node list | **Slurm** integration (Admin > Integrations: address and credentials) | Every 5 minutes, or a manual resync |
| GPU temperature, utilization, memory, power | **DCGM Exporter** on every GPU server | Pulled over HTTP or HTTPS |
| Server NIC counters: CNP, RDMA NACK, discards, CRC errors, bandwidth | **DOCA Telemetry Service (DTS)**, forwarded by **Fluent Bit** | Every 30 seconds, kept 15 days |
| Mapping of GPUs, NICs and hosts | **GPU/NIC topology fleet collector**, a script whose output you upload | On demand |

The DCGM Exporter must expose the counters that Nexus Dashboard expects, listed in the file `dcp-metrics-included.csv`: temperature, utilization, power, slowdown and shutdown temperatures, power limits, frame buffer memory and the labels that identify the GPU.

A job then has its own pages (**Manage > Inventory > AI resources > Jobs**, or the AI jobs tab of the fabric): an overview, a topology restricted to its devices, its GPUs, the optics of the switch interfaces, the interface analytics, the anomalies, and the activity log (Pending, Running, Completed). That is the shortest way to find the slow member of a training job.

Limits that explain "missing" data:

- A job that **starts and ends between two synchronizations** (5 minutes) isn't correlated with GPU details.
- The **Topology** view of a job uses current data, not the topology at the time of the job. After a recabling, an old job may look incomplete.
- Run the fleet collector again after a hostname change, a topology change, an interface rename or a NIC replacement, then upload the new zip file in the AI settings of the fabric (**Job monitoring telemetry**). In 4.3.1, the script refuses to collect if the DCGM Exporter, DTS or Fluent Bit isn't running.
- If no NIC metric arrives for more than **15 minutes**, Nexus Dashboard raises an anomaly. It concerns the collection, not the fabric.
- For an **External** AI fabric, without switch telemetry the job still appears, but its switch interface metrics don't.
- For a running job, the completion time shown is an **estimate based on the time limit** of the job.
- The analytics for AI fabrics as a whole, not only the NIC counters, are available on **co-hosted** clusters only. With this feature, only **Config-Only** backup and restore is supported, not a full backup.

**GPU anomalies** are on by default, but only at the **Critical** level: 90 % for memory, utilization and power, and 90 °C for temperature. Warnings are always suppressed, whatever you set. You can change the thresholds, except for power, in the global alert thresholds. Internal temperature limits, read from the DCGM Exporter, apply in all cases.

> **Exam trap.** High GPU utilization and memory use are the goal during training. A critical utilization anomaly on a healthy job means that the threshold needs tuning, not that the GPU is failing.

<!-- section: intersight-metrics | objectives: 4.2.1 -->
## Intersight: what is collected, and when

Metrics collection starts by itself and can't be turned off. What you get depends on the management mode, the license, the hardware and the state of the host:

| Mode | Metrics |
| --- | --- |
| Intersight Managed Mode (IMM) | Environmental, network, errors, utilization, GPU |
| Standalone (ISM) | Environmental; GPU, limits and utilization on selected M7 and later rack servers |
| UCS Manager mode (UMM) | **Environmental only** |

| License tier | Interval | Retention |
| --- | --- | --- |
| Essentials | 10 minutes, for 15 days | 90 days: 30 minutes from day 16, 60 minutes from day 64 |
| Advantage (IMM and standalone) | **1 minute**, for 63 days | 2 years: 5 minutes to day 125, then 10 minutes |

Down-sampling keeps the minimum, the maximum and the average (or the sum) of each period, so an old peak stays visible. A UCS Manager domain follows the Essentials line even with Advantage. A device that is claimed again is a **new endpoint**: filter on its serial number to find its history. Other prerequisites:

- **NTP**: metrics from fabric interconnects are collected only with a valid NTP configuration.
- **GPU metrics**: temperature works without a driver, but GPU utilization and memory utilization need the **GPU driver installed on the host**, as does the power of AMD GPUs. A GPU in an X580p PCIe node is monitored only when the node is **mapped to a server**. The list of available metrics also depends on the GPU and the server model, so check the catalog first.
- **Transceiver metrics** (optical power, temperature, voltage): Advantage license, and a transceiver with Digital Optical Monitoring.
- If the connection to Intersight is lost, the device connector keeps the data locally and lowers its resolution as space runs out.

Metrics worth following on AI servers:

| Metric | What it reveals |
| --- | --- |
| GPU utilization | Percentage of time the GPU was working; low during a job = the GPU is waiting |
| GPU PCIe link width and generation, against their maximum | A card that negotiated x8 instead of x16 halves its bandwidth |
| GPU power and temperature | Throttling risk, cooling problem |
| Host power and host energy | Budget, comparison between similar servers |
| Received priority pause frames, PFC wait time per priority | Congestion seen from the VIC or the fabric interconnect port |
| CRC errors, link failures | Cable or optics |
| Memory module ECC errors | Correctable errors that increase announce a failing module |

> **Exam trap.** "We bought Advantage, but the UCS Manager domain still shows neither GPU nor port utilization." It isn't a license problem: UCS Manager mode provides environmental metrics only.

<!-- section: intersight-explorer | objectives: 4.2.1 -->
## Intersight: Metrics Explorer, dashboards and API

- The **Metrics** tab of a server, chassis or fabric interconnect is the quickest view of one device.
- **Metrics Explorer** (**Analyze > Explorer**) compares many devices. You choose a metric and a statistic, **Filter by** attributes or tags, **Group by** an attribute, limit the display to the **Top N**, and set the time interval and the granularity.
- A saved exploration can become a **dashboard widget**.
- The **topology view** (IMM only) shows the domain. Its **Historical Event Timeline** rebuilds a past state; chapter 44 uses it.

To find a straggler, group the **minimum** GPU utilization by host name over the duration of the job. The **average** hides a short stall, and a wide granularity hides it even more.

The Explorer shows the API request of each query on its **Code** tab, ready for a script that calls the Telemetry API:

```json
{
  "queryType": "groupBy",
  "dataSource": "PhysicalEntities",
  "granularity": { "type": "period", "period": "PT10M", "timeZone": "UTC" },
  "intervals": ["2026-12-14T08:00:00.000Z/2026-12-14T12:00:00.000Z"],
  "dimensions": ["host.name"],
  "filter": {
    "type": "and",
    "fields": [
      { "type": "selector", "dimension": "instrument.name", "value": "hw.gpu" }
    ]
  },
  "aggregations": [
    { "type": "doubleMin", "name": "gpu-util-min", "fieldName": "hw.gpu.utilization_min" }
  ]
}
```

A granularity finer than the collection interval adds no information: with Essentials, asking for one-minute points still gives one real measurement every 10 minutes.

<!-- section: one-view | objectives: 4.2.1 -->
## Bringing the views together

Neither product replaces the other. Three ways to connect them with the rest:

- **Nexus Dashboard external streaming** exports anomalies, advisories, faults, statistics and audit logs to a **Kafka** message bus, sends anomaly records to **syslog**, and sends periodic reports by **email**. Email needs the connection to Intersight.
- **Intersight webhooks** push events, such as a new alarm, to an HTTPS endpoint (port 443 only), and the Telemetry API lets a tool query metrics.
- **Splunk Observability Cloud** has a Cisco AI PODs integration. Its OpenTelemetry Collector gathers data from UCS servers, Nexus switches, NVIDIA GPUs (by scraping the DCGM Exporter on port 9400), NVIDIA NIM and storage, for AI PODs on Kubernetes or OpenShift.

| Requirement | Choice |
| --- | --- |
| Operate and analyze the fabric on premises | Nexus Dashboard |
| Fleet of servers across sites, with firmware and policies | Intersight |
| Kubernetes platform team wants GPU charts in its own tools | DCGM Exporter with Prometheus |
| One view across GPU, server, switch, storage and application | Observability platform such as Splunk |

<!-- section: key-points -->
## Key points

- Nexus Dashboard: fabric, congestion score (mild, moderate, severe) from pauses, ECN marks and traffic; enable telemetry first, and copy the configuration by hand in a monitored fabric.
- AI job views need LLDP on hosts, Slurm, DCGM Exporter, DTS with Fluent Bit, and the fleet collector.
- Jobs synchronize every 5 minutes; NIC counters every 30 seconds, kept 15 days; 15 minutes without NIC data raises an anomaly.
- GPU anomalies: Critical only by default, at 90 % or 90 °C.
- Intersight: Essentials 10 minutes and 90 days, Advantage 1 minute (63 days) and 2 years, with minimum and maximum preserved; UCS Manager mode is environmental only.
- GPU utilization and GPU memory utilization need the driver on the host; fabric interconnect metrics need NTP.
- Metrics Explorer: filter, group by, Top N; use minimum or maximum, not only average, to find a straggler.

Sources: Nexus Dashboard 4.3.1: [AI Data Center VXLAN fabric settings and enhanced analytics for AI fabrics](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-ai_ml-data-center-vxlan.html), [Analyzing and troubleshooting your network](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/analyzing-and-troubleshooting-your-network.html), [Working with integrations](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-integrations.html), [Release notes](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/release-notes/cisco-nexus-dashboard-release-notes-431.html); [Addressing the Challenges of AI/ML Infrastructure](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-addressing-ai-ml-network-challenges.html), [Networking Blueprint for AI/ML Applications](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-data-center-networking-blueprint-for-ai-ml-applications.html); Intersight: [Data Collection](https://intersight.com/help/saas/monitoring/monitoring_data_collection), [Device Requirements](https://intersight.com/help/saas/monitoring/monitoring_supported_metrics/supported_devices_monitoring), [Metrics Catalog](https://intersight.com/help/saas/monitoring/monitoring_supported_metrics/monitoring_supported_metric), [Metrics Explorer](https://intersight.com/help/saas/monitoring/monitoring_metrics_explorer); Splunk: [Cisco AI PODs](https://help.splunk.com/en/splunk-observability-cloud/observability-for-ai/splunk-ai-infrastructure-monitoring/set-up-data-integrations/cisco-ai-pods).
