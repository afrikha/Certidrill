A Catalyst SD-WAN overlay that reaches a cloud carries two kinds of flows: users going to cloud workloads and the internet, and sites, segments or virtual networks talking to each other. The router firewall can filter both, but only on a router that the flow crosses and only in the zone pair that the flow really uses. This chapter builds the zone pairs, and points out the cases where the obvious pair is the wrong one. Chapters 45 and 46 add the routing and application policies, and chapter 56 diagnoses all three.

<!-- section: flows-and-enforcement | objectives: 4.3.1 -->
## North/south, east/west and where to enforce

Chapters 44, 45, 46 and 56 use the same network.

| Site | Router | System IP | Colors | Networks |
|---|---|---|---|---|
| 110 (branches are sites 100-199) | Edge1 | 10.255.1.110 | `mpls`, `biz-internet` | VPN 10 corporate 10.10.110.0/24; VPN 30 partners 10.30.110.0/24 |
| 10, data center | Hub1 | 10.255.0.10 | `mpls`, `biz-internet` | VPN 10; also a private circuit to the cloud |
| 301, cloud gateway | Cloud1, Cloud2 (Catalyst 8000V) | 10.255.3.1, 10.255.3.2 | `mpls`, `biz-internet` | VPN 10, connected to the production workloads 10.100.0.0/16 |

The two terms describe the direction of the traffic:

| Direction | Flows in this network |
|---|---|
| **North/south** | Branch to data center or cloud workload; branch to the internet or SaaS |
| **East/west** | Branch to branch; one VPN to another VPN; one VPC or VNet to another |

An enforcement point sees only the traffic routed through it:

| Enforcement point | Sees | Does not see |
|---|---|---|
| Firewall on Edge1 | Everything that enters or leaves the branch | Flows between two VPCs |
| Firewall on Cloud1 and Cloud2 | Overlay traffic to and from the workloads, whatever the source site | Direct internet access of the branches; VPC-to-VPC traffic that stays on the provider's transit service |
| Provider controls (security groups, network security groups, cloud firewall) | Traffic of the workloads inside the cloud | Traffic between branches |

With Cloud OnRamp for Multicloud on AWS (chapter 41), which VPCs may talk to each other is decided by the **connectivity matrix** of Intent Management, between tags, and by the **Intra-Tag Communication** setting for VPCs that share a tag.

> **Exam trap.** "Block traffic between two production VPCs attached to the same transit gateway" is not solved by a firewall policy on the branch, nor on a cloud router that the traffic does not cross. Look for the tag mapping, the transit route tables or the provider's own controls.

<!-- section: zones-and-actions | objectives: 4.3.1 -->
## Zones, zone pairs and actions, in brief

The firewall is an IOS XE zone-based firewall. It is a **localized** policy: the routers that have it enforce it, and the SD-WAN Controllers take no part in the decision.

- A **zone** is a group of VPNs, and a VPN belongs to one zone only. A zone can also be a group of interfaces of the same VPN; an interface zone takes precedence over the zone of its VPN.
- A **zone pair** has a source, a destination and one firewall policy. It is unidirectional: it governs the sessions that **start** in the source zone.
- Between two zones without a policy, traffic is blocked. Inside a zone pair, a flow that matches no rule is dropped by default.

| Action | Session | Return traffic |
|---|---|---|
| Inspect | Created | Allowed automatically |
| Pass | None | Needs its own policy in the opposite direction |
| Drop | None | None |

Two special zones matter on a WAN router. The **self zone** is the router itself: a drop between self and VPN 0 can cut the control connections, BFD and the IPsec tunnels. The **default zone** holds the VPNs and interfaces that have no zone. Neither can be both the source and the destination of a zone pair.

The network needs three zones: CORP (VPN 10), PARTNER (VPN 30) and UNTRUST (VPN 0).

<!-- section: north-south | objectives: 4.3.1 -->
## North/south policy

**Branch to internet and SaaS.** The traffic leaves VPN 10 or VPN 30 and exits in VPN 0, so the zone pairs are CORP to UNTRUST and PARTNER to UNTRUST on Edge1. No zone pair starts in UNTRUST: replies to inspected sessions return, and sessions opened from the internet are blocked.

