The bank of chapter 15 buys a VPN access of 100 Mb/s on a port of 1 Gb/s. The contract has three classes: voice up to 10 Mb/s, business traffic with 40 Mb/s guaranteed and 60 Mb/s at most, and the rest. Chapter 15 explained marks and trust. This chapter configures the contract: classify and mark at the entrance, police the excess, shape the exit, and drop early when a queue grows.

<!-- section: mqc-structure | objectives: 4.5.1 -->
## One structure, three parts

Both systems use the modular QoS command line (MQC):

1. A **class map** says which packets belong to a class.
2. A **policy map** says what to do with each class.
3. A **service policy** attaches the policy map to an interface, in one direction.

The order of the classes counts: a packet belongs to the **first** class that matches. What matches nothing goes to `class-default`, which exists even if you don't write it.

Three rules of IOS XR: a class without an action is removed from the policy without a warning; a main interface and its subinterface can't both have a policy in the same direction; and a change of an attached policy resets its counters.

| | IOS XR | IOS XE |
| --- | --- | --- |
| Several `match` lines without a keyword | `match-any`: one is enough | `match-all`: all must be true |
| End of a map | `end-class-map`, `end-policy-map` | None |
| Applied | At `commit` | At each line |

> **Exam trap.** The same class map without `match-any` or `match-all` has opposite meanings on the two systems. On IOS XE, two lines `match dscp ef` and `match dscp cs5` without `match-any` match nothing: a packet has only one DSCP.

<!-- section: classification-marking | objectives: 4.5.1 -->
## Classify and mark

**Classification** reads the packet. **Marking** writes something for the next decision, on this router or on the next ones.

| Mark | Command | Travels to the next router? | Use |
| --- | --- | --- | --- |
| DSCP | `set dscp` | Yes, end to end | Changes the customer's own mark |
| EXP of the new labels | `set mpls experimental imposition` | Yes, in the MPLS core | Provider's class, customer's DSCP intact |
| EXP of the top label | `set mpls experimental topmost` | Yes, until this label is removed | Changes the class inside the core |
| CoS | `set cos` | Until the end of this Ethernet link | Layer 2 access |
| QoS group, discard class | `set qos-group`, `set discard-class` | **No**: local to the router | Carry a decision from the input to the output |

Direction matters. On IOS XR:

| Direction | Actions and matches limited to it |
| --- | --- |
| Input policy | `set mpls experimental imposition`, `set qos-group`, `set discard-class` |
| Output policy | `match qos-group`, `match discard-class`, queues by class |

The input side decides, the output side uses the decision.

The QoS group solves this: a packet arrives on PE2 with EXP 3 and leaves toward the CE without a label. The output policy can't read an EXP that is gone. So the input policy matches the EXP and sets a QoS group; the output policy matches the group. The customer's DSCP stays unchanged.

> **Exam trap.** `imposition` applies to labels that this router pushes, `topmost` to the label that is on top. On a P router that only swaps labels, a policy with `imposition` marks nothing.

<!-- section: ingress-policy | objectives: 4.5.1, 4.5.2 -->
## The contract at the entrance

PE1 runs IOS XR. The policy marks the class in the label and leaves the DSCP alone:

```text
class-map match-any VOICE
 match dscp ef
 end-class-map
!
class-map match-any BUSINESS
 match dscp af31
 end-class-map
!
policy-map BANK-IN
 class VOICE
  set mpls experimental imposition 5
  police rate 10 mbps
   conform-action transmit
   exceed-action drop
  !
 !
 class BUSINESS
  police rate 40 mbps peak-rate 60 mbps
   conform-action set mpls experimental imposition 3
   exceed-action set mpls experimental imposition 2
   violate-action drop
  !
 !
 class class-default
  set mpls experimental imposition 0
 !
 end-policy-map
!
interface GigabitEthernet0/0/0/1
 service-policy input BANK-IN
```

On IOS XE, the policer of the business class is one line:

```text
police cir 40000000 pir 60000000 conform-action set-mpls-experimental-imposition-transmit 3 exceed-action set-mpls-experimental-imposition-transmit 2 violate-action drop
```

