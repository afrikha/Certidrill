A branch has 25 calls in progress over a 20-Mbps WAN service, and someone starts a large download. Without a queueing policy, voice packets wait behind the file. **Low latency queuing (LLQ)** is the answer on IOS XE routers: one strict priority queue for voice, with a limit, and guaranteed bandwidth for the other classes. The exam topic names its three objects: class map, policy map and service policy. This chapter covers objective 6.4.1. It builds one configuration for a branch router, sizes it, then finds its faults. Markings and trust are in chapter 62.

<!-- section: llq-model | objectives: 6.4.1 -->
## What LLQ adds to ordinary queues

A queue matters only during **congestion**, when more traffic wants to leave than the link can carry.

| Mechanism | How the class is served | Good for |
| --- | --- | --- |
| **CBWFQ** (class-based weighted fair queuing), command `bandwidth` | A guaranteed minimum; can use more when the link has room | Video, signaling, important data |
| **LLQ**, command `priority` | Always first, before every other queue | Voice |
| `class-default` | What is left | Everything that no class matched |

LLQ is therefore CBWFQ plus one strict priority queue. `bandwidth` promises **how much**, but the packets may still wait for their turn. `priority` promises **when**: at once. Voice needs the second, because a packet that arrives too late is as bad as a lost one (chapter 61).

A queue that always goes first could take the whole link. This is why the priority class has a **limit**, and why the traffic above it is dropped during congestion, not queued. The limit must therefore be right.

The configuration always has the same three steps:

1. **Class map**: which packets? (`class-map`, `match`)
2. **Policy map**: what to do with each class? (`policy-map`, `class`, `priority` or `bandwidth`)
3. **Service policy**: on which interface, in which direction? (`service-policy output`)

A policy map that isn't attached has no effect.

<!-- section: class-map | objectives: 6.4.1 -->
## Step 1: the class maps

The WAN router trusts the markings that the access switch set or checked, so it only reads the DSCP. Cisco's validated designs for collaboration use one class per queue:

```text
class-map match-any VOICE
 match dscp ef
class-map match-any VIDEO
 match dscp af41
 match dscp af42
class-map match-any SIGNALING
 match dscp cs3
```

- **`match-any`**: one of the `match` lines is enough.
- **`match-all`**: every line must be true. It is the **default** when you type neither keyword.
- Several values on one line, such as `match dscp af41 af42`, mean "one of these values", even in a `match-all` class.
- `match dscp` covers IPv4 and IPv6.

> **Exam trap.** `class-map VIDEO` with `match dscp af41` on one line and `match dscp af42` on the next matches nothing: the class is match-all, and a packet has only one DSCP. Use `match-any`, or put both values on the same line.

**Signaling needs its own look.** The table of chapter 14 marks call signaling CS3. But a router that runs CUBE creates its own SIP messages, and the documented defaults of its dial peers are EF for media, AF41 for video and **AF31 for signaling**. With the class above, these messages miss the class SIGNALING and end in `class-default`. Align the marking on the dial peer:

```text
dial-peer voice 200 voip
 ip qos dscp cs3 signaling
```

You can also add `match dscp af31` to the class, if no other application uses AF31 on this network.

<!-- section: policy-map | objectives: 6.4.1 -->
## Step 2: the policy map

```text
policy-map WAN-QUEUES
 class VOICE
  priority 2400
 class VIDEO
  bandwidth 6000
  random-detect dscp-based
 class SIGNALING
  bandwidth 400
 class class-default
  fair-queue
```

Values are in kbps. Read it as follows:

- **VOICE** is served first. During congestion, it can't use more than 2,400 kbps.
- **VIDEO** has at least 6,000 kbps. `random-detect dscp-based` (WRED, weighted random early detection) starts to drop packets before the queue is full, according to their DSCP. Opportunistic video (AF42) is dropped earlier than AF41.
- **SIGNALING** has at least 400 kbps. It is small, but without it, calls set up slowly or fail. It doesn't need the priority queue.
- **class-default** always exists, even if you don't write it. `fair-queue` shares its bandwidth between flows.

