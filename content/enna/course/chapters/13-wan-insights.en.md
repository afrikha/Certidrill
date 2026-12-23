Application-aware routing reacts when a tunnel is already bad. **ThousandEyes WAN Insights** looks at the last days of the same SD-WAN and says which path is likely to serve an application better in the coming days. This chapter covers what it is, where its data comes from, how it scores quality, how a recommendation lives and is applied, its limits, and its capacity planning and alerts. SD-WAN policies themselves are ENSDWI material.

<!-- section: what-it-is | objectives: 1.4.1 -->
## What WAN Insights is

WAN Insights is a **predictive** optimization tool for Cisco Catalyst SD-WAN. It applies a statistical model to historical data, forecasts the quality of each path, and recommends a better path for an application at a site, if one exists in your own network.

The same function has two names:

| Where you see it | Name |
| --- | --- |
| ThousandEyes | WAN Insights |
| Catalyst SD-WAN Analytics (formerly vAnalytics), under Predictive Networks | Predictive Path Recommendations (PPR) |

It completes application-aware routing (AAR), and doesn't replace it:

| | AAR | WAN Insights |
| --- | --- | --- |
| Approach | Reactive | Proactive |
| Looks at | Recent measurements of the tunnels | The last 7 days, as a rolling window |
| Decides | Automatically, on the routers | Recommends; a person decides |
| Aim | Leave a path that violates its SLA | Reduce the probability of a violation |
| Typical validity | The moment | Several days or weeks |

> **Exam trap.** WAN Insights doesn't steer traffic during an outage. A stem that says "react when a tunnel violates its SLA" points to AAR. "Avoid repeated degradations", "long-term" or "before users complain" points to WAN Insights.

<!-- section: data-flow | objectives: 1.4.1 -->
## Where the data comes from

| Component | Role |
| --- | --- |
| SD-WAN edge routers | Measure the paths and classify the applications |
| Catalyst SD-WAN Manager (formerly vManage) | Holds the application lists and AAR policies; the recommended change is applied there |
| Catalyst SD-WAN Analytics | Cloud service that stores and enriches the telemetry; it must be active before WAN Insights |
| WAN Insights | Analyzes the history and produces the recommendations |

The measurement depends on the traffic type:

| Traffic | Path | Probe |
| --- | --- | --- |
| P2P (site to site) | IPsec tunnels of the fabric | BFD, one probe per second by default, round trip |
| DIA (direct internet access) | Straight to the internet | Cloud OnRamp: 10 HTTP pings, one per second, then 20 seconds of silence |
| SIG (secure internet gateway) | A tunnel to a security provider | Cloud OnRamp probes, as for DIA |

For users who reach SaaS applications by direct internet access, Cloud OnRamp must therefore be enabled in the SD-WAN.

> **Exam trap.** WAN Insights doesn't use ThousandEyes test data, so it needs no Cloud, Enterprise or Endpoint Agent. The two are complementary: if WAN Insights reports a poor DIA path, a ThousandEyes path visualization can show which provider on the internet is responsible.

**Prerequisites**: a Catalyst SD-WAN fabric with SD-WAN Analytics active, application recognition enabled on the routers, and the application lists and SLA thresholds defined in SD-WAN Manager. You activate the function from SD-WAN Analytics. Data can take 48 hours to appear, and a fabric that is new to Analytics needs 7 days of history before the first recommendations.

<!-- section: quality | objectives: 1.4.1 -->
## How quality is scored

An **application category** corresponds to an application list in SD-WAN Manager. It groups applications that share one set of thresholds for loss, latency and jitter. Six categories exist by default: Office 365, Voice, Salesforce, Google Workspace, GoTo Meeting and Webex. You can add your own.

The score is built in steps:

1. The probe results are averaged over each **10-minute** interval, separately for loss, latency and jitter.
2. Each average gets a **quality of service (QoS)** score, which says how safely it is below its threshold.
3. The three scores are combined into one **path quality**, also called the **quality of experience (QoE)** score, as a percentage.

Being under the threshold isn't enough. The documentation gives this example for a latency threshold of 300 ms:

| Measured latency | Score |
| --- | --- |
| 300 ms | 50 % |
| 250 ms | 80 % |
| 200 ms | About 95 % |

Read a path quality of 97 % as "this path should stay within its SLA about 97 % of the time".

Two values are compared everywhere:

- **Current path quality**: what users get with the present paths.
- **Recommended (projected) path quality**: what they could get with the recommended path.

> **Exam trap.** A quality of 5 % isn't a throughput of 5 %, nor 95 % packet loss. It means that the path almost never meets its thresholds. The service may still be available.

<!-- section: recommendations | objectives: 1.4.1 -->
## What a recommendation says

A recommendation concerns **one application category at one site**, and the traffic that **leaves** that site. Quality is measured between two routers, but the advice is given for the site. A site with five categories can therefore have up to five recommendations at the same time. For site-to-site traffic, the remote site decides how the return traffic comes back. For DIA, the return traffic uses the same interface, so the recommendation affects both directions.

A recommendation card shows, for example:

```text
Application       Voice
Site              Branch 12
Current path      biz-internet, mpls     quality 81 %
Recommended path  mpls                   quality 97 %
Impacted users    140
Capacity check    Passed
```

