Chapter 41 decided which packets matter. This chapter decides what happens to them at the points of congestion. Three tools do the work: a policer refuses the excess, a shaper delays it, and a queue decides who waits. Most faulty designs use the right tool on the wrong side of the link, or forget that the provider applies its own.

<!-- section: police-or-shape | objectives: 4.2.2, 4.2.3 -->
## Shape or police: a choice about the excess

| | Shaping | Policing |
|---|---|---|
| Excess traffic | Buffered and sent later | Dropped or re-marked at once |
| Cost | Delay, jitter, memory | Loss; TCP reduces its window |
| Direction on IOS XE | Outbound only | Inbound or outbound |
| Natural place | Sender side of a contract slower than the port | Receiver side of a contract; trust boundary; cap on a priority queue |
| Failure mode | Deep buffers make real-time traffic late | A burst size that is too small keeps TCP far below the configured rate |

The table follows Cisco's [comparison of policing and shaping](https://www.cisco.com/c/en/us/support/docs/quality-of-service-qos/qos-policing/19645-policevsshape.html). One picture helps: the provider **polices** at its edge, so the customer **shapes** before that edge. The drops then happen in your queues, by your priorities, instead of at random in the provider's network.

| Requirement | Tool |
|---|---|
| "Don't exceed the contracted rate, avoid loss" | Shape outbound |
| "Limit traffic arriving from a user port or a partner" | Police inbound: you cannot shape what has already arrived |
| "Voice must never use more than 8 Mbit/s" | Police the priority class; shaping would delay it |
| "Excess may pass if there is room, but goes first under congestion" | Police with markdown (AF31 to AF32 or AF33) and WRED downstream |
| "Limit backups at night, no drops" | Shape the class |

**Size the burst for TCP.** TCP can send one round-trip time of data in a burst: at 100 Mbit/s and 40 ms, 500,000 bytes. A policer that accepts far less drops packets although the average rate is low.

**Police near the source.** There is no reason to carry traffic across the network and drop it at the far end. When you mark down instead of dropping, stay inside the AF class: a two-rate policer keeps AF31 within the committed rate, marks the middle zone AF32 or AF33, and drops above the peak. Changing the **class** of the excess packets sends one flow through two queues and reorders it.

> **Exam trap.** A policer on the enterprise's own WAN output is rarely the answer to "traffic exceeds the contract": it obeys the rate but discards bursts that a shaper would have absorbed. A shaper on input is never an answer.

<!-- section: subrate-shaping | objectives: 4.2.2, 4.2.4 -->
## The invisible bottleneck: shape, then queue

A site buys 40 Mbit/s and receives a Gigabit Ethernet port. The router sees an uncongested 1 Gbit/s interface, so its queues stay empty and its priority policy **never acts**. Congestion occurs a few meters further, in a provider device that polices without looking at your priorities.

The design is a hierarchical policy: a parent shaper at the contracted rate creates the congestion where you control it, and a child policy queues inside that rate.

```text
policy-map WAN-PARENT
 class class-default
  shape average 40000000
  service-policy WAN-CHILD
interface GigabitEthernet0/0/0
 service-policy output WAN-PARENT
```

Points to settle at design time:

- **Rate accounting.** On Ethernet, the router's scheduler counts the Layer 2 header (14 bytes) but not the frame check sequence (4) or the preamble and gap (20). If the provider counts more, small packets (voice) exceed the contract although the shaper respects it: a 200-byte packet is 214 bytes for one and 238 for the other. Shape slightly below the contract, or adjust the overhead.
- **Priority passes through the parent.** Priority packets count in the shaped rate and are served first at the parent. If two priority levels exist in the child, they compete as equals at the parent.
- **Hub to spoke.** A shaper at the hub's own rate doesn't protect a small branch: a hub with 1 Gbit/s floods a 40 Mbit/s site. Shape **per destination site** at the hub: a class per site, or per-tunnel QoS on DMVPN and SD-WAN. If the sites add up to more than the hub's own service, add a shaper at the hub's rate above them; IOS XE supports [three levels](https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_mqc/configuration/xe-17/qos-mqc-xe-17-book/qos-hierar-sched.pdf) at most.
- **The other direction.** Your output policy protects traffic from the site. Traffic **towards** the site is queued by the provider's edge router, which is why the class mapping below matters.

