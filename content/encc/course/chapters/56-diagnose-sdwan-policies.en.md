The tunnels are up and the cloud gateway is healthy, yet one application, one branch or one direction does not work. That is the signature of a policy. A control policy, a data policy, an application-aware routing (AAR) policy and a firewall can all make the same packet disappear. This chapter goes from the symptom to the command and to the correction, for the policies of chapters 44, 45 and 46. If tunnels are down, start with chapter 55; for BGP behind the cloud router, with chapter 54.

<!-- section: method | objectives: 5.4.1, 5.4.2, 5.4.3 -->
## Method: route, path, permission

Edge1 (site 110, branch) has VPN 10 corporate and VPN 30 partners. Cloud1 (10.255.3.1) and Cloud2 (10.255.3.2) form the cloud gateway, site 301, in front of the workloads 10.100.0.0/16. Hub1 (10.255.0.10) is the data center, site 10. Every router has the colors `mpls` and `biz-internet`.

First define the scope: one application or all, one site or all, one direction or both. Then ask three questions in order:

| Question | Command | Policy that can be wrong |
|---|---|---|
| 1. Is there a route, to which router? | `show sdwan omp routes vpn 10`, `show ip route vrf 10` | Control policy (topology), VPN membership |
| 2. Which path does this packet take? | `show sdwan policy service-path` | Data policy, AAR |
| 3. Is it permitted, at each router crossed? | `show sdwan zbfw zonepair-statistics`, `show sdwan zbfw drop-statistics` | Firewall policy |

Where each policy can be seen:

| Policy | On the Controller | On the router |
|---|---|---|
| Control policy | Running configuration | Never; only its effect on the OMP routes and TLOCs |
| Data policy, AAR | Running configuration | `show sdwan policy from-vsmart` |
| Firewall, QoS map | No | Router configuration |

> **Exam trap.** `show sdwan policy from-vsmart` on Edge1 shows no control policy. Control policy never leaves the Controllers.

<!-- section: routing-symptoms | objectives: 5.4.2 -->
## Routing policies: the traffic takes the wrong way

**Symptom.** Edge1 reaches the workloads, but through the data center. Expected: Cloud1, preference 200.

```text
Edge1# show sdwan omp routes vpn 10
                                      PATH                 ATTRIBUTE
VPN  PREFIX         FROM PEER   ID    LABEL  STATUS  TYPE       TLOC IP      COLOR         ENCAP  PREFERENCE
------------------------------------------------------------------------------------------------------------
10   10.100.0.0/16  10.255.9.1  8     1003   C,I,R   installed  10.255.0.10  mpls          ipsec  -
                    10.255.9.1  9     1003   C,I,R   installed  10.255.0.10  biz-internet  ipsec  -
```

**Reading.** The prefix is present only with the TLOC of Hub1 (10.255.0.10), without a preference. The routes of the cloud gateway do not reach Edge1. Look at the source first:

| Check | If the answer is no |
|---|---|
| Does Cloud1 have the prefix in VRF 10 (`show ip route vrf 10`)? | Cloud-side problem: BGP, tag mapping (chapter 54) |
| Does Cloud1 advertise it into OMP (`show sdwan omp routes` on Cloud1, status `Red`)? | BGP isn't advertised into OMP in that VPN. Only connected, static and internal OSPF routes are [by default](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/OMP-routing-protocol-ref/omp-route-redistribution.html) |
| Does the Controller hold it? | An inbound policy on site 301 rejects it |
| Does the Controller send it to Edge1? | Outbound policy, or `send-path-limit` reached |

The status codes narrow the search:

| Status | Meaning | Next step |
|---|---|---|
| `C,I,R` | Chosen, installed, resolved | Go to question 2 |
| `R` without `C` | Usable, but another path won | Compare preferences |
| `Inv,U` | Invalid, TLOC unresolved | The TLOC was filtered, or no tunnel to it: compare `show sdwan omp tlocs` and `show sdwan bfd sessions` |
| `Rej` | Rejected | Look for the policy that rejects it |

**Other routing symptoms**