Here, voice should use only the `mpls` color, with a gain of 97 − 81 = 16 points.

WAN Insights re-evaluates each site once per day, on the last 7 days. No recommendation doesn't mean that everything is fine:

| Situation | Recommendation |
| --- | --- |
| A path in your network is consistently better over several days | Yes |
| Quality is poor, but no better path exists | No. More capacity or another circuit is needed |
| Quality is already close to 100 % | No |
| The better path lacks the bandwidth for the moved traffic | No, if the bandwidth is known |
| The site has fewer than two usable interfaces (LTE and 3G are excluded) | No |
| A short disruption this morning | No |

The **capacity check** uses peak traffic, the busiest 10-minute interval of the last 7 days. If the circuit bandwidth isn't known, the card says **Capacity Unknown**, and you must check yourself that the path can carry the traffic. There is never a "failed" message, because such a recommendation isn't issued.

To choose where to start, the documentation advises treating spoke sites before hubs, then the greatest **impact**: number of users multiplied by quality improvement.

| Site | Users | Improvement | Impact (users × improvement) |
| --- | --- | --- | --- |
| Spoke A | 200 | 5 points | 1,000 |
| Spoke B | 60 | 30 points | 1,800 |

Spoke B comes first, although it has fewer users. A recommendation for a hub improves most of its spokes, but may degrade a few.

<!-- section: applying | objectives: 1.4.1 -->
## Applying a recommendation

| State | Meaning |
| --- | --- |
| Ready | A better path is suggested; nothing has changed |
| Pending application | Someone clicked **Request to Apply**; the change isn't finished |
| Applied | The path change was made in the SD-WAN |
| Pending revert | Someone asked to go back; the change isn't finished |
| Terminated | The recommendation is no longer valid. No action is needed |

The order of operations is:

1. In WAN Insights, open the recommendation and click **Request to Apply**. The state becomes Pending application.
2. In SD-WAN Analytics, find it under Predictive Path Recommendations and click **Apply**.
3. In SD-WAN Manager, compare the current AAR policy with the proposed one.
4. Click **Activate**. The policy is pushed, and the state becomes Applied.

SD-WAN Manager 20.12.1 and later can also start the change from its own notifications. In every case, a person reviews and activates it. This is called closed-loop automation, but it isn't automatic rerouting.

Conditions for this workflow:

- SD-WAN Manager 20.12 or later. With an earlier version, recommendations still appear, but you apply them manually.
- An **AAR policy already exists** for that application at that site.
- The user has administrator permissions.
- The traffic is site-to-site: in December 2026, the workflow doesn't cover Cloud OnRamp applications.

After the change, compare the measured quality with the projected one. If the improvement doesn't come, use **Request to Revert**.

> **Exam trap.** "The recommendation is Pending application, and traffic hasn't moved" isn't a fault. The request was made in WAN Insights, but nobody has activated the policy in SD-WAN Manager yet.

<!-- section: capacity-alerts | objectives: 1.4.1 -->
## Capacity planning and alerts

WAN Insights also lists the circuits that approach **saturation**, long before users notice. Usage is collected in 10-minute intervals. The capacity of each circuit comes from SD-WAN Manager, or from a value entered or uploaded as CSV in WAN Insights, which then overrides it.

| Setting | Effect |
| --- | --- |
| Utilization aggregate: 95th, 98th or 100th percentile | A lower percentile ignores isolated peaks; the 100th is the maximum |
| Warning thresholds | 80 % moderate and 85 % severe by default |
| Office hours | Ignores the traffic outside 9 a.m. to 5 p.m., local time of the router |

A utilization of 120 % is possible if the provider allows bursts. A utilization of 3,000 % means that the configured bandwidth is wrong.

Alert rules exist in two types, which can't be mixed in one rule:

| Alert type | Condition you must set | Round |
| --- | --- | --- |
| Site quality | A percentage of quality | 60 minutes |
| Capacity | A percentile with a percentage of saturation, over the past 30 days | 24 hours |

A quality rule "3 out of 5 times in a row" needs at least 3 bad rounds among the 5 rounds considered. Despite its name, the 3 rounds needn't be consecutive. With hourly rounds, the rule can't fire in the first minutes of a problem. These alerts can leave the platform through a custom webhook, but the ThousandEyes API doesn't offer them. WAN Insights can also send a daily e-mail with the changes in recommendations. It is off by default.

<!-- section: key-points -->
## Key points

- WAN Insights is predictive: a rolling 7-day history, daily re-evaluation, long-term recommendations. AAR stays the reactive mechanism.
- In SD-WAN Analytics, the same function is called Predictive Path Recommendations.
- Its data comes from the SD-WAN (BFD and Cloud OnRamp probes, through SD-WAN Analytics), not from ThousandEyes tests or agents.
- Path quality is the chance of staying within the loss, latency and jitter thresholds of an application category. It isn't a throughput.
- A recommendation is per site and per application category, for outgoing traffic, and only if a better path exists in your network.
- Applying needs SD-WAN Manager 20.12 or later, an existing AAR policy and a person who activates it. Cloud OnRamp applications aren't covered.
- Capacity alerts use daily rounds and a percentile; site quality alerts use hourly rounds.
