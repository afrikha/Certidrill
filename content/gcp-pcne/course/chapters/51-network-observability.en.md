Every networking product writes to Cloud Logging and Cloud Monitoring, but not every log is on by default, and the exam expects you to know which switch to flip and where to look: a firewall rule's logging flag, a subnet's flow log configuration, a Cloud NAT log filter, a DNS server policy, a Cloud Router event, a VPC Service Controls audit log. On the metrics side, questions name a symptom (dropped NAT packets, a saturated VPN tunnel, a BGP session down, backend latency) and ask which metric or alert detects it.

<!-- section: network-logging | objectives: 5.1.1 -->
## Enabling and reviewing logs for networking components

| Component | Enabled how | Where to look |
| --- | --- | --- |
| **Cloud VPN** | Gateway logs are written to Cloud Logging | Resource type `vpn_gateway`: IKE phases, `CHILD_SA` events, `no-proposal-chosen`, peer not responding |
| **Cloud Router** | Written automatically | `router_events` log on `gce_router`: BGP peering up or down (with reason, such as `HOLD_TIMER_EXPIRED`), task activation (maintenance), BFD events; `route_quota_events` on `gce_network_region` (WARNING at 75 %, ERROR at 100 % of the learned-route quota) |
| **VPC Service Controls** | Cloud Audit Logs record denied requests; dry-run perimeters log what would be denied | Audit logs with a VPC Service Controls violation reason and the perimeter name; the troubleshooting page decodes the unique ID returned to the caller |
| **Cloud NGFW** | **Firewall Rules Logging** per rule (VPC firewall rules and firewall policy rules), off by default; records **TCP and UDP** connections only | `compute.googleapis.com/firewall` log: rule name, action, connection, VM and VPC metadata |
| **Firewall Insights** | Network Intelligence Center; usage insights rely on Firewall Rules Logging data | Shadowed rules, overly permissive rules, rules with no hits |
| **VPC Flow Logs** | Per subnet, VPC network, VLAN attachment, VPN tunnel or organization | Sampled 5-tuple flows with byte and packet counts and annotations |
| **Cloud DNS** | Private zones: DNS server policy with logging; public zones: per-zone query logging | Query name, type, response code, source VM |
| **Cloud NAT** | Per gateway: translations and errors, translations only, errors only, or none | Connection creation and drops for lack of ports |
| **Network Connectivity Center** | Admin Activity audit logs for hubs and spokes; route events through each hybrid spoke's Cloud Router logs | Who changed a spoke; when BGP for a spoke went down |

```bash
# Firewall Rules Logging on an existing VPC firewall rule
gcloud compute firewall-rules update allow-web --enable-logging \
  --logging-metadata=exclude-all
# Firewall policy rule logging
gcloud compute network-firewall-policies rules update 1000 \
  --firewall-policy=prod-policy --global-firewall-policy --enable-logging
# Cloud NAT errors only
gcloud compute routers nats update nat-euw1 --router=cr-nat \
  --region=europe-west1 --enable-logging --log-filter=ERRORS_ONLY
# Cloud DNS logging for private zones of a network
gcloud dns policies create log-policy --networks=prod-vpc \
  --enable-logging --description="Query logging"
```

**VPC Flow Logs** facts that decide answers:

| Property | Value |
| --- | --- |
| Protocols | TCP, UDP, ICMP, ESP, GRE (and RDMA), both directions |
| Aggregation interval | 5 seconds by default; 30 s, 1, 5, 10 or 15 minutes |
| Secondary sampling | 50 % by default with the Compute Engine API (subnet flag), 100 % with Network Management API flow log configurations; primary sampling is dynamic, not configurable |
| Metadata | Annotations on by default (VM names, regions, external geography); can be excluded or limited to fields |
| Filters | Log only flows matching an expression (one VM, one destination) |
| Performance | No added latency or performance penalty |
| Retention and cost | 30 days in Cloud Logging by default; billed to the project of the reporting resource |
| Shared VPC | Logs land in the **host project** |
| Not covered | Legacy networks; subnets with the `INTERNAL_HTTPS_LOAD_BALANCER` purpose; Pod-to-Pod traffic on the same GKE node without intranode visibility |

