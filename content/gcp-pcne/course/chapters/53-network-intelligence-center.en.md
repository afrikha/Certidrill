Network Intelligence Center is the set of observability and troubleshooting tools that the exam expects you to pick by symptom: a topology graph with traffic metrics, configuration-based and live reachability tests, Google-wide and project-scoped packet loss and latency, analysis of firewall rule usage, automatic detection of misconfigurations, and interactive analysis of VPC Flow Logs. This chapter covers what each tool shows, where its data comes from, what it needs to be enabled, and the classic "which tool first" decisions.

<!-- section: tool-selection | objectives: 5.3.1, 5.3.2, 5.3.3, 5.3.4, 5.3.5, 5.3.6 -->
## Choosing the right tool

| Symptom or question | Tool |
| --- | --- |
| Which instance groups send the most egress, and where does traffic between regions go? | **Network Topology** |
| Can VM A reach 10.20.0.5 on TCP 5432, and which route or firewall rule blocks it? | **Connectivity Tests** |
| Is the latency spike in `europe-west1` my application or Google's network? | **Performance Dashboard** (Google Cloud performance view) |
| Which firewall rules are never hit or shadowed by others? | **Firewall Insights** |
| Are there routes with invalid next hops, subnets running out of addresses, or health checks blocked? | **Network Analyzer** |
| Which 5-tuples consume the most bandwidth between two subnets in the last week? | **Flow Analyzer** on VPC Flow Logs |

The tools answer different questions with different data:

| Tool | Data source | Setup needed |
| --- | --- | --- |
| Network Topology | Google infrastructure telemetry and configuration | None, no agent |
| Connectivity Tests | Configuration (simulation) plus optional live probes | Network Management API |
| Performance Dashboard | Google-measured packet loss and latency | VMs in the zones you view (project view) |
| Firewall Insights | Firewall rule configuration plus Firewall Rules Logging hit counts | Logging on the rules for usage insights |
| Network Analyzer | Configuration analysis | Runs automatically |
| Flow Analyzer | VPC Flow Logs in a log bucket with Observability Analytics | VPC Flow Logs enabled |

> **Exam tip.** "Diagnose" a specific path between two endpoints is Connectivity Tests. "Find misconfigurations across the project without naming a path" is Network Analyzer. "Measure" traffic volumes is Network Topology or Flow Analyzer.

<!-- section: network-topology | objectives: 5.3.1 -->
## Network Topology

Network Topology draws the deployment as a graph and overlays traffic metrics. It needs **no additional configuration or agent**.

- **Infrastructure view**: VPC networks, hybrid connectivity to on-premises (Cloud Interconnect, VLAN attachments, Cloud VPN gateways and tunnels, router appliances), load balancers, Cloud NAT gateways, VPC Network Peering, Google-managed services, and external clients aggregated by country.
- **GKE Enterprise view** (GKE Enterprise projects only): clusters, namespaces, workloads and Pods.
- **Hierarchy**: VM instances are aggregated into instance groups, zones, subnets, networks and regions; you expand a node to drill down.
- **Metrics**: average hourly throughput, average hourly packet loss (within Google Cloud regions and zones) and median hourly latency (RTT) on many connections.
- **History**: six weeks of hourly snapshots; you select a past hour, and charts range from one hour to six weeks. The present view shows the previous hour.
- **Insights**: top egress instances and instance groups; traffic filters for all egress, cross-zonal, egress to internet, or hybrid egress.
- **Scope**: only the first interface (`nic0`) of a VM is visualized; cross-project traffic (Shared VPC, peering) needs a Cloud Monitoring metrics scope that includes the other projects.

| Requirement | Use |
| --- | --- |
| Find which workloads generate cross-zone egress charges | Network Topology, cross-zonal egress filter |
| See the traffic of a Shared VPC host and its service projects together | Network Topology with a metrics scope covering the projects |
| Check what traffic crossed the Interconnect last Tuesday at 14:00 | Network Topology, select that hour's snapshot |

> **Exam trap.** Network Topology shows throughput between entities, not individual flows or ports. A question that needs source and destination ports, or per-flow drill-down, points to Flow Analyzer.

<!-- section: connectivity-tests | objectives: 5.3.2 -->
## Connectivity Tests

Connectivity Tests checks reachability between a source and a destination for a protocol and port, and returns the **trace**: each step (firewall rule, route, VPN tunnel, load balancer, NAT) and the step where the packet is dropped.

```bash
gcloud network-management connectivity-tests create app-to-db \
  --source-instance=projects/app-prj/zones/europe-west1-b/instances/app-1 \
  --destination-ip-address=10.20.0.5 --destination-port=5432 \
  --protocol=TCP --destination-network=projects/net-prj/global/networks/prod-vpc
gcloud network-management connectivity-tests rerun app-to-db
gcloud network-management connectivity-tests describe app-to-db
```

