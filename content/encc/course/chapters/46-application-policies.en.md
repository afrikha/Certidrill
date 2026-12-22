Routing (chapter 45) gives every application the same path to the cloud. Applications do not have the same needs: an order-entry session suffers from latency, a nightly backup only needs bandwidth, and Microsoft 365 should not cross the data center at all. Three policies make the difference, in this order: a **data policy** chooses the exit and marks the traffic, **application-aware routing** chooses a tunnel that meets the service level, and **QoS** decides what leaves first when the link is full. This chapter combines them for traffic to the cloud.

<!-- section: three-policies | objectives: 4.3.3 -->
## Three policies, three decisions

The network is that of chapters 44 and 45. Edge1 has the colors `mpls` and `biz-internet`, and so do the cloud gateway routers Cloud1 and Cloud2, so an application has two tunnel paths to the same cloud router.

| Policy | Decides | Runs on | Unmatched traffic |
|---|---|---|---|
| Centralized data policy | Exit (overlay, local internet, SIG), color, marking, forwarding class, drop | WAN Edge routers, received from the Controllers through OMP | **Dropped** by default |
| Application-aware routing (AAR) | Which tunnel meets the SLA class | WAN Edge routers, received the same way | Forwarded by routing, without SLA |
| QoS map and shaper | Queue, share of bandwidth, rate | The WAN interface of the router | Default queue |

All three act at the **sending** end. A policy on the branches treats branch-to-cloud traffic; the download from the cloud is sent by Cloud1 or Cloud2. If the reply traffic matters, the site list must also contain site 301.

> **Exam trap.** A backup restore from the cloud saturates the branch, although the branch has a perfect QoS map. The branch queues only what it **sends**. The policy belongs on the cloud gateway routers, which send the restore.

AAR also acts only on traffic going from the service side to the tunnels. It never steers traffic that arrives from a tunnel, and it does not choose an internet exit for SaaS: that is the role of the data policy, or of Cloud OnRamp for SaaS (chapter 43).

<!-- section: data-policy-cloud | objectives: 4.3.3 -->
## Data policy: choose the exit and mark the traffic

Requirements for VPN 10 at the branches: trusted SaaS exits locally; backups to the cloud storage network 10.100.200.0/24 use only the internet link, never MPLS; the ERP application in the cloud gets a priority class; the rest follows routing.

```text
policy
 lists
  vpn-list CORP-VPN
   vpn 10
  !
  data-prefix-list CLOUD-BACKUP
   ip-prefix 10.100.200.0/24
  !
  data-prefix-list CLOUD-ERP
   ip-prefix 10.100.10.0/24
  !
 !
 data-policy BRANCH-APPS
  vpn-list CORP-VPN
   sequence 10
    match
     app-list SAAS-TRUSTED
    !
    action accept
     nat use-vpn 0
     nat fallback
    !
   !
   sequence 20
    match
     destination-data-prefix-list CLOUD-BACKUP
    !
    action accept
     count BACKUP-CNT
     set
      local-tloc-list
       color biz-internet
       encap ipsec
       restrict
      !
      forwarding-class BULK
     !
    !
   !
   sequence 30
    match
     destination-data-prefix-list CLOUD-ERP
    !
    action accept
     set
      dscp 26
      forwarding-class BUSINESS
     !
    !
   !
   default-action accept
  !
 !
!
apply-policy
 site-list BRANCHES
  data-policy BRANCH-APPS from-service
 !
!
```

(Not shown: the site list BRANCHES of chapter 45, and the application list SAAS-TRUSTED, which names the trusted SaaS applications.)

| Sequence | Behavior when things go wrong |
|---|---|
| 10 | `nat use-vpn 0` sends the traffic to the local internet exit. Without `nat fallback`, it is dropped when that exit is unavailable; with it, the traffic can take another route, typically through the data center |
| 20 | `restrict` drops the backup when `biz-internet` is unavailable. Without it, the router uses another color, and the backup fills MPLS |
| 30 | No path is imposed: marking and queue only, so AAR can choose the tunnel |