| Symptom | Likely cause | Correction |
|---|---|---|
| The branches lost **all** remote routes after a change | Policy with a few sequences and the default action reject | `default-action accept` |
| The preference has no effect | The prefix list holds 10.100.0.0/16 while the cloud router advertises longer prefixes | Match the advertised prefixes |
| No failover when Cloud1 fails, although Cloud2 advertises the prefix | A sequence **rejects** the backup path instead of giving it a lower preference | Accept it, and let the preference decide |
| The data center also changed its path | Policy applied `in` on site 301 | Apply it `out` to the branches |
| Branch-to-branch isolation vanished when the cloud topology was activated | Activating a topology deactivates the previous one | Put both sets of rules in one topology |
| Route present, no traffic, `Inv,U` | TLOCs rejected but routes kept | Reject the routes too, or point them to a hub TLOC |
| Partners have the route to the portal, no reply | Only one direction exported between the VPNs | Export the partner prefixes into VPN 10 |
| Requests through Cloud1, replies through Cloud2 | The control policy covers only the overlay direction | BGP attributes toward the cloud (AWS transit gateway: AS path, then MED) |

> **Exam tip.** A symptom at **every** site points to an inbound policy or to the source of the route. A symptom at the sites of one list points to an outbound policy.

<!-- section: path-symptoms | objectives: 5.4.3 -->
## Application policies: the packet is dropped or takes the wrong tunnel

[`service-path`](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policies/policies-configuration-guide/policy_overview_12221/monitor-policy-status-and-health-commands.html) computes the treatment of one packet from the service side and names the policy sequences.

**Symptom.** The backup to 10.100.200.20 fails since the internet circuit is down. The rest works through MPLS.

```text
Edge1# show sdwan policy service-path vpn 10 interface GigabitEthernet3 source-ip 10.10.110.20 dest-ip 10.100.200.20 protocol 6
Next Hop: Blackhole
Data Policy:
  Policy name: BRANCH-APPS
  VPN list name: CORP-VPN
  Sequence number: 20
Drop reason: Tunnels matching local color preference not found, dropping due to strict criteria
```

**Reading.** The router drops the packet itself. Sequence 20 asks for `biz-internet` with `restrict`, and no such tunnel exists.

**Correction.** If the backup may use MPLS in an outage, remove `restrict`; if not, restore the circuit.

**Symptom.** The ERP application is slow, and AAR does not seem to protect it.

```text
Edge1# show sdwan policy service-path vpn 10 interface GigabitEthernet3 source-ip 10.10.110.20 dest-ip 10.100.10.15 protocol 6
Next Hop: IPsec
  Source: 192.0.2.10 12346 Destination: 198.51.100.31 12366 Local Color: biz-internet Remote Color: biz-internet Remote System IP: 10.255.3.1
AAR Policy:
  Policy name: AAR-CLOUD
  VPN list name: CORP-VPN
  Sequence number: 10
Exceptions:
  Tunnels matching SLA not found, SLA criteria ignored
```

**Reading.** The flow matches the right sequence and goes to Cloud1, but **no** tunnel meets SLA-ERP, so the router uses an available one. With `strict`, the result would be `Blackhole`. Now compare the measurements with the class (2 %, 150 ms, 30 ms):

```text
Edge1# show sdwan app-route stats local-color mpls
app-route statistics 192.168.50.10 192.168.60.31 ipsec 12346 12366
 remote-system-ip 10.255.3.1
 local-color      mpls
 remote-color     mpls
 mean-loss        0
 mean-latency     172
 mean-jitter      4
 sla-class-index  0
```

Latency alone excludes MPLS (172 ms against 150 ms): one threshold exceeded is enough. Index 0 is only the class `__all_tunnels__`.

**Correction.** Either the MPLS service has a fault, or the threshold is unrealistic for the distance to that cloud region.

<!-- section: application-causes | objectives: 5.4.3 -->
## Application policies: other causes

| Symptom | What the commands show | Correction |
|---|---|---|
| All VPN 10 traffic dropped after a policy for one application | `from-vsmart`: data policy with `default-action drop`. At the gateway site, `service-path` on Edge1 still shows `IPsec`: look on Cloud1 | `default-action accept` |
| OSPF neighbors lost after a data policy with generic matches | The policy also applies to the router's own routing packets | Accept protocol 89 in an earlier sequence |
| The policy has no effect at one site | `from-vsmart` is empty for it | Site missing from the site list, or policy not activated |
| ERP uses `biz-internet` although `mpls` complies | `service-path` shows a data policy sequence with a local color | Remove the color from the data policy, or align both |
| Trusted SaaS fails when the local internet exit is down | Data policy with `nat use-vpn 0` alone | Add `nat fallback` |
| Traffic moves to the good tunnel after 10 minutes or more | Default AAR poll interval | Enhanced AAR, enabled on Edge1 **and** on the cloud routers |
| Uploads are correct, downloads are poor | The policies apply to the branches only | Add the cloud gateway site to the policies |

