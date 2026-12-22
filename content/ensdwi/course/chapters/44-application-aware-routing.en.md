Application-aware routing (AAR) sends each application over the tunnels whose measured loss, latency and jitter meet the service level the application needs, and moves it away when a path degrades. This chapter covers the AAR components, how BFD measures the tunnels, SLA classes, the AAR policy and its actions, verification, and Predictive Path Recommendations (PPR), the AI-driven part of objective 4.4.1.

Topology for the chapter: branch routers Edge1 (site 500) and Edge2 (site 600) each have two transport colors, `mpls` and `biz-internet`, plus an `lte` backup on Edge1. Users are in service VPN 1. The policy is written on the SD-WAN Controller (formerly vSmart), shown with the prompt `Controller1#`, and managed from SD-WAN Manager (formerly vManage).

<!-- section: aar-components | objectives: 4.4.1 -->
## AAR components and scope

The configuration guide splits AAR into three components:

| Component | What it does |
| --- | --- |
| Identification | Match the traffic (application or application list, DSCP, prefixes, ports, protocol) in a policy sequence |
| Monitoring and measuring | BFD probes on every data plane tunnel measure loss, latency and jitter |
| Mapping to a tunnel | The policy maps the traffic to the tunnels whose measurements meet an SLA class |

An AAR policy is a **centralized data policy**: it is configured on the SD-WAN Controller and pushed to the edge routers of the sites in the site list. Rules that matter for the exam:

- AAR only affects traffic that goes **from the service side to the WAN tunnels**. Traffic arriving from a tunnel is not steered by AAR.
- AAR is a **positive** policy: traffic that matches no sequence is still **accepted** and forwarded by normal routing, with no SLA. A centralized data policy is the opposite: its default action is **drop**.
- AAR chooses among the data plane tunnels available toward the destination. A device supports up to **eight TLOCs**.
- Activating the policy in SD-WAN Manager sends it to all connected SD-WAN Controllers, which push it to the routers.

When a flow matches both an AAR policy and a centralized data policy, the data policy `local-tloc` action wins: the AAR `preferred-color` and `backup-sla-preferred-color` are ignored, while the AAR SLA class and its `strict` setting are kept. If the data policy lists several local colors, the router chooses one that meets the SLA; if none does, it shares the traffic across the listed colors (ECMP). Since Release 17.6.1a, if both policies name preferred colors, the colors present in both that meet the SLA are used; if none meets the SLA, the data policy takes precedence.

> **Exam trap.** "Unmatched traffic is dropped" is true for a centralized data policy, not for AAR. A missing AAR sequence only means the traffic is routed without SLA protection.

<!-- section: bfd-measurement | objectives: 4.4.1 -->
## How BFD measures the tunnels

BFD runs on every IPsec or GRE data plane tunnel. The router sends hellos on each tunnel, and the measurements are aggregated into buckets.

| Parameter | Default | Configuration |
| --- | --- | --- |
| BFD hello interval | 1 second (1000 ms) per color | `bfd color mpls` then `hello-interval` |
| AAR poll interval | 600,000 ms (10 minutes) | `bfd app-route poll-interval` |
| AAR multiplier | 6 (range 1 to 6) | `bfd app-route multiplier` |
| Buckets | 6, numbered 0 to 5 (0 is the newest), not configurable | None |
| BFD control DSCP | 48 | `bfd default-dscp`, or per color (the color value overrides the global one) |

How the numbers fit together:

- One bucket covers one poll interval. With the defaults (hello 1 s, poll 10 min) a bucket holds 600 hellos and the router keeps statistics for one hour.
- At each poll interval the router averages the loss, latency and jitter of the number of buckets set by the **multiplier**, then compares the result with each SLA class.
- With the defaults, a slow degradation takes between 10 minutes and one hour to change the path. The lowest setting the guide recommends is a 2-minute poll interval with a multiplier of 6 (reaction in 2 to 12 minutes); a 2-minute poll interval with a multiplier of 5 is also suggested.

> **Exam tip.** BFD **detects a tunnel that is down** within seconds (hello interval times the BFD multiplier). The **AAR** poll interval and multiplier only govern how fast a tunnel that is up but **out of SLA** is avoided.

**Enhanced application-aware routing.** Enhanced AAR (EAAR, Release 17.12.1a) adds inline data to the loss, latency and jitter measurements and lowers the poll interval to as little as 10 seconds, so a degraded tunnel leaves the SLA set in seconds instead of minutes. It is **disabled by default** and must be enabled on both the local and the remote router, because the remote router reports the loss statistics.