The router tests the classes **from top to bottom**, and a packet belongs to the **first** class that it matches.

The command `priority` has three forms, which treat excess voice differently:

| Form | No congestion | Congestion |
| --- | --- | --- |
| `priority 2400` or `priority percent 12` | Voice can go above the rate | Dropped above the rate |
| `priority` with `police cir 2400000` in the class, excess dropped | Dropped above the rate | Dropped above the rate |
| `priority` alone | No limit | No limit: it can starve the other queues |

The first form is a **conditional** limit. Its weakness is that a rate set too low stays hidden while the link is quiet, then calls become bad suddenly. The second form always behaves the same way. Note the units: `priority` and `bandwidth` take kbps, `police cir` takes bps.

Rules for combining commands:

- `priority` and `bandwidth` can be in the same policy map, but **never in the same class**.
- If the priority class has no limit, IOS XE rejects `bandwidth` in the other classes: nothing can be guaranteed. Give the priority class a limit, or use `bandwidth remaining`, which only shares what is left.
- The classes with `bandwidth` must all use the same unit: kbps or percent. The unit of `priority` can be different.
- On IOS XE, the priority and bandwidth percentages can't add up to more than 99 percent of the interface.
- `class-default` can't be a priority class.
- If two classes have `priority` without levels, both feed **one** priority queue. A burst of video then delays voice. In Cisco's collaboration design, video stays in a `bandwidth` class.

> **Exam trap.** `bandwidth` is a minimum, not a maximum: a class can use more when the others are quiet. The rate of `priority` isn't lost either: with few calls, the other classes use what voice leaves.

<!-- section: priority-size | objectives: 6.4.1 -->
## How much for the priority queue?

Start from the number of calls. The queue counts the IP packet and the **Layer 2 header**, but not the CRC of the Ethernet frame. The WAN of the branch uses a VLAN tag: 14 bytes of Ethernet and 4 bytes of tag, so 18 bytes per packet.

```text
G.711, 20 ms: 160 + 40 (IP, UDP, RTP) + 18 = 218 bytes per packet
One call:     218 x 8 x 50 / 1000          = 87.2 kbps in each direction
25 calls:     25 x 87.2                    = 2180 kbps
With about 10 percent of margin            = 2398, rounded to 2400 kbps
```

Three details change the figure:

- **Encryption.** An SRTP tag of 10 bytes adds 4 kbps per call: 25 x 91.2 = 2,280 kbps. It still fits.
- **Video calls.** Their audio is also marked EF, so it uses this queue too. Count it.
- **Direction.** The value covers one direction. Each router protects only what it sends.

The policy map protects voice from data. It doesn't protect voice **from voice**. With 30 calls, the queue receives 2,616 kbps for a limit of 2,400. During congestion, the router drops 216 kbps, about 8 percent. It doesn't know which call is the thirtieth, so all the calls can suffer.

The remedy is **call admission control**: Unified CM refuses the call that doesn't fit (chapter 12). Its locations count Layer 3 values, so the two settings are different for the same 25 calls:

| Setting | Value for 25 G.711 calls | Counts |
| --- | --- | --- |
| Audio bandwidth of the link in Unified CM | 25 x 80 = 2,000 kbps | IP packets |
| `priority` on the router | At least 2,180 kbps, here 2,400 | IP packets and Layer 2 header |

> **Exam trap.** Writing 2,000 kbps in both places looks consistent, but the priority queue is then too small for 25 calls: 2,000 / 87.2 gives 22.

<!-- section: service-policy | objectives: 6.4.1 -->
## Step 3: the service policy, and the parent shaper

Queueing works on traffic that **leaves** an interface. On IOS XE routers, a policy with queueing commands is attached in the **output** direction only. An input policy can classify, mark or police.

The branch has one more difficulty. Its physical interface runs at 1 Gbps, but the provider sells 20 Mbps and drops the rest. The interface is never full, so its queues never have to choose. The provider drops the excess without following your policy.

