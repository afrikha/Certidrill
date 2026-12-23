A slow application and a full link are not the same problem, and buying bandwidth is not always the answer. This chapter goes from the data to a recommendation: change the traffic, the marking, the queues, the path, the topology or the circuit. It uses the metrics of chapter 23, the SD-WAN data of chapter 13 and the diagnosis of chapter 31. The QoS commands are assumed (ENCOR): the task here is to decide which change the data supports.

<!-- section: method | objectives: 4.5.1 -->
## Five questions before a recommendation

| Question | Data | If the answer is no |
|---|---|---|
| 1. Is the link really full, and in which direction? | Utilization, in and out | Look elsewhere: path, server, Wi-Fi |
| 2. Is it full often, and when users work? | Percentile, calendar, office hours | Isolated peak: watch it, don't buy |
| 3. Is the traffic that fills it necessary at that time and on that link? | Applications by throughput | Move, schedule or limit it |
| 4. Are critical applications protected during congestion? | Queue counters, tests with a DSCP value | Correct marking or queues |
| 5. Will the need continue to grow? | Trend over months | Keep the circuit, repeat the measurement |

If the answer to all five is yes, recommend more capacity.

The example of the chapter is Branch-7: router Edge7, a private circuit to the data center (contract 200 Mbps, on a 1-Gbps port) and a biz-internet circuit of 300 Mbps. All internet traffic goes through the data center.

> **Exam trap.** QoS shares a link: it creates no capacity. If the important traffic alone exceeds the circuit, no queue will help.

<!-- section: data-sources | objectives: 4.5.1 -->
## Which data answers what

