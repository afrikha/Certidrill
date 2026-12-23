ThousandEyes tests a path from the outside of each device. Cisco's controllers know the devices from the inside. The integrations of topic 1.5 join the two views: some deploy an agent, some bring test results into another console, and some do the opposite and bring device data into ThousandEyes. For each one, learn what crosses the link, in which direction, and which credential opens it. Chapter 13 covers WAN Insights, chapter 15 the generic integrations (API, webhooks, OpenTelemetry, ITSM), and chapters 21 and 22 the installation of the agents.

<!-- section: integration-map | objectives: 1.5.1 -->
## The map: direction, content, credential

| Integration | What it does | Where you read the result | What opens it |
|---|---|---|---|
| Catalyst SD-WAN Manager | Deploys Enterprise Agents on WAN edge routers | ThousandEyes | Account group token in the configuration; or an OAuth 2.0 link to an account group |
| Catalyst Center | Deploys Enterprise Agents on switches; shows their test data | Application Health dashboard, and ThousandEyes | ThousandEyes sign-in confirmed with a device authentication code |
| Webex Control Hub | Shows Endpoint Agent path data next to a meeting or a call | Control Hub troubleshooting | OAuth bearer token from ThousandEyes |
| Meraki MX | Deploys an Enterprise Agent on the appliance | ThousandEyes | Account link between the two dashboards |
| Meraki data enrichment | Adds Meraki LAN data to a ThousandEyes path | ThousandEyes path visualization | Meraki Dashboard API key |
| Cloud-managed wireless | Runs Endpoint Agents on access points to check network services | Meraki Dashboard | Set up from the Meraki Dashboard |
| Secure Client | Installs the Endpoint Agent as a module | ThousandEyes | Connection string, or Cisco Secure Access enrollment |

Three credentials look alike and are often swapped:

| Credential | Purpose |
|---|---|
| **Account group token** | Registers an **Enterprise** Agent in an account group |
| **Connection string** | Registers an **Endpoint** Agent in an account group |
| **OAuth bearer token** or API key | Lets another system **call the ThousandEyes API** |

> **Exam trap.** A token that registers an agent doesn't let a product read test data. If Control Hub refuses to show the network path, a new account group token changes nothing: Control Hub needs an API credential.

<!-- section: sdwan-manager | objectives: 1.5.1 -->
## Catalyst SD-WAN Manager

SD-WAN Manager turns a WAN edge router into a vantage point, with no server at the branch. The agent is a container on the router, and SD-WAN Manager pushes its configuration.

| Method | What it is |
|---|---|
| Configuration group | A **ThousandEyes** feature in the **Other** profile. You enter the account group token, the VPN, the agent address, the DNS server and the proxy |
| Feature template | The older template method, with the same kind of values |
| ThousandEyes workflow | From SD-WAN Manager 20.16: the Manager is linked to an account group with OAuth 2.0, then deploys agents **and their tests**. The person who links them needs the ThousandEyes organization admin permissions |

The key design choice is the [VPN](https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/integrations/integrations-guide/monitoring-with-thousandeyes/provision-cisco-thousandeyes-enterprise-agent-in-a-service-vpn.html).

- **Service VPN**: the agent sits where the users sit. Its probes can use the overlay or direct internet access, and an SD-WAN data policy can send them over a chosen transport. Cisco recommends this for application monitoring.
- **Transport VPN (VPN 0)**: a simple way to probe one underlay link. With several WAN links, the router load-balances the probes over all of them, so the results are harder to read. ThousandEyes advises against VPN 0, because it limits what you can test.

In a service VPN, the agent address must be unique in the fabric, and each router needs two free addresses: one for the agent, one for the router's virtual port group. From that VPN, the agent needs DNS and HTTPS access to the ThousandEyes cloud; otherwise it can't register.

In the other direction, WAN Insights analyzes data from Catalyst SD-WAN Analytics and returns path recommendations (chapter 13). The path quality comes from the BFD and Cloud OnRamp probes of the routers, not from agent tests.

<!-- section: catalyst-center | objectives: 1.5.1 -->
## Catalyst Center