If the bank sends 75 Mb/s of business traffic for a long time:

| Part | Rate | Result |
| --- | --- | --- |
| Conform | 40 Mb/s | Enters with EXP 3 |
| Exceed | 20 Mb/s | Enters with EXP 2: first to be dropped if the core is congested |
| Violate | 15 Mb/s | Dropped now |

Write the actions explicitly.

<!-- section: policing | objectives: 4.5.2 -->
## Policing: buckets of tokens

A **policer** measures the rate and decides at once: send, change the mark or drop. It never keeps a packet.

It works with a **token bucket**. Tokens arrive at the contracted rate, and the bucket has a limited size, the **burst**. A packet passes as conform if the bucket contains enough tokens for its size. The burst accepts short peaks above the rate; if it is too small, a policer drops traffic whose average respects the contract.

| Policer | Buckets | Results |
| --- | --- | --- |
| One rate, two actions | One, filled at the CIR | Conform, exceed |
| Two rates, three actions | Two: C filled at the **CIR** (committed), P filled at the **PIR** (peak) | Conform, exceed, violate |

With two rates (RFC 2698), a packet is compared with P first, then with C. Take a packet of 1,500 bytes:

| Tokens in P | Tokens in C | Result | Tokens removed |
| --- | --- | --- | --- |
| 1,000 | 500 | Violate: P is too low | None |
| 4,000 | 1,000 | Exceed: P is enough, C isn't | From P only: 2,500 remain |
| 4,000 | 3,000 | Conform | From both: 2,500 and 1,500 remain |

Policers can have two levels. On IOS XE, a packet passes the child, then the parent, which can still drop it. On IOS XR, `child-conform-aware` in the parent protects what conforms in the child, if the line card supports it. And `police rate percent` counts from the parent's rate in a child policy, from the link rate in a policy with one level.

> **Exam trap.** Exceed doesn't mean dropped. It means above the CIR and within the PIR, or simply above the rate with one rate. The configured **action** decides.

<!-- section: shaping | objectives: 4.5.2 -->
## Shaping: wait instead of dropping

A **shaper** also limits a rate, but it puts the excess in a queue and sends it later.

| | Policing | Shaping |
| --- | --- | --- |
| Excess | Dropped or marked at once | Delayed, then dropped only if the queue is full |
| Delay | None added | Added |
| Usual place | Input of the PE, to enforce the contract | Output toward a slower service, to respect a contract |
| Changes the mark | Possible | No |

The two work as a pair. The bank's router has a port of 1 Gb/s and a contract of 100 Mb/s. If it sends bursts at 1 Gb/s, PE1's policer drops them. If the CE shapes to 100 Mb/s, the same bursts wait a moment and pass.

A queue forms only where the traffic waits. A port of 1 Gb/s that sends 100 Mb/s is never full, so its queues do nothing: the drops happen elsewhere, without regard for the classes. A **hierarchical policy** creates the congestion here. The parent shapes everything to 100 Mb/s, the child shares this rate between the classes. On PE1, toward the bank:

```text
policy-map BANK-OUT
 class class-default
  shape average 100 mbps
  service-policy BANK-QUEUES
 !
 end-policy-map
!
interface GigabitEthernet0/0/0/1
 service-policy output BANK-OUT
```

`BANK-QUEUES` is the child policy, with a priority queue for voice and a share for the others. On IOS XE, the form is `shape average 100000000`, in bits per second.

A voice class with `priority` needs a policer: without a limit, it could take the bandwidth of all the others.

> **Exam trap.** "Drops at the provider although the average rate is respected" → shape on the sender. "The queues never fill although customers complain" → the port is faster than the service: add a parent shaper.

<!-- section: congestion-avoidance | objectives: 4.5.2 -->
## Congestion avoidance: tail drop and WRED

A queue has a limit. A longer one drops less but delays more. By default, when it is full, every new packet is dropped: this is **tail drop**. It has two faults. It doesn't distinguish important packets, and it hits many TCP connections at the same moment. They all slow down together, then all accelerate together.