```text
Edge1(config)# bfd enhanced-app-route enable
Edge1(config)# bfd enhanced-app-route ignore-local-loss
Edge1(config)# bfd sla-dampening enable
```

`bfd enhanced-app-route pfr-poll-interval` and `pfr-multiplier` tune the measurement; `ignore-local-loss` excludes loss caused by the router's own QoS queues (by default loss includes both local and WAN loss). **SLA dampening** keeps a tunnel that has just recovered out of the SLA-compliant set for a while (120 seconds by default) to avoid flapping; `bfd sla-dampening multiplier` changes it. SD-WAN Manager offers three modes:

| EAAR mode | Poll interval | Multiplier | SLA dampening multiplier |
| --- | --- | --- | --- |
| Aggressive | 10 s | 6 | 120 |
| Moderate | 60 s | 5 | 40 |
| Conservative | 300 s | 6 | 12 |

`show sdwan app-route params` displays the EAAR, app-route and SLA dampening values in use.

<!-- section: sla-classes | objectives: 4.4.1 -->
## SLA classes

An SLA class sets the maximum acceptable values for a tunnel. A tunnel meets the class only if it is under every threshold that the class defines.

| Field | Unit and range |
| --- | --- |
| Loss | Percentage |
| Latency | Milliseconds, 1 to 1000 |
| Jitter | Milliseconds, 1 to 1000 |
| App probe class | Optional: the forwarding class and per-color DSCP used for the probes, up to 6 app probe classes. Default probes are marked DSCP 48 and can cross another provider queue than the application; probes with the application's DSCP measure the right one |
| Fallback best tunnel | Optional (Release 17.5.1a): criteria (loss, latency, jitter or a combination) and variance used to pick the best tunnel when none meets the SLA |

Predefined SLA classes in the policy group workflow (Release 17.15.1a):

| SLA class | Loss % | Latency ms | Jitter ms |
| --- | --- | --- | --- |
| Voice-And-Video | 2 | 300 | 60 |
| Transactional Data | 1 | 200 | 200 |
| Bulk Data | 5 | 500 | 500 |
| Default | 5 | 500 | 500 |

The thresholds of the Default SLA class cannot be changed from SD-WAN Manager 20.12.x. In the policy group workflow, SLA classes and AAR are under **Configuration > Policy Groups > Application Priority & SLA** (Advanced mode).

The number of SLA classes a router can use depends on the platform: most routers support 6 plus the default class; ISR 4431, ISR 4451 and Catalyst 8300 support 7 from Release 17.6.1a; up to 15 or 16 classes need a platform with 16 GB of memory such as an ASR 1000 or Catalyst 8500.

> **Exam trap.** A tunnel with 1 % loss, 150 ms latency and 70 ms jitter does **not** meet Voice-And-Video: one threshold exceeded (jitter above 60 ms) is enough to fail the class.

<!-- section: aar-policy-actions | objectives: 4.4.1 -->
## AAR policy and actions

| Action | Behavior |
| --- | --- |
| SLA class | If one tunnel meets the SLA it is used; if several meet it, traffic is shared among them; if none meets it, traffic uses any available tunnel |
| Preferred color | Among the compliant tunnels, use this color (loose: other compliant colors are used if it is not compliant) |
| Preferred color group | Up to three priority levels of colors (Release 17.9.1a) |
| Strict | If no tunnel meets the SLA, drop the traffic instead of using a non-compliant tunnel |
| Backup SLA preferred color | Color to use when no tunnel meets the SLA; cannot be combined with `strict` in the same action |
| Fallback to best path | When no tunnel meets the SLA, use the best tunnel by the SLA class criteria; requires Fallback Best Tunnel in the SLA class |
| Remote preferred color, restrict to remote color | Choose or restrict by the color of the remote TLOC |

The `default-action` of an AAR policy can only name an SLA class; `strict` is not allowed there. If no tunnel meets the default-action SLA class, traffic is load-balanced across the equal paths.

The running configuration on the SD-WAN Controller follows this layout:

```text
Controller1# show running-config policy
policy
 sla-class SLA_REALTIME
  loss    2
  latency 300
  jitter  60
 !
 sla-class SLA_BEST_EFFORT
  jitter 900
 !
 app-route-policy AAR_BRANCHES
  vpn-list vpn_1_list
   sequence 10
    match
     protocol       17
    !
    action
     count rt-counter-10
     sla-class SLA_REALTIME preferred-color mpls
     backup-sla-preferred-color lte
    !
   !
   default-action sla-class SLA_BEST_EFFORT
 lists
  vpn-list vpn_1_list
   vpn 1
  !
  site-list branch_sites
   site-id 500
   site-id 600
  !
 !
!
apply-policy
 site-list branch_sites
  app-route-policy AAR_BRANCHES
 !
!
```

