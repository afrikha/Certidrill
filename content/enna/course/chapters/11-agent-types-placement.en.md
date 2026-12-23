A measurement is only as good as the place it starts from. The same application can look perfect from the internet and unusable from one branch, and both results are true. This chapter describes the three ThousandEyes agent types, matches them with the terms of the exam topics, and shows how to choose a location. Installation is in chapters 21 and 22, the tests themselves in chapters 23 to 27.

<!-- section: agent-types | objectives: 1.1.1 -->
## Three types of agents

ThousandEyes calls the places it measures from **vantage points**. There are three types:

| | Cloud Agent | Enterprise Agent | Endpoint Agent |
| --- | --- | --- | --- |
| Who runs it | ThousandEyes | You | You |
| Where | Cities around the world, in internet providers and cloud providers | Your data centers, branches and cloud networks | A user's device, such as a Windows or macOS computer |
| Shared | Yes, by all customers | No, dedicated to you | No, it reports on one device |
| Point of view | Outside-in: from the internet toward a public service | From inside your network, toward internal or internet targets | From the user, on any network |
| Availability | Immediate, nothing to deploy | Always on, after installation | When the device is on |
| Sees Wi-Fi, gateway, VPN of a user | No | No | Yes |
| Typical question | "Is our public site reachable from Asia?" | "Is this office's path to the application healthy?" | "Why is it slow for this user at home?" |

An **Enterprise Agent** is Linux-based software. It comes as a Linux package, a Docker container, a virtual appliance, a physical appliance, or an application hosted on supported Cisco devices. There is no native version for Windows or macOS (chapter 21).

An **Endpoint Agent** runs natively on Windows and macOS, and can be deployed at scale with software distribution tools. Beyond application tests, it records the device's wired or wireless connection, gateway, VPN, proxy and DNS servers. ThousandEyes recommends a broad installation in advance: after a complaint, the history of the problem is missing.

> **Exam trap.** No agent runs a BGP test. BGP data comes from route monitors, not from Cloud or Enterprise Agents. "Install an Enterprise Agent to see how the internet reaches our prefix" is a wrong answer (chapter 32).

<!-- section: exam-terms | objectives: 1.1.1 -->
## The terms of the exam topics

Topic 1.1 names three kinds of agents: "synthetic user agent, scripting agent, and local collection agent". These aren't ThousandEyes product names, and Cisco publishes no correspondence that we found. The table below is Certidrill's reading, to help you recognize the need behind the words:

| Term in the topic | The need | What answers it in ThousandEyes |
| --- | --- | --- |
| Synthetic user agent | Imitate a user's visit, with no real user | A page load test, run in a browser by a Cloud or Enterprise Agent |
| Scripting agent | Replay a sequence: log in, search, download | A transaction test, which follows a script |
| Local collection agent | Measure from inside, on your site or your device | An Enterprise Agent or an Endpoint Agent |

The browser is a component of its own. **BrowserBot** runs an instance of Chromium for page load and transaction tests. HTTP server tests don't need it, because they use a cURL library. BrowserBot adds memory requirements and supports only the x86_64 architecture. So "test the complete login" eliminates every agent without BrowserBot, such as the one on a Meraki MX appliance.

<!-- section: choosing-agent | objectives: 1.1.1 -->
## Matching an agent to a requirement

| Requirement | Agent | Why |
| --- | --- | --- |
| Availability of a public website for customers on several continents | Cloud | Outside-in view, no deployment |
| A private application with no public address | Enterprise or Endpoint | A Cloud Agent on the internet has no route to it |
| Web tests through the company's proxy | Enterprise or Endpoint | Cloud Agents can't be configured to run web tests through a proxy |
| Round-the-clock tests from a branch | Enterprise | Always on, at a fixed place |
| Loss in each direction between two sites | Enterprise at both ends | An agent-to-agent test needs an agent at each end |
| Home workers with Wi-Fi or VPN problems | Endpoint | It moves with the device and sees the local network |
| Performance of the pages users really visit | Endpoint with its browser extension | Real user tests record visits to the domains you list |
| Compare your office with the rest of the internet | Enterprise and Cloud, same test | The difference isolates your side |
| Read network devices with SNMP | Enterprise | The device layer uses Enterprise Agents to poll your devices |

Two limits often decide the answer:

- **Endpoint Agents have fewer test types.** Their scheduled tests are agent-to-server (network) and HTTP server (web). A scripted transaction belongs to a Cloud or Enterprise Agent.
- **A proxy stops an Endpoint Agent's network test.** When a proxy is in use, the path trace, loss, latency and jitter are measured to the proxy, not to the final target. An Enterprise Agent has the same limit, unless its network traffic bypasses the proxy and the firewall permits it.

> **Exam trap.** "Cloud Agents run every test type" doesn't mean "with every option". They are shared, so settings that would affect all customers, such as a proxy for web tests or the root certificate of a private CA, aren't available. ThousandEyes can also close a location: the agent disappears from its tests, and a test without another agent is disabled.

<!-- section: security | objectives: 1.1.1, 1.2.1 -->
## Security requirements

These facts answer most of the questions about security requirements:

| Concern | Fact |
| --- | --- |
| "We allow no inbound connection from the internet" | The Enterprise Agent initiates all communication with the ThousandEyes platform, so the platform needs no inbound access |
| "The path visualization is empty" | ICMP error messages must be able to reach the agent. A stateful firewall usually allows them for outbound traffic, but not always. A many-to-one NAT can block the type 11 messages: use a one-to-one rule |
| "The agent must follow our hardening policy" | Install the Linux package on a host you manage: you control its security and compliance |
| "Web traffic must go through our inspection proxy" | Use an agent that supports the proxy. If the proxy decrypts TLS, the agent also needs the proxy's CA certificate |
| "An agent behind NAT must be the target of a test" | Agent-to-agent tests have a NAT traversal option, which avoids most NAT and firewall changes. It fails with symmetric NAT, and a UDP target needs a public IP address |
| "We must not expose users' identities" | Permissions hide what identifies the agent, user, network, location or visited pages. The values are anonymized, not deleted |
| "Don't record private browsing" | Real user tests cover only the domains in the monitored domain set |

The anonymization is **deterministic**: the same original value always gives the same replacement. A help desk without the permission can still follow one device across several views, and pass its anonymized name to a colleague who can see the real one.

An agent also proves that a security policy works as intended. An HTTP server test from the guest network to an internal application should fail. If it succeeds, the segmentation is broken.

<!-- section: placement | objectives: 1.2.1 -->
## Where to place an Enterprise Agent

Start from the traffic you want to represent, then put the agent where that traffic begins.

| Goal | Location |
| --- | --- |
| User experience of a SaaS application | Every office with a significant number of users; usually one agent per office |
| A very large campus | Several agents, for different parts of the campus |
| An application that depends on an external API | The data center of the application, because the application is the client of that API |
| A link between two sites | One agent on each side, with an agent-to-agent test |
| Workloads in a public cloud | In the cloud network (VPC or VNet), beside the workload |
| Several user networks with different policies (users, guests, voice) | One source per network: several agents, or one agent with several interfaces |

Inside the location, three rules apply:

1. **As close to the users as possible.** An access switch, such as a Catalyst 9300, can host the agent. An agent in the data center doesn't cross the branch's LAN or WAN link, so it can't see their faults.
2. **On the same network as the users.** The test traffic then meets the same QoS, firewall and routing policies.
3. **No more than needed.** An agent on every floor is rarely necessary, unless you need visibility per floor or per VLAN.

**Interface selection** lets a test use one interface or source address of the agent. A single agent can then test the same target over two internet links. It doesn't apply to page load, transaction, API and DNS tests. If those must run from two networks, plan two agents.

When one location needs more capacity, agents can form a **cluster**, which shares out the tests. Its members need the same account group and the same address family, and lose interface selection. A cluster isn't a high-availability mechanism: if a member becomes unreachable, its tests stay assigned to it until you remove it from the cluster.

> **Exam trap.** The server room is often the easiest place to install an agent, and often the wrong one. If the server VLAN has other firewall rules, or skips the QoS marking of the user VLAN, the agent reports a health that no user experiences.

<!-- section: isolation-case | objectives: 1.1.1, 1.2.1 -->
## Combining vantage points: a case

A regional hospital uses a SaaS patient portal. Staff at Clinic B complain. The same HTTP server test, with network measurements, runs from four agents:

```text
Agent                     Type        Loss   Latency   Total time
Clinic A, user VLAN       Enterprise    0 %     18 ms       210 ms
Clinic B, user VLAN       Enterprise   12 %     95 ms     1,450 ms
Same city, provider X     Cloud         0 %     16 ms       190 ms
Another region            Cloud         0 %     34 ms       260 ms
```

Read it by elimination:

- The two Cloud Agents and Clinic A get normal results, so the portal is available and answers quickly.
- Only Clinic B has loss and high latency. The problem is on the part of the path that Clinic B doesn't share with the others: its LAN, its access link or its provider.
- Open the path visualization of the Clinic B agent next (chapter 31).

Now remove agents, and see what you can no longer conclude:

| You have only | You can't tell |
| --- | --- |
| The Clinic B agent | Whether the portal is slow for everybody |
| The Cloud Agents | That Clinic B has a problem at all |
| The Clinic A and B agents | Whether the portal is healthy for the rest of the internet |

If the Clinic B agent shows 0 % loss and 20 ms but one nurse still complains, the office path is healthy, and the cause is closer to that user. An Endpoint Agent on the laptop shows the Wi-Fi signal, the gateway and the VPN (chapters 33 and 34).

> **Exam tip.** When a stem asks for "the minimum set of agents", count the comparisons it needs: inside against outside, site against site, user against office. Each comparison needs one agent on each side.

<!-- section: key-points -->
## Key points

- Cloud Agent: run by ThousandEyes, shared, outside-in. Enterprise Agent: yours, dedicated, always on. Endpoint Agent: on the user's device, with Wi-Fi, gateway, VPN and proxy data.
- Private application or web tests through a proxy: Enterprise or Endpoint Agent, never a Cloud Agent.
- BrowserBot runs page load and transaction tests; HTTP server tests don't need it. No agent runs BGP tests.
- Endpoint scheduled tests are agent-to-server and HTTP server. Behind a proxy, their network part stops at the proxy.
- The Enterprise Agent opens the connections to the platform: no inbound access from the platform is needed. Path visualization needs inbound ICMP errors.
- Place the agent close to the users and on their network; one source per network with its own policy.
- For an application's dependency on an API, test from the application's data center.
- Compare vantage points to isolate a fault: what the healthy agents share is cleared, what only the failing agent uses is suspect.
