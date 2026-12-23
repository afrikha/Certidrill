A wireless network produces more measurements than a person can read. Catalyst Center uses machine learning in two ways: to find what is unusual, and to help find the cause and the correction. A third use, AI-RRM, sets the radios themselves. This chapter explains what each function learns, where the calculation takes place, what it needs, and what stays under your control. Cisco doesn't use "AI analytics" and "AI operations" as product names, so learn what each function does, not a label. Standard RRM is in chapter 23, everyday client monitoring in chapter 62.

<!-- section: cloud-loop | objectives: 7.4.1, 7.5.1, 7.6.1 -->
## Where the intelligence runs

Most of these functions follow the same loop:

1. Access points and controllers measure, and send their data to Catalyst Center.
2. Catalyst Center **removes the identities** from the event data and sends it to the Cisco cloud through an encrypted channel.
3. The cloud runs the machine learning models.
4. The result comes back to Catalyst Center, which shows it to you or, for AI-RRM, applies it.

| Function | Question that it answers | Where it is computed |
| --- | --- | --- |
| **AI Network Analytics** | What is unusual here, compared with this network's habits? | Cloud |
| **AI Endpoint Analytics** | What is this device, and can it be trusted? | Catalyst Center, with learning in the cloud |
| **Machine Reasoning Engine** | What is the cause of this issue? | Workflows from a knowledge base that Cisco hosts in the cloud |
| **AI-RRM** | Which channel, width and power for each radio? | Cloud |

The connection starts from Catalyst Center, over HTTPS, and can go through a proxy. If a firewall blocks it, the cloud has no data to analyze.

> **Exam trap.** The identities are removed in Catalyst Center, **before** the data leaves the company, not later in the cloud.

<!-- section: baselines | objectives: 7.4.1 -->
## Baselines instead of fixed limits

A fixed limit is the same everywhere: "alert if onboarding takes more than 10 seconds".

A **baseline** is the behavior that the model predicts for **this** network and **this** site. It is a range with a lower and an upper value, and it adapts when the environment changes. An issue appears when the measured value leaves the range.

| Baseline KPI | What a deviation suggests |
| --- | --- |
| Onboarding time (shown first) | Something is slow between the association and the IP address |
| Onboarding failures | Clients can't finish the connection |
| Authentication time | RADIUS server slow or far away |
| DHCP time | DHCP server or relay slow |
| Association failures | Radio, or WLAN settings |

In the **Baselines** view, each building is a circle: its size follows the number of clients, and red means that it has issues. In the chart of one building, green is the predicted range, blue the measured average, and red an AI-driven issue.

**A case.** A hospital has two sites. DHCP takes about 0.2 seconds at site A, and 1.5 seconds at site B, through a slow WAN link. One morning, it takes 1.4 seconds at both sites. With a fixed limit of 2 seconds, nothing happens. With baselines, site A raises an issue, because 1.4 is far above its range. Site B doesn't: this is its normal value.

> **Exam trap.** A baseline describes what is **usual**, not what is **good**. A site that has always been slow has a slow baseline and no AI-driven issue. To find it, compare it with other sites.

A new network has no history to learn from, and an AI-driven issue is not an immediate alarm. The Assurance guide for release 2.3.7 says that it can take up to **five hours** to appear. For a controller that goes down, the normal Assurance issues are the right tool.

<!-- section: trends-comparisons | objectives: 7.4.1 -->
## Trends, advisories, heatmaps and comparisons

The other views of AI Network Analytics look at longer periods.

| View | What it shows | Period |
| --- | --- | --- |
| **Trend deviations** | A slow change in capacity, coverage or throughput. **Intra-site**: a radio unlike the others of its building. **Inter-site**: a building unlike the others. A filter without any insight is hidden | Long term |
| **AP performance advisories** | Access points that give a poor experience again and again, compared with reference radios without a problem, and a probable cause for each band | Four weeks of data |
| **Network heatmap** | All access points on one page, for one KPI: the darker the block, the more significant the value (high for the client count, **low** for the RSSI) | A month or a day |
| **Peer comparison** | Your network against other networks of **similar size**, for example interference, packet failure rate or radio resets | Last three months |
| **Network comparison** | Two of your **buildings**, access point families or device types (for these: onboarding, AAA and DHCP times) | By day of the week |