**Branch to cloud workload.** The packet crosses the internet or MPLS in an IPsec tunnel, but the user is in VPN 10 on Edge1 and the workload is in VPN 10 on Cloud1. The zone pair is therefore **CORP to CORP**, not CORP to UNTRUST.

| Flow | Router | Zone pair | Rules |
|---|---|---|---|
| Employees to web and SaaS | Edge1 | CORP to UNTRUST | Inspect web, with intrusion prevention and URL filtering |
| Partners to the internet | Edge1 | PARTNER to UNTRUST | Inspect HTTP and HTTPS only |
| Any site to cloud workloads | Cloud1 and Cloud2 | CORP to CORP | Inspect the published applications, log the rest |

Enforcing workload access on the cloud gateway gives one place to change when an application is published, and covers every site, including one added tomorrow. Enforcing it on each branch stops unwanted traffic before it uses the WAN, but requires the same policy on every branch router.

An advanced inspection profile (intrusion prevention, URL filtering, malware protection, TLS action) applies to **Inspect** rules only. The profile of a rule is preferred over the profile of the device, which covers the Inspect rules without one. If a rule names a domain (FQDN), the policy must also allow DNS.

> **Exam trap.** A zone pair that has the same zone as source and destination is legitimate, and it is a policy like any other: once it exists, flows that match none of its rules are dropped. Before you add CORP to CORP on a cloud gateway, list everything that crosses it, including branch-to-branch traffic if the gateway is used as a transit.

<!-- section: east-west | objectives: 4.3.1 -->
## East/west policy

**Between segments.** Partners need one cloud application, a portal at 10.100.20.0/24, over HTTPS. They sit in VPN 30, the portal is in VPN 10. Two separate decisions are needed:

1. **Reachability**: something must carry the packet from one VPN to the other, and the reply back. Chapter 45 does it with a control policy; a data policy with `set vpn` is another way.
2. **Permission**: the zone pair PARTNER to CORP inspects TCP 443 to the portal and drops everything else.

One without the other fails.

On Edge1, both VPNs exist, so the zones can be named directly:

```text
parameter-map type inspect-global
 vpn zone security
!
zone security CORP
 vpn 10
zone security PARTNER
 vpn 30
!
ip access-list extended PORTAL-HTTPS
 10 permit tcp 10.30.0.0 0.0.255.255 10.100.20.0 0.0.0.255 eq 443
!
class-map type inspect match-any CM-PORTAL
 match access-group name PORTAL-HTTPS
!
policy-map type inspect PM-PARTNER-CORP
 class type inspect CM-PORTAL
  inspect
 class class-default
  drop
!
zone-pair security ZP-PARTNER-CORP source PARTNER destination CORP
 service-policy type inspect PM-PARTNER-CORP
```

No CORP to PARTNER pair is configured: replies are covered by Inspect, and employees cannot open sessions toward partner devices.

**Which pair applies with shared routes?** In Cisco's [tech note](https://www.cisco.com/c/en/us/support/docs/routers/sd-wan/217758-cisco-sd-wan-zone-based-firewall-zbfw.html) on route leaking, the router of the source site applies the pair from the VPN of the sender to the VPN **from which the route was exported**: on Edge1, PARTNER to CORP.

**Which zone does the far router see?** On Cloud1, a packet that arrives from the overlay needs a source zone. If the router has no reverse route for the source address, it cannot determine the source VPN and uses the **destination** VPN instead. Cisco [documents this](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/app-aware-firewall.html) for a data policy that changes the VPN (`set vpn`) and for service chaining (`set service`). A partner packet moved to VPN 10 by `set vpn` is then judged by the CORP to CORP pair on Cloud1, and a PARTNER to CORP rule there never matches.

**Between branches.** Branch-to-branch traffic in VPN 10 also stays inside one zone. To forbid it, do not write a firewall rule on each router: remove the reachability with a control policy (chapter 45).