```bash
gcloud compute networks subnets update app-euw1 --region=europe-west1 \
  --enable-flow-logs --logging-aggregation-interval=interval-30-sec \
  --logging-flow-sampling=0.25 --logging-metadata=include-all
```

| Requirement | Choice |
| --- | --- |
| Know which firewall rule blocked a connection | Firewall Rules Logging on the deny rule (an explicit low-priority deny rule if the implied rule is blocking) |
| Reduce flow log cost while keeping trend analysis | Larger aggregation interval, lower sampling, filter, exclude metadata |
| Capture flows through an Interconnect attachment | Flow log configuration on the VLAN attachment |
| Payload inspection | Not flow logs: Packet Mirroring |
| Find which VM resolves a malicious domain | Cloud DNS logging on a server policy for the VPC |
| Find why a project call to BigQuery is denied | VPC Service Controls audit log entry (violation reason) |

**Load balancer and Cloud Armor logs.** Application Load Balancers write one request log entry per sampled request when logging is enabled on the backend service, with a sample rate from 0 to 1. Cloud Armor decisions appear in the same entries (the enforced security policy, the matched rule and its action, including rules in preview mode), so there is no separate Cloud Armor log to enable.

```bash
gcloud compute backend-services update web-bes --global \
  --enable-logging --logging-sample-rate=0.5
```

| Field in the request log | Answers |
| --- | --- |
| `httpRequest.status` | Status code the client received |
| `jsonPayload.statusDetails` | Why: response sent by the backend, failure to connect to the backend, backend timeout, request denied by a security policy |
| `jsonPayload.enforcedSecurityPolicy` | Which Cloud Armor policy and rule matched, the action and whether it was in preview |
| `jsonPayload.cacheId`, `httpRequest.cacheHit` | Cloud CDN cache behavior |

**VPC Service Controls.** Enforce a new or changed perimeter in **dry-run mode** first: requests that would be denied are logged with the violation reason but still succeed. When the logs show only expected violations, enforce the configuration. A denied caller receives an error with a unique identifier; search the audit logs for it to find the perimeter, the service, the method and the identity.

| Requirement | Choice |
| --- | --- |
| A 502 appears for some users; was it the backend or the load balancer? | `statusDetails` in the load balancer request log |
| Validate a new WAF rule without blocking anyone | Preview mode, then read the matched preview rule in request logs |
| Measure the impact of a perimeter before blocking | Dry-run perimeter and its violation logs |

> **Exam trap.** The implied deny ingress and allow egress rules can't be logged. To log denied traffic, create an explicit deny rule with logging at a priority just above the implied rules (for example 65534).

> **Exam tip.** In Shared VPC, flow logs and firewall logs of service project VMs are in the **host project**: grant log access there, not only in the service project.

<!-- section: network-metrics | objectives: 5.1.2 -->
## Monitoring networking metrics

