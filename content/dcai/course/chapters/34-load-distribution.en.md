A non-blocking fabric has enough bandwidth in total, but each packet still has to be sent on one link. If two large flows choose the same uplink, that link is full while its neighbor is idle, and a synchronized job waits for the slower flow. This chapter covers objective 3.1.4: why classic ECMP fails for GPU traffic, how to improve its hash, dynamic load balancing (DLB) by flowlet or per packet, static pinning, and the NX-OS 10.6(x) configuration of each. The command details come from the [DLB chapter](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m-configure-dynamic-load-balancing.html) of the Nexus 9000 unicast routing guide.

<!-- section: ecmp-limits | objectives: 3.1.4 -->
## Why ECMP is not enough

Equal-cost multipath (ECMP) computes a hash of the five-tuple (addresses, protocol, ports) and uses the result to choose a path. All packets of a flow take the same path, so they stay in order. The hash knows nothing about the load of the links.

This works when there are thousands of small flows. A GPU backend has the opposite profile:

| | Frontend or web traffic | RoCEv2 between GPUs |
| --- | --- | --- |
| Number of flows | Thousands | Few per GPU |
| Size of a flow | Small | Up to the full speed of the NIC |
| Values that vary in the hash | Addresses and both ports | Often only the UDP source port: the protocol is always UDP and the destination port always 4791 |
| Effect of a collision | Negligible | Two flows share one link, and the job slows down |

Cisco calls this **low entropy**. The arithmetic is severe. Take 8 flows at 400 Gbps and 8 uplinks at 400 Gbps, with a perfectly random hash:

- The probability that each flow gets its own link is 8! / 8⁸ = **0.24 %**.
- On average, the 8 flows use only **5.25** of the 8 links. The other links stay idle.

**Polarization** makes it worse: if leaf and spine use the same hash in the same way, the second stage repeats the choice of the first, and some links never receive traffic.

A rail-optimized design (chapter 21) avoids much of the problem, because traffic that stays on one leaf uses no uplink. Load distribution matters for the traffic that crosses the spines.

> **Exam trap.** Two uplinks are at 100 % and six are nearly idle, in a 1:1 fabric. Adding spines or changing PFC thresholds does not help: the capacity is there and it is badly used. The answer is a better load-distribution method.

<!-- section: better-hash | objectives: 3.1.4 -->
## Improving the hash

Two improvements keep the ECMP principle:

**Change what differs between the switches.** The [ECMP command](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m_managing_the_unicast_rib_and_fib.html) sets the fields and the variation:

```text
switch(config)# ip load-sharing address source-destination port source-destination universal-id 101 rotate 40
```

| Keyword | Effect |
| --- | --- |
| `port source-destination` | Adds the UDP or TCP ports to the hash |
| `universal-id` | Seed of the hash. If it is not set, NX-OS chooses one |
| `rotate` | Shifts the bits that the hash uses (1 to 63, default 32). A different value on each tier avoids polarization |

`show ip load-sharing` displays the settings. `show routing hash` with a source and a destination shows the path of one flow, for ECMP routes only: it does not work for DLB routes.

**Hash a field that varies more.** Nexus switches can use a user-defined field to read the **destination queue pair** (QP) of the InfiniBand transport header. In Cisco's [example](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-addressing-ai-ml-network-challenges.html), two GPUs exchange 400 Gbps in one UDP flow. The five-tuple gives one path. If the traffic is split over 8 QPs, the same traffic can use up to 8 links.

Both improve the probabilities, but a hash still ignores the real load. Two busy QPs can still collide.

<!-- section: dlb-principle | objectives: 3.1.4 -->
## Dynamic load balancing: flowlet or per packet

DLB is still Layer 3 ECMP: the routing protocol installs the same equal-cost next hops. The difference is that the switch **measures the load** of each egress port and chooses the least-used one. On CloudScale switches, the Dynamic Rate Estimator (DRE) places each port in one of seven levels. A new flowlet goes to a port in the lowest level, chosen at random if there are several.

| | Flowlet (default mode) | Per packet |
| --- | --- | --- |
| Unit moved | A burst of packets, after a pause in the flow | Each packet |
| Order of packets | Kept, if the aging time is well chosen | **Not kept** |
| Distribution | Nearly uniform | Uniform |
| Requirement on the hosts | None | NICs that accept packets out of order |
| Published result, compared with ECMP | +18.6 % (43.48 against 36.66 GB/s) | +37.5 % (50.39 GB/s) |