The action that steers has to match the exit. A **color** keeps the traffic in the overlay, `nat use-vpn 0` takes it out to the internet, and `sig` sends it to the tunnels of a secure internet gateway (chapter 42).

> **Exam trap.** Local internet exit is an answer for SaaS with public addresses. For a workload on a private address in a VPC or VNet, the traffic must stay in the overlay to the cloud gateway: a local-TLOC action or routing, never `nat use-vpn 0`.

> **Exam trap.** The default action of a data policy is drop. A policy written for the backup alone, without `default-action accept`, stops every other application of the VPN at every branch in the site list.

<!-- section: aar-cloud | objectives: 4.3.3 -->
## Application-aware routing toward the cloud gateway

AAR compares the measured loss, latency and jitter of each tunnel with an SLA class. For the ERP application, requirements are: at most 2 % loss, 150 ms latency and 30 ms jitter; MPLS when it complies; never an outage only because the thresholds are exceeded.

```text
policy
 sla-class SLA-ERP
  loss    2
  latency 150
  jitter  30
 !
 app-route-policy AAR-CLOUD
  vpn-list CORP-VPN
   sequence 10
    match
     destination-data-prefix-list CLOUD-ERP
    !
    action
     sla-class SLA-ERP preferred-color mpls
    !
   !
  !
 !
!
apply-policy
 site-list BRANCHES
  app-route-policy AAR-CLOUD
 !
!
```

| Tunnels that meet SLA-ERP | Path used by this policy | With `strict` instead |
|---|---|---|
| `mpls` and `biz-internet` | `mpls`, the preferred color | `mpls` |
| `biz-internet` only | `biz-internet` | `biz-internet` |
| None | Any available tunnel | Traffic dropped |

`strict` is right when a poor session is worse than none; here the requirement excludes it. `backup-sla-preferred-color` names the color to use when no tunnel complies, and cannot be combined with `strict`.

**What the SLA covers.** The measurements come from BFD between the two WAN Edge routers, Edge1 and Cloud1. They say nothing about the path behind the cloud router: transit gateway, VPC, load balancer or server. A slow application with compliant tunnels is a problem beyond Cloud1.

**What AAR does not decide.** Its action names an SLA class and colors, not a site. The choice between the cloud gateway and the data center belongs to the control policy of chapter 45: plan the fallback there, and do not count on AAR for it. When a branch has a single color, a **remote preferred color** selects the TLOC at the other end; with **Restrict to Remote Color**, the traffic uses no other one.

**Reaction time.** The router compares the **mean** of several poll intervals with the SLA class, so a recent loss is averaged with older values. With the defaults (10 minutes, multiplier 6), the mean covers one hour. Cisco's policies guide says that these values take action only every hour; its design guide says 10 minutes at best and 60 at worst. Enhanced AAR lowers this to seconds, but must be enabled at **both** ends: the cloud gateway routers count too.

<!-- section: both-policies | objectives: 4.3.3 -->
## When a flow matches both policies

The ERP flow matches sequence 30 of the data policy and sequence 10 of AAR. There is no conflict, because the data policy sets no path. Otherwise, [Cisco defines the order](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policies/policies-configuration-guide/AAR/app-aware-routing.html):

| Data policy sets | AAR sets | Result |
|---|---|---|
| Forwarding class or DSCP only | SLA class, preferred color | AAR chooses the tunnel, the data policy marks |
| Local color | Preferred color | The data policy color takes precedence; the AAR preferred and backup colors are ignored |
| Local color | SLA class, `strict` | The SLA class and `strict` still apply |
| Several local colors | SLA class | Among these colors, one that meets the SLA; if none does, load sharing among them |
| Local colors with `restrict`, none of them up | Any | Dropped |

From Release 17.6.1a, when both policies name preferred colors, the colors that they have in common and that meet the SLA are chosen first.

> **Exam tip.** "The AAR policy prefers MPLS but the application uses the internet although MPLS meets the SLA": look for a data policy with a local TLOC on the same flow before you suspect the measurements.

