Troubleshooting questions give a symptom and a few observations (a tunnel status, a BGP state, a log message, a metric) and ask for the next step or the fix. This chapter follows the layers in order: take backends out of service cleanly behind an Application Load Balancer, then diagnose Cloud VPN (IKE, traffic selectors, routes), Cloud Interconnect (light, LACP, VLAN, MTU), Cloud Router BGP sessions, and finally use VPC Flow Logs, firewall logs and Packet Mirroring to see what the packets actually do.

<!-- section: lb-draining | objectives: 5.2.1 -->
## Draining and redirecting traffic with Application Load Balancers

| Tool | Effect | Use when |
| --- | --- | --- |
| **Connection draining** (`--connection-draining-timeout`, 0–3600 s) | When a VM or endpoint leaves a backend, no new requests go to it; in-flight requests get the timeout to finish | Scale-in, rolling updates, removing an instance |
| **Capacity scaler** on a backend (`--capacity-scaler=0`) | The backend receives no new traffic but stays attached | Take a whole instance group or zone out of service temporarily |
| **Weighted backend services** in the URL map | Split traffic by percentage between backend services | Canary or blue/green migration |
| **Failover / outlier detection, health checks** | Unhealthy backends stop receiving traffic | Automatic redirection |

Connection draining is triggered by removing a VM or endpoint from a group, MIG `resize`, `deleteInstances`, `recreateInstances`, `abandonInstances`, autoscaler scale-in and MIG updates. Removing a **backend group** from a backend service doesn't trigger it. Termination can take up to 60 seconds beyond the timeout; when several backend services share a group, the largest timeout applies. It works for instance groups and zonal or hybrid NEGs.

```bash
gcloud compute backend-services update web-bes --global \
  --connection-draining-timeout=300
# Take one zone's instance group out of service without removing it
gcloud compute backend-services update-backend web-bes --global \
  --instance-group=web-ig-b --instance-group-zone=europe-west1-b \
  --capacity-scaler=0
```

```yaml
# URL map route: 90 % to v1, 10 % to v2
defaultService: projects/web-prj/global/backendServices/web-v1
hostRules:
- hosts: ['shop.example.com']
  pathMatcher: shop
pathMatchers:
- name: shop
  defaultRouteAction:
    weightedBackendServices:
    - backendService: projects/web-prj/global/backendServices/web-v1
      weight: 90
    - backendService: projects/web-prj/global/backendServices/web-v2
      weight: 10
```

Behavior by load balancer type:

| Load balancer | During the drain timeout | After |
| --- | --- | --- |
| Application Load Balancers | Existing requests complete | All traffic to the backend stops |
| Proxy Network Load Balancers | Existing TCP connections continue | Connections stay until closed or idle timeout |
| Passthrough Network Load Balancers | Packets of existing connections still reach the VM | Connection tracking entry removed; later packets may go elsewhere and get a TCP reset |

> **Exam trap.** Users get errors during a rolling update although draining is set to 300 seconds: clients reuse pooled connections, so new requests on old connections can still reach a draining VM until it's deleted. Drain longer than the client's idle connection lifetime, or close keepalive connections from the backend.

<!-- section: vpn-troubleshooting | objectives: 5.2.2 -->
## Managing and troubleshooting VPNs

Start with the **tunnel status** and the gateway logs (`resource.type="vpn_gateway"`).

| Status | Meaning |
| --- | --- |
| `ESTABLISHED` | IKE and IPsec are up |
| `WAITING_FOR_FULL_CONFIG` / `FIRST_HANDSHAKE` | Configuration incomplete or handshake in progress |
| `NO_INCOMING_PACKETS` | No packets from the peer (wrong peer IP, peer down, UDP 500 and 4500 blocked) |
| `AUTHORIZATION_ERROR` | Handshake failed (pre-shared key) |
| `NEGOTIATION_FAILURE` | Configuration rejected |
| `STOPPED` | Tunnel inactive, for example forwarding rules deleted (Classic VPN) |

| Symptom or log | Cause | Fix |
| --- | --- | --- |
| `no-proposal-chosen` | No common cipher (IKEv1 needs an exact match, IKEv2 one common cipher) | Configure supported IKE ciphers on the peer |
| `establishing IKE_SA failed, peer not responding` | Peer unreachable or wrong peer IP | Check peer address, UDP 500 and 4500 through NAT and firewalls |
| Authentication failure | Pre-shared key or IKE version mismatch | Same key and IKE version on both sides |
| Tunnel drops for a few seconds after `Received SA_DELETE` | Peer deletes the old SA before rekeying | Fix Phase 2 lifetime and Diffie-Hellman group on the peer |
| Peer behind NAT | Only one-to-one NAT supported | NAT-T: forward UDP 500 and 4500 to the peer |
| Some VMs work, others don't (Classic VPN) | Traffic selectors exclude their ranges (`traffic selectors narrowed` logs) | Recreate the tunnel with matching selectors (tunnels can't be edited) |
| HA VPN can't reach a destination | The peer doesn't advertise that range over BGP | Advertise the prefix on the peer |
| Large transfers stall, small packets pass | MTU: payload larger than the tunnel allows (Cloud VPN already clamps TCP MSS, so UDP and DF traffic are the usual victims) | Peer gateway MTU 1,460 (1,440 over Cloud Interconnect) and **prefragmentation** on the peer (fragment before encryption) |
| Pings fail | ICMP not allowed, or pinging the gateway's external IP | Allow ICMP, ping internal addresses from a host |
| HA VPN to a Classic VPN gateway fails | Unsupported pairing | HA VPN to HA VPN, external peer or VM |