> **Exam trap.** "The LLQ is configured, but voice breaks up when the 100 Mbit/s service on a 1 Gbit/s port is full" describes a missing shaper, not a priority queue that is too small.

<!-- section: queuing-design | objectives: 4.2.4, 4.2.3 -->
## Queuing: size the priority queue, protect the others

Queuing gives guarantees only where congestion occurs, and it must exist at **every** such point. One best-effort hop breaks the chain.

| Queue | Design rule (Cisco guidance) | If ignored |
|---|---|---|
| Real time (strict priority) | At most about 33 % of the link; police or admit; no WRED | Data applications slow down sharply, or starve |
| Control and signaling | Small, dedicated bandwidth | Routing neighbors or calls lost under load |
| Assured data (AF classes) | Bandwidth guarantee, DSCP-based WRED | Tail drop synchronizes TCP flows |
| Default | At least 25 % of the link | The many unlisted applications suffer first |
| Scavenger | Minimal, about 1 % | Entertainment takes capacity from default |

The figures come from the [EasyQoS design guide](https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Dec2017/APIC-EM-EasyQoS-DesignGuide-Dec2017.pdf). The 33 % is a **recommendation** based on tests, not a limit of the software. It covers the **sum** of all strict priority classes, so voice 20 % plus video 25 % breaks it.

**Why priority needs a cap.** The scheduler serves strict priority first. Without a policer, it can consume the whole interface. The [IOS XE scheduling guide](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-scheduling.html) offers two:

- a **conditional** policer (`priority 8000`) acts only during congestion: voice may use idle bandwidth, but its behavior changes with the load;
- an **explicit** policer (`priority` plus `police`) always acts: predictable, and easy to align with a provider that always polices.

**Voice and video in the same priority queue?** Large video packets and bursts delay small voice packets. Options: two priority levels, voice in level 1 and video in level 2; or voice alone in priority, and adaptive video in a bandwidth queue. Prefer the second on slow links and for conferencing that adapts its rate.

**Bandwidth guarantees** are minimums, not caps. `bandwidth remaining percent` shares what priority leaves, and adapts when the shaped rate changes, so one template fits many sites. Inside such a class, all flows share one queue by default; `fair-queue` creates 16 flow queues, so a large flow doesn't delay the small ones. It is useless in a policy on a tunnel interface, where all packets have the same outer header.

**WRED** drops early so that TCP flows slow down at different times. It fits queues with mostly TCP. It has no place in the voice queue: voice doesn't slow down, so an early drop is pure loss.

**Buffers.** A longer queue turns loss into delay. That helps a backup and harms a video call. "Increase the queue limit" never answers a latency requirement. Size the queue from the accepted delay: 100 ms at 20 Mbit/s is 250,000 bytes.