The solution is a **hierarchical policy**. A parent policy shapes everything to the rate of the service, which moves the congestion into the router. The child policy decides who goes first inside this rate.

```text
policy-map WAN-SHAPER
 class class-default
  shape average 20000000
  service-policy WAN-QUEUES
!
interface GigabitEthernet0/0/1.100
 encapsulation dot1Q 100
 service-policy output WAN-SHAPER
```

`shape average` takes bps: 20,000,000 is 20 Mbps. The child has no direction, because it is attached to a class, not to an interface. The guarantees fit in the shaped rate: 2,400 + 6,000 + 400 = 8,800 kbps, and 11,200 kbps remain.

> **Exam trap.** With a flat policy on this 1-Gbps interface, `priority percent 12` means 12 percent of the interface, so 120 Mbps, not 12 percent of the 20-Mbps service. The limit no longer protects anything.

The other end needs the same work. A head office that sends to several branches needs one shaper for each branch, at the rate of that branch, with its own LLQ. With a single shaper at the rate of the head office, the provider still drops what exceeds the service of a branch. If only the branch hears bad audio, look at the output policy of the **head office** router: it sends the voice that the branch receives.

<!-- section: verify-diagnose | objectives: 6.4.1 -->
## Checking the policy and finding the fault

`show class-map` and `show policy-map` show the configuration. Only `show policy-map interface` shows what an attached policy really does. This extract was taken after five minutes with 30 calls and a full link:

```text
BR1# show policy-map interface GigabitEthernet0/0/1.100 output
    (extract: class VOICE of the child policy)
    Class-map: VOICE (match-any)
      450000 packets, 98100000 bytes
      5 minute offered rate 2616000 bps, drop rate 216000 bps
      Match: dscp ef (46)
      Priority: 2400 kbps, burst bytes 60000, b/w exceed drops: 37156
```

Read the lines in this order:

1. **Packets**: is voice in the class? Yes. The classification works.
2. **Offered rate** against the priority rate: 2,616 kbps for 2,400.
3. **`b/w exceed drops`**: the packets dropped because the class went above its limit. The counter confirms the overload.

There are more calls than planned. Either admission control must stop at 25 calls, or the queue must grow to 30 x 87.2 = 2,616 kbps plus a margin.

| What you see | Cause | Correction |
| --- | --- | --- |
| The interface shows no policy | The policy map isn't attached | `service-policy output` on the WAN interface |
| Class VOICE stays at 0 packets during a call, and `class-default` grows | The voice packets don't arrive with EF | Marking and trust on the access switch (chapter 62) |
| `b/w exceed drops` grows with the number of calls | More voice than the limit | Admission control, or a larger limit |
| No drop in the router, bad audio when the service is full | No parent shaper: the provider drops | Shape to the rate of the service |
| Voice is good, but calls set up slowly when the link is full | Signaling is in `class-default` | Check CS3 and AF31, and the class SIGNALING |
| Audio is bad in one direction only | The sending router has no correct policy | Correct the output policy at the other end |

> **Exam tip.** Raising the priority rate can't repair a class that counts 0 packets.

<!-- section: key-points -->
## Key points

- Three objects, in order: class map (which packets), policy map (what to do), service policy (where and in which direction).
- `priority` gives strict priority with a limit; `bandwidth` gives a guaranteed minimum. Never both in one class.
- A class map without a keyword is match-all: two different DSCP lines never match. The first matching class wins.
- `priority` with a rate drops the excess during congestion only; with an explicit policer, always; without a limit, it can starve the other queues.
- Size the queue from the number of calls with the Layer 2 header: 87.2 kbps for G.711 with 18 bytes. Admission control keeps the number of calls below this limit.
- Queueing is applied on output. If the service is slower than the interface, a parent shaper is needed.
- CUBE marks signaling AF31 by default: align it with the signaling class.
- Diagnosis: `show policy-map interface`, then packets, offered rate and `b/w exceed drops`.