```bash
gcloud compute vpn-tunnels describe tun0 --region=europe-west1 \
  --format="value(status,detailedStatus)"
gcloud compute routers get-status cr-euw1 --region=europe-west1
```

Management tasks: an HA VPN tunnel's peer, shared secret or IKE version can't be edited (delete and recreate the tunnel, one at a time so the other keeps traffic); for 99.99 %, both interfaces have tunnels and BGP sessions up; capacity is added by adding tunnels (ECMP), not by resizing them.

> **Exam trap.** A tunnel showing `ESTABLISHED` with no traffic is a routing or firewall problem, not an IPsec problem: check the BGP session on the tunnel, the learned routes, the advertised ranges and VPC firewall rules.

<!-- section: interconnect-troubleshooting | objectives: 5.2.3 -->
## Managing and troubleshooting Cloud Interconnect

Work bottom-up: light, LACP, VLAN and IP, BGP, routes, MTU.

| Layer | Symptom | Causes | Fix |
| --- | --- | --- | --- |
| Physical | "No light detected" | Cross-connect not as on the latest **LOA-CFA**, reversed polarity, port shut down, dirty optics | Check with the colocation provider, roll the fiber, loopback tests, clean or swap optics; compare `receivingOpticalPower` |
| LACP | Members `DETACHED`, `Waiting`, `Suspended` | Passive LACP, slow timers, ports not in one LAG | LACP **active**, fast timers, one LAG (even for one link); check `lacpStatus` |
| VLAN and IP | Can't ping the Cloud Router address | Wrong VLAN ID or IP; a `/30` configured instead of the `/29` | Use `cloudRouterIpAddress` and `customerRouterIpAddress`, correct VLAN |
| BGP | Session down | Wrong neighbor IP, ASN mismatch, multihop missing | Peer with `cloudRouterIpAddress`; ASN `16550` for layer 2 Partner; enable multihop |
| Partner | "Provider status not available" | Pairing key from a wrong attachment type or edge availability domain | Use the key of a `PARTNER` attachment in the matching domain |
| Routes | Subnets of other regions missing on-premises | Regional dynamic routing, missing custom advertisement, quota | Global routing, custom ranges, check quota metrics |
| MTU | Large packets fail, low throughput | MTU differs between router, VPC and attachment | Same MTU end to end; encrypted attachments use 1,440 |
| Throughput | Drops with reason `BANDWIDTH_THROTTLE` | Bursts above the attachment capacity; occasional throttling is normal (TCP retransmits) | If frequent, add attachments or increase capacity; applications should retry with exponential backoff and jitter |

```bash
gcloud compute interconnects get-diagnostics dc-ic-1
gcloud compute interconnects attachments describe fra-att-z1 \
  --region=europe-west3
```

Maintenance and changes:

- Google announces planned maintenance on one edge availability domain at a time: with redundant connections in both domains traffic moves to the other; with BFD it moves in seconds.
- Before maintenance on your side, drain the link: raise MED and advertised priority on its sessions (or disable the BGP session) so traffic moves first. With layer 3 Partner Interconnect, MED doesn't cross the provider and advertised priorities can't be set: disable the session or ask the provider.
- Changing an attachment's MTU or capacity can briefly interrupt traffic; do it on one attachment of the pair at a time.

> **Exam trap.** "Only the `europe-west1` subnets are reachable from the data center over a new Interconnect in `europe-west1`" is not a physical problem: the network is in regional dynamic routing mode.

<!-- section: bgp-troubleshooting | objectives: 5.2.4 -->
## Troubleshooting Cloud Router BGP peering

```bash
gcloud compute routers get-status cr-euw1 --region=europe-west1 \
  --format="yaml(result.bgpPeerStatus,result.bestRoutes)"
gcloud compute routers describe cr-euw1 --region=europe-west1
```

`get-status` shows each peer's state, uptime, number of learned routes and advertised routes, and the best routes programmed in the VPC network. Router logs (`resource.type="gce_router"`) show peering up and down with the reason.