You connect Catalyst Center once. It displays a **device authentication code**; you confirm the code in ThousandEyes and sign in. After that, the integration gives two things.

1. **Deployment.** A guided setup asks for the account group, the applications to test (Microsoft 365, Webex, a custom application and others), the test interval, the locations and the switches. Catalyst Center installs the agent as an application on switches such as the Catalyst 9300 and 9400. Later, **Manage Agents** lets you start, stop, upgrade or uninstall agents and assign tests.
2. **Test data in Assurance.** The **Application Health** dashboard shows the number of Enterprise Agents, tests and active alerts, and a table of tests.

| Test type | Metrics shown in Catalyst Center |
|---|---|
| Agent-to-server, agent-to-agent | Packet loss, latency, jitter |
| HTTP server | Response time |
| RTP stream | MOS, packet loss, latency, PDV (packet delay variation) |

Catalyst Center computes an application health score from loss, latency and jitter. These values come from **routers**, from Catalyst 9800 wireless controllers (depending on release and SSID mode) and from the Traffic Telemetry Appliance. For applications seen by Catalyst 9000 switches, the guide lists only the application name, usage and throughput, with no health score. An agent on the switch actively measures loss, latency and jitter from there.

> **Exam trap.** The health score comes from **user traffic** seen by network devices. The Enterprise Agent table comes from **test traffic**. Compare the path and the time before you link a failing test to a poor score.

<!-- section: webex-control-hub | objectives: 1.5.1 -->
## Webex Control Hub

Control Hub knows each meeting: who joined, from which device, with which audio and video quality. It doesn't know which hop loses packets. ThousandEyes adds a **Network Path** line under the audio quality of a participant, with the hops between the user and the Webex media node.

What must be in place:

1. An **Endpoint Agent** on the user's computer, and a dynamic test for Webex (Webex pages call it an *automated session test*). Without an agent, there is no path for that user.
2. In Control Hub, **Allow ThousandEyes API access** turned on, with the **OAuth bearer token** of a ThousandEyes user who may view endpoint data.
3. For Board, Desk and Room devices, the agent is already part of RoomOS. You turn on **Enable ThousandEyes Agent** and give the connection string. Its account group must be the one linked to Control Hub.

