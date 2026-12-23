"The application is slow" says nothing about the cause: the laptop, the home Wi-Fi, the internet provider, the VPN, the security service or the application itself. **Experience Insights** is the digital experience monitoring function of Cisco Secure Access. It is built on Cisco ThousandEyes and measures each segment between the endpoint and the application. Topic 4.6 is an "Implement" topic: exam items ask which prerequisite is missing, which test to configure, which segment is responsible for a bad score, and why an application that looks healthy is slow for one user.

<!-- section: what-it-measures | objectives: 4.6.2 -->
## What Experience Insights measures

| Data | Origin | Answers |
| --- | --- | --- |
| Endpoint health: CPU, memory, Wi-Fi signal, top processes | Agent on the endpoint | Is it the device or its local network? |
| Hop-by-hop path from the endpoint to Secure Access | Scheduled test run by the agent | Where on the path is the loss or the delay? |
| Collaboration applications (Webex, Zoom, Microsoft Teams) | Dynamic test, started when the user opens the application | Was the meeting affected by the network? |
| SaaS application performance, by region | Measured **from the Secure Access cloud** | Is the provider itself slow or down? |
| Security events of the user's client-based zero trust access | Secure Access | Was the access refused instead of slow? |

The agent is the **ThousandEyes Endpoint Agent** module of Cisco Secure Client. Two consequences:

- A user who has only a browser (browser-based zero trust access, chapter 49) has no endpoint data.
- The SaaS view does not need any endpoint, and therefore says nothing about one user's connection.

> **Exam trap.** Experience Insights measures; access rules decide. "Refuse laptops without disk encryption" calls for a **posture profile** in a rule (chapter 24), not for an experience score.

<!-- section: onboarding | objectives: 4.6.2 -->
## Onboarding

**Prerequisites:**

- a ThousandEyes account with the **Organization Admin** role, for the person who links the two products;
- the right **login account group** selected in ThousandEyes;
- Cisco Secure Client with the ThousandEyes Endpoint Agent module on the endpoints: include the module explicitly in your deployment and check that it is there;
- remote access VPN already configured, if the default test must go through the VPN.

**The wizard asks for five things:**

| Step | Choice | How to decide |
| --- | --- | --- |
| 1. Integrate ThousandEyes | Authorize Secure Access (OAuth 2.0): read the organization, manage endpoint agents, tests and tags | An account without the role cannot finish this step |
| 2. Account groups | **Default account group integration** or **Multiple account groups integration** | The default tests are created in the default group only; choose multiple groups when teams or regions are separated in ThousandEyes |
| 3. Default test target | **Zero Trust Access**, **RAVPN** or **SWG Roaming Module** | The method that **most** of your users connect with |
| 4. Collaboration application | Webex, Zoom, Microsoft Teams or none | The one the company uses |
| 5. Agent registration | Automatic, or by script | See below |

**Registration.** An agent registers automatically once its endpoint connects to Secure Access through zero trust access, the VPN or the roaming module. It tries again every 10 minutes. Automatic registration always uses the **default** account group. For endpoints that do not connect in one of these ways, run the registration script, which contains a connection string. With multiple groups, each account group has its own script. Then check that the devices appear in the endpoint list.

The onboarding creates two tests: one **scheduled** test (path from the endpoint to Secure Access) and one **dynamic** test (collaboration application). The target can be changed later, for example to a private application. If you return from multiple groups to the default group, the tests of the other groups are disabled, not deleted: they can still be edited in ThousandEyes.

> **Exam trap.** Everything is configured in the console, but the endpoint list is empty. Look at the endpoint first: is the ThousandEyes module installed, and has the device connected to Secure Access since then?

<!-- section: tests | objectives: 4.6.2 -->
## Choosing and configuring tests

