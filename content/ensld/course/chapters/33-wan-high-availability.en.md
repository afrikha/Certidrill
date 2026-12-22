WAN availability is bought twice: once as a second circuit, and once as the design that makes the second circuit useful. A second link that shares a duct with the first, that nobody monitors, or whose return path crosses the wrong firewall adds cost and no uptime.

<!-- section: availability-target | objectives: 3.3.1, 3.3.2 -->
## Start from the availability target

Turn percentages into downtime before choosing a topology:

| Availability | Downtime per year (about) | Typical reading |
|---|---|---|
| 99.5 % | 43.8 hours | One business-grade circuit, one router |
| 99.9 % | 8.8 hours | One very good circuit, or two with shared parts |
| 99.99 % | 53 minutes | Two independent paths and two routers |
| 99.999 % | 5 minutes | Independence everywhere, automatic failover |

Two rules of arithmetic explain most designs. Elements in **series** multiply: a 99.9 % router behind a 99.5 % circuit gives about 99.4 %. **Independent** elements in **parallel** multiply their failure rates: two 99.5 % circuits give 1 − 0.005² = 99.9975 %, about 13 minutes per year. Put one shared element at 99.9 % in series, such as a common duct, and the pair falls back to about 99.9 %, or nine hours per year.

Ask three more questions: how long may a failover last, how much capacity must survive, and which sites deserve the money. A branch of eight people and a data center don't need the same model.

<!-- section: connection-models | objectives: 3.3.1, 3.3.2 -->
## Single-homed to dual-multihomed

| Model | Links and providers | Survives | Does not survive | Cost and complexity |
|---|---|---|---|---|
| Single-homed | One link, one provider | Nothing | Link, router or provider failure | Lowest; a static default route is enough |
| Dual-homed | Two links, one provider | One link, and one router if there are two | An outage of the provider | Low to medium; one contract |
| Multihomed, one router | One link to each of two providers | A link or a provider | The router | Medium; two contracts, routing policy |
| Multihomed, two routers | One link per router, one provider each | A link, a provider or a router | A site-wide event | High |
| Dual-multihomed | Two links to each of two providers | Combined failures | A site-wide event | Highest; data centers |

**Single-homed is a legitimate design.** It fits a site that can work offline for a day. Where no independent second path exists, keep the vital services local: DHCP, DNS, authentication and the main application. Don't run BGP there without a reason: there is only one way out.

