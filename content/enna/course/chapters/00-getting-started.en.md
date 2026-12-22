ENNA is the network assurance concentration exam of CCNP Enterprise. It assumes the routing, wireless, QoS and monitoring basics of the core exam (ENCOR) and checks something different: can you choose the right measurement, place it in the right spot, read the result, and turn it into an alert or a recommendation? Most of the exam is built on Cisco ThousandEyes, with Catalyst SD-WAN, Catalyst Center, Meraki, Webex and Splunk around it. This chapter explains the format, how to read the questions, the answers the exam sets against each other, the names to use, and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Designing and Implementing Enterprise Network Assurance v1.0 (300-445 ENNA) |
| Version | v1.0, the only version since the first test date in May 2024. No newer version had been announced as of December 2026 |
| Duration | 90 minutes |
| Questions | Not published by Cisco. Certidrill mock exams have 55 to 65 |
| Formats | Performance-based questions, multiple choice and drag-and-drop |
| Result | Pass or fail. Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and language | US$300; English only |
| Validity | 3 years. The exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist – Enterprise Network Assurance. With the core exam 350-401 ENCOR, it also earns CCNP Enterprise |

The four sections of the exam topics have different weights:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Platforms and Architecture | 20 % | 11 to 16 |
| 2.0 Data Collection Implementation | 25 % | 21 to 29 |
| 3.0 Data Analysis | 30 % | 31 to 38 |
| 4.0 Insights and Alerts | 25 % | 41 to 47 |

Certidrill questions come in four types: one answer among four; several answers ("Choose two." with five options, "Choose three." with six); drag-and-drop matching; and ordering, where you put steps in sequence. Cisco publishes no partial credit, so every type is scored all or nothing.

Cisco's performance-based items become exhibits in Certidrill: test results per agent, a path as a list of hops, a waterfall as a table of phases, an alert rule, a BGP update or an IOS XE output, followed by the question.

> **Exam tip.** Data Analysis is the heaviest section, but its questions use the vocabulary of sections 1 and 2. If you can't say what an agent-to-server test measures, you can't diagnose from its result. Don't skip ahead.

<!-- section: reading-questions -->
## Reading a question

The verb of each topic tells you the shape of its questions:

| Verb in the topic | Examples | What the question gives you | What it asks |
| --- | --- | --- | --- |
| Determine, Select | 1.1, 1.2, 1.7, 1.8, 4.3 | A requirement and its constraints | The agent, the location, the integration, the platform or the deliverable that meets all of them |
| Describe | 1.3 to 1.6, 2.2, 2.5 | A definition or a short situation | The method, the component, the limit |
| Configure, Implement | 2.1, 2.3, 2.4, 2.6, 4.1, 4.2 | A goal and a partial configuration | The missing or wrong test type, option, condition or threshold |
| Diagnose, Identify | 3.1 to 3.4 | Collected data | The one cause that the data supports |
| Validate, Recommend | 4.4, 4.5 | A configured rule, or a trend | The check to make, or the change to propose |

For a design question, look for the constraint that eliminates the most answers:

1. **Where must the measurement start?** From the internet, from inside your network, or from one user's device. This settles the agent type (chapter 11).
2. **What must it prove?** Reachability, loss in one direction, a DNS delegation, a complete login. This settles the test type (chapters 23 to 27).
3. **What stands in the way?** A proxy, a VPN, a firewall, an application with no public address.
4. **Who uses the result?** An engineer, a ticketing system or a manager. This settles the alert, the integration or the dashboard.

For a diagnosis question, read the exhibit before the options, always in the same order:

| Step | Ask yourself | It tells you |
| --- | --- | --- |
| 1. Scope | Are all agents affected, or only some? | Target side, or one site, one provider, one device |
| 2. Time | When did it start, and does it come back? | A change, or a load pattern |
| 3. Layer | Which is the lowest layer that shows the symptom? | Network, DNS, web server or page content |
| 4. Location | On the path, where does the problem begin, and does it continue to the end? | The segment to investigate |
| 5. Proof | Which figure in the exhibit excludes the other options? | The answer |

Here is a small example. An HTTP server test runs from four agents. Three agents report a total time of about 200 ms. The fourth reports 900 ms, with 0 % loss and 700 ms of DNS time.

- The scope is one agent, so the web server isn't slow for everyone.
- The network shows no loss.
- The extra 700 ms are all in the DNS phase: 900 − 700 = 200 ms, the same as the others.

The data supports one conclusion: name resolution is slow for that agent. An option that blames the server, the path or the TLS negotiation contradicts a figure you were given.

> **Exam trap.** An option can describe a real problem that the data doesn't show. "The provider is congested" is plausible in many stems, but without loss, latency or jitter in the exhibit it is a guess. Choose the answer that the figures prove.

