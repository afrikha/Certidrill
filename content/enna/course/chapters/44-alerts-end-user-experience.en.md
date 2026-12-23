The network is green and a user still complains. The cause may be a saturated laptop, a weak Wi-Fi signal, a heavy page or a VPN. Objectives 4.2.1 and 4.2.2 cover the alerts that catch these problems: CPU utilization, wired and Wi-Fi connections, browser behavior and VPN. Most of the data comes from Endpoint Agents (chapters 22 and 26). Chapters 33 to 36 explain the diagnosis, chapter 41 the general structure of a rule.

<!-- section: rule-types | objectives: 4.2.1, 4.2.2 -->
## Four families of rules

The first decision is the family, because each one has its own trigger and its own metrics.

| Family | Data | What is counted |
| --- | --- | --- |
| Real user tests, type **Application** | Pages opened by users, in monitored domains | **Endpoint Agents** |
| Real user tests, type **Endpoint** | The same visits, plus the state of the computer | **Visited sites** |
| **Scheduled tests** | Network and HTTP server tests run at intervals | Endpoint Agents |
| **Event Detection**, Endpoint Experience | Failures correlated by the platform | Events, no agents or rounds |

Real user tests need the **browser extension** and a monitored domain set. Without the extension, no data is recorded, so the rule stays silent. The notification summarizes what the rule counts: agents (Application) or sites (Endpoint). Scheduled tests run without the user.

Page load and transaction tests of Cloud and Enterprise Agents complete the picture. They measure the application from a clean, constant machine, not from the user's computer.

> **Exam trap.** The two real user types sound alike. "How many **users** suffer?" is type Application, counted in agents. "How many **sites** are slow from these computers?" is type Endpoint, counted in visited sites.

<!-- section: which-metric | objectives: 4.2.1, 4.2.2 -->
## Which metric in which family

| Metric | Application | Endpoint | Scheduled |
| --- | --- | --- | --- |
| **CPU Utilization**, **Memory Load** | No | **Yes** | **Yes**, network test |
| **Signal Quality** (Wi-Fi) | **Yes** | **Yes** | No |
| **Battery status**, **Free disk space** | No | Yes | No |
| **Experience Score**, **Page Load Time**, **Content Time** | Yes | Yes | No |
| **Response Time** | Yes | No | Yes, HTTP server test |
| **Error Count**, **Connection Failures Count** | Yes | Yes | No |
| **Packet Loss**, **Latency**, **Jitter** | Yes | Yes | Yes, network test |
| VPN loss, VPN latency | No | No | No |

