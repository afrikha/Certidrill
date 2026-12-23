An Endpoint Agent sits on the user's own computer, so it measures from where the complaint comes from: home Wi-Fi, a hotel, a branch, inside or outside the VPN. That position is useful only if the right test runs on the right machines. This chapter explains the kinds of tests, how to assign them, their main options, and what each result proves. Chapter 22 installs the agents; chapters 33 and 34 use their data for diagnosis.

<!-- section: kinds-of-endpoint-tests | objectives: 2.4.1 -->
## Four sources of endpoint data

ThousandEyes groups scheduled and dynamic tests under the name **synthetic tests**. Real user tests and local network data complete the picture.

| Source | What starts it | What it measures | Needs |
|---|---|---|---|
| Scheduled test | The clock, at a set interval | HTTP server or agent-to-server results for a target that you choose | An assigned agent |
| Dynamic test | The user joins a meeting in a supported application | Network path and metrics to the addresses that the application uses | An assigned agent, the application |
| Real user test | The user opens a page of a monitored domain | Page timings, waterfall, errors, and the network path | The browser extension, a monitored domain set |
| Local network data | Nothing to start: collected continuously | Wi-Fi, gateway, DNS server, proxy, VPN, CPU, memory | The agent only |

Three limits follow from this table:

- Endpoint Agents run only two scheduled test types: **HTTP server** (web layer) and **agent-to-server** (network layer). They run no page load, transaction, DNS trace or voice test. Those belong to Cloud and Enterprise Agents (chapters 24 and 25).
- Browser timings from an endpoint come from a **real user** test, never from a scheduled one.
- **Endpoint Agent Pulse** is the version without real user tests. RoomOS devices don't capture browser sessions either.

> **Exam trap.** "Measure the page load time from the employees' laptops" has no scheduled answer. An Endpoint Agent can't run a page load test. Use a real user test, which records the pages that people really open.

<!-- section: templates-and-assignment | objectives: 2.4.1 -->
## Creating tests and choosing the agents

The quick way is a **test template**: you select an application, such as Webex, and ThousandEyes proposes preconfigured scheduled and dynamic tests that you can edit or switch off. For an internal application, use the **custom application** template and add the tests one by one.

Each test asks which agents must run it:

| Choice | The test runs on | Fits |
|---|---|---|
| **All Agents** | Every available agent | A service that everyone uses |
| **Specific Agents** | The agents that you name | A pilot, a VIP, one open ticket |
| **Tags** (formerly labels) | Every agent that carries the tag | A site, a subnet, VPN users |

**Dynamic tags** make the third choice powerful. A dynamic tag is a rule: subnet, VPN status, location, BSSID, serial number, network card model, and so on. The platform adds the tag when the agent meets the rule, and removes it when it no longer does. A test assigned to the tag "VPN connected" therefore runs only while the user is on the VPN.

Two settings limit the load:

- **Max No. of Agents** caps how many of the matching agents run the test in each interval.
- The agent itself runs a limited number of scheduled and dynamic tests at a time; the limit depends on its licence type.

When more tests are assigned than an agent may run, ThousandEyes sorts them. It goes down this list and stops at the first difference:

1. The priority toggle: **Prioritise this test** in a dynamic test, **Prioritise this test for the selected agents** in a scheduled test.
2. The assignment: named directly, then through a tag, then all agents.
3. Tests already assigned to this agent.
4. A tie-breaker, which spreads the tests across the agents and stays the same for a given agent.

The selection is repeated when the agent checks in, every 10 minutes, or earlier if it is connected to the platform. For dynamic tests there is one more rule: an agent runs only **one test per application**.

> **Exam trap.** A new test shows results from only some of the assigned laptops. Before you suspect the agent, check the maximum number of agents, then the competing tests. A test for "all agents" loses against one that names the agent.

If the **Enabled** switch of a test is grayed out, its tags match no available agent. Correct the tag, not the target.

<!-- section: scheduled-tests | objectives: 2.4.1 -->
## Scheduled tests: the options that matter

A scheduled test repeats every 1 to 60 minutes without the user. It is the right tool for a baseline and for alerts, because the target and the rhythm are constant.

**HTTP server test.** It requests one URL and reports availability, response time and the phases of the request (chapter 25). The options most often needed on endpoints are:

| Option | Use |
|---|---|
| **Proxy Options** | Which proxy the request uses |
| **Scheme** | Authentication: none or Basic (chapter 28) |
| **Desired Status Code** | Accept a code other than 2xx or 3xx |
| **Verify Content** | Search the headers and body for a text or a regular expression |
| **Data Collection** | Adds the network metrics and the path visualization |

Without data collection, a slow HTTP result has no network layer to compare with.

**Network test.** It measures loss, latency, jitter and the path to a name or address. The protocol option decides the probes:

| Protocol | Behavior |
|---|---|
| **Auto-detect** (default) | Tries several probes and keeps the best method; repeats this at each network change |
| **Prefer TCP** | TCP, with ICMP if TCP is not available |
| **TCP** | TCP only |
| **ICMP** | ICMP only |

Auto-detect suits laptops, because a hotel network and an office firewall don't block the same packets. TCP is the better fixed choice: many networks block ICMP or give it a low priority, and some VPNs drop it. With TCP, the agent prefers a single connection with selective acknowledgment (SACK); for networks that don't support SACK, it can send up to 10 SYN packets instead.

