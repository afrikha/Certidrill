Cisco sells several products that "show performance". They don't compete: each one sees the network from a different place and answers a different question. Topic 1.8 gives four families of requirements: application communication, user experience, web, and events. The method is to find **where the evidence is**, then the product that stands there. Chapter 11 explains the ThousandEyes agents, chapter 13 WAN Insights, chapter 14 the links between the products, and chapter 25 Meraki Insight in detail.

<!-- section: evidence-first | objectives: 1.8.1 -->
## Start from the evidence, not from the product

Before you name a platform, answer five questions about the requirement:

1. **Which segment?** Inside your network, on your WAN, on the internet, or inside the application code.
2. **Whose devices?** Yours can export data. A provider's devices can't, or not to you.
3. **Real or synthetic traffic?** Real traffic shows what users experienced. A test shows whether a service works, even at 3 a.m. when nobody uses it (chapter 12).
4. **One user or everyone?** A single complaint needs data from that user's device. A general problem needs fixed measurement points.
5. **What happens with the answer?** A dashboard, a ticket, a routing change.

The second question eliminates most wrong answers. A controller that manages your switches doesn't measure a path through three internet providers. In the same way, a test from the internet doesn't tell you that an access point has a weak signal.

<!-- section: platforms | objectives: 1.8.1 -->
## The platforms and what each one sees

| Platform | Source of its data | Strong at | Doesn't cover |
|---|---|---|---|
| **ThousandEyes** | Tests from Cloud, Enterprise and Endpoint Agents; BGP data | Paths you don't own, SaaS, DNS, web tests, comparison of locations | The code of the application |
| **Catalyst Center** (Assurance) | Telemetry of the managed campus and branch devices | Wired and wireless clients: onboarding, signal, device health, issues | Networks it doesn't manage |
| **Catalyst SD-WAN Analytics** | Data exported by SD-WAN Manager | Applications, sites, circuits and tunnels of the SD-WAN fabric, over time | Sites outside the fabric |
| **Meraki Insight** | Real HTTP and HTTPS flows through an MX; probes from its uplinks for VoIP Health | LAN, WAN or server fault for a web application of a Meraki site; comparison of uplinks for voice | Traffic that doesn't cross the MX; other protocols for application tracking |
| **Webex Control Hub** | Quality data of Webex meetings and calls | One participant of one meeting | Other applications |
| **Splunk AppDynamics** | Agents in the application, and in its web or mobile front end | Business transactions, code, tiers, errors | The network path hop by hop |
| **Splunk platform** | Data that other systems send | Search and correlation of logs and events from many sources | It measures no network path itself |

Two functions of ThousandEyes don't test one service of yours, but are often the right choice:

- **Internet Insights** answers "is it only us?". It combines the results of tests run by all ThousandEyes customers to show outages of providers and of widely used applications. An application used by one company alone can't appear there.
- **Traffic Insights** adds flow records (NetFlow version 9 and IPFIX) from your devices to the test data. It answers "which application fills this link?", a question that a synthetic test can't answer.

> **Exam trap.** ThousandEyes and AppDynamics both speak of "application performance". ThousandEyes measures the service **from outside**: name resolution, connection, wait time, page, path. AppDynamics looks **inside**: which tier, which call, which line of code is slow. If the stem says "slow database call" or "business transaction", it's AppDynamics.

<!-- section: application-communication | objectives: 1.8.1 -->
## Requirement: application communication

This phrase isn't defined in the exam topics. In practice, it covers two situations.

**Components of an application talk to each other.** The front end calls an API, the API calls a database.

| Need | Platform |
|---|---|
| Discover which tiers call each other, and which call is slow | Splunk AppDynamics |
| Check the network between two data centers that host these tiers, in each direction | ThousandEyes, agent-to-agent test between Enterprise Agents |
| Check an external API on which the application depends | ThousandEyes, API or HTTP server test |

**Users' traffic crosses your network to the application.**

| Need | Platform |
|---|---|
| Quality of experience per application, site and tunnel over the last weeks | Catalyst SD-WAN Analytics |
| Better path for an application, from history | WAN Insights and its path recommendations (chapter 13) |
| Health score of business applications, from the traffic seen by your routers or wireless controllers | Catalyst Center, Application Health |
| Which application or user group consumes the link | Traffic Insights |

The detail that decides is often the **ownership of the path**. SD-WAN Analytics compares your tunnels. It can show that a tunnel over the internet has 4 % of loss. To find the provider and the hop where this loss begins, you need a ThousandEyes path visualization.

<!-- section: user-experience | objectives: 1.8.1 -->
## Requirement: user experience

First ask where the user is, and how much of the chain you must see.

| Situation | Platform | Reason |
|---|---|---|
| Office user on your campus Wi-Fi: slow connection, authentication failures | Catalyst Center Assurance | It has the onboarding times, RSSI and SNR of this client |
| Employee at home or in a hotel: "everything is slow" | ThousandEyes **Endpoint Agent** | Only an agent on the device sees the home Wi-Fi, the VPN and the provider |
| Poor audio in one Webex meeting | Control Hub, with Endpoint Agent data for the path | The meeting is the starting point |
| Same service compared from 12 cities, before users complain | ThousandEyes Cloud Agents | Continuous tests, no installation |
| Real sessions of customers on your public site: browsers, devices, slow pages | Splunk AppDynamics End User Monitoring | Customers won't install an agent; the page itself is instrumented |