**Dual-homed** raises availability against circuit faults only. [RFC 4116](https://www.rfc-editor.org/rfc/rfc4116.txt) is explicit: several attachments to a single provider don't protect the site from the failure of that provider. When the stem says "must survive the outage of a provider", every single-provider option is out, whatever its number of links.

**Two routers** need a first-hop redundancy protocol, or a routing protocol to the LAN switches, plus a direct transit link between them. Without that link, traffic that reaches the wrong router goes back out through the user VLAN. If no cable can be added, a transit VLAN without hosts on the existing trunks does the same job.

<!-- section: path-diversity | objectives: 3.3.2 -->
## Two providers are not two paths

Providers rent from each other. Two contracts can end on the same local loop, the same duct under the street, the same building entry, the same aggregation site or the same power feed. One excavator then takes down both. These shared elements form a **shared risk group**, and they stay invisible in a logical diagram.

What to ask for, in writing:

- circuit routes to two different provider sites, with the physical path documented and diversity kept when the provider reroutes;
- two building entries and two in-building risers;
- different access technologies when fiber cannot be separated: fiber plus cellular, fiber plus fixed wireless;
- separate power feeds and separate rooms for the two routers.

Cloud providers apply the same rule. The [AWS Direct Connect resiliency models](https://docs.aws.amazon.com/directconnect/latest/UserGuide/resiliency_toolkit.html) separate connections that end on two devices in **one** location (development and test: a location failure takes both) from connections to **more than one** location (the high and maximum models, aiming at 99.9 % and 99.99 % SLAs). Microsoft recommends [diverse provider networks and geographically separate circuits](https://learn.microsoft.com/en-us/azure/expressroute/designing-for-disaster-recovery-with-expressroute-privatepeering) for ExpressRoute disaster recovery.

> **Exam trap.** "Two links from two providers" does not by itself satisfy "no single physical event may isolate the site". Look for an option that states separate paths and entries, or a different medium.

<!-- section: return-path | objectives: 3.3.2, 3.3.4 -->
## Design the return path, too

Failover has two directions. Your routers decide how traffic leaves; other networks decide how it returns. Three problems follow.

**Addressing.** With provider-independent addresses and your own AS number, you announce the same prefix to both providers and inbound traffic follows whichever announcement remains. With addresses from provider A only, provider B must agree to announce them and both must accept them; on the Internet, prefixes longer than /24 are commonly filtered. Networks that filter yours follow only provider A's aggregate, so an outage of provider A isolates the site from them. With NAT to each provider's own addresses, no BGP is needed, but every session breaks at failover and inbound services need DNS changes. Translate each session to the block of the provider it **leaves through**: ingress filtering drops any other source address. That is fine for a branch, not for a data center.

**Asymmetry.** Traffic leaving through provider A and returning through provider B is normal on the Internet and harmless for plain routing. It breaks stateful firewalls and NAT, which must see both directions, and strict reverse path filtering. Either place the stateful device behind the point where the paths merge, share state between firewalls, or prefer one path **in both directions**: local preference for outbound traffic; AS-path prepending, communities or more specific prefixes for inbound traffic.

**Accidental transit.** A site with two BGP providers can announce the routes of one to the other and become their transit. Cisco's [multihoming example](https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/217964-configure-sample-for-bgp-with-two-differ.html) allows out only locally originated routes:

```text
ip as-path access-list 10 permit ^$
route-map LOCAL-ONLY permit 10
 match as-path 10
router bgp 64500
 neighbor 192.0.2.1 route-map LOCAL-ONLY out
 neighbor 198.51.100.1 route-map LOCAL-ONLY out
```

**How many routes to accept?** A default route from each provider is enough for primary and backup use, and any router can hold it. Provider routes plus a default give a better exit choice for destinations inside each provider. The full table gives the finest choice, at the price of memory and slower convergence; redundancy alone never requires it.

<!-- section: backup-connectivity | objectives: 3.3.3 -->
## Backup connectivity

| Backup | Strength | Limits |
|---|---|---|
| Second private circuit, other provider | Same QoS and SLA | Highest recurring cost; check the diversity |
| Internet VPN (IPsec, DMVPN) | Cheap, quick to order, different provider | Best effort: no end-to-end QoS or SLA; encryption needed |
| 4G/5G with VPN | Different medium: survives a cable cut; no civil works | Variable throughput, data charges, radio coverage |
| Cloud backbone or SD-WAN overlay | Uses all links actively | Another platform to run |

**Active/standby or active/active?** Standby is easy to reason about and keeps metered links quiet, but you pay for idle capacity and may discover at the worst moment that the backup is broken. Active/active proves both paths every day, on one condition: either link alone must carry the critical load. Two links at 70 % each are not redundant. If the backup is smaller by design, decide in advance with QoS which classes survive.

**Routing domains.** Private WAN with BGP and Internet overlay with EIGRP or OSPF means redistribution at every place where the two meet. Tag and filter, or a prefix learned on one side returns through the other. Then make sure the backup is really less preferred: an internal EIGRP route from the overlay (administrative distance 90) loses to an external BGP route (20), but beats an internal BGP route (200).

**Security.** The backup must meet the same encryption and inspection rules as the primary.

<!-- section: failover-detection | objectives: 3.3.4 -->
## Failover: detection decides the outage

Outage duration = detection + routing convergence + session recovery. Detection usually dominates.

| Mechanism | Detects | Order of magnitude |
|---|---|---|
| Interface down | Local link failure only | Immediate |
| BGP hold timer | Loss of the neighbor | 180 seconds by default |
| BFD with BGP or an IGP | Loss of the forwarding path to the neighbor | Below one second |
| IP SLA probe with object tracking | Loss of a distant target | Seconds, set by the probe |
| Overlay probes (SD-WAN) | Loss, delay and jitter on the path | Seconds, minutes for brown-outs |

The classic failure is the **indirect failure**. The access circuit ends on a provider switch or modem, so your interface stays up while the path beyond is dead. A plain floating static route never takes over, because the primary route is still valid. Two answers exist: run BGP with BFD where the provider supports it, or make the static route depend on a probe:

```text
ip sla 10
 icmp-echo 198.51.100.1 source-interface GigabitEthernet0/0/0
ip sla schedule 10 life forever start-time now
track 10 ip sla 10 reachability
ip route 198.51.100.1 255.255.255.255 192.0.2.1
ip route 0.0.0.0 0.0.0.0 192.0.2.1 track 10
ip route 0.0.0.0 0.0.0.0 203.0.113.1 250
```

The host route is the design point: the probe must always use the primary path. Otherwise it succeeds through the backup, the primary route returns, fails again, and the site flaps. Choose a target beyond the provider edge, ideally in your data center.

On a site with two routers, tie the first-hop protocol to the **WAN state**, not only to the LAN interface; otherwise the active gateway keeps attracting traffic it can no longer forward. Check the opposite case too: if the LAN port of the primary router fails, the first-hop role moves, but this router can still advertise the site prefix that it learns over the transit link, and the two directions diverge. Make the secondary router prefer the routes of the primary router to its own overlay.

Don't tune everything to the minimum. Very short BFD timers on a cellular or congested path turn a brief loss into a full failover. Detection must be longer than the longest loss to tolerate, and at most the accepted outage minus convergence and session recovery. Add a delay before returning to the primary (on the **up** state of the tracked object only), so an unstable circuit is not used too early.

> **Exam tip.** Match the mechanism to the failure in the stem. "The interface remained up" rules out interface tracking and plain floating static routes.

<!-- section: hybrid-cloud | objectives: 3.3.2, 3.3.3, 3.3.4 -->
## Hybrid and cloud connections

- One private circuit is not highly available, even if the provider delivers it as a redundant pair. With ExpressRoute, ending both connections on the same customer device removes the benefit.
- A VPN over the Internet is the economical backup. Microsoft [advises against it](https://learn.microsoft.com/en-us/azure/expressroute/use-s2s-vpn-as-backup-for-expressroute-privatepeering) for latency-sensitive, mission-critical or bandwidth-heavy workloads: use a second circuit at another location instead.
- When Azure learns the same prefix from both, it prefers ExpressRoute. Your side must make the same choice, for example with a higher local preference on routes learned from the circuit, or the path becomes asymmetric.
- Advertise the same prefixes on both paths. A more specific prefix on the VPN silently attracts all the traffic to the backup.

Finally, **test**. A passive backup often fails together with the primary because nobody maintains it. Schedule a real failover, for example every quarter, and measure it.

<!-- section: worked-example | objectives: 3.3.1, 3.3.2, 3.3.3, 3.3.4 -->
## Worked example: a logistics warehouse

**Requirements.** The scanning application is in the data center; a stop of more than 30 seconds blocks the trucks. The site must survive the loss of a circuit, of a provider and of a router, and a cable cut in the street. All WAN traffic is encrypted. 10 Mbit/s is enough for scanning; the rest can wait. Budget excludes a second fiber entry.

| Option | Verdict |
|---|---|
| Two fibers, one MPLS provider, two routers | Fails on provider loss, and on the street cut |
| MPLS and Internet fiber from two providers, same entry | Fails on the street cut |
| MPLS fiber and 5G on one router | Fails on router loss |
| MPLS fiber and 5G on two routers, BGP default timers | Paths are right, but 180 seconds of detection breaks the 30-second limit |
| **Same, with fast detection and tracked gateway** | Meets all |

**Choice.** R1 holds the MPLS fiber, R2 the 5G link; encrypted tunnels on both, with BFD or tight tunnel timers; the first-hop protocol follows the WAN state of R1; a transit link joins the routers. QoS on R2 reserves 10 Mbit/s for scanning and drops the rest first. A quarterly test covers a pulled fiber and a powered-off R1.

<!-- section: key-points -->
## Key points

- Parallel paths raise availability only if they are independent; one shared duct cancels the gain.
- Dual-homed survives a link; multihomed survives a provider; two routers survive a device.
- Design both directions: addressing, stateful devices, inbound preference, no accidental transit.
- Two default routes are enough for redundancy; a full table buys better exit choice only.
- A floating static route needs a probe when the interface can stay up during a failure.
- The backup needs enough capacity for the critical classes, the same security, and regular tests.