| Symptom | Cause | Fix |
| --- | --- | --- |
| Session never establishes; VPN tunnel not `ESTABLISHED` | The underlay is down | Fix the tunnel or attachment first |
| "Local ASN conflicts with peer ASN" | Same ASN on both sides | Change the Cloud Router or peer ASN |
| Session down, `ip`/`peerIpAddress` don't match the peer | Link-local addresses swapped or wrong | Match `bgpPeers.ipAddress` and `peerIpAddress` with the peer config |
| Session down after MD5 enabled on one side | Key missing or different | Same MD5 key both sides |
| `CEASE/MAX_PREFIXES_REACHED` | Peer advertised more than 5,000 prefixes; session closed until reset | Reduce prefixes, then disable and re-enable the BGP peer |
| Resets every few weeks, about a minute each | Cloud Router task migration (`Router task activated`) | Graceful restart on the peer, hold timer at least 60 s |
| Session flaps | Unstable underlay, aggressive timers, BFD too sensitive | Check link and metrics, BFD timeout at least 5 s, identical BFD settings |
| Session up, learned routes not in the VPC | Overlap with subnet routes, learned-route quota exceeded (`route_quota_events`), regional routing for other regions | Summarize, check quota metrics, global routing |
| Session up, on-premises misses prefixes | Advertisement mode, custom ranges on the wrong level | Fix router or session advertisement |
| Traffic uses the backup path | MED, advertised priority, AS path in legacy mode | Adjust priorities; standard best path selection for AS path |

```bash
# Reset a session closed for too many prefixes
gcloud compute routers update-bgp-peer cr-euw1 --region=europe-west1 \
  --peer-name=dc1-tun0 --enabled=false
gcloud compute routers update-bgp-peer cr-euw1 --region=europe-west1 \
  --peer-name=dc1-tun0 --enabled=true
```

> **Exam trap.** BGP resets that come from Google Cloud during Cloud Router maintenance don't usually drop traffic: the tunnel or attachment carries the data path and graceful restart keeps routes. Opening a support case or replacing the attachment is not the answer.

<!-- section: flow-firewall-mirroring | objectives: 5.2.5 -->
## Troubleshooting with VPC Flow Logs, firewall logs and Packet Mirroring

| Tool | Shows | Doesn't show |
| --- | --- | --- |
| **VPC Flow Logs** | Sampled flows (5-tuple, bytes, packets, RTT for TCP, annotations), denied egress (sampled before egress firewall evaluation), separate dropped-traffic records | Payload, every packet, denied ingress |
| **Firewall Rules Logging** | Each connection matched by a logged rule, with the rule name and action, for TCP and UDP | Traffic of rules without logging, implied rules |
| **Packet Mirroring** | Full packets (headers and payload) cloned to collectors | Nothing itself: analysis is done by the collector tools |

```text
# Logs Explorer: connections denied by a logged firewall rule to port 5432
resource.type="gce_subnetwork"
log_id("compute.googleapis.com/firewall")
jsonPayload.disposition="DENIED"
jsonPayload.connection.dest_port=5432
```

**Packet Mirroring** setup and constraints:

| Item | Detail |
| --- | --- |
| Mirrored sources | Subnets, network tags or individual instances, in one region and one VPC network |
| Collector | An internal passthrough Network Load Balancer created with `--is-mirroring-collector`, backends running IDS or capture tools |
| Filters | CIDR ranges, protocols, direction (ingress, egress, both) |
| Placement | Collector in the same region; same VPC or a peered VPC |
| Cost and capacity | Mirrored traffic counts against the source VM's egress bandwidth |

```bash
gcloud compute forwarding-rules create ids-collector --region=europe-west1 \
  --load-balancing-scheme=INTERNAL --network=prod-vpc --subnet=ids-subnet \
  --backend-service=ids-bes --ip-protocol=TCP --ports=ALL \
  --is-mirroring-collector
gcloud compute packet-mirrorings create pm-db --region=europe-west1 \
  --network=prod-vpc --collector-ilb=ids-collector \
  --mirrored-tags=db --filter-cidr-ranges=10.0.0.0/8 \
  --filter-protocols=tcp --filter-direction=both
```

| Question | Tool |
| --- | --- |
| Which rule blocked traffic from the app tier to the database? | Firewall Rules Logging (or Connectivity Tests for a configuration-only answer) |
| Is any traffic leaving a VM toward an unknown external address? | VPC Flow Logs with metadata annotations |
| Does the application send malformed TLS handshakes? | Packet Mirroring to a capture collector |
| Traffic volume between two subnets over a week | Flow logs (Flow Analyzer) |
| A security team needs an IDS with full payloads | Packet Mirroring, or Cloud IDS based on it |

> **Exam trap.** No firewall log entry for blocked traffic doesn't mean the firewall isn't blocking: the implied deny ingress rule isn't logged. Add an explicit logged deny rule, or run a Connectivity Test.

<!-- section: key-points -->
## Key points

- Connection draining 0–3600 s per backend service; capacity scaler 0 drains a backend; weighted backend services move traffic gradually.
- VPN: read status and `vpn_gateway` logs; ciphers, PSK, IKE version, NAT-T ports, traffic selectors, advertised prefixes, MTU.
- Interconnect: light and LOA-CFA, LACP active and fast, `/29` link-local, multihop, `16550` for layer 2 Partner, MTU, `BANDWIDTH_THROTTLE`.
- BGP: `get-status`, router logs, ASN conflict, MD5, 5,000-prefix limit then manual reset, graceful restart, route quota.
- Flow logs are sampled and include denied egress; firewall logs need a logged rule; Packet Mirroring sends full packets to an internal passthrough NLB collector.