Default values, limits and versions of a cloud service change. Certidrill gives such a value in the stem when it decides the answer, so spend your effort on the behavior behind it.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference | Chapter |
| --- | --- | --- | --- |
| Cloud Agent | Enterprise Agent | Run by ThousandEyes and shared by its customers; deployed by you, inside your network | 11 |
| Enterprise Agent | Endpoint Agent | Always on, at a fixed place; on a user's device, wherever the user is | 11 |
| Active method | Passive method | Generates the packets it measures; only observes existing packets | 12 |
| Hybrid Type I | Hybrid Type II | One stream of interest, modified; several coordinated streams | 12 |
| WAN Insights | Internet Insights | Recommends better paths inside your SD-WAN; shows outages of providers and applications on the internet | 13, 42 |
| Webhook | API call | The platform sends data when an alert occurs; you ask for the data | 15 |
| Agent-to-server test | Agent-to-agent test | Round trip toward any target; each direction, with an agent at both ends | 23 |
| DNS server test | DNS trace test | Queries the servers you choose; follows the delegation from the root | 24 |
| HTTP server test | Page load test | The server's response, without a browser; the whole page, in a browser | 25 |
| Page load test | Transaction test | One page; a scripted sequence of user actions | 25 |
| Loss at one hop | End-to-end loss | May concern only the replies of that router; affects the traffic if it continues to the target | 31 |
| Wait time | Receive time | The server prepares its answer; the content is transferred | 36 |
| BGP hijack | Route leak | A network announces a prefix it doesn't hold; a route spreads beyond its intended scope | 38 |
| RPKI Invalid | RPKI NotFound | A ROA covers the prefix, but the origin or the length doesn't match; no ROA covers it | 38 |
| Location condition | Global condition | What one agent must see; how many agents must see it | 41 |
| Static threshold | Dynamic baseline | A fixed value; a value computed from recent results | 12, 41 |
| Alert rule | Notification | Decides that something is wrong; tells somebody | 41, 46 |

> **Exam trap.** RPKI validates the origin AS, not the whole AS path. A leaked route often keeps its legitimate origin, so "the route is Valid" doesn't prove that the path is normal.

<!-- section: product-names -->
## Product names and scope

Write and answer with the current names. The exam topics date from 2023 and 2024, and several products have been renamed since.

| Current name | Formerly | Note |
| --- | --- | --- |
| Catalyst SD-WAN Manager | vManage | Some ThousandEyes pages still use the old name |
| Catalyst SD-WAN Analytics | vAnalytics | Shows WAN Insights results as Predictive Path Recommendations |
| Catalyst Center | Cisco DNA Center | |
| Splunk AppDynamics | AppDynamics | |
| Cisco Secure Client | AnyConnect | Has a ThousandEyes Endpoint Agent module |
| Meraki Insight | – | The exam topics write "Meraki Insights" |
| ThousandEyes tags | Labels | Some screens and pages still say "label" |
| ThousandEyes API v7 | API v6 | Version 6 was retired in May 2026 |

A former name is history, never a correct answer.

Two points in the official topics need care:

- Topic 2.6 lists **digest** authentication. It is a standard HTTP method (RFC 7616) and you must know how it works. Chapter 28 says which methods the ThousandEyes documentation offers.
- Topic 4.1 lists **syslog** among the conditions for alert rules. The course teaches syslog alerts with the network platforms and Splunk, not as a ThousandEyes alert (chapter 43).

Out of scope, even though nearby material includes it: prices, licences and unit consumption, menu paths, and the internal design of Splunk or ServiceNow. ENCOR topics such as IP SLA, Flexible NetFlow, SNMP and BGP are recalled only where assurance work needs them.

<!-- section: study-plan -->
## A study plan that works

1. Read chapters 11 to 16 first. For every later chapter you need to know which agent sees what, and which method is active or passive.
2. Learn the tests in the order of the layers: network (23), DNS and voice (24), web (25 to 29). For each test, write one line: what it sends, what it measures, what it can't see.
3. If you have access to ThousandEyes, run the same HTTP server test from Cloud Agents and from one Enterprise Agent. Compare the results, then follow one path hop by hop. Create an alert rule with a threshold low enough to fire, and watch the alert start and clear.
4. Without access, work on data. Open the network panel of your browser's developer tools and explain each phase of a slow request. Run `traceroute` to a few destinations and look for a hop with high latency that the following hops don't share.
5. Use a lab for the Cisco side, for example Cisco Modeling Labs. Generate loss or congestion between two routers, and compare what an active probe and an interface counter show.
6. For the diagnosis chapters (31 to 38), hide the conclusion of each example and write your own first. Name the figure that proves it.
7. After each module, take a mock exam. For every question, including the ones you got right, explain why each wrong option fails.
8. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes, on questions you haven't seen before.

<!-- section: key-points -->
## Key points

- ENNA 300-445 v1.0: 90 minutes, English, pass or fail; the number of questions and the passing score aren't published.
- Data Analysis weighs 30 %; Data Collection and Insights 25 % each; Platforms 20 %.
- Design questions: where the measurement starts, what it must prove, what stands in the way, who uses the result.
- Diagnosis questions: scope, time, layer, location, proof. The correct answer is the one the figures support.
- Use current names: SD-WAN Manager, SD-WAN Analytics, Catalyst Center, Splunk AppDynamics, Secure Client, tags.
- Certidrill scores every question all or nothing and passes at 80 %.
