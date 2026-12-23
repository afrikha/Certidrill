An alert rule turns test results into a decision: is this worth waking somebody? Too sensitive, a rule is soon ignored; too strict, it misses the outage. Objective 4.1.1 covers the rules built on TCP behavior, congestion, error counters, performance and throughput. The metrics are defined in chapter 23. BGP and internet outages are in chapter 42, SNMP and flow data in chapter 43, the end-user experience in chapter 44, notifications and validation in chapter 46.

<!-- section: anatomy | objectives: 4.1.1 -->
## Anomaly, alert, notification

| Term | Meaning | Where you see it |
| --- | --- | --- |
| Anomaly | One result of one agent in one round that breaks a limit | Timeline of the test |
| Alert | A state: the pattern of anomalies meets the rule | List of active alerts |
| Notification | A message sent when the state changes | Email, webhook, PagerDuty, ServiceNow, and so on |

An anomaly without an active alert is normal: the rule is still waiting for more agents or more rounds.

A rule contains an **alert type** (test layer and test type), the **tests** and **agents** concerned, a **direction** for agent-to-agent and path trace rules, a **severity**, the **alert conditions** and the notifications. A test can have several rules, and each is evaluated **independently**: one round can raise zero, one or several alerts.

Severity (Info, Minor, Major, Critical) is **static**: it doesn't rise when the problem spreads. A new custom rule starts at Info, the default rules at Minor. To escalate, create two rules: Minor at 2 agents, Critical at 30 % of agents.

<!-- section: global-location | objectives: 4.1.1 -->
## Location condition and global condition

| Condition | Question it answers | Example |
| --- | --- | --- |
| **Location** | Is this result an anomaly? | Packet Loss ≥ 10 % |
| **Global** | Do these anomalies make a problem? | The same 2 agents, 2 of 3 times in a row |

In manual mode, the global condition reads from left to right:

1. **All** or **Any**: every location condition must be true (AND), or one is enough (OR).
2. **any of** or **the same**: any set of agents in each round, or one set that stays the same ("sticky").
3. A number of agents, or a percentage.
4. The number of rounds met, out of a total number of rounds.

Take an agent-to-server test with the location condition Packet Loss ≥ 10 %:

```text
Round  Paris  Madrid  Lyon  Oslo   Agents in anomaly
1      12 %   0 %     15 %  0 %    Paris, Lyon
2      14 %   11 %    0 %   0 %    Paris, Madrid
3      20 %   13 %    0 %   4 %    Paris, Madrid
```

| Global condition | Alert at the end of round 3? | Reason |
| --- | --- | --- |
| Any of 2 agents, 3 of 3 | Yes | Two agents fail in each round, even if they change |
| The same 2 agents, 3 of 3 | **No** | Only Paris fails in the three rounds |
| The same 2 agents, 2 of 3 | Yes | Paris and Madrid both fail in rounds 2 and 3 |

**The same** finds a persistent local fault. **Any of** finds a fault of the target that moves between agents. The predefined agent rules use **the same**.

With a percentage, the fraction counts: 25 % of 13 agents is 3.25, so **4** agents must fail.

Offline agents, and Cloud Agents with a problem in their own hosting environment, are left out of the evaluation.

> **Exam trap.** "Any of 2 agents, 3 of 3" doesn't mean that two given agents failed three times. If one site must fail several times, choose **the same**.

<!-- section: thresholds | objectives: 4.1.1 -->
## Static thresholds and dynamic baselines

A **static** threshold is a fixed value: Latency ≥ 150 ms. It suits a contract or a known limit. It suits poorly a set of agents whose normal latency goes from 5 ms to 200 ms.

A **dynamic** baseline (chapter 12) computes the threshold from the last **24 hours** of the test, with at least **24 data points**.