Choose the view from the question:

| Question | View |
| --- | --- |
| "Is our interference higher than in other companies?" | Peer comparison |
| "Why is building 2 worse than building 1?" | Network comparison |
| "Which access points have the most clients on Mondays?" | Network heatmap |
| "Which access points deserve a visit this month?" | AP performance advisories |
| "Is authentication slower than usual today?" | Baselines |

> **Exam trap.** This heatmap isn't the coverage map of a floor plan. It is a table of access points and time, colored by the value of a KPI.

<!-- section: endpoint-analytics | objectives: 7.4.1, 7.5.1 -->
## AI Endpoint Analytics: knowing the devices

AI Endpoint Analytics gives each endpoint four labels: **type, manufacturer, model and operating system**. An endpoint without all four is only partially profiled.

**Sources:** traffic inspection by Catalyst 9000 switches, attributes from ISE, data from Catalyst 9800 controllers for wireless endpoints, a telemetry appliance that reads mirrored traffic, and an inventory database such as ServiceNow.

**Role of machine learning:** it puts unknown devices with the same behavior in one group and **proposes** a rule. The administrator accepts or changes the proposal.

**Several rules** can match one device, each for its own labels. If they disagree on a label, the order is: endpoint registered by an administrator, custom rule, Cisco system rule, smart grouping rule. In a rule, *Contains*, *Equals* and *Starts With* are case-sensitive; when the case of the letters varies, use *Matches*.

**Trust score:** from **1** (low trust) to **10** (high trust): 1 to 3 is low, 4 to 6 medium, 7 to 10 high. It goes down when something doesn't fit:

- the profile changes, for example from Linux to macOS;
- the endpoint behaves in another way than its type (AI spoofing detection, computed in the cloud);
- a NAT router hides other devices, or several endpoints have the same MAC address;
- a scan finds open ports or weak credentials, or the endpoint contacts an IP address with a bad reputation.

The administrator can then apply an adaptive network control (ANC) policy of ISE, such as quarantine. After the repair, a **reset** clears the score and this policy, and asks for a justification. With randomized MAC addresses, Catalyst Center can follow the endpoint with a unique identifier from ISE instead of the MAC address, and the score is kept.

<!-- section: issues-reasoning | objectives: 7.5.1 -->
## From an issue to its cause

Assurance shows problems as **issues**. They don't all come from the same place:

| Issue | Triggered by | Example |
| --- | --- | --- |
| Threshold-based | A condition that is met; the limit can be changed for certain issues | No activity on a radio for 60 minutes |
| AI-driven | A deviation from the baseline | Unusual onboarding time or roaming failures |

Each type has a **priority**: P1 critical, P2 major (several devices or clients), P3 minor and local, P4 warning. For another threshold at one site only, create custom issue settings (a network profile for Assurance) instead of changing the global ones.

An AI-driven issue contains the **problem** (measured value against the predicted one), the **impact** (places, clients, access points), the **root cause analysis** (probable causes) and the **suggested actions**. In the chart, a yellow bar marks a similar event of the past. The first question is usually the impact: twelve clients on one access point isn't the same incident as all clients of one RADIUS server.

The **Machine Reasoning Engine** goes further for certain issues: like an engineer, it runs commands on devices, reads the answers, and chooses the next step. For authentication failures of wireless clients, two issues use the ISE syslog messages: *AAA server rejected clients* and *AAA server timeout*. ISE must be integrated with Catalyst Center, and Catalyst Center must be a remote logging target in ISE.

1. Open the issue and start the analysis (**Run Machine Reasoning**).
2. Read the **Conclusions** tab: the cause.
3. Read the **Reasoning Activity** tab: each step, with its commands. This is how you check the conclusion.
4. Correct the fault, then set the issue to **Resolve**. Some issues are resolved automatically when their condition disappears. For planned work, **Ignore** hides an issue for a chosen number of hours.

**AI Assistant** takes questions in natural language. It uses the sites of the page that you are viewing, so name any other site in the question. The default mode gives quick answers; the **deep reasoning** mode is for long investigations over several devices, networks or periods. It doesn't change the network.

Conditions that are often forgotten:

- access points must be assigned to **sites**, or the connection issues don't appear;
- throughput issues need **AVC** (Application Visibility and Control) on the controller;
- the knowledge base of the reasoning engine must be up to date.