| Test | When it runs | Use |
| --- | --- | --- |
| **Scheduled**, HTTP server | At a fixed interval, with or without user activity | Availability and response time of a web application; works over **VPN and zero trust access** |
| **Scheduled**, network | At a fixed interval | Loss, latency, jitter and path; for private resources, works over **VPN only** |
| **Dynamic** | When the user opens the collaboration application | Follows the servers that the session really uses |

An HTTP response code from 200 to 299 is a success.

Main settings of a scheduled test:

| Setting | Decision |
| --- | --- |
| **From** | Chosen agents, account group, device type, or location. A test by location includes only the agents that are there when it runs |
| **To** | A private resource, or a URL or address |
| **Protocol** | **Auto-detect** is recommended. ICMP and TCP variants exist for networks that filter one of them |
| **Port** | The port on which the application listens |
| **Test interval** | From one minute to one hour. A short interval sees brief incidents but creates more traffic |

**A test is real traffic.** For an HTTP test to a private resource over zero trust access, the user must be **enrolled** and signed in to the operating system, an access rule must **allow** the user, and the device must meet the **posture** requirement. Otherwise the test fails although the application is healthy. When private resources are tested, Cisco strongly recommends turning off the user authentication interval (chapter 49) **globally**, in the rule defaults, and for the **specific test**: otherwise, users may see sign-in prompts caused by a test and not by their own work.

**Load.** Each agent sends about 1 KB/s to the target of a test. That is nothing for ten agents, and about 1 MB/s for 1,000 agents aimed at the same server, through the same connectors or tunnels. The remedies:

- start with a pilot group;
- lengthen the interval, without a guarantee: in the worst case, all the agents run their test at the same moment and the peak stays the same;
- spread the agents over several targets;
- add connectors or tunnels.

A SaaS provider may also take thousands of synthetic requests for an attack and block them.

> **Exam trap.** "We need the hop-by-hop path to a private application, for users who have only zero trust access." A network test to a private resource is compatible with the VPN only. Over zero trust access, configure an **HTTP server** test for this resource.

<!-- section: experience-score | objectives: 4.6.2 -->
## Reading the experience score

The **experience score** of an endpoint is the **average** of the scores of its segments: agent, connection, gateway, VPN, proxy, application.

| Status | Score | Meaning |
| --- | --- | --- |
| **Healthy** | 51 to 100 | The average is good |
| **Unhealthy** | 0 to 50 | The average is bad |
| **Undetermined** | None | No data: endpoint offline, agent disabled, test error, or Npcap error on Windows (the library that collects the network measures) |

Documented thresholds beyond which a measure counts as poor:

| Segment | Poor when |
| --- | --- |
| Agent | CPU above 70%, memory above 90% |
| Connection | Wired below 10 Mbps, or wireless signal quality below 50 |
| Gateway | Loss above 10%, latency above 30 ms, jitter above 25 ms |
| VPN | Loss above 10%, latency above 100 ms, jitter above 30 ms |
| Proxy | Loss above 10%, latency above 150 ms, jitter above 75 ms |
| Application, scheduled network test | Loss above 10%, latency above 250 ms, jitter above 75 ms |
| Application, dynamic test | Loss above 10%, latency above 300 ms, jitter above 50 ms |
| Application, HTTP | Time to first byte above 3,000 ms |

Do not learn every number. Remember the logic: the **gateway** is the user's own router, so its limits are the strictest, and the limits rise with distance.

> **Exam trap.** An average hides a bad segment. A user complains, but the endpoint is **Healthy**: five good segments compensate for one that is failing. Filter the list by **Impacted segment** instead of sorting by score.

> **Exam trap.** **Undetermined** is neither good nor bad. It means that nothing was measured. Look at the agent and at the test, not at the network.

<!-- section: views | objectives: 4.6.2 -->
## Which view for which question

| Question | View |
| --- | --- |
| Is there a general problem now, and where? | **Overview**: map of experience scores, unhealthy locations by segment, SaaS state by region |
| Which users of one site or one Wi-Fi network are affected? | **Endpoints** list, filtered by location, gateway, SSID, BSSID or impacted segment |
| Why was this user's session bad at 10:15? | **User dashboard**: device, zero trust and VPN status, trend, top processes, security events, segment visualization |
| Is the SaaS application itself the problem? | **SaaS application performance**: status, response time, latency, loss, for each region, over 24 hours, 7 or 30 days |