| Method | Alert above | Example with a mean of 60 ms |
| --- | --- | --- |
| **Quantile** (current default) | (upper quantile − lower quantile) × factor + lower quantile + 1 ms | Doesn't use the mean, see below |
| Standard deviation (classic) | Mean + n deviations, 2 by default | Deviation 4 ms: 68 ms |
| Percentage change (classic) | Mean + a percentage, 20 % by default | 72 ms |
| Absolute value (classic) | Mean + a fixed value | 10 ms: 70 ms |

Quantile example: lower quantile 40 ms, upper quantile 80 ms, factor 2. The threshold is (80 − 40) × 2 + 40 + 1 = **121 ms**. You don't type the factor, you choose a **sensitivity**. High sensitivity means a smaller factor, a lower threshold and more alerts. Extreme values have little effect on quantiles.

The standard deviation is taken from the last three hours. It becomes noisy on a very stable metric. ThousandEyes recommends a second condition, for example at least 5 ms above the mean, with **All** conditions; or the quantile method with low sensitivity.

**Not every metric has a dynamic option.** Latency, jitter and the web and DNS times do. In the [list of supported metrics](https://docs.thousandeyes.com/product-documentation/alerts/creating-and-editing-alert-rules/dynamic-baselines), packet loss, available bandwidth and MOS are absent: give them a static threshold.

> **Exam trap.** A dynamic baseline follows a slow degradation. If latency climbs a little every day, the baseline climbs with it. A limit fixed by a service-level agreement needs a **static** threshold.

<!-- section: adaptive | objectives: 4.1.1 -->
## Adaptive alert detection

**Adaptive** detection replaces the global condition: you no longer choose the number of agents and rounds, only a sensitivity. It is the default for new rules of Cloud and Enterprise Agent tests, and it also exists for Endpoint Agent tests.

After each round, a model computes the probability of a real issue from the usual rate of anomalies, the test frequency and repeated anomalies of the same agent. The alert opens above an upper threshold and clears below a lower one; the gap prevents an alert that opens and closes at every round ("flapping").

| | Quantile baseline | Adaptive detection |
| --- | --- | --- |
| Decides | Whether one result is an anomaly | Whether the anomalies make an issue |
| Replaces | The static threshold | Agents and rounds |
| Looks back | 24 hours | Several days |

The two are independent: adaptive detection also works with a static metric such as Packet Loss. Used together, they need only one sensitivity, that of the adaptive detection. Choose **manual** when the requirement gives exact numbers ("three sites during two rounds"), because adaptive detection can't guarantee them.

<!-- section: tcp-performance | objectives: 4.1.1 -->
## Rules for TCP behavior and performance

First choose the test that measures the symptom, then the metric. All fields below come from the [alert metrics reference](https://docs.thousandeyes.com/product-documentation/alerts/creating-and-editing-alert-rules/alert-metrics-reference).

| Requirement | Alert type | Location condition |
| --- | --- | --- |
| The TCP connection to the server fails | HTTP Server | **Error Type** is Connect |
| The TCP handshake becomes slow | HTTP Server | **Connect Time**, dynamic or static |
| The TLS negotiation fails | HTTP Server | **Error Type** is SSL |
| Loss in one direction only | Agent to Agent, with a direction | **Packet Loss** ≥ a value |
| The path MTU falls, for example after a new tunnel | Path Trace | **Path MTU** `<` 1500 bytes |
| The server announces a smaller segment size | Path Trace | **Server MSS** `<` a value |
| The path stops before the target | Path Trace | **Trace is incomplete** |
| One link becomes slow | Path Trace | **Any Hop**, **Delay** ≥ a value |
| Voice packets lose their marking | Path Trace | **Last Hop**, **DSCP** is not EF |

The predefined network rule triggers at Packet Loss ≥ 10 % for the same 2 agents, 2 of 3 times. If a voice service can't accept more than 1 % of loss, this rule is silent too long: create your own. In an agent-to-agent test in **both directions**, the loss combines the two one-way streams: 10 % each way gives 19 %. Set the threshold accordingly.

By default, a new HTTP server test receives both the HTTP rule and the network rule. If both trigger, read the lower layer first.

> **Exam tip.** The operator is part of the answer. Loss, latency and jitter are dangerous when they rise (≥). MOS, bandwidth, throughput and path MTU are dangerous when they fall (≤ or `<`).

<!-- section: congestion-counters | objectives: 4.1.1 -->
## Congestion, throughput and error counters

No metric proves congestion alone. A useful rule combines two of them with **All**:

| Evidence | Alert type | Condition |
| --- | --- | --- |
| Queues are filling | Agent to Server | **Latency** and **Jitter** above the baseline |
| Queues overflow | Same | **Packet Loss** ≥ a value |
| Little capacity left on the path | Agent to Server | **Available Bandwidth** ≤ a value in Mbps |
| Transfers are slow | HTTP Server | **Throughput** ≤ a value in kbps |
| The interface drops outgoing packets | Device or Interface | **Discards**, out |
| The link is damaged | Device or Interface | **Errors**, in, out or either |

**Capacity** estimates the size of the link; **Available Bandwidth** estimates what is free. Only Enterprise Agents supply them. The last two rows read counters polled with SNMP (chapter 43). Their usual meaning:

| Counter | Usual cause |
| --- | --- |
| Input discards | The device lacks resources |
| Output discards | The connection is saturated |
| Errors | A faulty cable, port or interface |

More bandwidth doesn't cure errors.

Case: a distributor has 20 stores and a 100 Mbps link to its data center. The current rule, Latency ≥ 80 ms, any of 1 agent, 1 of 1, sends an email every evening during the backup, and nobody reads it any more. The team wants to know when **several stores** suffer real congestion. The new rule asks for All conditions: Available Bandwidth ≤ 10 Mbps **and** Packet Loss ≥ 2 %, for any of 25 % of agents, 3 of 3 times. With 20 agents, that means 5 stores. A short burst no longer triggers it. A single bad store needs a second rule: the same 1 agent, 3 of 3.

<!-- section: tuning | objectives: 4.1.1 -->
## When the alert triggers, clears or never comes

The alert triggers at the end of the round that completes the pattern. With a test every 5 minutes and 3 of 3 rounds, it can come up to 15 minutes after the start of the fault.

An alert is cleared for certain when no associated agent meets the location condition any more. An agent that goes offline during an alert could keep it open; ThousandEyes clears it after 12 hours without data.

| Symptom | Probable cause | Correction |
| --- | --- | --- |
| Too many alerts for one bad round | 1 of 1 round | 2 of 3 or 3 of 3 rounds, or adaptive detection |
| Alerts open and close all day | A metric close to its static threshold | Dynamic baseline or adaptive detection |
| Anomalies, never an alert | **The same** with agents that fail in turn, or too many agents required | **Any of**, or fewer agents |
| The alert never clears on agents behind a proxy | The rule uses non-proxy metrics that these agents don't collect | Separate tests and rules with **Proxy Loss**, **Proxy Latency** |

> **Exam trap.** To remove noise, don't disable the notification. Change the condition: more rounds, more agents, or a baseline.

<!-- section: key-points -->
## Key points

- An anomaly is one result, an alert is a state, a notification is a message. Location condition: abnormal? Global condition: a problem?
- **Any of** accepts different agents in each round; **the same** requires the same ones. A percentage is rounded up: 25 % of 13 agents means 4.
- Dynamic baselines use 24 hours and at least 24 data points. High sensitivity gives more alerts. Packet loss has a static threshold only.
- Adaptive detection replaces the number of agents and rounds. An agreed limit or a slow drift needs a static threshold.
- **Error Type** Connect, **Connect Time**, **Path MTU** and **Server MSS** cover TCP behavior; **Available Bandwidth**, loss and jitter cover congestion.
- Output discards suggest saturation, input discards a lack of resources, errors a physical fault.
- Severity is static: two levels of urgency need two rules.
