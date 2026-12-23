Hosts rarely all work at full speed together, so a storage network is built with more host bandwidth than storage bandwidth. This is oversubscription, and it is a decision, not a defect. The design question is how much, where, and what happens when the estimate is wrong. One overloaded or slow device can also hold back many others. This chapter covers objective 3.3.3. Chapter 33 covers port types and the structure of the ISLs, and chapter 22 the bandwidth from the servers to the SAN.

<!-- section: three-ratios | objectives: 3.3.3 -->
## Three ratios, three places

Always calculate **per fabric** and in the same unit.

| Ratio | Compares | Question |
| --- | --- | --- |
| **Hosts to ISLs** | Host ports of an edge switch with its ISLs | Can the edge switch reach the core? |
| **ISLs to storage** | All the ISLs of the core with the array ports | Which side fills first? |
| **Hosts to storage** | All host ports with all array ports, from end to end | How many hosts share an array port? |

```text
One fabric: 4 edge switches with 48 hosts at 32G each
Each edge switch: 6 ISLs at 64G.  Core: 16 array ports at 64G

Hosts to ISLs      48 x 32 = 1,536 to 6 x 64 = 384 Gbps        4:1
ISLs to storage    4 x 384 = 1,536 to 16 x 64 = 1,024 Gbps     1.5:1
Hosts to storage   4 x 1,536 = 6,144 to 1,024 Gbps             6:1
                   192 hosts / 16 ports = 12 hosts per array port
```

The end-to-end ratio is the product of the two others: 4 × 1.5 = 6.

Two reading errors are common:

- **Ports aren't bandwidth.** Here, 12 hosts share a port, but the bandwidth ratio is 6:1, because the array ports are twice as fast.
- **"Fan-in" and "fan-out" change meaning from one document to another.** Use words: "12 hosts per storage port".

> **Exam trap.** A ratio alone says nothing about quality. 6:1 is generous for idle servers and wrong for backup servers. The stem must give the load.

<!-- section: choose-ratio | objectives: 3.3.3 -->
## From the load to the number of links

Cisco gives no universal ratio. One of its papers takes 5:1 between server ports and links toward the storage as an example, and says that 4:1 or 3:1 may be wanted when the load grows. So start from a measured load:

1. **Take the peak of all the hosts together**, not the sum of the individual peaks, nor the average of the day.
2. **Put the whole load on one fabric.** With multipathing, each fabric carries half in normal time. After the loss of one, the other carries everything.
3. **Remove what the stem allows to fail**: a link, or a line card.
4. **Calculate the links that remain**, then the ratio, for the documentation and for growth.

```text
Edge switch with 48 hosts, peak 5 Gbps per host, all fabrics together
Load on one fabric after the loss of the other:   48 x 5 = 240 Gbps

ISLs at 64G    All links    One link lost
4              256          192   too small
5              320          256   enough
Ratio with 5 links: 1,536 / 320 = 4.8:1
```

**Where should the narrowest place be?** If the ISLs are narrower than the array ports, the bandwidth of the array can't be reached, and every flow of the edge switch suffers at once. A Cisco blog on SAN congestion advises a total ISL bandwidth at least equal to the storage bandwidth. This conservative rule costs ports, but keeps the ISLs out of the problem.

| To reduce the ratio | Cost | Limit |
| --- | --- | --- |
| Add ISLs | A port at each end | 16 members in a port channel |
| Faster ISLs | Optics, ports of the new speed | Chapter 33: members at least as fast as the devices |
| Add array ports | Ports on the array and the core | The array itself may be the limit |
| Put demanding hosts on the core | Core ports | Breaks the clean core-edge model; for a few hosts only |

> **Exam trap.** Adding ISLs doesn't help when the array ports are full. Find the first place that saturates: it decides, whatever the ratio of the others.

<!-- section: credits-distance | objectives: 3.3.3 -->
## Buffer credits: the hidden limit of long links