The counters confirm which sequence is used: `show sdwan policy data-policy-filter` for the sequences that have a `count` action, `show sdwan policy app-route-policy-filter` for AAR, including `default_action_count` for the flows that no sequence matched.

For traffic arriving from a tunnel, use `show sdwan policy tunnel-path`.

**Congestion.** If the path is right but voice and ERP suffer when backups run, read `show policy-map interface GigabitEthernet1` on the **sending** router:

| Observation | Meaning | Correction |
|---|---|---|
| Only the default class counts packets | Traffic is not classified | Set the forwarding class in the data policy |
| Drops in the BULK class only | Normal: the queues protect the other classes | None |
| No drop anywhere, but the application measures losses | Congestion is at the provider | Shape the interface to the delivered rate |

> **Exam trap.** With policy groups, removing a device from the group or dissociating a policy does not remove the policy from it. Check with `from-vsmart`.

<!-- section: security-symptoms | objectives: 5.4.1 -->
## Security policies: the firewall drops or never sees the flow

**Symptom.** A new application on 10.100.30.0/24 is unreachable from every branch. `service-path` on Edge1 shows `Next Hop: IPsec` to Cloud1. The next suspect is the firewall of Cloud1:

```text
Cloud1# show sdwan zbfw zonepair-statistics
zbfw zonepair-statistics ZP_CORP_CORP_seq_1
 src-zone-name CORP
 dst-zone-name CORP
 policy-name   seq_1
 fw-traffic-class-entry class-default
  zonepair-name                  ZP_CORP_CORP_seq_1
  class-action                   "Inspect Drop"
  pkts-counter                   418
  attempted-conn                 0
```

**Reading.** The packets reach the pair CORP to CORP, match no rule and fall into `class-default`, which drops them. **Correction**: add an Inspect rule for the new prefix and port. Added after the existing rules, it leaves current sessions alone; added in front, it resets them. After a change from Drop to Inspect, a blocked flow stays blocked until a new connection starts.

`show sdwan zbfw drop-statistics` tells the reasons apart:

| Counter that increases | Meaning | Correction |
|---|---|---|
| `policy-action-drop` | A rule or the default class drops | Correct the rules |
| `no-zone-pair-present` | No zone pair for these two zones | Create the pair, in the direction of the first packet |
| `insp-policy-not-present` | The pair has no policy | Attach the policy to the pair |
| `invalid-zone` | The zone of the traffic is not valid | Check the zone membership of the VPN |

**The rule that never matches.** Partner traffic is allowed on Cloud1 by a PARTNER to CORP rule, whose counters stay at zero while the CORP to CORP default class drops packets. The partner packets were moved to VPN 10 by a data policy, and Cloud1 has no route back to the partner prefix in VPN 10. It cannot determine the source VPN and takes the destination VPN instead. Correction: permit the partner prefix in the **CORP to CORP** pair of Cloud1, and give the replies a route (chapter 45).

| Symptom | Likely cause | Check |
|---|---|---|
| Sessions fail at random, or after a failover | Request through one cloud router, reply through the other | `show sdwan zonebfwdp sessions` on **both** routers |
| Replies are always lost | Action Pass without a return policy | Use Inspect |
| The router loses its control connections after a firewall deployment | Drop between self and VPN 0. It also blocks a management interface in VPN 0: give it its own zone | `show sdwan control connections` |
| A rule for an application never matches traffic to the self zone | NBAR doesn't run on this traffic | Match ports and addresses |
| Traffic to the transit gateway over service VPN IPsec interfaces is dropped | The pair names VPN 0, but the traffic is in the zone of the service VPN | Permit it in the intra-zone pair |
| Attacks are reported but not stopped | Intrusion prevention in **Detection** mode | Select Protection |
| Workload unreachable, no drop on any router | Security group, network ACL or network security group | Cloud console |

> **Exam trap.** A drop counter on Cloud1 clears Edge1: the packet has crossed it. Read the counters **along the path**, up to the last router that sees the packet.

<!-- section: key-points -->
## Key points

- Order: route (`show sdwan omp routes`), path (`show sdwan policy service-path`), permission (`show sdwan zbfw` statistics), then the cloud's own controls.
- `show sdwan policy from-vsmart` shows data and AAR policies, never a control policy.
- All routes lost: default action reject. All sites changed: policy applied `in`. `Inv,U`: the TLOC is missing.
- `Blackhole` in `service-path` is a local drop. "SLA criteria ignored" means that no tunnel complies.