Two analyses:

| | Configuration analysis | Live data plane analysis |
| --- | --- | --- |
| Method | Simulates forwarding from configuration (routes, firewall rules, VPN tunnel status, Cloud Router dynamic routes) | Sends real TCP or UDP probes |
| Output | Trace with the blocking rule or missing route; overall result (for example reachable, unreachable, ambiguous, undetermined) | Probes sent and delivered, reachable (95 % or more delivered), partially reachable, unreachable; median and 95th percentile one-way latency |
| Coverage | VMs, GKE control planes and Pods, Cloud SQL, load balancers (destination), PSC endpoints, Memorystore, internal and external IPs, on-premises IPs reached over VPN, Interconnect or router appliance | Supported scenarios only (for example running VMs, Cloud SQL internal IPs, GKE control planes, PSC published services); not for Google API addresses; up to the VLAN attachment for Interconnect destinations |

Typical findings and their fix:

| Trace result | Fix |
| --- | --- |
| Dropped by implied deny ingress rule | Add an ingress allow rule for the source range and port |
| Dropped by an egress deny in a hierarchical policy | Ask the policy owner; project rules can't override it |
| No route to destination (on-premises prefix) | Check Cloud Router learned routes, dynamic routing mode, custom route import over peering |
| Destination unreachable through the peered network's peered network | Peering is non-transitive: use NCC or VPN |
| Packet "could be delivered" but the application still fails | Configuration is fine: use live data plane analysis, then look at the OS or application |

> **Exam trap.** Configuration analysis can say the packet could be delivered while real traffic fails (guest OS firewall, application not listening, appliance dropping traffic). Live data plane analysis, or logs on the destination, is the next step.

> **Exam tip.** After changing a rule, **rerun** the test to confirm the fix. Connectivity Tests needs `roles/networkmanagement.admin` to create tests and read access to the resources on the path; a missing permission on a project of the path gives an incomplete trace.

<!-- section: performance-dashboard | objectives: 5.3.3 -->
## Performance Dashboard

Performance Dashboard shows **packet loss** and **latency** measured by Google, so you can tell whether a problem comes from your application or from the underlying network.

| View | Scope | Use |
| --- | --- | --- |
| **Project performance view** | Zones where your project has VM instances; VM-to-VM and VM-to-internet traffic | "Is the network between my zones degraded right now?" |
| **Google Cloud performance view** | Zone-to-zone across Google Cloud, including zones where you have no deployment; up to 50 zone pairs, one-hour default window | "Is there a Google-wide issue between `us-east1` and `europe-west1`?" or choosing a region before deploying |
| **Internet performance** | Latency between Google Cloud and internet locations by city, region or country (when there is enough traffic) | "Which region gives the lowest latency to users in Brazil?" |

- Metrics at region and zone level: averages for packet loss, medians for latency, region pairs and zone pairs; up to five regions selected.
- Current data plus **six weeks** of history; metrics are exported to Cloud Monitoring, where you can alert (for example packet loss above 5 % for 5 minutes on any region pair).
- Permission: `monitoring.timeSeries.list` (Monitoring Viewer).

| Symptom | Reading |
| --- | --- |
| Project view shows loss between two zones, Google Cloud view shows the same | Google network issue: open a case, consider failover |
| Project view is clean, application latency is high | Application or VM issue, not the network |
| Project view shows nothing for a zone | You have no VMs there: use the Google Cloud performance view |

> **Exam trap.** Higher loss or latency on the dashboard is not an SLA breach by itself, and the dashboard is not a performance target. It is a diagnostic aid.

<!-- section: firewall-insights | objectives: 5.3.4 -->
## Firewall Insights

Firewall Insights analyzes firewall rules (VPC firewall rules and firewall policy rules) and produces insights through Recommender:

| Insight | Meaning | Action |
| --- | --- | --- |
| **Shadowed rules** | A rule whose attributes are covered by rules of higher or equal priority, so it never decides | Delete it or fix priorities |
| **Allow rules with no hits** | No traffic matched during the observation period | Candidate for removal |
| **Allow rules with unused attributes** | Some IP ranges, ports or tags of the rule never matched | Narrow the rule |
| **Overly permissive IP ranges or ports** | Adaptive analysis finds that a smaller range would do | Tighten to least privilege |
| **Deny rules with no hits** | Deny rules that never matched during the observation period | Review, then remove dead rules |

- Shadowed-rule analysis comes from configuration. **Hit counts and usage insights need Firewall Rules Logging** on the rules: without logging, no usage data.
- The **observation period** of usage insights is configurable.
- Metrics (hit counts, last hit time) are produced only for traffic that Firewall Rules Logging records, that is TCP and UDP.