**WRED** (weighted random early detection) drops a few packets **before** the queue is full. Some TCP senders slow down at different moments, and the queue stays short. *Weighted* means that each mark has its own thresholds. The queue limit looks at the **present** depth, so a sudden burst can still cause tail drops. WRED compares its thresholds with the **average** depth, so it doesn't punish a short burst:

| Average depth | Action |
| --- | --- |
| Below the minimum threshold | Everything enters the queue |
| Between the two thresholds | Random drops, more and more frequent |
| Above the maximum threshold | Everything with this mark is dropped |

This extract is the output policy of PE1 toward the core, on IOS XR:

```text
class-map match-any CORE-BUSINESS
 match mpls experimental topmost 2 3
 end-class-map
!
policy-map CORE-OUT
 class CORE-BUSINESS
  bandwidth remaining percent 60
  random-detect exp 2 10 ms 20 ms
  random-detect exp 3 20 ms 40 ms
 !
 class class-default
  bandwidth remaining percent 40
  random-detect default
 !
 end-policy-map
```

Read it with an average depth of 25 ms. EXP 2 is above its maximum of 20: all these packets are dropped. EXP 3 is between 20 and 40: a part is dropped. The traffic above the CIR is dropped first: this is the purpose of the marking.

On IOS XE, `random-detect` works with the IP precedence by default and `random-detect dscp-based` with the DSCP. A line such as `random-detect dscp af31 20 40 10` gives the minimum, the maximum and the denominator: 10 means 1 packet in 10 dropped at the maximum threshold.

Two conditions:

- WRED needs a queue. The class must have `bandwidth`, `bandwidth remaining` or a shaper.
- WRED helps only if the senders slow down, as TCP does. Voice over UDP doesn't react: keep it in the priority queue, without WRED.

> **Exam trap.** Thresholds of the better mark must be **higher**. If EXP 3 has lower thresholds than EXP 2, the guaranteed traffic is dropped before the excess.

<!-- section: qos-counters | objectives: 4.5.1, 4.5.2 -->
## Verify with the counters

The command is the same on both systems, `show policy-map interface`. On IOS XR, `show policy-map targets` lists the interfaces that use a policy. The bank says that calls are cut (IOS XR, one class):

```text
RP/0/RP0/CPU0:PE1#show policy-map interface GigabitEthernet0/0/0/1 input
GigabitEthernet0/0/0/1 input: BANK-IN
Class VOICE
  Classification statistics          (packets/bytes)     (rate - kbps)
    Matched             :         75000/15000000         15000
    Transmitted         :         50000/10000000         10000
    Total Dropped       :         25000/5000000          5000
  Policing statistics                (packets/bytes)     (rate - kbps)
    Policed(conform)    :         50000/10000000         10000
    Policed(exceed)     :         25000/5000000          5000
    Policed(violate)    :             0/0                0
    Policed and dropped :         25000/5000000
```

The bank sends 15 Mb/s of voice, and the contract accepts 10. One packet in three is dropped. More bandwidth in the core changes nothing. The bank must send fewer calls or buy more voice.

| Evidence | Cause |
| --- | --- |
| A class with `Matched` at zero | Wrong mark, wrong direction, or a class placed before it takes the packets |
| `Policed(exceed)` equal to `Policed and dropped` | The policer drops the excess, not the queue |
| `Taildropped` increases, policer at zero | The queue is full: congestion or a shaper |
| Everything in `class-default` | The marks of the customer aren't those of the class maps |
| QoS works in the core, not at the exit | The label has gone: use a QoS group |

<!-- section: key-points -->
## Key points

- Class map, policy map, service policy. First matching class wins. Default: `match-any` on IOS XR, `match-all` on IOS XE.
- `imposition` marks the labels that are added, `topmost` the top label. QoS group and discard class never leave the router.
- Police: drop or mark at once. Shape: delay in a queue, output side.
- Two rates: up to CIR conform, up to PIR exceed, above violate. The action decides, not the name.
- Parent shaper with a child policy when the port is faster than the service.
- WRED: random drops on the average depth, higher thresholds for the better mark, only with a queue and TCP.