> **Exam trap.** Different roles: AI Network Analytics **detects** a deviation, the Machine Reasoning Engine **investigates** an issue that is already open. Neither replaces the check by an engineer before a change.

<!-- section: ai-rrm-catalyst | objectives: 7.6.1 -->
## AI-RRM with Catalyst Center

Standard RRM decides from the last **10 minutes** of data. A meeting that ends can cause a channel change, and the next one another. **AI-Enhanced RRM** uses the history of the building.

| | Standard RRM | AI-Enhanced RRM |
| --- | --- | --- |
| Data | Last 10 minutes | History stored in the cloud |
| Decision (channel, width, power, FRA) | RF group leader, a controller | Cisco AI Analytics Cloud |
| Run | Every 10 minutes by default for channels | Every 30 minutes |
| RF group role on the controller | Leader or member | **Remote member**; the leader is Catalyst Center |

The urgent functions **stay on the controller**: coverage hole detection, reaction to radar (DFS), event-driven RRM and optimized roaming.

**Busy hour.** You define the hours of highest activity, and a sensitivity for this period:

| Sensitivity in the busy hour | Changes |
| --- | --- |
| Low | Crucial ones only: radar, jammed channel, strong interference, persistent rogue on the channel |
| Medium (default) | Fewer than with high |
| High | Whenever the radio plan can be better |

Outside the busy hour, the behavior is always that of high sensitivity. Set the **time zone** of each site: the default is UTC, and a busy hour from 9:00 to 17:00 would start at the wrong time.

**Setting it up.** You create an **AI RF profile** and assign it to buildings. Four rules:

- One controller uses **one** RRM method. Select all the buildings whose access points are on this controller. The others would keep default values and take no part in RRM.
- RF grouping must be automatic, and channel and power must be in global mode.
- Assigning or changing a profile makes the access points leave and join again for a moment: use a maintenance window.
- If you remove the profile, the leader role returns to the controller.

To verify, read the RF group on the controller: the role is Remote-Member, and the leader is the IP address of Catalyst Center.

**Flexible radio assignment** uses the **coverage overlap factor**: the share of a 2.4 GHz cell that other 2.4 GHz radios already cover. A radio is redundant from 100 % with low sensitivity, 95 % with medium, 90 % with high and outside the busy hour.

The dashboard gives a performance score and **insights**, such as a narrower channel width. The **simulator** shows the effect of a change before you apply it, but it ignores the busy hour, data rates, client limit, RX SOP and coverage hole detection, among others. An insight changes nothing until you accept it.

<!-- section: ai-rrm-dashboard | objectives: 7.6.1 -->
## AI-RRM on the Meraki dashboard

Without Catalyst Center, the access points send anonymous radio data to the cloud, which uses the last **14 days**. You enable it for each network, with these parts:

- **AI channel planning** keeps a list of channels to avoid **for each access point**, after repeated radar events or jamming. The channel comes back after one to six days, according to the severity.
- **Busy hour**, automatic (from six weeks of history) or manual. During it, channel changes are reduced, but **power changes continue**. Exceptions: radar, a jammed channel, a new access point, or strong interference from rogues that persists.
- **Flexible Radio Assignment** turns off 2.4 GHz radios that only add interference: their target power is **Off**. It needs AI-RRM. If you disable it, these radios return within 30 minutes.

AI-RRM uses the limits of your RF profiles, such as the channel list, and doesn't modify them. If you turn AI-RRM off, standard RRM continues.

> **Exam trap.** AI-RRM doesn't correct a bad design. If access points are too far apart, or if the profile allows only two channels, the history can't create coverage or spectrum.

<!-- section: key-points -->
## Key points

- Identities are removed before the data leaves for the cloud, where the models run.
- A baseline is specific to a site and shows what is usual, not what is good.
- Peer comparison: other networks of similar size, three months. Network comparison: your own buildings, access point families or device types.
- Endpoint Analytics: four labels, and a trust score from 1 (low) to 10 (high).
- The reasoning engine investigates an open issue; the Reasoning Activity tab shows its steps.
- AI-RRM: channel, width and power from the cloud; coverage holes and radar stay on the controller.
- With Catalyst Center, the controller becomes a remote member, and all its buildings must be selected.