| Requirement | Use |
| --- | --- |
| Remove dead rules before an audit | Allow rules with no hits (logging enabled for the observation period) |
| Least privilege on a broad `0.0.0.0/0` rule | Overly permissive rule insights |
| A new rule seems to have no effect | Shadowed rule insight, or Connectivity Tests to see which rule matches |

> **Exam trap.** "Firewall Insights shows no hit data" usually means Firewall Rules Logging isn't enabled on the rules. Turning on VPC Flow Logs doesn't feed Firewall Insights.

<!-- section: network-analyzer | objectives: 5.3.5 -->
## Network Analyzer

Network Analyzer runs **automatically and continuously**: analyses start about ten minutes after a relevant configuration change and at least once a day. It detects failures and suboptimal configurations from configuration data and correlates failures with recent changes.

| Insight group | Examples |
| --- | --- |
| VPC network | Routes with an invalid next hop, IP address utilization of subnets, unused IP addresses |
| Network services | Cloud NAT and load balancer insights |
| Kubernetes Engine | GKE IP address utilization, node connectivity and other GKE networking insights |
| Hybrid connectivity | Shadowed dynamic routes |
| Managed services | Issues of managed services connected to the VPC |

Priority levels: **critical** (large scope, service impacting), **high** (service impacting, smaller scope), **medium**, and **low** (warnings about predicted failures such as utilization, or optimization suggestions).

| Requirement | Use |
| --- | --- |
| Be warned before a subnet or Pod range runs out of addresses | Network Analyzer utilization insights (low priority warnings) |
| A static route points to a deleted VM | Network Analyzer "invalid next hop" |
| An on-premises route is hidden by a more specific subnet route | Network Analyzer shadowed route insights |

> **Exam tip.** Network Analyzer needs no source and destination: it scans the configuration. If the question names a failed path, Connectivity Tests gives the step-by-step trace.

<!-- section: flow-analyzer | objectives: 5.3.6 -->
## Flow Analyzer and VPC Flow Logs

**VPC Flow Logs** records sampled flows of VMs, Cloud Run and App Engine resources, VLAN attachments and Cloud VPN tunnels. It can be configured at the organization, VPC network, subnet, VLAN attachment or VPN tunnel level (the Network Management API is recommended).

| Setting | Values |
| --- | --- |
| Aggregation interval | 5 s (default), 30 s, 1 min, 5 min, 10 min, 15 min |
| Primary sampling | Dynamic, depends on host load, not configurable |
| Secondary sampling rate | 0.0 to 1.0; default 50 % with the Compute Engine API (subnet setting), 100 % with Network Management API configurations |
| Metadata annotations | On by default (instance names, GKE details, geographic data); remove to save storage |
| Filter | Expression that limits which flows are logged |

```bash
gcloud compute networks subnets update app-euw1 --region=europe-west1 \
  --enable-flow-logs --logging-aggregation-interval=interval-30-sec \
  --logging-flow-sampling=0.25 --logging-metadata=exclude-all
```

Behavior to remember: totals are estimates from sampled packets; ingress packets denied by firewall rules are not sampled (egress is sampled before egress rules); proxy-only subnets and legacy networks are not supported; Pod-to-Pod traffic on the same node needs intranode visibility; logs are kept 30 days in Cloud Logging by default; the reporting resource's project pays.

**Flow Analyzer** queries VPC Flow Logs stored in a log bucket with **Observability Analytics** (built on BigQuery), without writing SQL:

- Filters on source, destination, client, server and flow fields, or SQL filters with IP functions.
- Aggregation by source/destination or client/server, top five flows and top resources, sorting by traffic, packets, drops or latency (RTT for TCP).
- Display modes: data volume, packet drops, latency; default time range one hour.

| Requirement | Choice |
| --- | --- |
| Interactive top-talker analysis by 5-tuple over the last day | Flow Analyzer |
| Lower flow log costs | Larger aggregation interval, lower secondary sampling, exclude metadata, filters |
| Long-term retention or custom reporting | Log sink to BigQuery or longer bucket retention |
| Precise byte accounting for billing | Not flow logs (sampled) |
| See which firewall rule allowed a connection | Firewall Rules Logging, not VPC Flow Logs |

> **Exam trap.** Flow Analyzer needs flow logs in a bucket with Observability Analytics enabled. If VPC Flow Logs aren't enabled on the subnet, there is nothing to analyze.

<!-- section: key-points -->
## Key points

- Path between two endpoints: Connectivity Tests (configuration trace, then live probes); rerun after a fix.
- Project-wide misconfigurations and utilization warnings without naming a path: Network Analyzer.
- Graph of throughput, hybrid links and top egress over six weeks: Network Topology, no setup.
- Google-wide versus project packet loss and latency: Performance Dashboard views.
- Shadowed, unused and overly permissive rules: Firewall Insights; usage insights need Firewall Rules Logging.
- 5-tuple traffic analysis: Flow Analyzer on VPC Flow Logs with Observability Analytics; flow logs are sampled.
