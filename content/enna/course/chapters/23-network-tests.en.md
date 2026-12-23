Loss, latency and jitter are the base of every other result: a slow page or a poor call often starts with one of them. ThousandEyes measures them with two network tests. This chapter explains what each test sends, what its numbers mean, and which options to set for a given requirement.

<!-- section: two-tests | objectives: 2.3.1 -->
## Two tests: one agent or two

An **agent-to-server** test runs from an agent to any IP address or hostname. An **agent-to-agent** test needs a ThousandEyes agent [at both ends](https://docs.thousandeyes.com/product-documentation/tests/network-tests/agent-to-agent-test-overview).

| | Agent-to-server | Agent-to-agent |
| --- | --- | --- |
| Target | Any host that answers | A Cloud or Enterprise Agent |
| Protocols | TCP or ICMP | TCP or UDP |
| Latency | Round trip | One way, for each direction |
| Loss | Forward and return paths combined | For each direction |
| Path visualization | From agent to target | In both directions, if configured |
| Transfer rate | Capacity and Available Bandwidth (Enterprise Agents only) | Throughput |
| Typical use | SaaS, web server, any device you don't control | Site to site, data center to cloud, voice path, asymmetric routing |

With agent-to-server, the measurement [relies on the target's responses](https://docs.thousandeyes.com/product-documentation/tests/network-tests/network-tests-explained). A lost probe and a lost answer look the same. With agent-to-agent, the receiving agent counts and times the packets itself, and reports the result directly.

UDP has no answer built into the protocol, so agent-to-server doesn't offer it. If a stem requires UDP probes, it requires two agents.

> **Exam trap.** "Loss is 4 % in an agent-to-server test, so the path towards the server drops packets" isn't proven. The return path may be the cause. To know the direction, put an agent at the other end and run an agent-to-agent test.

<!-- section: metrics | objectives: 2.3.1 -->
## Loss, latency and jitter: how they are calculated

By default, each round sends [up to 50 probe packets](https://docs.thousandeyes.com/product-documentation/tests/network-tests/network-tests-explained) to the target. The [definitions](https://docs.thousandeyes.com/product-documentation/tests/thousandeyes-metrics-what-do-your-results-mean) for an agent-to-server test are:

| Metric | Definition | Example |
| --- | --- | --- |
| Loss | (sent − received) ÷ sent × 100 | 50 sent, 48 answers: 4 % |
| Latency | **Average** of the round-trip times | 20, 22, 30, 24 and 24 ms: 24 ms |
| Jitter | **Mean deviation** of latency: average distance from the mean | Distances 4, 2, 6, 0 and 0 ms: 12 ÷ 5 = 2.4 ms |

Jitter isn't the difference between the highest and the lowest value, which would be 10 ms here.

The number of probes depends on the delay. The gap between two packets is about 1.5 times the round-trip time, and the measurement stops after 8 seconds. At 20 ms, 50 probes leave in about 1.5 seconds. At 200 ms, the gap is about 300 ms, so only some 26 probes fit. One lost packet then weighs almost 4 %, instead of 2 % with 50 probes. Read a small loss on a long path over several rounds.

If the test stops on a definitive error before sending its probes, such as `ICMP Host Unreachable`, Loss **isn't calculated**. An empty value isn't 0 %.

<!-- section: agent-to-agent | objectives: 2.3.1 -->
## Agent-to-agent: directions and clock synchronization

You choose the **Direction**: **Source to Target**, **Target to Source** or **Both Directions**. The [combined values](https://docs.thousandeyes.com/product-documentation/tests/network-tests/agent-to-agent-test-overview) follow three different rules:

| Metric | Source to Target | Target to Source | Both Directions | Rule |
| --- | --- | --- | --- | --- |
| Loss | 2 % | 5 % | 6.9 % | 1 − (0.98 × 0.95): combined probability |
| Latency | 18 ms | 31 ms | 49 ms | Sum |
| Jitter | 1 ms | 4 ms | 2.5 ms | Average |

The return direction is worse here, which an agent-to-server test couldn't have shown.

One-way timing needs two clocks that agree. The agents exchange a few packets to calculate the clock offset [before the probes](https://docs.thousandeyes.com/product-documentation/tests/network-tests/agent-to-agent-test-overview). A stateful firewall can disturb this exchange:

| What you see | Meaning | Action |
| --- | --- | --- |
| Loss is reported, latency and jitter are empty | Synchronization was incomplete, but probes arrived; the loss value can be valid | Inspect the firewalls between the agents |
| `Connection to source/target agent failed`, no metric at all | The initial exchange failed | Check for dropped packets on firewalls; try UDP instead of TCP |

The target agent must be reachable on the configured **Server Port**, 1024 or higher when Cloud Agents take part. Check the firewall rules, NAT and port forwarding in front of an Enterprise Agent. If its NAT device blocks inbound sessions, turn on [**Behind a NAT**](https://docs.thousandeyes.com/product-documentation/global-vantage-points/enterprise-agents/configuring/nat-traversal-for-agent-to-agent-tests) in the settings of the agent that receives the test traffic (limits in chapter 11).

<!-- section: protocol-choice | objectives: 2.3.1 -->
## Choosing ICMP, TCP or UDP

The protocol decides what the network does with your probes. Use the one that resembles the application.

- **ICMP** needs no open port. But devices can [rate-limit, filter or route ICMP differently](https://docs.thousandeyes.com/product-documentation/tests/thousandeyes-metrics-what-do-your-results-mean), so the result may differ from what users get.
- **TCP** goes to the application port, for example 443. It crosses the same filtering rules as the application, and shows whether the port answers. An RST counts as an answer: a closed port that sends RST gives results, not 100 % loss.
- **UDP** (agent-to-agent) resembles voice, video and other real-time traffic.

For TCP, the **Probing mode** has [two methods](https://docs.thousandeyes.com/product-documentation/tests/network-tests/network-tests-explained):

| Mode | How it works | When |
| --- | --- | --- |
| **Prefer SACK** (default) | One TCP connection. A deliberate gap in the data makes the target send a selective acknowledgment for each packet received | Normal case; light for the target |
| **Force SYN** | Up to 50 SYN packets, each from its own source port | The target or a device on the path doesn't support SACK |

With **Prefer SACK**, the agent falls back to SYN by itself in three common cases: the target doesn't announce SACK support, no SACK response arrives within one second, or the round-trip time of the probes is much lower than that of the TCP handshake.

> **Exam tip.** "The target's administrator sees bursts of SYN packets from many source ports" points to SYN probing. "The application uses TCP 443 and ICMP is blocked" points to a TCP test on port 443, not to an ICMP exception.

<!-- section: test-options | objectives: 2.3.1 -->
## Options that answer a requirement

| Requirement | [Option](https://docs.thousandeyes.com/product-documentation/tests/network-tests) |
| --- | --- |
| A stateful firewall treats path traces as probes and blocks them | **Path trace mode**: **In Session**, inside an established TCP session |
| See more of the equal-cost paths | Increase **Number of path traces** (3 by default, 10 at most) |
| Check that the network honors a QoS class | Set **DSCP**; the path visualization shows [the links where the value changes](https://docs.thousandeyes.com/product-documentation/tests/network-tests/dscp-options-in-network-tests) |
| Compare agents at the same instant | **Default** test execution schedule: all start together |
| Avoid a burst from many agents on the target | **Randomized** schedule |
| Find outages of a few seconds | [One-second measurements](https://docs.thousandeyes.com/product-documentation/tests/network-tests/network-tests-explained), for agent-to-server tests with a one-minute interval |
| Correlate loss with a routing change | **Collect BGP data** |
| Force IPv4 or IPv6 to a dual-stack target | **IPv6 Policy** |

Without the one-second option, the 50 probes leave in a burst at the start of the minute. A cut of five seconds in the middle of the minute isn't seen. With the option, one packet leaves each second, and loss is the average over the minute.

Setting the value 46 (EF) on the probes doesn't create priority: the routers must trust it and have a policy. Many networks reset it to 0, and the test shows where.

<!-- section: mtu | objectives: 2.3.1 -->
## Path MTU and packet size

Small probes don't prove that large packets pass. In an agent-to-server test, the **Auto** payload is [0 bytes for ICMP and 1 byte for TCP](https://docs.thousandeyes.com/product-documentation/tests/network-tests). This explains a classic symptom: 0 % loss in the test, while file transfers hang through a new tunnel.

You have two complementary tools:

- **MTU measurement** finds the path MTU. It depends on ICMP feedback: if a device drops the large packet without sending the message, the limiting hop isn't identified.
- **Manual payload size** sends probes of a fixed size. If small probes pass and large ones are lost, the path doesn't carry the large packets.

The value you enter is the payload, not the whole packet. For IPv4, an ICMP or UDP packet adds 28 bytes (20 + 8). To fill a 1,500-byte MTU, enter 1,472 bytes. A TCP segment without options adds 40 bytes, so the limit is 1,460. For agent-to-agent tests, **Auto** uses path MTU discovery to choose a size that fits. Sizes above 1,400 bytes are generally reserved for Enterprise Agents. In December 2026, virtual appliances and agents hosted on Cisco devices don't support these jumbo-frame probes.

<!-- section: capacity-throughput | objectives: 2.3.1 -->
## Capacity, available bandwidth and throughput

- **Capacity** estimates the upper limit of the path's transfer rate. **Available Bandwidth** estimates [how much of it is usable now](https://docs.thousandeyes.com/product-documentation/tests/thousandeyes-metrics-what-do-your-results-mean). Both belong to agent-to-server measurements, from Enterprise Agents only, and there is no value when the test goes through a proxy.
- **Throughput** is the one-way rate measured between two agents. The receiving agent [counts the bytes](https://docs.thousandeyes.com/product-documentation/tests/network-tests/agent-to-agent-test-overview), which is more accurate.

| Capacity | Available Bandwidth | Reading |
| --- | --- | --- |
| 500 Mbps | 470 Mbps | Enough room: look at the application, the server or DNS |
| 500 Mbps | 35 Mbps | Little room during the round: check congestion, shaping, VPN, Wi-Fi or the ISP |
| 50 Mbps, on a circuit sold for 500 | 45 Mbps | The limit itself is low: compare with the contract |
| No value | No value | No reliable estimate. It doesn't mean zero |

For throughput, TCP sends as fast as it can. UDP allows a **Specified Rate**, useful to check a shaping policy. UDP at **Maximum Rate** has no congestion control and [can saturate the link](https://docs.thousandeyes.com/product-documentation/tests/network-tests/agent-to-agent-test-overview) of the agent. Bandwidth and throughput measurements aren't recommended from agents hosted on routers and switches.

> **Exam trap.** Low TCP throughput doesn't prove a small circuit. The bandwidth-delay product also counts: to fill 100 Mbps with 80 ms of round-trip time, 1 MB must be in flight. [RFC 6349](https://www.rfc-editor.org/rfc/rfc6349) uses this product to choose the window size and the number of connections. The **Simultaneous Connections** option adds TCP streams.

<!-- section: two-measurements | objectives: 2.3.1 -->
## End-to-end metrics and path visualization are two measurements

Each round makes [two separate measurements](https://docs.thousandeyes.com/product-documentation/tests/network-tests/network-tests-explained):

1. **End to end**: the stream of up to 50 probes to the target. It gives loss, latency and jitter.
2. **Path trace**: a few packets with an increasing TTL. It gives the hops and their response times.

They use different packets. With equal-cost paths, they may even cross different routers. So loss can appear in one and not in the other. The documented rule is to take the end-to-end metrics as the main evidence, and the path as support. Chapter 31 applies it to diagnosis.

**Case.** A bank links a branch and a data center with an SD-WAN tunnel. Calls are bad only for the people in the data center who listen to the branch. The team has an agent-to-server test from the branch to a data center server in ICMP: 2 % loss, 45 ms. The test can't tell the direction, and ICMP may be in another class than voice. The right test is agent-to-agent between the branch and the data center, in UDP, with DSCP 46 and **Both Directions**. If Source to Target (branch to data center) shows 2 % and the other direction 0 %, the complaint and the data agree. Chapter 24 adds the voice metrics.

<!-- section: key-points -->
## Key points

- Agent-to-server: any target, TCP or ICMP, round trip. Agent-to-agent: two agents, TCP or UDP, each direction measured separately.
- Latency is an average, jitter a mean deviation, loss a share of up to 50 probes. High latency reduces the number of probes.
- For both directions, loss is a combined probability, latency a sum and jitter an average.
- Missing latency and jitter with valid loss suggest a firewall that disturbs clock synchronization.
- Test with the protocol and the port of the application. SACK is the default for TCP; SYN is the fallback.
- **In Session** path traces cross strict stateful firewalls. DSCP only marks: the path shows where the mark changes.
- Tiny probes hide MTU problems. Use the MTU measurement and a manual size.
- Capacity and Available Bandwidth are estimates from Enterprise Agents; Throughput needs two agents. No value isn't zero.
- End-to-end metrics come first; the path visualization supports them.