How to [read it](https://help.webex.com/en-us/article/nymfj2d/Integrate-ThousandEyes-with-Troubleshooting-in-Control-Hub), and what it can't show:

| Observation | Meaning |
|---|---|
| Path data missing at the start of a live meeting | It can take up to five minutes; refresh the page |
| Grey (unknown) value | ThousandEyes gave no data to Control Hub; look in ThousandEyes |
| No path for a user who joined from a browser | The troubleshooting view shows the path only for the desktop Webex App (and supported devices) |
| No path for a call between two users of the same network | The media may go directly between them, not through the Webex cloud |

From the path, a link opens the same user and period in ThousandEyes.

> **Exam trap.** Two loss values are displayed, and they don't have to match. The **Network Path** loss is round trip and measured **before** error recovery. The **Audio Quality** loss is measured **after** recovery. Path loss of 6 % with audio loss of 0.3 % means that the network drops packets and that the app repaired most of the damage. For the user's experience, trust the audio quality value; to find the bad link, use the path.

Webex also hosts ThousandEyes **Cloud Agents** at the entrance of several of its data centers. All ThousandEyes customers can use them in tests.

<!-- section: meraki | objectives: 1.5.1 -->
## Meraki: three separate links

"The Meraki integration" can mean three different things.

**1. Enterprise Agent on an MX appliance.** The Meraki Dashboard deploys the agent on supported MX models in NAT mode, and test results are read in ThousandEyes. The agent runs network, DNS, HTTP server and other non-browser tests. It doesn't run page load or transaction tests, and it can't be the **target** of an agent-to-agent or RTP stream test. A virtual MX and a concentrator can't host it. One Meraki organization links to one ThousandEyes account, and the [regions must match](https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/MI_-_Meraki_Insight/Product_Information_and_Configuration/Meraki_MX_ThousandEyes_Configuration_Guide): an EU account for the EU region, a North America account for all the others, Asia Pacific and Japan included.

**2. Data enrichment.** ThousandEyes calls the Meraki Dashboard API with a Meraki API key. When you point at a Meraki node in a path visualization, ThousandEyes fetches the details of that node. It is a request on demand, not a stream, so the integration stays **Pending** until somebody looks at a Meraki node for the first time.

**3. Endpoint Agents on cloud-managed wireless.** The Meraki Dashboard runs an agent on supported access points to check **DHCP, DNS and RADIUS**. The Dashboard manages these agents: they are visible in ThousandEyes, but you can't change them there.

Meraki **Insight** is something else again: it watches real HTTP and HTTPS traffic through the MX and needs no agent (chapters 16 and 25). Its internet outage page does use ThousandEyes Internet Insights data.

<!-- section: secure-client | objectives: 1.5.1 -->
## Endpoint Agent through Cisco Secure Client

Many companies already deploy Cisco Secure Client for VPN. Its **ThousandEyes Endpoint Agent module** installs the Endpoint Agent with the other modules, so the desktop team keeps one package and one process.

- The module exists for **Windows and macOS**. RoomOS devices use Control Hub instead.
- Installing the module isn't enough: the agent must **register**. The administrator supplies the connection string during the installation, or registers afterwards with the `csc_te_agent --register` command.
- With **Cisco Secure Access**, enrolled Windows users don't need that step: the agent registers in the linked ThousandEyes organization when the endpoint first connects.
- In ThousandEyes, the version of such an agent contains **CSC**, so you can tell it from a standalone installation.

Only the delivery changes. Tests, alerts and views are the same as for a standalone Endpoint Agent. Chapter 22 covers mass deployment.

> **Exam tip.** "Needs a second software rollout" is a wrong objection when Secure Client is already deployed: the agent is a module of it. "The module is present but no agent appears in ThousandEyes" points to registration: connection string or connectivity.

<!-- section: integration-case | objectives: 1.5.1 -->
## A case: one company, four requirements

A logistics company runs Catalyst SD-WAN at 40 warehouses, Catalyst 9300 switches at headquarters, Meraki MX at 200 shops, and Webex everywhere. Secure Client is on every laptop.

| Requirement | Choice | Why not the neighbor |
|---|---|---|
| See the path of a complaining user's Webex meeting, inside the tool of the collaboration team | Endpoint Agent module of Secure Client, and the Control Hub integration | An agent on a router doesn't see the user's Wi-Fi or VPN |
| Test an internal application from each warehouse, with no new hardware | Enterprise Agents deployed by SD-WAN Manager, in the service VPN | VPN 0 doesn't show the path that users take |
| Let the campus team watch active tests in the console it already uses | Catalyst Center integration | Webhooks bring alerts, not a table of test metrics |
| Test a SaaS login page with a browser script from the shops | Not the MX agent. Use a vantage point that supports transaction tests | The MX agent has no browser tests |

When an integration fails, follow the data: agent registered and online, test running, credential valid with the right permissions, and only then the console that displays the result.

<!-- section: key-points -->
## Key points

- For each integration, know the direction: SD-WAN Manager and Catalyst Center **deploy** agents; Catalyst Center and Control Hub also **display** ThousandEyes data; Meraki data enrichment brings Meraki data **into** ThousandEyes.
- Account group token: Enterprise Agent. Connection string: Endpoint Agent. OAuth bearer token or API key: API access, for example for Control Hub.
- In SD-WAN, put the agent in the **service VPN** to follow the users' path; several WAN links in VPN 0 mean load-balanced probes.
- Catalyst Center shows agent test data in **Application Health**; the health score itself comes from user traffic, and isn't available for Catalyst 9000 switches.
- Control Hub needs an Endpoint Agent on the user's device, a Webex test and an API token. Path loss is measured before error recovery, audio loss after.
- The agent on an MX runs no browser tests and can't be the target of agent-to-agent tests. Data enrichment works on demand with a Meraki API key.
- Secure Client installs the Endpoint Agent as a module on Windows and macOS; the agent must still register.