**On switches**, queues are few: a Catalyst 9300 port has eight, of which at most two have priority. Several DSCP values share a queue, so group them by behavior, as [RFC 5127](https://www.rfc-editor.org/rfc/rfc5127.txt) does: elastic with elastic, real time with real time.

<!-- section: provider-mapping | objectives: 4.2.4, 4.2.3 -->
## End to end: mapping to the provider's classes

A provider typically sells four to eight classes. Each has a list of accepted DSCP values, a share of the rate and a rule for the excess. Ask for all of it in writing, with the rule for **unknown** DSCP values, which many networks treat as best effort and often rewrite to 0.

Mapping rules:

1. **Rewrite at your WAN edge, on output**, to the values that the contract accepts. A class that arrives with an unlisted DSCP lands in default, and nothing in your configuration shows it.
2. **Match the sizes.** If the provider's real-time class is 20 % of the rate, cap your priority class at 20 % as well. Sending 30 % of EF means that the provider drops a third of it, equally across all calls. When the contract changes, reduce a shrinking class on your routers first (admission, then policer), but raise a growing class at the provider first.
3. **Don't mix TCP and UDP under pressure.** In a shared provider class, video over UDP often doesn't slow down after a loss, while TCP does. Video wins and transactions collapse ([RFC 2914](https://www.rfc-editor.org/rfc/rfc2914.txt) shows the effect). Separate them if the number of classes allows it.
4. **Keep your own queues.** You can run eight queues towards a four-class provider: your router still orders traffic within each provider class.
5. **Plan the return.** If the provider rewrites the DSCP, or your own output does (rule 1), the far site must reclassify on input. A tunnel avoids this: the provider sees and changes only the outer header.
6. **Two providers, two maps.** After failover, traffic meets another list of classes. Each output interface needs its own rewrite.

Over the Internet, no class exists after your router. You can still shape and queue on your side, and per site at the hub; you cannot ask for an SLA.

> **Exam trap.** "The provider honors DSCP" isn't enough. If signaling is marked CS3 and the contract lists EF, AF31 and AF21, signaling is best effort in the core.

<!-- section: worked-example | objectives: 4.2.2, 4.2.3, 4.2.4 -->
## Worked example: a 40 Mbit/s insurance branch

**Requirements.** Gigabit handoff, 40 Mbit/s contract. (1) 60 simultaneous calls with no loss; (2) video meetings, 8 Mbit/s, which adapt their rate; (3) at least 10 Mbit/s for the claims application at any time; (4) backups use only what is left.

**Provider contract.** Real time (EF) 8 Mbit/s, excess dropped; critical (AF31) 10; business (AF21) 12; default 10.

**Voice sizing.** A G.711 call with 20 ms packets is 200 bytes, 50 times per second: 80 kbit/s at Layer 3, about 87 with Ethernet framing. Sixty calls need about 5.3 Mbit/s.

| Option | Verdict |
|---|---|
| Priority queue on the Gigabit port, no shaper | Queue never fills; the provider drops at random: fails 1 and 3 |
| Police all output at 40 Mbit/s | Same loss, only closer: fails 1 |
| Shape; voice and video both EF, 14 Mbit/s | Exceeds the 8 Mbit/s real-time class: calls lose packets, fails 1 |
| Shape; voice priority; video and claims together in AF31 | 18 Mbit/s offered to a 10 Mbit/s class; video crowds out TCP: fails 3 |
| **Shape; voice priority capped at 8; video in AF31; claims in AF21** | Meets all |

**Choice.** Parent shaper at 40 Mbit/s, or slightly less after the overhead check. The child policy divides it:

| Internal class | Queue | Under congestion | Sent as | Provider class |
|---|---|---|---|---|
| Voice | Priority, explicit policer | 8 Mbit/s | EF | Real time |
| Video meetings | 26 % of the remaining 32 | 8.3 | AF31 | Critical |
| Signaling | 3 % | 1.0 | AF31 | Critical |
| Claims application | 33 % | 10.6 | AF21 | Business |
| Network management | 3 % | 1.0 | AF21 | Business |
| Routing | 5 % | 1.6 | CS6 | As agreed with the provider |
| Backup | 1 % | 0.3 | 0 | Default |
| Default | 29 % | 9.3 | 0 | Default |

Each group stays within its provider class: 9.3 of 10, 11.6 of 12, 9.6 of 10. Priority is 20 % of the link, under the 33 % guideline. Voice has headroom for about 30 more calls; beyond that, admission control must refuse them, because the policer would damage all calls.

**The hub** needs the mirror image: a shaper for this branch at 40 Mbit/s, with the same child policy. Without it, a file download from the data center fills the branch link in the other direction and requirement 1 fails for the listener at the branch.

**Accepted cost.** Default gets 23 % of the link, a little under the 25 % guideline, because the contract is tight. A changed contract means a changed shaper and map on both ends.

<!-- section: key-points -->
## Key points

- Shape outbound to respect a contract; police inbound at the edge and on priority classes.
- A port faster than its service needs a parent shaper, or the child queues never act.
- At the hub, shape per destination site.
- Strict priority: about 33 % of the link in total, policed, no WRED. Default: about 25 %.
- A conditional policer acts only under congestion; an explicit one always acts.
- Map DSCP to the provider's list at your output, match class sizes, and keep UDP video away from TCP transactions.
- Mark down within the same AF class to avoid reordering.