The table follows the [alert metrics reference](https://docs.thousandeyes.com/product-documentation/alerts/creating-and-editing-alert-rules/alert-metrics-reference). The views show more metrics than the rules: gateway loss, DNS time, VPN loss or roaming events can be read in the local network view, but they aren't in the list of alert metrics.

The metrics of real user tests have static thresholds only. In scheduled tests, latency, jitter, the HTTP times and the HTTP throughput can use a dynamic baseline.

<!-- section: cpu | objectives: 4.2.1 -->
## CPU and memory

**CPU Utilization** and **Memory Load** come from **Windows** Endpoint Agents. A rule on CPU says nothing about the Macs.

A high CPU for one minute is normal: a video call, an update. A useful rule combines a cause and an effect, with **All** conditions:

- CPU Utilization ≥ 90 %
- **and** Latency ≥ 150 ms, on the same scheduled network test.

A saturated computer can delay its own probes. If CPU and latency are high on one laptop, and other laptops of the same network are fast, look at the laptop and not at the network.

For scheduled tests, the threshold has **two parts**: a number of agents **and** a percentage of agents. The predefined network rule asks for Packet Loss ≥ 25 % for the same **3 agents and 30 %** of agents, 1 of 1 time.

| Agents that run the test | 30 % means | Agents needed |
| --- | --- | --- |
| 5 | 1.5, so 2 | **3**, the number decides |
| 10 | 3 | 3 |
| 40 | 12 | **12**, the percentage decides |

In a company with 2,000 laptops, 30 % is 600: a building of 100 people can be down without an alert. Create a test, and its rule, for each site or group.

<!-- section: connectivity | objectives: 4.2.1 -->
## Wired, Wi-Fi and the change from one to the other

**Signal Quality** is a percentage: 0 % corresponds to a received signal of −100 dBm, 100 % to −50 dBm. A rule uses ≤, because a low value is bad. A wired computer has no Wi-Fi signal to measure.

The Endpoint Agent records the type of its connection, wired or wireless, and the views can filter on it. The documentation lists **no alert metric for the type of connection or its change**. Build the distinction with the scope instead.

**Dynamic tags** are applied and removed automatically when a computer meets, or no longer meets, a criterion: a subnet, a BSSID, a VPN status, a location or a model of network card. They can filter alert rules. If the wired network is 10.10.0.0/16 and the Wi-Fi 10.20.0.0/16:

| Tag | Criterion | Rule of type Application |
| --- | --- | --- |
| `access:wifi` | Subnet 10.20.0.0/16 | Signal Quality ≤ 40 % **and** Page Load Time ≥ 5,000 ms |
| `access:wired` | Subnet 10.10.0.0/16 | Page Load Time ≥ 3,000 ms |

A laptop that leaves its dock changes subnet, loses one tag and gets the other. The right thresholds follow it.

A weak signal alone isn't a problem: a user in a corridor may do nothing. This is why the first rule adds an effect.

The wireless infrastructure sees the same problem from the other side:

| Source | Alert | Sees |
| --- | --- | --- |
| Endpoint Agent | Signal Quality of the computer | Any Wi-Fi, at home too |
| Meraki dashboard | **Clients have poor signal strength**, for an SSID and a duration | All clients of your SSID, even without an agent |
| Meraki dashboard | **Clients fail to connect to the wireless network**: association, authentication, DHCP or DNS | Clients that never got a connection |

> **Exam trap.** An Endpoint Agent that can't connect to the Wi-Fi can't report its result in real time either. To be warned of failed associations, use the alert of the wireless platform.

<!-- section: browser | objectives: 4.2.2 -->
## Browser behavior

Three sources measure a page, for three different questions:

| Question | Source | Conditions |
| --- | --- | --- |
| Is the page correct and fast from a constant point? | **Page Load** test | **Page Load** has error, timed out or incomplete; **DOM Load Time**; **Page Load Time**; **Error Count** |
| Does the user's task work, step by step? | **Transaction** test | **Marker** duration, **Assert Error**, **Page Load Time** of any page, or of one page chosen by URL, host or number |
| What do real users get? | Real user tests | **Experience Score**, **Content Time**, **Page Load Time**, **Error Count** |

Choose the metric from the symptom:

- The page appears late: Response Time (first byte), then DOM Load Time or Content Time.
- The page appears, but images or scripts arrive late: Page Load Time.
- One third-party component slows the page: in a Page Load rule, **Any Component**, then **Domain** in `ads.example.net` and **Wait Time** ≥ a value. If it never loads completely: **Component Load** is incomplete, with the same **Domain**.
- The payment step takes too long: **Marker** around this step, with a duration ≥ a value. If the step is never reached: **Marker** is not present.
- A global limit for the service desk: **Experience Score**, from 0 to 100, with ≤ because a high score is good.

The predefined Page Load rule triggers when the page has an error, times out **or** is incomplete, for the same agent, 2 of 3 times. It has no time limit. A page that loads completely in 25 seconds doesn't trigger it: add a rule on Page Load Time.

**Error Count** counts the errors of the components. If it is always 2 on a usable page, a condition ≥ 1 is always true: use ≥ 5, or target the domain that matters.

<!-- section: vpn-users | objectives: 4.2.2 -->
## Remote users and their VPN

The views show VPN loss and latency, and separate the **underlay** (computer to VPN gateway) from the **overlay** (gateway to application). But no alert metric carries these names. Two methods remain.

**Method 1: an event.** In an **Event Detection** rule of type Endpoint Experience, choose **Event Type** is **VPN Issue**. The platform itself detects an abnormal number of failures related to the VPN connection or its gateway. **Gateway Issue** is the neighboring type: the local router of the user, often at home.

- **Event Impact** is Low, Medium or High. For endpoints, it is the **lowest** of three factors: share of agents affected, number of failures, and confidence. Many agents with a low confidence give Low.
- **Time** is **any**, or **at least** a number of minutes (5 is proposed).
- Notifications go by email or custom webhook only. The rule has no severity.

**Method 2: a test for connected users.** A dynamic tag on the VPN status assigns a scheduled test only while the VPN is connected. The rule on this test then speaks only of VPN users: Latency ≥ 200 ms for 10 agents and 20 % of agents, for example. If nobody can connect, no computer has the tag: no results, no alert.

| Requirement | Method |
| --- | --- |
| "Tell us when the VPN gateway itself has a problem" | Event VPN Issue |
| "Tell us when the ERP is slower than 200 ms through the VPN" | Test limited to VPN users, static threshold |

Three limits apply. With a full tunnel, the underlay may not be visible. Some VPNs block ICMP, which looks like 100 % loss: ThousandEyes [recommends TCP-based tests](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/tests-and-network-integrations/endpoint-agent-vpn-support). And if the computers use a **proxy**, the network tests go to the proxy: loss and latency then describe the path to the proxy, not to the application. An HTTP server test still measures the application.

> **Exam trap.** The platform decides what an event is, with its own thresholds. You can filter events, but not set "200 ms". For a precise limit, use method 2.

<!-- section: case | objectives: 4.2.1, 4.2.2 -->
## Case: one alert, three causes

A law firm has one rule of type Application: Page Load Time ≥ 5,000 ms, 2 agents, 1 of 1. It triggers at 10:00. The data of the round:

```text
Agent      Connection  CPU   Signal quality  Latency  Page load time
laptop-01  Wi-Fi       97 %  90 %            40 ms    9,800 ms
laptop-02  Wi-Fi       31 %  22 %            210 ms   8,900 ms
laptop-03  Wired       28 %  -               24 ms    2,100 ms
laptop-04  Wi-Fi       33 %  88 %            26 ms    2,300 ms
```

- laptop-01 has a good signal and a nearly normal latency, but no CPU left: the **computer** is the cause.
- laptop-02 has a free CPU, a weak signal and a high latency: its **Wi-Fi** is the cause. laptop-04 is on Wi-Fi with a good signal and works, so the whole Wi-Fi isn't down.
- laptop-03 and laptop-04 load the same page in about 2 seconds: the **application** is healthy.

The alert was right to signal bad pages, and wrong to suggest one incident. Better rules:

| Rule | Conditions | Recipient |
| --- | --- | --- |
| Application | Page Load Time ≥ 5,000 ms, 60 % of agents (3 of these 4), 2 of 3 | Application team |
| Wi-Fi | Signal Quality ≤ 40 % and Page Load Time ≥ 5,000 ms, 1 agent, 2 of 3 | Network team |
| Computer | CPU Utilization ≥ 90 % and Page Load Time ≥ 5,000 ms, type **Endpoint** | Workstation support |

> **Exam tip.** Go from the computer outwards: CPU, Wi-Fi signal, gateway, VPN or proxy, internet, application. The first abnormal value usually explains the ones after it.

<!-- section: key-points -->
## Key points

- Real user rules count agents (Application) or visited sites (Endpoint) and need the browser extension.
- CPU Utilization and Memory Load exist only for Windows agents, in the Endpoint type and in scheduled network tests.
- Signal Quality exists in real user rules; the threshold uses ≤. No metric gives "wired to Wi-Fi": use dynamic tags.
- Scheduled test rules need a number **and** a percentage of agents.
- Page Load, DOM Load, Marker and Experience Score answer different questions about the browser.
- For the VPN: the event VPN Issue, or a scheduled test limited to connected users.
- Behind a proxy, network metrics stop at the proxy.
- Combine a cause and an effect with All conditions, and send the alert to the team that can act.