| Source | What it gives | Limit |
|---|---|---|
| [Device Layer](https://docs.thousandeyes.com/product-documentation/device-layer/using-the-device-layer-view) (SNMP, polled every 5 minutes) | Throughput, discards, errors by interface; CPU and memory | Doesn't name the application |
| [Traffic Insights](https://docs.thousandeyes.com/product-documentation/traffic-insights) (NetFlow v9, IPFIX) | Applications, clients, connections, over 30 days | Only for devices that export flows |
| [WAN Insights, capacity planning](https://docs.thousandeyes.com/product-documentation/wan-insights/how-it-works/capacity-planning) | Utilization of each SD-WAN circuit, in and out, with 3 months of calendar | Needs the right capacity value |
| Agent-to-server test with bandwidth measurement | **Capacity** and **Available Bandwidth** of the path | Enterprise Agents only; estimates |
| Agent-to-agent test with throughput | Transfer rate between two agents, by direction | The test itself loads the link |

Interface counters already separate three causes:

| Counter | Typical meaning | Recommendation to study |
|---|---|---|
| Output discards | Saturation of the connection | Traffic, queues, capacity |
| Input discards | Lack of resources in the device | Device load, sizing |
| Errors | Faulty cable, port or interface | Repair; more bandwidth changes nothing |

**Capacity and Available Bandwidth** in an [agent-to-server test](https://docs.thousandeyes.com/product-documentation/tests/thousandeyes-metrics-what-do-your-results-mean):

| Result | Reading |
|---|---|
| Both high | Probably enough room: check the application, the server, DNS |
| Capacity high, Available Bandwidth low | Little was usable during the round: congestion, shaping, Wi-Fi, VPN |
| Capacity low | Compare with the contract; escalate if it is below |
| No value | No reliable estimate. It isn't zero bandwidth |

These are clues, to compare with loss, latency and jitter. The documentation advises against bandwidth and throughput tests from an agent hosted on a router or switch, because of the load.

> **Exam trap.** Errors that increase on an interface at 20 % of its rate don't justify an upgrade. They justify a new cable or port.

<!-- section: utilization | objectives: 4.5.1 -->
## Read the utilization correctly

Utilization is the throughput divided by the capacity, **for each direction**. WAN Insights averages the traffic over 10 minutes, then summarizes the last 30 days with a percentile that you choose:

| Aggregate | Effect |
|---|---|
| 100th percentile | The highest 10-minute value: one exceptional peak is enough to flag the circuit |
| 98th or 95th percentile | The highest 2 % or 5 % of the values are left out: shows a repeated load |

The warning thresholds are 80 % (moderate) and 85 % (severe) by default. They can be lowered, for example to 60 %, when a new circuit takes months to obtain. The analysis can be limited to **office hours**, to leave out night backups.

| Circuit | Capacity in | 95th percentile, in | Maximum, in | Reading |
|---|---|---|---|---|
| Branch-7, private | 200 Mbps | 172 Mbps, 86 % | 196 Mbps, 98 % | Repeatedly full: act |
| Branch-8, private | 200 Mbps | 70 Mbps, 35 % | 192 Mbps, 96 % | Rare peaks: find the cause, no upgrade |
| Branch-9, internet | 10 Mbps | 240 Mbps, 2,400 % | 290 Mbps, 2,900 % | Impossible: the capacity value is wrong |

For Branch-9, correct the capacity first, in Catalyst SD-WAN Manager or in WAN Insights. A value a little above 100 % can be real. If a shaper is configured, WAN Insights uses its rate rather than the bandwidth of the interface.

A utilization that is too **low** can also be false. If the flow export samples one packet out of ten, WAN Insights shows about a tenth of the real bandwidth.

**Trend.** The 95th percentile of Branch-7 grew from 142 to 172 Mbps in six months, or 5 Mbps per month. If this continues, it reaches 200 Mbps in 28 / 5 = 5.6 months. If the provider needs four months, 1.6 months remain to decide. This is a linear estimate: a new application changes it.

> **Exam trap.** Read the percentile and the direction before the color. "One red day in three months" and "red every weekday from 9 to 11" lead to different recommendations.

<!-- section: top-talkers | objectives: 4.5.1 -->
## Find what fills the link

Traffic toward Branch-7 on the private circuit, a normal weekday at 10:00:

| Application | Throughput | Share | Remark |
|---|---|---|---|
| Office suite (SaaS) | 86 Mbps | 50 % | Crosses the data center to reach the internet |
| Software updates | 43 Mbps | 25 % | Could run at night |
| ERP | 26 Mbps | 15 % | Critical, hosted in the data center |
| Voice | 4 Mbps | 2 % | Critical, sensitive to jitter |
| Other | 13 Mbps | 8 % | |
| **Total** | **172 Mbps** | **100 %** | 86 % of 200 Mbps |

Effect of each candidate on the utilization of the circuit:

| Change | Remaining traffic | Utilization |
|---|---|---|
| None | 172 Mbps | 86 % |
| Updates at night | 129 Mbps | 64.5 % |
| Office suite by the local internet circuit | 86 Mbps | 43 % |
| Both | 43 Mbps | 21.5 % |

**Reading.** Three quarters of the load don't need this circuit at 10:00. An upgrade to 400 Mbps would also give 43 %, but it pays for a detour. The internet circuit must have room for the additional 86 Mbps: check its own utilization before you recommend the move.

<!-- section: qos | objectives: 4.5.1 -->
## Recommend a QoS change

Queues act on the **outgoing** traffic of a device. Branch-7 suffers from incoming traffic, so the queues that count are on the **data center** router, R1. A policy on Edge7 protects only the traffic that leaves the branch.

```text
R1# show policy-map interface GigabitEthernet0/0/0
  Service-policy output: TO-BRANCH7
    Class-map: class-default (match-any)
      target shape rate 200000000
      Service-policy : QUEUES
        Class-map: VOICE (match-any)
          30 second offered rate 0000 bps, drop rate 0000 bps
          Match:  dscp ef (46)
          Priority: Strict, b/w exceed drops: 0
        Class-map: ERP (match-any)
          30 second offered rate 26000000 bps, drop rate 0000 bps
          bandwidth 30% (60000 kbps)
        Class-map: class-default (match-any)
          30 second offered rate 186000000 bps, drop rate 12000000 bps
```

**Reading** of this extract, taken during a peak. The classes receive 212 Mbps for 200 Mbps: 12 Mbps are dropped, all in the default class. ERP is protected. But voice calls are in progress and the VOICE class receives **nothing**: voice arrives without EF and shares the default class. **Recommendation**: correct the marking near the source, not the size of the circuit.

| Observation | Meaning | Recommendation |
|---|---|---|
| Drops only in the default or bulk class, critical applications correct | QoS does its work | None, or reduce the bulk traffic |
| Critical class at zero while the application is used | Marking lost or wrong match | Correct classification and trust |
| `b/w exceed drops` increases in the priority class | More priority traffic than the policed rate | Limit the calls, or review the rate after a check of what is marked EF |
| Drops in a `bandwidth` class whose load exceeds its guarantee | Guarantee too small for the present load | Increase it, and reduce another class |
| No drops on the router, but loss after it | The provider drops above the contract | [Shape to the contracted rate](https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_mqc/configuration/xe-17/qos-mqc-xe-17-book/qos-hierar-sched.pdf), with the queues under the shaper |

**Shaping or policing?** A [shaper](https://www.cisco.com/c/en/us/support/docs/quality-of-service-qos/qos-policing/19645-policevsshape.html) holds the excess in a queue: fewer drops, more delay, outgoing only. A policer drops or re-marks it at once. Before a provider that polices at 200 Mbps, shape at 200 Mbps so that **your** queues choose what waits.

**Don't oversize the priority queue.** It is served first. The [IOS XE guide](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-scheduling.html) recommends a check that other queues are not starved when priority and minimum guarantees reach 75 % of the bandwidth. A `bandwidth` value is a minimum, not a limit: by default, the classes share the unused bandwidth equally.

**Verify with tests.** ThousandEyes network tests can set a [DSCP value](https://docs.thousandeyes.com/product-documentation/tests/network-tests). Run two identical tests on the path, one with EF and one with best effort:

| During the peak | EF | Best effort |
|---|---|---|
| Loss | 0 % | 6 % |
| Jitter | 3 ms | 28 ms |

Here the marking is respected. If both columns were equally bad, look for the place where the marking is lost or ignored.

Cisco's [planning targets for voice](https://www.cisco.com/en/US/technologies/tk543/tk759/technologies_white_paper0900aecd80295aa1.pdf) are 1 % loss, 150 ms one-way delay and 30 ms jitter.

<!-- section: topology | objectives: 4.5.1 -->
## Recommend a topology or configuration change

| Data | Recommendation |
|---|---|
| SaaS traffic crosses the data center and fills the private circuit | [Direct internet access](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/nat/nat-configuration-guide/nat-fundamentals-and-dia-sd-wan/info-nat-dia.html) at the branch, with security to match |
| One circuit full, the other almost empty | Distribute the applications with application-aware routing |
| Quality below target on the default path, better on another for several days | Apply the WAN Insights path recommendation |
| All paths are full or poor | More capacity or a new circuit: a path change can't help |
| A single circuit or device carries a critical site | Second circuit, on a separate path |
| Hub-and-spoke: branch-to-branch traffic fills the hub, where it [enters and leaves again](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/network-topology/network-topology/hub-and-spoke-ref/hub-and-spoke-configuration.html) | [On-demand tunnels](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/17-x/systems-interfaces/systems-interfaces-guide-17-x/dynamic-on-demand-tunnels.html): the first packets go through the hub, then the direct tunnel is used |
| The hub sends more than a small spoke can receive | [Per-tunnel QoS](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/forwarding-qos/forwarding-qos-guide/per-tunnel-qos.html) on the hub, for each spoke |

WAN Insights [recommends paths, not circuits](https://docs.thousandeyes.com/product-documentation/wan-insights/how-it-works/understanding-recommendations). When it knows the capacity, it doesn't recommend a path that would overflow; the card says **Capacity Check: Passed**. **Capacity Unknown** means that this check wasn't made. A recommendation concerns only the traffic **leaving** the site.

**Plan for failure.** Two circuits of 200 Mbps with 130 Mbps each look comfortable, at 65 %. If one fails, the other receives 260 Mbps, or 130 %. Then QoS decides what is lost.

> **Exam trap.** "No recommendation" in WAN Insights doesn't mean that the quality is good. It can mean that no better path exists.

<!-- section: prove | objectives: 4.5.1 -->
## Prove the result

A recommendation is complete with four elements: the observation, the change, the expected value and the check. For Branch-7:

1. **Observation**: 95th percentile at 86 %, voice in the default class.
2. **Change**: EF marking corrected, updates at night, office suite by direct internet access.
3. **Expected**: about 43 Mbps at 10:00, VOICE class with traffic.
4. **Check**: same hour, same weekday, same percentile, for several weeks; then a WAN Insights capacity alert, such as "95th percentile above 80 %", to detect the next increase.

Make one change at a time, or you won't know which one worked.

<!-- section: key-points -->
## Key points

- Order: is it full, how often, by what, is the critical traffic protected, will it grow.
- Utilization is read by direction, with a percentile. An impossible value means a wrong capacity.
- Output discards suggest saturation, errors suggest cabling or hardware.
- QoS protects, it doesn't enlarge. Queues work on outgoing traffic, at the sending router.
- An empty priority class during calls is a marking problem.
- Shape to the contracted rate before a provider that polices.
- Move or schedule traffic before you buy capacity, and check the failure of one circuit.