UDP traffic in VPN 1 prefers `mpls` while it meets SLA_REALTIME, moves to `biz-internet` if only that color is compliant, and uses `lte` when neither is compliant.

> **Exam trap.** `preferred-color` is loose. To guarantee that real-time traffic never uses a non-compliant tunnel, add `strict` (`sla-class NAME strict`); without it the router keeps forwarding on any available tunnel.

<!-- section: aar-verification | objectives: 4.4.1 -->
## Verification

| Command | Shows |
| --- | --- |
| `show sdwan policy from-vsmart` | The AAR policy, SLA classes and lists received from the SD-WAN Controller |
| `show sdwan app-route sla-class` | SLA classes known to the router, with their index |
| `show sdwan app-route stats` | Loss, latency and jitter per tunnel and per bucket; filters `local-color`, `remote-color`, `remote-system-ip` |
| `show sdwan policy app-route-policy-filter` | Counters per policy sequence and for the default action |

```text
Edge1# show sdwan policy from-vsmart
from-vsmart sla-class test_sla_class
 latency 50
from-vsmart app-route-policy test_app_route_policy
 vpn-list vpn_1_list
  sequence 1
   match
    destination-ip 10.2.3.21/32
   action
    sla-class test_sla_class
    sla-class strict
  sequence 2
   match
    destination-port 80
   action
    sla-class test_sla_class
    no sla-class strict
from-vsmart lists vpn-list vpn_1_list
 vpn 1
```

The `from-vsmart` keyword keeps the former Controller name. Sequence 1 drops traffic to 10.2.3.21 if no tunnel has latency under 50 ms; sequence 2 falls back to any tunnel.

<!-- section: predictive-path-recommendations | objectives: 4.4.1 -->
## Predictive Path Recommendations

Predictive Path Recommendations (PPR), powered by ThousandEyes WAN Insights, is the AI-driven part of AAR. Classic AAR reacts after a tunnel has left its SLA; PPR analyzes historical path data with statistical models, forecasts which paths will perform better for an application at each site, and recommends a preferred path.

| Item | Detail |
| --- | --- |
| Where | Catalyst SD-WAN Analytics (formerly vAnalytics); in SD-WAN Manager, **Analytics > Predictive Networks** |
| Activation | Predictive Networks > Activate, by an administrator; recommendations can take up to 48 hours to appear |
| Scope | Application lists used in an AAR policy; the default application groups include Office365, Voice, Salesforce, Google Workspace, GoTo Meeting and Webex |
| Embedded license | Up to six applications or application lists per fabric |
| How it is applied | As TLOC (color) preferences in the AAR policy, pushed to the SD-WAN Controller |
| Closed loop | WAN Insight policy automation (SD-WAN Manager 20.12.1, Release 17.12.1a): open the notification, select the sites, **Apply** |

PPR changes the preferred path inside the AAR policy; the SLA check still runs on the routers. SD-WAN Manager can apply a recommendation only if an AAR policy already exists for its application list. PPR is not supported for Cloud OnRamp for SaaS traffic.

<!-- section: key-points -->
## Key points

- AAR = identification + BFD measurement + mapping to compliant tunnels. It is a centralized data policy built on the SD-WAN Controller and applied to a site list.
- AAR acts on service-side traffic toward the tunnels only; unmatched traffic is forwarded without SLA (positive policy), unlike a data policy whose default is drop.
- BFD hello 1 s; AAR poll interval 10 min and multiplier 6 by default; 6 buckets, one hour of history. Lowest recommended tuning: 2-minute poll interval.
- EAAR: inline measurement in seconds, `bfd enhanced-app-route enable` on both ends, SLA dampening against flapping; modes aggressive, moderate, conservative.
- SLA class = loss, latency, jitter thresholds; a tunnel must be under all of them. Voice-And-Video is 2 %, 300 ms, 60 ms.
- No compliant tunnel: any tunnel by default, drop with `strict`, a chosen color with `backup-sla-preferred-color`, or the best tunnel with fallback to best path.
- `preferred-color` is loose; `strict` is not allowed in the default action; a data policy `local-tloc` overrides AAR colors but not the SLA class.
- Verify with `show sdwan policy from-vsmart`, `show sdwan app-route stats` and `show sdwan app-route sla-class`.
- PPR (ThousandEyes WAN Insights) forecasts better paths per application and site and applies them as AAR color preferences.