To check at once, use [Run Now](https://docs.thousandeyes.com/product-documentation/end-user-monitoring/viewing-data/endpoint-agent-scheduled-tests-view) in the scheduled tests view: **Without changes** runs the current settings, **With changes** lets you edit them before a single run.

<!-- section: dynamic-tests | objectives: 2.4.1 -->
## Dynamic tests: follow the meeting

A meeting application doesn't use one fixed server. The user of a Webex, Microsoft Teams or Zoom meeting is connected to an address that the provider chose for that meeting. A scheduled test to the provider's home page measures another server.

A **dynamic test** solves this. You choose the application as **Target**, not an address. The agent detects the connection that the application opens, then measures the path to that address and port. The default frequency is one minute, and the test runs only while the application is in use.

Consequences for reading the results:

- There is only a **Network** layer: loss, latency, jitter, connection failures, path. A dynamic test doesn't report the audio quality score (MOS) of the call.
- One agent can measure several addresses in the same interval. The timeline therefore counts **measurements**, not agents. Group the table by agent, or by agent and destination.
- No data may simply mean that nobody was in a meeting.
- With auto-detect, the probes use UDP when it is applicable, and another protocol when it isn't.

> **Exam tip.** Look at who chooses the destination. If you know the target, use a scheduled test. If the application decides during the session, use a dynamic test. If the interesting object is the page that the user sees, use a real user test.

<!-- section: real-user-tests | objectives: 2.4.1 -->
## Real user tests: record the browser

A real user test (formerly browser session test) needs three things: the Endpoint Agent, its **browser extension** enabled in the browser, and a **monitored domain set** that contains the domain. The set also has a list of **excluded subdomains** and its own choice of agents. A change can take up to 20 minutes to apply.

When the user visits `crm.example.com` in a normal window, the extension records the page timings and the objects, and the agent measures the network toward the site. Private (incognito) windows are not recorded. Users can also start a **manual recording**, for any domain, which helps during a support call.

Users may ask what is collected. The extension never captures the body of requests or responses, so no typed form data and no page content. The cookie and authorization headers are left out as well.

The view shows **Visited Pages** and **Network**. Visited Pages gives an **experience score** from 0 to 100, with three timings:

| Timing | From the start of the request until |
|---|---|
| Response time | The first byte arrives |
| Content time | The browser has built the document object model (DOM) |
| Page load time | The page and all its objects are loaded |

Use **Pages** when one page is slow for many users. Use **Sessions** to follow one user from page to page, for instance across a Wi-Fi change.

> **Exam trap.** No real user data for one laptop, while its scheduled tests work, points to the browser side: extension missing, disabled or blocked by policy, private window, or a domain outside the set.

<!-- section: proxy-and-vpn | objectives: 2.4.1 -->
## Proxy and VPN: what the test really measures

**Proxy.** When traffic goes through a proxy, network probes can't reach the final target. Loss, latency and path are then measured **to the proxy**, while the HTTP result still describes the complete request. An HTTP server test looks for its proxy in this order:

1. The proxy set in the test.
2. The proxy configured for the Endpoint Agent in ThousandEyes: a fixed one or a PAC file.
3. The proxy of the operating system.

Real user tests have no such setting: the proxy is detected from the host.

**VPN.** The agent recognizes supported VPN clients, such as Cisco Secure Client, without configuration. The path view then separates the **underlay** (computer to VPN gateway) from the **overlay** (VPN gateway to application). Three [limits](https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/tests-and-network-integrations/endpoint-agent-vpn-support):

- A full tunnel may hide the underlay, because no traffic is allowed outside the tunnel.
- The view depends on the product and the protocol. With Zscaler Internet Access, the overlay isn't visible with TCP; some deployments show it with ICMP.
- The management tunnel of Cisco Secure Client isn't detected as a VPN connection. User tunnels are.

<!-- section: endpoint-scenario | objectives: 2.4.1 -->
## A worked case

A company has 400 laptops. Finance staff say that `https://finance.example.com` is slow, and that Webex meetings break up at home. The team creates:

1. A scheduled HTTP server test to the finance application, with network data, every 5 minutes, assigned to the dynamic tag of the finance subnet.
2. A dynamic test for Webex, assigned to the tag of the finance staff's laptops.
3. A monitored domain set with `finance.example.com`.

At 09:20 the scheduled test and the local network data show:

| Agent | Connection | Availability | Response time | Loss to target | Gateway loss |
|---|---|---|---|---|---|
| LT-041 | Wireless, SSID CORP | 100 % | 1,480 ms | 10 % | 10 % |
| LT-077 | Wired | 100 % | 210 ms | 0 % | 0 % |
| LT-102 | Wireless, SSID CORP | 100 % | 1,390 ms | 20 % | 20 % |

The application answers everyone, and the wired laptop gets a normal response time from the same server. The two slow laptops already lose packets to their default gateway, and share the same wireless network. The next step is the wireless data of these laptops (chapter 33), not the finance server.

| Requirement | Answer |
|---|---|
| Alert when an internal site fails for remote staff, even if nobody is using it | Scheduled HTTP server test |
| Measure the path to the real meeting server | Dynamic test |
| See which object makes a page slow for users | Real user test |
| Run a test only while users are on the VPN | Scheduled test assigned to a dynamic tag |
| Run a scripted login from many countries | Not an endpoint task: transaction test on Cloud Agents |

<!-- section: key-points -->
## Key points

- Scheduled tests are HTTP server or agent-to-server only, every 1 to 60 minutes, without the user.
- Dynamic tests follow the address that a meeting application really uses, and give network data only.
- Real user tests need the browser extension and a monitored domain set; bodies, cookies and authorization headers are not captured.
- Assign with all agents, named agents or tags; dynamic tags follow the state of the laptop.
- With too many tests, the priority toggle wins, then the most specific assignment.
- Behind a proxy, network metrics stop at the proxy; with a VPN, separate underlay and overlay.