<!-- section: qos-cloud | objectives: 4.3.3 -->
## QoS toward the cloud

The forwarding classes of the data policy have an effect only if the WAN interface has a QoS map that uses them:

1. **Classify**: the data policy sets the forwarding class (BUSINESS, BULK).
2. **Queue**: a class map links each class to one of the queues 0 to 7. Queue 0 is the low-latency queue and carries control traffic; queue 2 is the default.
3. **Schedule**: the QoS map gives each queue a share of bandwidth.
4. **Shape**: the shaping rate of the interface is set to the rate that the provider really delivers.

| Class | Applications | Queue | Bandwidth |
|---|---|---|---|
| REALTIME | Voice, control traffic | 0 (LLQ) | 20 % |
| BUSINESS | ERP and corporate applications in the cloud | 1 | 40 % |
| DEFAULT | Everything else | 2 | 30 % |
| BULK | Backups | 3 | 10 % |

Points specific to the cloud path:

- **Shape below the narrowest point.** Queues work only where the congestion is. If the branch port is 1 Gbps and the internet service delivers 200 Mbps, drops occur at the provider, without priorities, until the interface is shaped to 200 Mbps.
- **The internet does not honor your marking.** DSCP can help on an MPLS service that sells classes; on an internet circuit, the useful tools are the shaper and the queues of the sender (chapter 22).
- **The outer header.** The transport provider reads the DSCP of the outer IP header. A rewrite rule sets it per forwarding class on the WAN interface. Policy groups do not support rewrite policies: add yours with the CLI add-on of the configuration group.

> **Exam trap.** A QoS map without classification changes nothing: user traffic stays in the default queue. Classification without a QoS map changes nothing either. The two halves are configured in different places.

<!-- section: policy-groups | objectives: 4.3.3 -->
## Building it with policy groups

In SD-WAN Manager, **Configuration > Policy Groups > Application Priority & SLA** produces the data policy, the AAR policy and the QoS map together. Applications are classified by business relevance, or you use the advanced layout and write the rules, the SLA classes and the queues yourself. Switching to the advanced layout is irreversible for that policy.

Conditions and side effects:

- The devices must be in a configuration group, and the VPNs of the policy are recognized by the **name** they have there. A VPN configured by CLI template is not offered.
- In the policy's own rules, the base action **Accept** must be selected: drop is the default action, and only a counter and a log can be added to it.
- A change to an Application Priority & SLA policy is pushed to **all** devices associated with the policy group and to the Controllers, whatever devices you select in the deployment. NGFW, DNS security and SIG policies go only to the selected devices.
- Removing a device from a policy group does not remove its policies. Take the policy out of the group and deploy, or move the device to an empty policy group.
- To treat the replies, the cloud gateway routers need an Application Priority & SLA policy too, usually in their own policy group.

Check a flow before users do. `show sdwan policy service-path` tells which tunnel or exit a given packet would take, and which AAR and data policy sequences it matches; `show sdwan policy from-vsmart` lists the policies received. Chapter 56 uses both.

<!-- section: key-points -->
## Key points

- Data policy: exit, color, marking and class, default drop. AAR: tunnel that meets the SLA, default forward. QoS: queue and rate on the WAN interface.
- Every one of them acts on the sender. Replies from the cloud need policies on the cloud gateway routers.
- `nat use-vpn 0` is for public SaaS; private cloud workloads stay in the overlay. `nat fallback` avoids drops when the local exit is lost.
- `restrict` on a local TLOC and `strict` on an SLA class both prefer a drop to a wrong path; leave them out when continuity matters.
- AAR measures Edge1 to Cloud1 only, on the mean of several intervals: with the defaults, it can take an hour to react. The choice of the site belongs to the control policy.
- A data policy color overrides the AAR colors, but keeps the SLA class and `strict`.
- QoS needs classification, queues and a shaper set to the rate really delivered.
- Changes to Application Priority & SLA reach every device of the policy group and the Controllers.