> **Exam trap.** "User experience" doesn't mean Endpoint Agent every time. **Employees** have a managed device where you can install an agent. **Customers** don't. For them, use synthetic tests from Cloud Agents, or monitoring built into your own page.

A Cloud Agent runs on infrastructure maintained by ThousandEyes. It tells you whether the service works from a region. It doesn't reproduce the Wi-Fi of a hotel room.

<!-- section: web-requirement | objectives: 1.8.1 -->
## Requirement: web applications

Several products watch web applications. The difference is the origin of the traffic and the place of the observation.

| | ThousandEyes web tests | Meraki Insight | AppDynamics |
|---|---|---|---|
| Traffic | Synthetic | Real user flows | Real transactions and pages |
| Point of observation | Agent | The MX of the site | Application and browser code |
| Works when nobody uses the application | Yes | No | Real-user data needs users |
| Needs access to the application's code or servers | No | No | Yes |
| Shows a login followed by a search, step by step | Yes, transaction test | No | As a business transaction |

So for a **SaaS** application, whose code isn't yours, AppDynamics can't be installed on the servers. ThousandEyes or Meraki Insight remain. Then look at the site:

- It has an MX, users work there, and the question is "LAN, WAN or server?": **Meraki Insight** answers with the real traffic, without probes.
- You need results at night, the path through the providers, or a scripted login: **ThousandEyes**.

Meraki Insight has [documented limits](https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/Product_Information_and_Configuration/Meraki_Insight_Introduction) that make good exam details:

- It tracks applications over HTTP and HTTPS only.
- Traffic that doesn't cross the MX isn't seen. If a switch routes between the VLANs, an internal application on another VLAN is invisible.
- An MX that is an Auto VPN **hub** can't analyze the traffic that arrives from the spokes: enable Insight on the spoke.
- Traffic that comes from the internet toward a server on the site isn't tracked.

**VoIP Health**, another function of Meraki Insight, is active. The MX sends ICMP probes from each uplink to the VoIP servers that you enter, and gives the [loss, latency, jitter and MOS](https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/User_Guides/MI_VoIP_Health_Overview) of each uplink. It answers "which uplink is better for voice?", not "how good was this call?".

<!-- section: events | objectives: 1.8.1 -->
## Requirement: events

An event is a change that needs attention. The source again decides.

| Event | Platform |
|---|---|
| A provider or a large SaaS platform is down in a region | ThousandEyes Internet Insights |
| Several of your tests fail together: is it the proxy, the network or the server? | ThousandEyes **Event Detection**, which correlates anomalies across tests and agents |
| Your prefix is announced by another AS | ThousandEyes BGP data (chapter 38) |
| A switch or an access point departs from its usual behavior | Catalyst Center, whose AI analytics compare the network with its own baseline |
| Failed logins, firewall logs and configuration changes must be read together | Splunk platform |

Meraki Insight also has an internet outage page. Its data comes from ThousandEyes Internet Insights, it is global rather than limited to your organization, and the documentation says that you can't configure an alert on it. If the stem asks for a **notification** about provider outages, use Internet Insights in ThousandEyes.

> **Exam tip.** The word **syslog** in a requirement leads to a platform that collects it from the devices, or to Splunk, never to a ThousandEyes alert (chapter 43).

<!-- section: choice-cases | objectives: 1.8.1 -->
## Cases: one detail changes the answer

**Case 1.** A retailer has 300 shops with an MX. The cash application is a SaaS service over HTTPS. Shops report slowness at lunch time. The manager wants to know whether the shop network, the uplink or the provider's servers are responsible, without generating traffic.
*Meraki Insight.* Web application, real users, traffic through the MX, no probes. If the manager also wanted a check before the shops open, a synthetic test would be needed.

**Case 2.** An insurance company develops its own claims portal. All network tests are good, but one page takes 9 seconds, and 8.2 of them are wait time on the server.
*Splunk AppDynamics.* The network is cleared, and the time is spent on the server. ThousandEyes found the domain of the fault; AppDynamics finds the call in the code.

**Case 3.** A bank runs Catalyst SD-WAN with two circuits per branch, and already exports data to the analytics service. It wants last month's application quality by site, and the availability of each circuit.
*Catalyst SD-WAN Analytics.* The data already exists. New tests would start with no history.

**Case 4.** A support desk receives a call: one employee, at home, loses the VPN and the CRM.
*Endpoint Agent.* No Enterprise Agent sees that Wi-Fi or that provider.

Large companies combine the platforms, and chapter 15 gives the types of link: a stream to the observability platform, incidents in the ITSM tool. Choose first the platform that **has the evidence**, then the one that displays it.

<!-- section: key-points -->
## Key points

- Decide in this order: segment, ownership, real or synthetic traffic, one user or all, use of the answer.
- ThousandEyes: networks you don't own, SaaS, web tests, BGP. Catalyst Center: clients and devices of the campus. SD-WAN Analytics: sites, circuits, tunnels and applications of the fabric.
- Meraki Insight: real HTTP and HTTPS traffic through the MX, without probes; blind to what doesn't cross the MX. Its VoIP Health function probes the VoIP servers from each uplink.
- AppDynamics: inside an application that you can instrument. ThousandEyes: from outside, even for a SaaS.
- Employees can have an Endpoint Agent; customers can't: Cloud Agents, or monitoring in the page.
- Internet Insights says whether others are affected too; Event Detection correlates the anomalies of your own tests.