A Fibre Channel port sends a frame only if it has a **buffer-to-buffer credit**. The neighbor returns the credit when it has freed the buffer. On a long link, credits travel for a long time. Without enough of them, the sender waits while the link is empty.

The MDS guide gives the rule:

```text
credits = (credits per km x distance in km) / (average frame size / 2150 bytes)

Speed    Credits per km, one-way distance, full frames
16G      8
32G      16
64G      32

64G, 20 km, full frames:            32 x 20 = 640
64G, 20 km, average 1,075 bytes:    640 / 0.5 = 1,280
```

Credits count **frames**, not bytes: small frames need more. The need also doubles with the speed. An upgrade from 32G to 64G with the same number of credits brings nothing on a link that was already short of them.

| MDS ports of 32G and 64G | Default of an E port | Full frames, enough for |
| --- | --- | --- |
| 32G | 500 credits | 500 / 16 = 31 km |
| 64G | 1,000 credits | 1,000 / 32 = 31 km |

Beyond this, use **extended credits**. They require the Enterprise license and come from the buffers of a group of ports: on 64G hardware, the other ports of the group must give up credits. The change interrupts an active link, so plan them before production.

The **receive** credits of one side are the transmit credits of the other, and the two numbers may differ. Calculate each side with the average size of the frames that it receives. F ports have far fewer credits by default (32 or 100): they are for devices nearby.

A lack of credits lowers the real bandwidth of the ISL, so the ratio becomes worse than on paper. QoS doesn't help (chapter 32).

> **Exam trap.** "The 40 km link never exceeds half of its speed, and no error appears." More ISLs hide the symptom. The cause is the number of credits.

<!-- section: slow-drain | objectives: 3.3.3 -->
## Slow drain and overutilization

Two different faults give the same symptom: frames wait in the fabric, and innocent hosts slow down.

| | Slow drain | Overutilization |
| --- | --- | --- |
| Cause | A device returns its credits too slowly: driver, overloaded server, faulty adapter | A device asks for more data than its link can carry |
| Its link | Low use, no credits left | Full |
| Typical case | One host with a problem | A 16G host that reads from 64G array ports |
| Cure at the source | Repair or isolate the device | Faster link for the host, or fewer requests |

**Why others suffer.** The switch can't deliver to the device, so its buffers fill. It then stops returning credits to the previous switch. The ISL has no credits left, and **all** the flows that share it wait, including those toward healthy hosts. The congestion moves back to the source: the first switch fills too and stops returning credits to the array port, so the other hosts that read from this port also wait. The more devices share an ISL, the larger the damage: this is the real price of a high ratio.

**Speed differences.** An array upgraded from 16G to 64G can send faster than old hosts can receive. Plan the hosts with the array, or keep the old hosts apart.

<!-- section: protections | objectives: 3.3.3 -->
## Limit the damage

| Function (Cisco MDS) | What it does | Limits |
| --- | --- | --- |
| **Congestion-drop timeout** | Drops frames that have waited too long in the switch: 500 ms by default, 200 ms at least | Drops frames; the host must repeat |
| **No-credit-drop timeout** | Drops the frames for an edge port that has had no credit for a set time | Off by default; for ports toward devices, not ISLs |
| **Congestion isolation** | Moves the flows of the slow device to a separate *virtual link* on the ISL | Fibre Channel ISLs only, in ER_RDY mode; useless in a fabric of one switch |
| **Dynamic ingress rate limiting (DIRL)** | Slows the traffic that enters from the congested host, so that it asks for less | No drop. The host is slower until the cause is gone |
| **Fabric notifications (FPIN)** | Tell the end devices about the congestion | Only devices that register |

DIRL halves the ingress rate when the threshold is reached, then raises it in steps of 25 % when the congestion ends. It acts on the port of the congested host, so the others keep their rate. For a new design, choose by the sentence of the stem:

- "No frame may be dropped, and the adapters can't be changed": DIRL.
- "The slow host must not affect the flows that share its ISL": congestion isolation or DIRL.
- "The hosts must react themselves": notifications.
- "Release the buffers at once, a lost frame is acceptable": no-credit-drop on the edge ports.

These functions limit the damage. They don't replace an ISL that is too small for the normal load.

<!-- section: decision | objectives: 3.3.3 -->
## Decision table

| Observation or requirement | Design answer |
| --- | --- |
| ISLs full, array ports at 40 % | More or faster ISLs |
| Array ports full, ISLs at 40 % | More array ports, or fewer hosts per port |
| Long ISL, low use, no credits left | Extended credits |
| One host port without credits, many hosts slow | Slow drain: repair, isolate or limit this host |
| One old host at full speed, others slow | Faster adapter, or DIRL |
| Good in normal time, too slow when a fabric is lost | Each fabric sized for the whole load |
| Transactions slow only during the backup | Priority (chapter 32) |

<!-- section: worked-example | objectives: 3.3.3 -->
## Worked example: a research institute

**Requirements.** Two fabrics, each with five edge switches of 40 hosts (32G) and one core.

- (a) Measured peak: 2.4 Gbps per host, all hosts together, both fabrics added.
- (b) This load must pass after the loss of one fabric **and** of one ISL per edge switch, or of one array port.
- (c) A 64G link of 40 km to a second site must run at full speed with full frames.
- (d) Twenty old hosts have 16G adapters that can't be replaced. They must not slow the others. No frame may be dropped for this.

**Calculation, per fabric.**

```text
Edge switch:  40 x 2.4 = 96 Gbps
   2 ISLs at 64G: 128, one lost  64   too small
   3 ISLs at 64G: 192, one lost 128   enough       ratio 1,280 / 192 = 6.7:1
Core:  200 x 2.4 = 480 Gbps
   8 array ports at 64G: 512, one lost 448   too small
   9 array ports at 64G: 576, one lost 512   enough
Long link:  32 x 40 = 1,280 credits, default 1,000 -> too few
```

| Option | Verdict |
| --- | --- |
| 1. Two ISLs, 9 array ports, extended credits, DIRL | Fails (b): 64 Gbps for 96 |
| 2. Three ISLs, 8 array ports, extended credits, DIRL | Fails (b): 448 Gbps for 480 |
| 3. Three ISLs, 9 array ports, second 64G link with default credits, DIRL | Fails (c): each link still waits for credits |
| 4. Three ISLs, 9 array ports, extended credits, no-credit-drop | Fails (d): it drops frames |
| **5. Three ISLs, 9 array ports, extended credits, DIRL on the host ports** | Meets all |

An array with an even number of ports takes 10. **Cost for each fabric**: 30 ISL ports, 10 array ports, the license for extended credits, fewer credits for the neighbors of the long-distance port, and a monitoring policy to maintain.

<!-- section: key-points -->
## Key points

- Three ratios: hosts to ISLs, ISLs to storage, hosts to storage. The third is the product of the first two.
- Start from the common peak, put it on one fabric, remove the failed link, then count.
- Say "hosts per storage port" and "bandwidth ratio": they differ when the speeds differ.
- Credits grow with speed and distance, and with smaller frames. Default E port credits cover about 31 km at 32G or 64G.
- Slow drain: low use and no credits. Overutilization: full link. Both spread through shared ISLs.
- DIRL slows the congested host without dropping frames, congestion isolation separates its flows, and the timeouts drop frames.
- No protection replaces enough bandwidth.

Sources: [MDS 9.x, interface buffers](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_interface_buffers.html), [MDS 9.x, congestion management](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/congestion_avoidance_isolation.html), [Slow-drain and SAN congestion FAQ](https://www.cisco.com/c/en/us/products/collateral/storage-networking/q-and-a-c67-2437929.html), [Slow-drain detection white paper](https://www.cisco.com/c/dam/en/us/products/collateral/storage-networking/mds-9700-series-multilayer-directors/whitepaper-c11-737315.pdf).
