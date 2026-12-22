Enterprises choose BGP when they need policy: two providers, thousands of prefixes, several administrations, or several kinds of routes on one session. This chapter covers address families (1.5.1), route filtering (1.5.2) and the attributes that steer traffic out of and into the network (1.5.3). The best-path algorithm is assumed. What matters here is which tool meets which requirement, how far it reaches, and who can override it.

<!-- section: when-bgp | objectives: 1.5.1, 1.5.3 -->
## When BGP is the right protocol

| Situation | Choice | Why |
| --- | --- | --- |
| One site, one provider link | Static default route | BGP adds nothing: there is no path to choose |
| Two links to one provider | BGP with a default route, or static routes with tracking | BGP can reveal a failure beyond the link, and allows inbound control |
| Two providers, own prefix | BGP with a public AS number | The Internet must learn the prefix through both |
| Hundreds of WAN sites, MPLS Layer 3 VPN or DMVPN | BGP | Policy per peer, no flooding, large scale |
| Inside a campus | OSPF, IS-IS or EIGRP | Faster detection with defaults, less configuration |

BGP doesn't replace the IGP. The IGP carries loopbacks and transit links; iBGP carries user and external prefixes and relies on the IGP to reach next hops. Redistributing a full Internet table into an IGP is a design fault.

<!-- section: address-families | objectives: 1.5.1 -->
## Address families

Multiprotocol BGP (RFC 4760) labels each route with an address family (AFI) and a subsequent family (SAFI). One BGP process can then carry unrelated tables, each with its own neighbors, policies and best paths.

| Address family | Requirement it meets |
| --- | --- |
| IPv4 unicast, IPv6 unicast | Internet and enterprise routing |
| IPv4 or IPv6 unicast in a VRF | Separate customers, guests or business units on one router |
| VPNv4, VPNv6 | Carry many VRFs over one session between PE routers, with overlapping addresses |
| IPv4 multicast | A different topology for the RPF check than for unicast traffic |
| L2VPN EVPN | MAC and IP reachability for VXLAN fabrics |

Design decisions:

- **Activate only what a neighbor needs.** Each family costs memory and policy work. On IOS XE, IPv4 unicast is active by default for each neighbor; `no bgp default ipv4-unicast` makes every activation explicit, which is safer when route reflectors carry several families.
- **One session per IP version.** An IPv6 session for IPv6 routes gives a native next hop, and a reset caused by one family doesn't take down the other. A single session is fewer neighbors to manage, but both families share its fate.
- **Policy is per family.** A filter in IPv4 doesn't protect IPv6, and LOCAL_PREF policies and prefix limits must be repeated too. Many leaks after an IPv6 rollout come from an outbound filter that was never copied.
- **Separate route reflectors per family** when one table (Internet) could exhaust the router that also serves another (VPN).

> **Exam trap.** Address families separate routing information, not failure. If the stem requires that an IPv6 problem never affects IPv4 routing with a partner, one session that carries both families fails the requirement.

<!-- section: route-filtering | objectives: 1.5.2 -->
## Route filtering

First decide what to receive from each provider:

| Received routes | Meets | Cost |
| --- | --- | --- |
| Default route only | Simple primary and backup | Can't see a failure deep in a provider, no choice per destination |
| Default and the provider's own (partial) routes | Better exit for the provider's customers | Moderate memory; the default covers the rest |
| Full table from both | Best AS path per destination, failure of remote networks visible | Memory (Cisco's sample design suggests about 8 GB of RAM or more), CPU and slower convergence |

Then decide what to send. An enterprise with two providers must never announce what it learned from one to the other. If it does, it becomes a **transit AS**: other networks may send traffic through its links and routers.

| Filter | Best for |
| --- | --- |
| Prefix list | Exact list of own prefixes outbound; default only inbound |
| AS-path filter `^$` | Only locally originated routes outbound |
| Community | Tag at the entry, decide at the exit; scales to many routers |
| Route map | Combine the three, and set attributes |
| Maximum prefix | Limit the damage of a peer's mistake |

Use two independent outbound filters: a prefix list of your own blocks **and** the `^$` filter. A mistake in one is then stopped by the other. For example, external routes redistributed into the IGP and back into BGP are originated again with an empty AS path: `^$` accepts them, and only the prefix list stops them. If you serve subsidiaries with their own AS numbers, `^$` blocks their routes, since their AS path isn't empty: permit those AS numbers explicitly.

```text
ip as-path access-list 1 permit ^$
ip prefix-list OWN permit 203.0.113.0/24
!
route-map TO-ISP permit 10
 match as-path 1
 match ip address prefix-list OWN
```

Inbound, a network that takes the full table rejects its own prefixes, special-purpose prefixes, prefixes that are too specific and, unless requested, the default route (RFC 7454). Exception: a company whose sites must reach each other through the Internet if an internal link fails can't reject its own prefixes. `maximum-prefix` tears the session down at the limit and warns at 75 % by default. Set the limit above normal growth: too tight, it turns a normal increase into an outage.

> **Exam trap.** Without a policy, IOS XE sends and accepts everything on an eBGP session by default. RFC 8212 requires the opposite; the command `bgp safe-ebgp-policy` applies it. A design that relies on "no policy, so nothing is announced" leaks routes.

> **Exam tip.** Accidental transit appears in stems as "traffic between two provider networks crosses the company's links" or "links saturate although internal use is low". The answer is an outbound filter toward both providers, not more bandwidth and not LOCAL_PREF.

<!-- section: outbound-preference | objectives: 1.5.3 -->
## Outbound path preference: your decision

You control traffic that leaves, because your routers choose the exit. The tool is chosen by scope:

| Tool | Scope | Use when |
| --- | --- | --- |
| Weight | One router | One router has both links |
| LOCAL_PREF | Whole AS | Several border routers must agree on an exit |
| IGP metric to the next hop | Each router | Each region should use its nearest exit ("hot potato") |
| More specific routes received | All routers | Partial routes from one provider, default from both |

LOCAL_PREF is compared before AS path length, so it is the normal tool for "all traffic leaves through A, B is a backup". Set it inbound at the border and iBGP carries it to every router. It can also follow a community, a prefix or an AS path: provider A's customers through A, everything else through B.

Failure modes:

- A border router has a high LOCAL_PREF for a default route whose provider lost its own upstream. The session is up, so traffic is dropped. Partial or full routes, or tracking a remote destination, reveal it.
- Weight on one of two border routers doesn't move the traffic of the other.

<!-- section: inbound-preference | objectives: 1.5.3 -->
## Inbound path preference: a request to others

Traffic that enters is chosen by other networks. You can only influence them, and each tool has a limit.

| Tool | Works when | Fails when |
| --- | --- | --- |
| More specific prefixes per link | Always preferred, by longest match | The prefix is too long: IPv4 beyond /24 and IPv6 beyond /48 are generally not accepted. Adds routes to everyone's table |
| AS-path prepending | Remote networks compare AS path length | A network uses LOCAL_PREF first. Typical case: a provider prefers its customers' routes whatever their length |
| MED | Two links to the **same** neighboring AS that agrees to honor it | Two different providers: the MEDs aren't compared by default, and MED isn't passed to a third AS |
| Community that the provider maps to its LOCAL_PREF | The provider publishes such communities (the method of RFC 1998) | The provider has none, or a router on your side strips communities (`send-community` missing) |
| Announce through one provider only if the other fails (**conditional advertisement**) | A strict backup is required | Failover waits for the detection and for the Internet to converge |

> **Exam trap.** LOCAL_PREF never crosses an eBGP session (except between the members of a confederation). "Set LOCAL_PREF 200 on routes sent to the provider" can't influence inbound traffic. Send a community that asks the provider to set **its** LOCAL_PREF.

> **Exam trap.** Prepending is a suggestion. Provider B keeps delivering its own customers' traffic over your backup link, because it prefers routes learned from customers. "**No** traffic on the backup link in normal conditions" needs a community or a withdrawn announcement.

Outbound and inbound choices are independent, so paths are often **asymmetric**. That is normal on the Internet, but a stateful firewall that sees only one direction drops the session. Keep both directions on one site, share state between firewalls, or place them behind the point where the paths meet.

<!-- section: communities-design | objectives: 1.5.2, 1.5.3 -->
## Communities as a policy language

In a network with many border routers, filters by prefix must be changed everywhere for each new site. With communities, a route is tagged once where it enters, and every other router acts on the tag:

| Community (example plan) | Meaning | Action at the borders |
| --- | --- | --- |
| 64500:100 | Site prefix, may go to the Internet | Announce to providers |
| 64500:200 | Internal only | Never announce |
| 64500:300 | Learned from a provider | Never announce to another provider |

A new site then needs a tag at its own router and no change at the borders. The cost is discipline: document the plan, send communities on every iBGP session, and remove your own values from routes received from outside, so that nobody else can drive your policy (RFC 7454). The well-known `no-export` keeps a more specific prefix inside the provider that receives it. That is the clean way to steer traffic between two links to one provider without adding routes to the Internet.

<!-- section: bgp-policy-worked-example | objectives: 1.5.2, 1.5.3 -->
## Worked example: strict backup with one /24

**Requirements.** A trading company (AS 64500) owns only 203.0.113.0/24. R1 connects to provider A (AS 64501, 1 Gbps), R2 to provider B (AS 64502, 100 Mbps, billed by use). (1) All outbound traffic uses A. (2) Inbound traffic uses B only when A fails. (3) Failover is automatic. (4) The company never carries transit traffic. Provider B documents that community 64502:70 sets LOCAL_PREF 70, below the 80 it gives to routes from other providers and the 100 it gives to customers.

| Option for requirement 2 | Verdict |
| --- | --- |
| MED 50 to A, MED 500 to B | Fails: different neighboring ASs, the values aren't compared |
| Prepend three times to B | Fails: B still prefers its customer route (LOCAL_PREF 100), so B's customers enter through the backup |
| Two /25 to A, the /24 to B | Fails: /25 prefixes are generally filtered |
| LOCAL_PREF 50 on routes sent to B | Fails: not sent over eBGP |
| Community 64502:70 to B | **Meets it**: B prefers the path through A (80) and doesn't announce its backup path while A's path is best |

Full design: R1 sets LOCAL_PREF 200 on the routes it receives, R2 keeps 100 (requirement 1). R2 sends the /24 with 64502:70. Both routers apply the prefix list and `^$` outbound (requirement 4). When A fails, its routes are withdrawn, B's only remaining path is the direct one, and B announces it (requirement 3).

Note the value. A community that set LOCAL_PREF 90 would mark a backup among *customer* routes, but 90 still beats the 80 of routes from other providers, and traffic would keep entering through B.

<!-- section: key-points -->
## Key points

- Use BGP for policy and scale; keep an IGP for next hops.
- Address families separate tables and policies; a shared session shares its fate. Copy every filter to IPv6.
- Default only, partial or full routes: visibility against memory.
- Prevent transit with a prefix list and `^$` outbound toward every provider; IOS XE announces everything without a policy.
- Outbound: weight for one router, LOCAL_PREF for the AS, IGP metric for the nearest exit.
- Inbound: longest match always wins; prepending stops where LOCAL_PREF decides; MED only for one neighboring AS; communities ask the provider to change its LOCAL_PREF.
- Asymmetric paths and stateful firewalls must be designed together.