| Component | Key metrics (Cloud Monitoring) | Watch for |
| --- | --- | --- |
| **Cloud VPN** | `vpn.googleapis.com/tunnel_established`, `network/sent_bytes_count`, `network/received_bytes_count`, `network/dropped_sent_packets_count`, `network/dropped_received_packets_count`, `gateway/connections` | Tunnel down, drops, tunnel near its throughput limit |
| **Cloud Interconnect and VLAN attachments** | Link operational status, light levels (receive and transmit power), capacity and utilization of connections and attachments, attachment drops with a `BANDWIDTH_THROTTLE` reason | Degraded optics, saturated attachments |
| **Cloud Router** | `router.googleapis.com/bgp/session_up`, `bgp_sessions_up_count`, `bgp_sessions_down_count`, `bgp/received_routes_count`, `best_received_routes_count`, `sent_routes_count`, `bfd/session_up`, `router_up`; the `dynamic_routes/learned_routes/*` quota metrics are Beta | Session down, missing routes, quota drops |
| **Load balancers** | Request count, total latency, backend latency, response code class per backend service and URL map | 5xx spikes, slow backends |
| **Google Cloud Armor** | Request counts per security policy and rule, allowed versus blocked (and preview) | Attack spikes, false positives in preview mode |
| **Cloud NAT** | `router.googleapis.com/nat/allocated_ports`, `nat/port_usage`, `nat/open_connections`, `nat/dropped_sent_packets_count` (reason `OUT_OF_RESOURCES` or `ENDPOINT_INDEPENDENCE_CONFLICT`), `nat/nat_allocation_failed` | Port or IP exhaustion |

Sampling: VPN and Cloud NAT metrics are sampled every 60 seconds; VPN data can appear 60 to 180 seconds later. Cloud NAT VM-level metrics use the `compute.googleapis.com/nat/` prefix.

Recommended Cloud VPN alerts from the documentation: tunnel throughput above 50 % of 3 Gbps (`187,500,000` bytes per second, sent plus received) and packet rate above 125,000 packets per second (50 % of 250,000), so that the surviving tunnel of an active/active pair can absorb a failover.

```text
# PromQL alert condition (Cloud Monitoring): VPN tunnel above 50 % of 3 Gbps
sum by (tunnel_name) (
  rate(vpn_googleapis_com:network_sent_bytes_count{monitored_resource="vpn_gateway"}[5m])
  + rate(vpn_googleapis_com:network_received_bytes_count{monitored_resource="vpn_gateway"}[5m])
) > 187500000
```

| Symptom or goal | Metric |
| --- | --- |
| Some VMs can't open new outbound connections through Cloud NAT | `nat/dropped_sent_packets_count` with `OUT_OF_RESOURCES`, `nat/nat_allocation_failed`; then add NAT IPs or ports, or dynamic port allocation |
| Detect a BGP session down within minutes | Alert on `bgp/session_up` equal to 0 |
| Learn that on-premises routes are dropped for quota | `route_quota_events` logs (GA; the ERROR entry lists each dropped prefix in `jsonPayload.affectedResource.routes`); the learned-route quota metrics are Beta |
| Plan an Interconnect capacity upgrade | Attachment and connection utilization trends |
| Detect a dirty fiber before the link fails | Interconnect light level metrics |
| Prove that a new WAF rule blocks legitimate users | Cloud Armor blocked counts in preview mode before enforcement |
| Users report slow pages, backends look fine | Load balancer total latency versus backend latency (the gap is client and network side) |

> **Exam trap.** VPN tunnel limits are per tunnel. Two active/active tunnels at 70 % each look healthy, but a failover sends 140 % to the survivor. Alert at 50 % per tunnel.

<!-- section: key-points -->
## Key points

- Firewall Rules Logging is per rule, off by default, TCP and UDP only; implied rules can't be logged.
- VPC Flow Logs: subnet, network, VLAN attachment, VPN tunnel or organization; 5-second default aggregation; 50 % default sampling with the Compute Engine API; no performance penalty; host project in Shared VPC.
- Cloud Router logs: `router_events` (BGP, BFD, task activation) and `route_quota_events`.
- Cloud NAT logging: translations and errors, translations only, errors only.
- Cloud DNS query logging: server policy for private zones, per zone for public zones.
- Metrics: `tunnel_established`, `bgp/session_up`, `nat/dropped_sent_packets_count` (`OUT_OF_RESOURCES`), Interconnect light levels and utilization, load balancer latency split, Cloud Armor blocked counts.
- Alert VPN tunnels at 50 % of 3 Gbps and 250,000 pps.