| Requirement | Best tool |
|---|---|
| Branches must never talk to each other | Control policy, or VPN membership for a whole VPN |
| Branches may exchange voice only | Zone pair CORP to CORP on the branches |
| Partners reach one application in another VPN | Route sharing plus zone pair PARTNER to CORP |
| Two VPC tags must stay isolated | Connectivity matrix of Cloud OnRamp for Multicloud |

> **Exam tip.** Ask two questions in order: "is there a path?" (routing, control policy, tag mapping), then "is it permitted?" (zone pair). Isolation by lack of a route is the stronger answer when no exception is required.

<!-- section: cloud-gateway-specifics | objectives: 4.3.1 -->
## What changes on a cloud gateway

**Two routers, one session.** A cloud gateway has a pair of routers. The firewall is stateful, so a session must use the same router in both directions: Cisco's guide ties the correct operation of the zone-based firewall to traffic symmetry. If the request enters through Cloud1 and the reply returns through Cloud2, Cloud2 has no session for it. Prefer one router for a given prefix in **both** directions: with a control policy from the branches (chapter 45), and with the routing between the cloud routers and the provider's router from the workloads.

**Tunnels in the service VPN.** When the cloud router reaches the transit gateway through IPsec interfaces that belong to the service VPN, that traffic is in the **zone of the service VPN**. Before Release 20.3.3 it was treated as VPN 0. A design that allows only "service VPN to VPN 0" blackholes it; the CORP to CORP pair must permit it.

**Zone on a WAN interface.** A zone on the physical WAN interface does not inspect the overlay traffic that it carries. For that traffic, Cisco requires the corresponding tunnel interface in the zone.

**Order of the policies.** A rule based on an application needs the application to be recognized, which may not happen on the first packet. Keep a rule based on addresses and ports for the unrecognized packets, or the default action decides for them. If the application is recognized within ten packets, the flow is classified again.

<!-- section: deploy-and-verify | objectives: 4.3.1 -->
## Deploying and verifying

With policy groups, [the policy is created](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policy-groups/policy-groups-configuration-guide/ngfw-security-policy/create-sec-policy-workflow.html) in **Configuration > Policy Groups > NGFW**. Each sub-policy has a source zone, a destination zone and numbered rules, with optional logging. The NGFW policy is then added to a policy group and deployed to the devices. Unlike an Application Priority & SLA policy (chapter 46), a change to an NGFW policy goes only to the devices selected in the deployment. The cloud gateway and the branches need different policy groups when their VPNs differ: the deployment **fails** if a zone names a VPN or an interface that the router does not have, such as PARTNER (VPN 30) on Cloud1.

Changes affect live sessions:

| Change | Existing sessions |
|---|---|
| Add a rule **in front of** the others, change the sequence, or rename a rule | Reset |
| Add a rule **after** the others | Kept |
| Add a match condition, such as a protocol, in the same rule | Kept |
| Change the action from Inspect or Pass to Drop | Reset |

Check on the router with `show zone-pair security` (pairs and attached policies), `show sdwan zbfw zonepair-statistics` (counters per rule), `show sdwan zonebfwdp sessions` (sessions and the zone pair they use) and `show sdwan zbfw drop-statistics` (reasons for drops). Chapter 56 reads these outputs.

> **Exam trap.** Drops are logged only if logging is enabled on the rule or globally. An empty log proves nothing: read the drop counters.

<!-- section: key-points -->
## Key points

- North/south: branch to data center, cloud, internet. East/west: branch to branch, VPN to VPN, VPC to VPC. A firewall sees only the traffic that crosses it.
- VPC-to-VPC traffic inside the provider's transit service is governed by the tag matrix, Intra-Tag Communication and the provider's controls.
- Branch to cloud workload in the same service VPN uses a zone pair with the **same** zone on both sides.
- Traffic between VPNs needs a route **and** a zone pair. Inspect covers the replies; Pass does not.
- With `set vpn` and no reverse route, the far router uses the destination VPN as the source zone.
- With shared routes, the sender's router applies the pair from its VPN to the VPN of origin of the route.
- Two cloud routers and a stateful firewall require symmetric paths.
- IPsec interfaces in a service VPN belong to the zone of that VPN since Release 20.3.3.
- Reordering or renaming rules, or inserting one in front, resets existing sessions; never drop self to VPN 0 control traffic.