On the user dashboard, **Worst performance event timestamp** goes directly to the worst moment, and **Segment Visualization** draws the path: agent, connection, gateway, VPN or zero trust access, internet hops, application.

**Displayed user and position.** The name is not always that of the person signed in: the zero trust access identity comes first, then other records of the device, such as the roaming module, and the signed-in user name last. The correct position, SSID and BSSID need **location services** for the agent; without them, the position can come from the public address, which depends on the VPN or zero trust connection.

The SaaS view divides the response time:

| Part | A high value points to |
| --- | --- |
| DNS | Name resolution |
| Connect | The network between the measuring point and the application |
| SSL | The establishment of the TLS session |
| Wait | The server, which takes time to answer |

**Endpoint actions.** Disabling an agent stops its measurements and frees its licence; it can be enabled again, for a number of days set in ThousandEyes. Deleting an endpoint is permanent, in Secure Access and in ThousandEyes.

<!-- section: diagnosis | objectives: 4.6.2 -->
## Diagnosing with segments

Illustrative extract for three users who all report a slow order application:

```text
User     Agent            Gateway           VPN              Application       Score
A. Diaz  CPU 34 %         loss 18 %         loss 2 %         TTFB 410 ms       Healthy
B. Chen  CPU 96 %         latency 6 ms      latency 40 ms    TTFB 520 ms       Healthy
C. Novak CPU 28 %         latency 5 ms      latency 45 ms    TTFB 4,800 ms     Healthy
```

| User | Reading | Action |
| --- | --- | --- |
| A. Diaz | Loss to the user's own router, before the internet | Wi-Fi or home router; neither the VPN nor the application |
| B. Chen | The processor is saturated | Look at the top processes |
| C. Novak | The path is good, the first byte arrives late | The application: compare with other users of the same server |

The first question is always "one user, one site or everybody?":

| Pattern | Likely cause |
| --- | --- |
| One user, all applications | Device, Wi-Fi or home connection |
| All users of one gateway or BSSID | The site's router or that access point |
| All VPN users, not the others | VPN segment |
| All users, one SaaS application, also poor in the SaaS view | The provider: open a case there |
| One user cannot open one private application, all segments good | An access decision: read the user's **security events**, then the logs of chapter 49 |

| Symptom | Check |
| --- | --- |
| SaaS view green, one user complains | That user's segments: the SaaS view is measured from the cloud |
| HTTP test to a private resource fails for all agents | Access rule, posture, enrollment, then the server |
| Some configured tests do not run | The number of tests allowed by the ThousandEyes licence. Tests with the priority option run first, then those that target the agent directly, through a tag, and finally all agents |
| Last month's data is missing | Retention: the entitlement included with Secure Access keeps four days; a larger ThousandEyes licence keeps more |

> **Exam tip.** Follow the order of the path and stop at the **first** bad segment. Loss that starts at the gateway is often seen in all the next segments as well: they are victims, not causes.

<!-- section: key-points -->
## Key points

- Experience Insights combines Secure Access and ThousandEyes: endpoint, path, collaboration applications and SaaS state. It measures; access rules decide.
- Prerequisites: Organization Admin role in ThousandEyes and the Endpoint Agent module of Secure Client. Registration follows the first connection to Secure Access, or uses a script.
- Default test target: the connection method that most users have.
- Scheduled tests run at an interval; dynamic tests start with the collaboration application.
- Network tests to private resources need the VPN; HTTP server tests also work over zero trust access.
- A test needs what a user needs: enrollment, access rule, posture.
- The score is an average: use **Impacted segment**. **Undetermined** means no data.
- SaaS performance is measured from the cloud, endpoint segments from the user's device: compare the two.
