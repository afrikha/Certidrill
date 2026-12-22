AI traffic is bursty and synchronized: many GPUs send at line rate to the same destination, and a leaf port receives more than it can transmit. Three mechanisms decide what happens next. This chapter covers objective 3.1.1: Priority Flow Control (PFC) and its watchdog, Explicit Congestion Notification (ECN) with WRED, and Enhanced Transmission Selection (ETS), with the NX-OS 10.6(x) commands of each and the counters that tell them apart. Chapter 32 covers the RoCEv2 hosts and chapter 33 the complete policy, from classification to MTU.

<!-- section: three-mechanisms | objectives: 3.1.1 -->
## Three mechanisms, three questions

| | PFC | ECN | ETS |
| --- | --- | --- | --- |
| Standard | [IEEE 802.1Qbb](https://1.ieee802.org/dcb/802-1qbb/) | [RFC 3168](https://www.rfc-editor.org/rfc/rfc3168) | [IEEE 802.1Qaz](https://1.ieee802.org/dcb/802-1qaz/) |
| Question it answers | How do I avoid dropping this class **now**? | How do I make the senders **slow down**? | How is the link **shared** between classes? |
| Scope | One link, one priority | End to end, one flow | One egress port, all classes |
| Who acts | The neighbor stops sending | The switch marks, the receiver notifies, the sender slows | The scheduler of the port |
| Effect on innocent flows | Stops every flow of the class on the link | None: only marked flows slow down | Protects them |
| NX-OS policy | `type network-qos` plus an interface command | `type queuing` | `type queuing` |

A lossless fabric uses PFC and ECN together on the RoCEv2 queue. None of the three adds bandwidth: if a fabric is congested all the time, the answer is capacity or load distribution (chapter 34).

> **Exam trap.** "The storage flows in the same class also stop" points to PFC. "Only the flows that cause the congestion slow down" points to ECN. "Backup traffic takes the bandwidth of RoCEv2" points to ETS.

<!-- section: pfc-operation | objectives: 3.1.1 -->
## How PFC behaves on the wire

When the ingress buffer of a no-drop class crosses **xOFF**, the switch sends a pause frame to the neighbor on that link. When the buffer falls below **xON**, the neighbor may send again.

- The pause frame carries a **timer for each priority**, in quanta. A quantum is the time needed to send 512 bits at the port speed, the maximum is 65,535 quanta, and a timer of 0 means "resume". The longest single pause is therefore 65,535 × 512 bits, or 83.9 microseconds at 400 Gbps. Congestion that lasts longer needs a stream of pause frames.
- A pause frame is addressed to the neighbor only and is **never forwarded**. If the pause fills the buffers of the neighbor, that one sends its own pause upstream. Congestion spreads hop by hop toward the sources, and it reaches flows that do not use the congested port. This is **head-of-line blocking**.
- **Headroom** absorbs what is still on the cable when the pause leaves. Light needs about 5 ns per meter, so a 100-meter link has a round trip of about 1 microsecond, which is 50,000 bytes at 400 Gbps, plus the frames that both ends are already sending. Headroom grows with speed, length and MTU.

**Which frames belong to the class?** The [PFC chapter](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-priority-flow-control.html) makes a distinction that causes real failures:

| Frame received | Priority used for PFC |
| --- | --- |
| With a VLAN tag | The 802.1p value of the tag. DSCP and ACL classification do not apply |
| Without a VLAN tag | The `set qos-group` of the ingress QoS policy, usually from the DSCP |

> **Exam trap.** RoCEv2 marked with the correct DSCP but sent on a **trunk with 802.1p priority 0** does not enter the no-drop class. Send it untagged, or set the priority of the tag as well.

<!-- section: pfc-configuration | objectives: 3.1.1 -->
## Configuring and checking PFC

PFC needs both parts: a class declared no-drop for the whole switch, and PFC active on each interface.

```text
switch(config)# policy-map type network-qos AI-NQ
switch(config-pmap-nqos)# class type network-qos c-8q-nq3
switch(config-pmap-nqos-c)# pause pfc-cos 3
switch(config-pmap-nqos-c)# mtu 9216
switch(config-pmap-nqos-c)# exit
switch(config-pmap-nqos)# exit
switch(config)# system qos
switch(config-sys-qos)# service-policy type network-qos AI-NQ
switch(config-sys-qos)# exit
switch(config)# interface ethernet 1/1
switch(config-if)# priority-flow-control mode on
```

| Interface mode | Behavior |
| --- | --- |
| `auto` (default) | Advertises the no-drop CoS values with DCBXP. PFC works only if the peer has **exactly** the same no-drop CoS |
| `on` | Enables PFC whatever the peer says |
| `off` | Disables PFC on the port |

Rules from the guide:

- An interface QoS policy takes precedence over the system policy. Apply the same interface policy on all PFC interfaces, and change the PFC configuration when there is no traffic. A change of the network-qos policy can drop traffic on any port.
- For cables **longer than 100 meters**, the pause buffer thresholds must be configured (`pause buffer-size … pause threshold … resume threshold …` in an ingress queuing policy). The guide states this for the Nexus 9300-GX platforms and repeats it in the configuration procedure. Below that length, the setting is optional.
- Broadcast and multicast traffic is not supported in a no-drop queue.
- Add `receive` to `pause pfc-cos 3` for **asymmetric PFC**: the switch obeys the pauses it receives and sends none.
- The number of no-drop classes depends on the platform. One class for RoCEv2 is enough.
- On the Nexus 9808 and 9804, the PFC priority and the qos-group must have the same number.
- For troubleshooting, the global command `priority-flow-control override-interface mode off` disables PFC on all interfaces without changing their configuration.

Check the operational state and the counters (output format from Cisco's [RoCE storage paper](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/roce-storage-implementation-over-nxos-vxlan-fabrics.html)):

```text
switch# show interface priority-flow-control
Port               Mode Oper(VL bmap)  RxPPP      TxPPP
Ethernet1/1        On   On  (8)        9638881    12024
Ethernet1/2        On   On  (8)        0          0
Ethernet1/3        On   On  (8)        0          511
Ethernet1/5        Auto Off            0          0
```

- `VL bmap` is a bitmap of the no-drop priorities in hexadecimal: 8 is binary 1000, so priority **3**.
- **RxPPP** counts the pauses received. On Ethernet1/1 the *neighbor* is congested and asks this switch to wait.
- **TxPPP** counts the pauses sent. On Ethernet1/3 *this switch* cannot absorb what arrives and stops the neighbor.
- Ethernet1/5 is in `auto` and `Off`: the DCBXP negotiation did not succeed, and the class is not lossless there.

Look at the increase over time, not at the total. To find the origin of the congestion, follow the ports with a growing RxPPP, from switch to switch, to the last device that sends pauses without receiving any.

<!-- section: pfc-watchdog | objectives: 3.1.1 -->
## The PFC watchdog

A faulty NIC or a hung host can send pauses without end. The queue toward it never drains, and the pause spreads through the fabric. The watchdog drops the packets of that queue until the pauses stop.

```text
switch(config)# priority-flow-control watch-dog-interval on
switch(config)# priority-flow-control watch-dog interval 200
switch(config)# priority-flow-control watch-dog shutdown-multiplier 3
switch(config)# priority-flow-control auto-restore multiplier 10
switch(config)# interface ethernet 1/1
switch(config-if)# priority-flow-control watch-dog-interval on
```

| Setting | Default | Range | Effect in the example |
| --- | --- | --- | --- |
| `watch-dog interval` | 100 ms | 100 to 1000 ms | Polls the queue every 200 ms |
| `watch-dog shutdown-multiplier` | 1 | 1 to 10 | Shuts a stuck queue after 200 × 3 = **600 ms** |
| `auto-restore multiplier` | 10 | 0 to 100, never set 0 | Restores it after 200 × 10 = **2 s** without pause frames. A pause received in this time restarts the timer |
| `watch-dog-interval on interface-multiplier` (interface) | None | 1 to 10 | Replaces the shutdown multiplier on that port. Entering the command again without it removes it |

- The guide says that the watchdog "should be configured at global and also at an interface".
- It acts only on **no-drop queues**. The other queues of the port continue to work.
- With `watch-dog-interval on disable-action`, the switch writes a syslog message and does not shut the queue. Use it to observe before you enforce.
- `show queuing pfc-queue detail` shows the state of each queue, with its shutdown, restore and drop counters. `priority-flow-control recover interface ethernet 1/1 qos-group 3` restores a queue by hand.
- Some platforms do not support it: the 10.6(x) guide excludes the Nexus 9164E-NS4-O, where PFC also needs classification by DSCP, not by an access list.

A short interval can shut a queue during a long but legitimate congestion. A long one lets a storm block the fabric for longer.

> **Exam trap.** The watchdog limits the damage and does not repair the cause. A queue that is shut again after each restore means a NIC, a driver or a host to investigate.

<!-- section: ecn-wred | objectives: 3.1.1 -->
## ECN with WRED

With ECN, the switch warns the senders while there is still buffer left. It is WRED on the **egress queue** with the keyword `ecn`:

```text
switch(config)# policy-map type queuing AI-OUT
switch(config-pmap-que)# class type queuing c-out-8q-q3
switch(config-pmap-c-que)# random-detect minimum-threshold 950 kbytes maximum-threshold 3000 kbytes drop-probability 7 weight 0 ecn
```

| Queue depth | ECN-capable packet (ECT) | Packet that is not ECN-capable |
| --- | --- | --- |
| Below 950 KB | Sent unchanged | Sent unchanged |
| Between the thresholds | A share is marked CE, up to 7 % | A share is **dropped** by WRED |
| Above 3,000 KB | Every packet is marked CE | Dropped by WRED |
| Queue full | Dropped: marking does not create buffer | Dropped |

The last column explains a surprising symptom: a host that does not set the ECN bits loses packets in the "lossless" class before PFC reacts. This is also why the guide warns against WRED on a no-drop class, while Cisco's validated designs use it there **only with `ecn`** and with ECN-capable hosts. On CloudScale switches, the optional command `congestion-control random-detect forward-nonecn` lets non-ECN traffic pass the WRED thresholds and grow to the queue limit, where it is tail-dropped.

**Choosing the thresholds.** A low minimum marks early: short queues and low latency, but senders may slow down for small bursts and leave bandwidth unused. A high minimum keeps the links full, with longer queues and more risk of reaching PFC. The [2023 validated design](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cvd-for-data-center-networking-blueprint-for-ai.html) uses 150 KB and 3,000 KB, the [AI POD training design](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html) 950 KB and 3,000 KB.

Always write the thresholds. Without them, the default depends on the platform: marking starts at 100 KB on a Nexus 9300-GX2, and at 0 on a 9364E-SG2.

In every case the ECN thresholds must be reached **before** the PFC xOFF threshold. ECN is the normal control and PFC the safety net.

**AFD is the alternative to WRED**, and both cannot run on the system at the same time:

| | WRED with ECN | AFD with ECN |
| --- | --- | --- |
| Marks | All flows of the queue alike | Only elephant flows, in proportion to their rate |
| Main setting | Minimum and maximum thresholds | One target depth, for example `afd queue-desired 1500 kbytes ecn` (recommended at 100G) |
| Detection of elephants | None | Elephant trap, about 1 MB sent by default |
| Profile | None | `hardware qos afd profile`: `burst` is the default, `mesh` corrects faster and stays closer to the target, `ultra-burst` absorbs more |
| Not supported on | See the guide for each platform | Nexus 9808 and 9364E-SG2, among others |

> **Exam trap.** The switch only marks, and the next switches leave a CE mark unchanged. A switch never sends the congestion notification packet and never slows a sender itself. That exchange belongs to the hosts (chapter 32).

<!-- section: ets | objectives: 3.1.1 -->
## ETS: sharing the link

ETS gives each traffic class a guaranteed part of the bandwidth. If a class does not use its part, the others may take it, and strict-priority classes are served first. The NX-OS guide never uses the name ETS: it describes the same behavior with [queuing commands](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-queuing-and-scheduling.html).

| Command in the queue class | Meaning |
| --- | --- |
| `priority level 1` | Strict priority: served before the others, for small and urgent traffic such as CNPs |
| `bandwidth percent 60` | **Minimum** of 60 % of the link rate |
| `bandwidth remaining percent 90` | 90 % of what the priority queue leaves |
| `shape min 0 gbps max 100 gbps` | **Maximum** of 100 Gbps: the only real cap. It can be added to a class that has a bandwidth or priority setting |

When a priority queue exists, the other queues can only share the rest, so the designs use `bandwidth remaining percent`:

```text
switch(config)# policy-map type queuing AI-OUT
switch(config-pmap-que)# class type queuing c-out-8q-q7
switch(config-pmap-c-que)# priority level 1
switch(config-pmap-c-que)# class type queuing c-out-8q-q3
switch(config-pmap-c-que)# bandwidth remaining percent 90
switch(config-pmap-c-que)# class type queuing c-out-8q-q-default
switch(config-pmap-c-que)# bandwidth remaining percent 10
```

With 10 Gbps in queue 7 of a 400 Gbps port:

| Demand | RoCEv2 (queue 3) | Default queue |
| --- | --- | --- |
| Both queues are full | 90 % of 390 = 351 Gbps | 10 % of 390 = 39 Gbps |
| RoCEv2 is idle | 0 | Up to 390 Gbps |
| The default queue sends 20 Gbps | Up to 370 Gbps | 20 Gbps |

The weights act only when the port is congested.

> **Exam trap.** `bandwidth percent 60` does not limit the class to 60 %. To limit it, use `shape`. A strict-priority queue without a shaper can starve the others, so never put RoCEv2 data in it.

<!-- section: read-the-counters | objectives: 3.1.1 -->
## Reading the three together

| Observation | Meaning | Action |
| --- | --- | --- |
| ECN marks grow a little, no PFC, no drops | Healthy: ECN controls the senders | None |
| Many ECN marks and many PFC pauses | Senders do not slow down enough, or thresholds are too high | Check the reaction of the hosts, then lower the ECN minimum |
| PFC pauses, **no** ECN marks | ECN missing in the queue policy, or packets without ECT | Check `random-detect … ecn` and the host marking |
| Drops in the RoCEv2 queue, no PFC | The class is not no-drop on this port | Check the network-qos policy, `Oper` state, and the VLAN tag |
| Drops in the RoCEv2 queue, watchdog counters grow | Watchdog shut a stuck queue | Find the device that sends the pauses |
| RoCEv2 slow only during backups | Bandwidth sharing | Check the queue weights and the classification of the backups |

For the queue counters use `show queuing interface ethernet 1/1`, and for the applied policies `show policy-map system` and `show policy-map interface ethernet 1/1`.

<!-- section: key-points -->
## Key points

- PFC avoids drops on one link for one class, ECN slows the flows that cause congestion, ETS shares the link. ECN must act before PFC.
- PFC needs a `pause pfc-cos` class in the network-qos policy **and** `priority-flow-control mode` on the interface. `auto` works only if DCBXP agrees on exactly the same CoS.
- Tagged frames are classified for PFC by 802.1p, untagged frames by the ingress policy.
- RxPPP: the neighbor is congested. TxPPP: this switch is. A bitmap of 8 means priority 3.
- Watchdog: enable it globally and on the interface. Shutdown time = interval × shutdown multiplier (100 ms × 1 by default).
- WRED with `ecn` marks ECN-capable packets and drops the others. AFD targets elephants and excludes WRED.
- `bandwidth percent` is a minimum, `bandwidth remaining percent` a share after the priority queue, `shape` a cap.
