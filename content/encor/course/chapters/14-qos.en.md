Quality of service (QoS) decides which packets go first, which wait and which are dropped when a link is congested. On IOS XE every QoS feature is configured with the Modular QoS CLI (MQC): class maps classify traffic, policy maps say what to do with each class, and `service-policy` attaches the policy to an interface in one direction. ENCOR objective 1.4 is "Interpret QoS configurations": the exam shows a configuration or a `show policy-map interface` output and asks what happens to a given packet, which class it lands in, whether excess traffic is dropped, re-marked or delayed, and how much bandwidth a class gets under congestion.

<!-- section: markings | objectives: 1.4.1 -->
## Why QoS, and the markings it reads

Congestion happens where traffic from a fast link or from many links leaves through a slower one (a 1-Gbps LAN onto a 100-Mbps WAN circuit). Queues fill, and the router must choose. Real-time traffic suffers first: voice and interactive video need low delay, low jitter (variation of delay) and almost no loss, while bulk TCP transfers simply slow down.

Enterprise networks use the **DiffServ** model: each device treats a packet according to a marking carried in the packet, hop by hop, with no per-flow reservation (unlike IntServ and RSVP). The markings:

| Marking | Where | Size | Values |
| --- | --- | --- | --- |
| CoS (802.1p priority code point) | 802.1Q tag of an Ethernet frame | 3 bits | 0 to 7; lost when the frame leaves the VLAN trunk or is routed |
| IP Precedence | First 3 bits of the IPv4 ToS byte or IPv6 Traffic Class | 3 bits | 0 to 7; superseded by DSCP |
| DSCP (Differentiated Services Code Point) | First 6 bits of the same byte | 6 bits | 0 to 63; survives routing end to end |
| ECN | Last 2 bits of the same byte | 2 bits | Congestion signal, not a priority |

DSCP names and decimal values of the RFC 4594 service classes, the values the exam expects you to recognize:

| Service class (RFC 4594) | DSCP name | Decimal |
| --- | --- | --- |
| Network control (routing protocols) | CS6 | 48 |
| Telephony (voice bearer) | EF | 46 |
| Signaling (call control) | CS5 | 40 |
| Multimedia conferencing (video calls) | AF41, AF42, AF43 | 34, 36, 38 |
| Real-time interactive | CS4 | 32 |
| Multimedia streaming | AF31, AF32, AF33 | 26, 28, 30 |
| Broadcast video | CS3 | 24 |
| Low-latency data (transactions) | AF21, AF22, AF23 | 18, 20, 22 |
| OAM (management) | CS2 | 16 |
| High-throughput data (bulk) | AF11, AF12, AF13 | 10, 12, 14 |
| Standard (best effort) | DF (CS0) | 0 |
| Low-priority data (scavenger) | CS1 | 8 |

In AF*xy*, *x* is the class and *y* the drop precedence: inside one class, AF13 is dropped before AF12, which is dropped before AF11. A class selector CS*n* equals IP Precedence *n* (CS5 = 40 = precedence 5), so devices that read only precedence still treat it consistently.