The figures come from a Cisco [white paper](https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/nexus-9000-series-switches-ai-clusters-wp.html), for one collective operation with 8 uplinks and 8 downlinks per leaf. They aren't a guarantee for other traffic.

**The aging time is the key setting of the flowlet mode.** The switch may move a flow only if it has been silent for longer than this time. The guide says to choose it from the **round-trip time** of the fabric:

- **Too short**: the new path may be faster than the old one, and the new packets arrive before the previous ones. The receiver sees packets out of order.
- **Too long**: pauses are never long enough. The flow stays on its first path, and DLB behaves almost like ECMP. At 400 Gbps, 500 µs is the time to send 25 MB, so a flow that sends without pause gives no opportunity to move.

**Per-packet mode needs the right NIC.** Cisco's documents name SmartNICs or SuperNICs that place each packet at the correct memory address, whatever its order of arrival. A NIC without this feature can treat the disorder as loss and ask for retransmissions, which costs more than the collisions.

> **Exam trap.** Per-packet mode has the best distribution, but it is not always the best answer. If the stem says that the NICs do not support out-of-order packets, choose flowlet. If it says nothing about the NICs, look for the word "reordering" in the requirements.

<!-- section: dlb-configuration | objectives: 3.1.4 -->
## Configuring DLB

```text
switch(config)# hardware profile dlb
switch(config-dlb)# dlb-interface Eth1/49-56
switch(config-dlb)# flowlet-aging 600
switch(config-dlb)# mode flowlet
switch(config-dlb)# end
switch# copy running-config startup-config
switch# reload
```

| Point | CloudScale (9300-FX3, GX, GX2, H1, H2R) | Silicon One (N9364E-SG2) |
| --- | --- | --- |
| Aging time | Default 500 µs, maximum 2 s | Default 255 µs, maximum 1,024 µs |
| Interfaces in the list | Up to 63 physical ports, no breakout ports | Up to 254, or `dlb-interface all` |
| Load measure | DRE, with adjustable `dre-thresholds` (seven values, total 100) | `decay-factor`, `sampling-interval`, `load-awareness` |
| Flowlet to per packet, or back | **No reload** | **Reload** |
| First configuration, or change of the interface list | Reload | Reload, except new ports with `all` |

Conditions to check before you blame the feature:

- **Every member of the ECMP group must be in the list.** If one next hop leaves by another port, the switch uses regular ECMP for the whole group.
- The members are **routed physical ports**. On CloudScale, port channels, SVIs and subinterfaces cannot be members.
- DLB applies to IPv4 and IPv6 **unicast**. It works in routed and VXLAN fabrics.
- The command `dlb-interface` **replaces** the whole list on CloudScale. Writing only the new port removes the others.
- On CloudScale, the DLB MAC address (default `00:CC:CC:CC:CC:CC`) must be the same on all switches of the fabric.
- From release 10.6(1)F, DLB on CloudScale needs the Advantage license.

Read the state after the change. This extract is from a Silicon One switch:

```text
switch# show hardware profile dlb
DLB Configurations:
Enabled: yes
Configured DLB Mode: per-packet
Applied DLB Mode: flowlet
Flowlet aging time: 255 usec(s)
Load Awareness: True
Configured Interface-list : all
Applied Interface-list : all
```

The configured and applied modes differ, so the change is waiting for a reload. For DLB, `show system config reload-pending` shows only a pending **interface list**, so compare the two lines above for a mode.

**With NVIDIA SuperNICs**, `hardware profile spectrum-x` makes the switch work with the adaptive routing of the NIC. It needs LLDP and no reload, and it is used with the per-packet mode. On the NVIDIA-based N9164E-NS4-O, per packet is the only DLB mode.

<!-- section: pinning-policy | objectives: 3.1.4 -->
## Static pinning and policy-driven DLB

**Static pinning** removes the choice: all traffic that enters by one port leaves by one given uplink.

```text
switch(config)# hardware profile dlb
switch(config-dlb)# static-pinning
switch(config-dlb-static-pinning)# source ethernet 1/1 destination ethernet 1/49
switch(config-dlb-static-pinning)# source ethernet 1/2 destination ethernet 1/50
```

In a 1:1 leaf, each host port gets its own uplink of the same speed, so no collision is possible between hosts. The price is rigidity: an uplink reserved for an idle server helps nobody. The destination must be in the DLB list, and the pinning has priority over the load-based choice. On Silicon One, if the uplink fails, the traffic returns to the default DLB mode. The guide does not state this for CloudScale.

