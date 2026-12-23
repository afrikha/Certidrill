A user says "the network is slow". Your tests hold loss, latency, jitter and a path for the same minute. This chapter turns those numbers into one diagnosis: where packets are lost, whether a link is congested, and what makes the delay vary (objective 3.1.1). The metrics are defined in chapter 23, routing problems are in chapter 32, and voice quality is in chapter 35.

<!-- section: two-measurements | objectives: 3.1.1 -->
## Two measurements in one round

A network test does [two separate measurements](https://docs.thousandeyes.com/product-documentation/tests/network-tests/network-tests-explained) in each round. Most wrong diagnoses come from mixing them.

| | End-to-end measurement | Path trace |
| --- | --- | --- |
| Packets | A stream of up to 50, sent to the target | 3 traces per agent by default, up to 10 |
| Answers from | The target | Each hop, when the TTL expires |
| Gives | Loss, latency, jitter | Hops, links, forwarding loss, response time of a hop |
| Role | **Primary evidence** | Supporting evidence: it localizes |

Three details of the first measurement matter in a diagnosis:

- **Granularity.** With 50 packets, one lost packet is 2% loss. A single round at 2% is one packet, not a trend. An Endpoint Agent's ICMP ping sends 10 packets, so its loss moves in steps of 10%.
- **Duration.** The burst is short. An incident of a few seconds can fall between two bursts. For agent-to-server tests with a one-minute interval, an option sends one packet per second for the whole minute.
- **No value is not zero.** If the test stops on an error such as "ICMP Host Unreachable" before it sends its probes, [loss isn't calculated](https://docs.thousandeyes.com/product-documentation/tests/thousandeyes-metrics-what-do-your-results-mean). An empty cell can hide a total outage.

The latency shown on the last hop can differ from the end-to-end latency. A device may answer trace probes in its control plane and forward traffic in its data plane. Judge the user's experience with the end-to-end value, and look for the guilty segment with the hop values.

<!-- section: locate-loss | objectives: 3.1.1 -->
## Locate the loss

Start with the round in which the user complained, then compare a bad agent with a good one. The [path visualization](https://docs.thousandeyes.com/product-documentation/internet-and-wan-monitoring/path-visualization) circles in red the nodes whose loss exceeds your threshold. The position of the circle decides who owns the problem:

| Red circle on | Name | Owner to look for |
| --- | --- | --- |
| A node between the agent and the target | **Forwarding loss** | Local network, ISP, peering or transit |
| The destination node | **Terminal loss** | Firewall, load balancer or server at the target |

Then use several agents. Four agents test the same application, and the paths are known:

| Agent | Path | End-to-end loss |
| --- | --- | --- |
| Lyon | ISP A, transit T, target | 14% |
| Nantes | ISP A, transit T, target | 12% |
| Madrid | ISP B, transit T, target | 0% |
| Oslo | ISP C, target | 0% |

The agents that lose packets share ISP A and transit T. Madrid also crosses T and loses nothing, so ISP A is the first suspect. The target is cleared, because two agents reach it without loss.

The rule: **look for the component shared by all the failing paths and absent from the healthy ones.** If every agent fails and all the paths meet only at the target, suspect the target. If one agent fails alone, look near this agent.

Loss at the target has [recognizable shapes](https://docs.thousandeyes.com/product-documentation/internet-and-wan-monitoring/path-visualization/troubleshooting/why-cant-i-see-packet-loss-in-path-visualization):

| Shape | Probable cause |
| --- | --- |
| Alternates between 0% and high loss, periodically | Rate limiting by the target or by a firewall in front of it |
| New connections fail, established sessions stay healthy | SYN backlog of the target is full |
| Constant low loss, only in tests that use SACK | Old TCP stack with a faulty SACK implementation |
| ICMP test loses, always after a certain number of probes | ICMP rate limit at the target |

<!-- section: false-loss | objectives: 3.1.1 -->
## Loss that isn't there, and loss you can't see

**A silent or slow hop isn't a lossy hop.** Routers may limit the ICMP answers they generate. Look at the hops behind:

```text
Hop  Address          Replies missing   Average response
1    10.20.0.1        0%                1 ms
2    198.51.100.1     0%                8 ms
3    198.51.100.45    60%               9 ms
4    203.0.113.9      0%                21 ms
5    203.0.113.80     0%                22 ms
```

All the packets that reached hops 4 and 5 crossed hop 3. If hop 3 really dropped 60% of the traffic, hops 4 and 5 would show it too. Hop 3 only answers some probes. Real loss **continues** to the target.

> **Exam trap.** The hop with the highest loss isn't automatically the culprit. Loss that appears at one hop and disappears at the next isn't traffic loss. Loss that starts at one hop and remains until the target is.

**White nodes** [didn't answer](https://docs.thousandeyes.com/product-documentation/internet-and-wan-monitoring/path-visualization/troubleshooting/reasons-for-missing-information-on-the-path-visualization-view). One white node between two known ones is usually a device that doesn't send ICMP Time Exceeded. White nodes from the first hops up to a target that answers usually mean that a firewall near the agent blocks those ICMP messages on their way back. Allow ICMP Time Exceeded from any source to the agent; don't call the ISP.

**Loss in the overview, clean path.** This isn't a contradiction: a few trace packets can miss a sporadic loss that 50 packets reveal. To find it:

1. Look at several rounds, not at one.
2. Add agents, so that more paths cross the bad segment.
3. Raise the number of path traces from 3 towards 10.
4. Test the return path with an agent-to-agent test.
5. If the path stays clean, suspect the target itself.

With ECMP, traces and end-to-end packets can also take different equal-cost paths. The view shows paths that were sampled. It can't say which one carried the lost packet.

<!-- section: congestion | objectives: 3.1.1 -->
## Recognize congestion

When traffic exceeds the rate of an interface, packets first wait, then the queue is full and new ones are dropped. [Queues that build up add delay](https://www.rfc-editor.org/rfc/rfc7567.html). So congestion shows up as **latency and jitter that rise with the load, then loss**. A branch has a 500 Mbps WAN link and an Enterprise Agent with bandwidth measurements:

| Round | Loss | Latency | Jitter | Capacity | Available Bandwidth |
| --- | --- | --- | --- | --- | --- |
| 07:00 | 0% | 32 ms | 1 ms | 500 Mbps | 430 Mbps |
| 10:00 | 4% | 88 ms | 19 ms | 500 Mbps | 35 Mbps |
| 15:00 | 6% | 91 ms | 22 ms | 500 Mbps | 28 Mbps |
| 21:00 | 0% | 33 ms | 1 ms | 500 Mbps | 420 Mbps |

At 10:00, the path visualization shows the same hops as at 07:00, but the delay of the link that leaves the branch router went from 4 ms to 59 ms. The added 55 ms explains almost all of the 56 ms of extra latency. The path hasn't changed, the capacity hasn't changed, and the usable part has collapsed during office hours: the WAN link is congested.

[Capacity and Available Bandwidth](https://docs.thousandeyes.com/product-documentation/tests/thousandeyes-metrics-what-do-your-results-mean) must be read together:

| Capacity | Available Bandwidth | Reading |
| --- | --- | --- |
| High | High | The path has room: look at the application, the server, DNS or the device |
| High | Low | Congestion, shaping, Wi-Fi, VPN or ISP problem |
| Low | Low | The ceiling itself is low: compare with the speed of the contract |
| No value | No value | No reliable estimate: Cloud Agent, proxy, option disabled. **Not zero bandwidth** |

These values are clues, not proof. Confirm on the device:

```text
R1# show interfaces GigabitEthernet0/0/1 | include BW|load|output drops|bits/sec|CRC
  MTU 1500 bytes, BW 500000 Kbit/sec, DLY 10 usec,
     reliability 255/255, txload 237/255, rxload 71/255
  Input queue: 0/375/0/0 (size/max/drops/flushes); Total output drops: 184213
  30 second input rate 140000000 bits/sec, 21000 packets/sec
  30 second output rate 465000000 bits/sec, 49000 packets/sec
     0 input errors, 0 CRC, 0 frame, 0 overrun, 0 ignored
```

The interface sends 465 of its 500 Mbps (237/255 is 93%), and [output drops indicate saturated output queues](https://www.cisco.com/c/en/us/support/docs/routers/asr-1000-series-ios-xe-sd-wan/224129-troubleshoot-interface-packet-drops-in.html). The counter is cumulative: read it twice and compare. There is no CRC error, so the cable is not the suspect.

| Counter | It points to |
| --- | --- |
| Output drops or discards that grow with the load | Congestion of the outgoing link |
| [CRC and input errors](https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6500-series-switches/12027-53.html) that grow | Noise, cable, transceiver, duplex mismatch |
| Input discards | Resources of the device |

ThousandEyes shows the same discards and errors in its device layer, when an agent polls the devices with SNMP.

> **Exam trap.** A low average load doesn't exclude congestion. [Bursts shorter than the averaging period](https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9300-switch/216236-troubleshoot-output-drops-on-catalyst-90.html) fill a queue without raising a five-minute average. Drops that grow while the load looks low point to microbursts or to a speed mismatch between ports.

<!-- section: jitter | objectives: 3.1.1 -->
## Read jitter

In ThousandEyes, jitter is the **mean deviation of latency**: how far, on average, the measurements are from their mean. Take four round trips:

| | Round trips | Mean | Deviations | Jitter |
| --- | --- | --- | --- | --- |
| Agent 1 | 120, 120, 120, 120 ms | 120 ms | 0, 0, 0, 0 | 0 ms |
| Agent 2 | 40, 40, 80, 40 ms | 50 ms | 10, 10, 30, 10 | 15 ms |

Agent 1 has the higher latency and no jitter: slow but stable. Agent 2 is faster and unstable, which hurts a call (chapter 35).

| Loss, latency, jitter | First hypothesis |
| --- | --- |
| All three rise with the load, same path | Congestion |
| Latency jumps to a new stable level, jitter stays low | Path change (chapter 32) |
| Jitter and loss for one wireless user, wired neighbor healthy | Wi-Fi (chapter 33) |
| Constant loss, latency and jitter normal, errors on an interface | Physical fault |
| Loss only, periodic | Rate limiting |

A second source must confirm the hypothesis: interface counters, link delay, or another agent.

<!-- section: direction-size | objectives: 3.1.1 -->
## Direction and packet size

**Direction.** An agent-to-server test needs the target's answers, so its loss can happen on the way out or on the way back. An [agent-to-agent test](https://docs.thousandeyes.com/product-documentation/tests/network-tests/agent-to-agent-test-overview) separates the two:

| Direction | Loss | Latency | Jitter |
| --- | --- | --- | --- |
| Source to Target | 0% | 18 ms | 1 ms |
| Target to Source | 10% | 47 ms | 13 ms |
| Both Directions | 10% | 65 ms | 7 ms |

The problem is on the way back. "Both Directions" isn't always an average: latency is the **sum**, jitter is the **average**, and loss is a **combined probability**. With 20% one way and 10% the other way, the result is 100 − (0.8 × 0.9 × 100) = 28%, not 15% or 30%.

If loss has a value but latency and jitter have none, the clock synchronization between the agents failed. Inspect the stateful firewalls on the path before you blame a link.

**Packet size.** By default, an agent-to-server test sends almost empty probes: 0 bytes of data in ICMP, 1 byte in TCP. Such a test stays green while large packets disappear. If logins work and file transfers freeze, measure the path MTU and send [probes with a fixed, large payload](https://docs.thousandeyes.com/product-documentation/tests/network-tests). A link that reports a smaller MTU than the agent's interface shows the limit. If nothing is reported and only large probes are lost, a device probably drops them silently.

<!-- section: key-points -->
## Key points

- End-to-end values are the evidence; the path trace localizes. They use different packets.
- One packet out of 50 is 2%. A missing loss value isn't 0%.
- Red in the middle is forwarding loss; red on the destination is terminal loss.
- Loss that doesn't continue after a hop isn't traffic loss. White nodes are often a filter on ICMP Time Exceeded.
- Compare agents: the guilty component is shared by the failing paths and absent from the healthy ones.
- Congestion follows the load: latency, jitter, then loss, high capacity with low available bandwidth, output drops. Errors and CRC mean a physical fault.
- Jitter is the mean deviation of latency. High latency with low jitter is stable.
- Agent-to-agent tests give the direction. Small probes don't reveal an MTU problem.