**Trust boundary.** Markings are useful only if the network believes them. You classify and mark at the edge (the access switch port or the WAN router's LAN interface) and decide where markings from endpoints are trusted. On Catalyst 9300 switches, the default trust mode of a port is DSCP based: a received DSCP is kept unless a policy re-marks it.

> **Exam trap.** EF is 46, not 48: CS6 (48) is network control. And a higher AF drop precedence (AF13) means **more** likely to be dropped, not more important.

<!-- section: mqc | objectives: 1.4.1 -->
## Reading an MQC policy: class maps, policy maps, service policy

```text
R1(config)# ip access-list extended GUEST-WEB
R1(config-ext-nacl)# permit tcp 10.20.0.0 0.0.255.255 any eq 443
R1(config-ext-nacl)# exit
R1(config)# class-map match-any REALTIME
R1(config-cmap)# match dscp ef
R1(config-cmap)# match dscp af41
R1(config-cmap)# exit
R1(config)# class-map GUEST
R1(config-cmap)# match access-group name GUEST-WEB
R1(config-cmap)# exit
R1(config)# policy-map LAN-IN
R1(config-pmap)# class GUEST
R1(config-pmap-c)# set dscp cs1
R1(config-pmap-c)# exit
R1(config-pmap)# class class-default
R1(config-pmap-c)# set dscp 0
R1(config-pmap-c)# exit
R1(config-pmap)# exit
R1(config)# interface GigabitEthernet0/0/1
R1(config-if)# service-policy input LAN-IN
```

How to read it, rule by rule:

| Rule | Consequence for this policy |
| --- | --- |
| `class-map` without a keyword is **match-all**: every `match` line must be true | `GUEST` has one line, so match-all and match-any behave the same |
| `match-any`: one `match` line is enough | `REALTIME` matches DSCP 46 **or** 34; as match-all it would match nothing, since a packet has one DSCP |
| A packet is evaluated against the classes of the policy in order; the **first** matching class wins | Put specific classes before broad ones |
| Traffic that matches no class falls into `class-default` | Here every unmatched packet is re-marked to DSCP 0 |
| `class-default` with no action: FIFO queue with tail drop | No special treatment, not a drop |
| One policy per interface **per direction** (`input`, `output`) | `LAN-IN` is the only input policy that Gi0/0/1 can have; an output policy is separate |
| Queuing actions (`priority`, `bandwidth`, `shape`) are output only; input policies classify, mark and police | `LAN-IN` only marks, so `input` is valid |

`REALTIME` is defined but not used in `LAN-IN`: a class map does nothing until a policy map references it. Common `match` criteria: `match dscp`, `match ip dscp` (IPv4 only, where `match dscp` covers IPv4 and IPv6), `match cos`, `match access-group`, `match protocol` (NBAR application recognition), `match qos-group`. `set` actions: `set dscp`, `set cos`, `set qos-group` (an internal label, never sent on the wire).

> **Exam trap.** The GUEST packets are re-marked to CS1 and the rest to 0, including voice arriving with EF from the LAN. `class-default` with `set dscp 0` overrides every marking that did not match an earlier class: a classic "why does voice lose its priority after R1?" question.

<!-- section: policing-shaping | objectives: 1.4.1 -->
## Policing and shaping

Both limit a class to a rate; they differ in what happens to the excess.

| | Policing (`police`) | Shaping (`shape average`) |
| --- | --- | --- |
| Excess traffic | Dropped or re-marked at once (never queued) | Held in a buffer and sent later |
| Direction | Input or output | Output only |
| Effect on delay | None added; TCP sees drops | Adds delay and jitter; fewer drops |
| Typical use | Limit guests, re-mark out-of-contract traffic, protect a provider edge | Send no faster than the contracted rate of a WAN circuit slower than its physical port |
| Actions | conform, exceed, violate | Rate only (bits/s or percent) |

The policer's token bucket sorts each packet into a color. With a single rate (`police cir`), packets are conform (within CIR and burst) or exceed. With two rates (`police cir ... pir ...`): conform up to the CIR, exceed between CIR and PIR, violate above the PIR. Actions include `transmit`, `drop`, `set-dscp-transmit`, `set-prec-transmit` and `set-qos-transmit`.

```text
R1(config)# policy-map GUEST-LIMIT
R1(config-pmap)# class GUEST
R1(config-pmap-c)# police cir 2000000 bc 62500 pir 4000000 be 125000 conform-action transmit exceed-action set-dscp-transmit 8 violate-action drop
```

After the policy is applied with `service-policy input GUEST-LIMIT` on GigabitEthernet0/0/2, the interface of the guest subnet (Gi0/0/1 already has its input policy), the counters show how traffic was sorted:

```text
R1# show policy-map interface GigabitEthernet0/0/2
 GigabitEthernet0/0/2
  Service-policy input: GUEST-LIMIT
    Class-map: GUEST (match all)
      100000 packets, 50000000 bytes
      30 second offered rate 5000000 bps, drop rate 1000000 bps
      Match: access-group name GUEST-WEB
      police:
          cir 2000000 bps, conform-burst 62500, pir 4000000, peak-burst 125000
          conformed 40000 packets, 20000000 bytes; action: transmit
          exceeded 40000 packets, 20000000 bytes; action: set-dscp-transmit 8
          violated 20000 packets, 10000000 bytes; action: drop
          conformed 2000000 bps, exceed 2000000 bps violate 1000000 bps
```

Reading it: guests offer 5 Mbps; 2 Mbps pass unchanged, 2 Mbps pass re-marked to DSCP 8 (CS1, scavenger, so they are dropped first further on), and the 1 Mbps above the PIR is dropped, which is the drop rate.

Shaping example, for a 1-Gbps port on a 200-Mbps WAN service: `shape average 200000000` in `class-default` of an output policy (bits per second; `shape average percent` is also accepted). A shaper is often the parent of a queuing policy (`service-policy` under the shaped class), so that the queues see congestion at 200 Mbps instead of 1 Gbps.

> **Exam trap.** "Excess traffic is buffered" describes shaping, never policing. And a shaper cannot be applied in the input direction.

<!-- section: queuing | objectives: 1.4.1 -->
## Queuing and congestion avoidance

Queuing commands create one queue per class in an output policy. The scheduler serves them as follows:

| Command | Meaning |
| --- | --- |
| `priority` / `priority level 1` | Strict priority queue (LLQ): always served first. Level 2 is a second priority queue served after level 1 |
| `priority 20000` (kbps) | Priority queue with a conditional policer: limited to 20 Mbps **only during congestion** |
| `priority level 1` + `police cir ...` | Explicit policer: the rate is always enforced, congested or not |
| `bandwidth 30000` / `bandwidth percent 30` | Minimum guarantee (kbps or percent of the interface or parent shaper) when the link is congested; the class may use more if it is free |
| `bandwidth remaining percent 30` | Share of the bandwidth left over after priority and minimum guarantees |
| `shape average` | Maximum rate of the class |
| `random-detect` / `random-detect dscp-based` | WRED: random early drops as the queue grows, so TCP flows slow down at different times; the default precedence mode builds 8 drop curves (one per IP Precedence, with minimum thresholds rising with precedence, so precedence 0 drops earliest); `dscp-based` builds 64 curves, one per DSCP, so AF11, AF12 and AF13 can be given different thresholds |
| `queue-limit` | Depth of the queue; beyond it, tail drop |

A typical WAN edge output policy:

```text
R1(config)# policy-map WAN-OUT
R1(config-pmap)# class REALTIME
R1(config-pmap-c)# priority level 1
R1(config-pmap-c)# police cir 30000000
R1(config-pmap-c-police)# exit
R1(config-pmap-c)# exit
R1(config-pmap)# class GUEST
R1(config-pmap-c)# bandwidth remaining percent 5
R1(config-pmap-c)# exit
R1(config-pmap)# class class-default
R1(config-pmap-c)# bandwidth remaining percent 95
R1(config-pmap-c)# random-detect dscp-based
R1(config-pmap-c)# exit
R1(config-pmap)# exit
R1(config)# interface GigabitEthernet0/0/0
R1(config-if)# service-policy output WAN-OUT
```

Interpretation (for packets that reach Gi0/0/0 still marked; `LAN-IN` above would already have reset voice from Gi0/0/1 to 0): voice and video (EF, AF41) are served first but never above 30 Mbps, so they cannot starve the other queues; the bandwidth left is shared 5/95 between guests and everything else; inside `class-default`, WRED in DSCP mode keeps a separate drop curve per DSCP value, so AF13 can be set to drop before AF11 as the queue fills (in the default precedence mode, AF11, AF12 and AF13 all carry precedence 1 and share one curve). Without congestion, every class can use any free bandwidth except the priority class, which stays policed by its explicit policer.

On Catalyst 9300 switches, each port has eight egress queues, two of which can be given a priority (`priority level 1` and `priority level 2`: with two priority classes, one uses level 1 and the other level 2); the priority queue policer is single-rate two-color only, and a policy map cannot mix bandwidth types (for example `bandwidth percent` in one class and `bandwidth` in kbps in another).

> **Exam tip.** To answer "how much does class X get?", find the direction (only output queues), then the priority classes (served first, capped by their policer), then the `bandwidth` minimums, then the `bandwidth remaining` shares of what is left.

> **Exam trap.** `bandwidth` is a guarantee under congestion, not a limit: a class with `bandwidth percent 10` can use the whole link when it is idle. The limit is `shape` or `police`.

<!-- section: key-points -->
## Key points

- DSCP (6 bits, 0–63) survives routing; CoS (3 bits) lives in the 802.1Q tag only. EF = 46 (voice), AF41 = 34 (video), CS6 = 48 (routing), CS1 = 8 (scavenger), DF = 0.
- `class-map` defaults to match-all; match-any needs one true line. First matching class wins; unmatched traffic goes to `class-default`.
- One `service-policy` per interface per direction; input = classify, mark, police; output adds queuing and shaping.
- Policing drops or re-marks (conform, exceed, violate; CIR and PIR); shaping buffers excess traffic and works outbound only.
- `priority` = strict LLQ, policed (conditionally with a rate, always with an explicit `police`); `bandwidth` = minimum under congestion; `bandwidth remaining` = share of the leftover.
- WRED (`random-detect`) drops early and by marking (precedence mode by default, `dscp-based` for per-DSCP curves); tail drop happens when a queue is full.