Pinning protects only the uplinks of **this** leaf. If two leaves send to the same receiver, the spine and the last leaf can still be congested.

**Policy-driven DLB** applies the method to selected traffic. The QoS [policy](https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configure-qos-for-dynamic-load-balancing.html) selects a class and sets its mode. On Silicon One:

```text
class-map type qos match-any ROCE-SPRAY
  match dscp 24
policy-map type qos DLB-IN
  class ROCE-SPRAY
    set dlb mode per-packet
hardware profile dlb
  mode policy-driven per-packet
interface Ethernet1/1
  service-policy type qos input DLB-IN
```

Traffic outside the class uses regular ECMP. On Silicon One, `mode policy-driven mixed` allows both methods at the same time, and `default ecmp`, `flowlet` or `per-packet` after it sets the method for the rest. The number of supported ECMP groups then falls from 512 to 256. On CloudScale, from release 10.6(2)F, the class uses `set dlb mode global`: it takes the policy-driven mode of the hardware profile.

Policy-driven DLB is the answer when SuperNICs and ordinary servers share a fabric: per packet for the first, ECMP or flowlet for the others. Attach the policy to **routed** interfaces, not under `system qos`. A change between a plain mode and a policy-driven mode needs a reload.

An interface accepts one ingress `type qos` policy, so plan the classification of chapter 33 and the DLB classes together.

<!-- section: failures | objectives: 3.1.4 -->
## Link failures and unequal paths

If a local uplink fails, ECMP and DLB both send its flows to the remaining ports. A **remote** failure is more subtle. Leaf 1 has two links to each of four spines. Spine 4 loses one of its two links to leaf 2:

- Leaf 1 still sees eight healthy uplinks and gives spine 4 a quarter of the traffic for leaf 2.
- Spine 4 has only half of the bandwidth toward leaf 2, and it becomes the bottleneck.

**Weighted ECMP (WCMP)** corrects this. BGP advertises the available bandwidth in the link-bandwidth extended community, so leaf 1 reduces the share of spine 4: 1 part instead of 2, or 1/7 of the traffic instead of 1/4. DLB with weighted groups depends on the platform: CloudScale supports it from release 10.6(3).

> **Exam tip.** DLB measures the load of the **local** ports only. A bottleneck two hops away needs the information that the routing protocol brings, or congestion control.

<!-- section: choose-verify | objectives: 3.1.4 -->
## Choose and verify

| Requirement or symptom | Answer |
| --- | --- |
| Frontend with many small flows | ECMP with ports in the hash |
| Same links always idle on every tier | Polarization: different `rotate` per tier |
| Few large RoCEv2 flows, ordinary NICs | DLB flowlet |
| SuperNICs that accept reordering, maximum utilization | DLB per packet |
| 1:1 leaf, predictable placement wanted | Static pinning |
| Different NIC types on one fabric | Policy-driven DLB |
| Spines with unequal bandwidth to the destination | WCMP, with DLB if the platform supports it |
| DLB configured, distribution unchanged | Reload pending, or an ECMP member outside the DLB list |
| NICs report packets out of order after a change | Aging time too short, or per-packet mode with unsuitable NICs |

To verify, compare the transmit rate of all uplinks during a collective test, for example with `show interface counters` at intervals. Good distribution means similar rates on every uplink, not a good average. **Jain's fairness index** expresses it in one number: 1 when all links carry the same load, lower when the load is concentrated. A single point-to-point test between two hosts proves little, because it creates only a few flows.

<!-- section: key-points -->
## Key points

- ECMP places flows by hash, without looking at the load. RoCEv2 has few, large flows with low entropy, so collisions are normal.
- `rotate` and `universal-id` fight polarization. Hashing the destination QP gives more variation than the five-tuple.
- DLB chooses the least-loaded port. Flowlet is the default and keeps the order if the aging time follows the round-trip time. Per packet distributes best and needs NICs that accept reordering.
- `hardware profile dlb` needs a reload. Flowlet to per packet needs one on Silicon One, not on CloudScale.
- One ECMP member outside the DLB list means regular ECMP for the group.
- Static pinning maps a host port to an uplink and has priority over the load. Policy-driven DLB selects the method for each class.
- WCMP reduces the share of a spine that has lost bandwidth to the destination.
