Topic 6.6 asks you to describe how a security operations team sees and acts on the whole network: which telemetry feeds detection, what an XDR platform adds to a SIEM, what SOAR automates, and where native AI and machine learning help, with Cisco XDR and Splunk as the examples. Topic 6.8 focuses on Splunk: managing security events with Splunk Enterprise Security, then orchestrating and automating the response with Splunk SOAR. Exam items describe a SOC requirement ("correlate endpoint and firewall alerts into one incident", "isolate the host automatically when a detection fires", "raise one alert per risky user instead of hundreds of low-severity alerts") and ask for the platform or feature.

<!-- section: telemetry-visibility | objectives: 6.6.1 -->
## Telemetry: what each source shows

Visibility starts with telemetry. Each source answers different questions, and detection improves when they are combined:

| Telemetry | What it shows | Blind spot |
| --- | --- | --- |
| Flow records (NetFlow, IPFIX) | Who talked to whom, when, how much, on which ports: scans, beacons, lateral movement, exfiltration volume | No payload |
| Firewall and IPS events | Allowed and blocked connections, intrusion events, files, URLs, applications | Only traffic that crosses the device |
| DNS and secure web gateway logs | Domains queried, categories, URLs, uploads | Traffic that bypasses the resolver or proxy |
| Endpoint (EDR) | Processes, files, command lines, parent-child relations, network connections per process | Unmanaged devices |
| Identity (ISE, Duo, identity providers) | Which user and device, from where, with which authentication result | What happened after login |
| Email security | Senders, attachments, URLs, verdicts | Other channels |
| Cloud logs | API calls, configuration changes, storage access | On-premises activity |

**Enforcement** is the other half: the same platforms that see must be able to act, through the products that sit in the path (isolate a host on the endpoint, block a domain at the DNS layer, quarantine an endpoint with ISE, block an address on the firewall).

<!-- section: siem-soar-xdr | objectives: 6.6.1 -->
## SIEM, SOAR and XDR

| Platform | What it does | Typical output |
| --- | --- | --- |
| SIEM (security information and event management) | Collects and stores logs from any source, normalizes them, searches and correlates them with rules and analytics, keeps them for compliance | Alerts (in Splunk Enterprise Security: findings), dashboards, reports |
| SOAR (security orchestration, automation and response) | Runs playbooks that call the APIs of security tools, enriches alerts, automates response, manages cases, asks humans for approval | Actions taken, case records, metrics |
| XDR (extended detection and response) | Correlates detections from the vendor's own and integrated security products (endpoint, network, email, identity, cloud) into incidents, with built-in investigation and response actions | Prioritized incidents with the attack story and response options |

A SIEM is data-first: it ingests everything, including non-security logs, and you write the detections. An XDR is detection-first: it consumes the detections and telemetry of integrated security products, correlates them out of the box and offers response through those products. SOAR is the automation layer that both can use. Many SOCs run them together: XDR incidents promoted into the SIEM, and SOAR playbooks triggered from either.

> **Exam trap.** SIEM detects and alerts; SOAR acts. If the requirement is "automatically block the IP address on the firewall and open a ticket when this alert fires", the answer is SOAR (or an XDR workflow), not a SIEM correlation rule. If it is "keep a year of logs and search them", the answer is SIEM, not XDR.

<!-- section: cisco-xdr | objectives: 6.6.1 -->
## Cisco XDR

Cisco XDR "takes raw telemetry and uses detection logic to create meaningful security events which are shown as incidents." It integrates Cisco products (Secure Endpoint, Secure Firewall, Secure Network Analytics, Secure Email Threat Defense, Secure Access, Meraki, Duo as an asset source) and third-party ones (other EDRs such as CrowdStrike Falcon, Microsoft Defender for Endpoint or SentinelOne; other email security products).

**Incidents.** An incident is a group of correlated events. XDR groups detections that share **common indicators** (devices, IP addresses, host names, user names, file hashes) and maps them to MITRE ATT&CK tactics and techniques to model the sequence of the attack. Each incident has a **priority score** (0 to 1000) calculated from detection risk (severity and TTP-based financial risk) and the value of the assets involved, so the queue starts with what matters most. Statuses go from New to Open (Investigating, Reported, Contained, Recovered), Hold or Closed (for example Confirmed Threat or False Positive). When a correlating detection shows that two incidents are related, XDR merges the newer incident into the existing one: the existing incident stays active, and the merged one becomes inactive with the status Closed: Merged, which only the system can set.

**Native AI.** Agentic AI analyzes detections to find relationships between them (shared observables, overlapping timelines, related attack patterns) and groups them. The AI analysis view of an incident gives a summary, an attack graph, the reasoning behind a verdict, and classifications: incidents as Decisive or Likely True Positive or False Positive with a High, Medium or Low confidence; observables as Malicious, Suspicious, Benign or Inconclusive; assets as Compromised, Suspect or Clean. For true positives it lists recommended containment tasks and workflows to run.

**Investigate and respond.** Investigate takes observables (IP addresses, domains, URLs, hashes, email addresses), queries every integration and shows a relations graph and timeline. Response actions come from the pivot menu of an observable, through the integrated product: **Start Isolation** and **End Isolation** of a host (Secure Endpoint), **Block this domain** (Umbrella Enforcement API integration), **Add to custom detections list**, email remediation through the email security integration, and **Run Workflows**.

**Automate.** XDR Automate is a low-code workflow engine that interacts with Cisco and third-party products, applications and network devices: enrichment, response combining several products, scheduled or triggered tasks.

> **Exam tip.** XDR does not replace the sensors: it isolates a host through Secure Endpoint and blocks a domain through the DNS security product. An answer that says "install Cisco XDR on the laptop" is wrong; the endpoint agent is Secure Endpoint.

<!-- section: splunk-es | objectives: 6.6.1, 6.8.1 -->
## Splunk Enterprise Security: managing security events

Splunk indexes machine data; the Common Information Model (CIM) normalizes it into data models with common field names (in the Network Resolution (DNS) model, `query`, `answer` and `src`), so one detection works across vendors. The Cisco Security Cloud App brings Cisco products into Splunk: Duo, Secure Firewall (syslog, eStreamer, API), Secure Malware Analytics, Secure Endpoint, Secure Network Analytics, XDR, Multicloud Defense and Email Threat Defense, each input sending data to an index, and it can promote Cisco XDR incidents to Enterprise Security findings.

**Splunk Enterprise Security (ES) 8** is the SIEM application. Its vocabulary changed in version 8:

| ES 8 term | Meaning |
| --- | --- |
| Detection | A scheduled correlation search that runs analytics on events, third-party alerts or findings; event-based detections read raw events, finding-based detections group findings |
| Finding | An alert generated by a detection, shown to analysts (formerly a notable event) |
| Intermediate finding | An anomaly recorded in the risk index, not shown in the analyst queue (formerly a risk event) |
| Analyst queue | The list of findings and investigations to triage, in Mission Control |
| Investigation | A case built from one or more findings |
| Response plan | A template of standardized steps for analysts |

**Risk-based alerting (RBA).** Instead of one alert per suspicious event, detections write intermediate findings that add risk to an entity (user or system). Two terms are easy to confuse. **Risk modifiers** are configured in an event-based detection: the risk score, the entity and its type, and the risk message that the detection assigns (for example a score of 20 for a successful HTTP POST). **Risk factors** adjust the scores of entities across detections by addition or multiplication when a condition is met (addition is applied before multiplication), for example multiplying risk scores by 1.5 for a privileged user who is also an administrator. A finding-based detection raises one finding when the entity's accumulated risk crosses a threshold, for example "Score threshold 100 exceeded over 24 hours" or "Multiple MITRE ATT&CK tactics observed over 7 days". The result is fewer, higher-confidence alerts and shorter triage.

**Native AI and ML.** User and entity behavior analytics (UEBA) baselines normal activity for each user or entity, measures deviations and feeds an entity risk score. The Splunk AI Toolkit (AITK) generates the statistical models ES uses (it replaced Extreme Search). Agentic features in ES 8 include a Triage agent, a Detection Builder agent, a Guided Response agent that runs SOAR response actions, and an Automation Builder agent for playbooks; several need Splunk Cloud, the Premier edition or a paired SOAR instance, and the requirements change from one ES 8 release to the next. The **Triage agent** investigates new findings and proposes a disposition (true positive, false positive, benign positive or needs review) with its reasoning and evidence. It only updates the AI-suggested disposition and never overwrites a disposition set by an analyst, and it works only on findings from event-based detections that are turned on for AI triage.

A detection is written in the Search Processing Language (SPL). This search, on DNS data normalized to the CIM (stored here in an index named `dns`), lists the hosts that query an unusual number of distinct names, a DNS tunneling signal:

```text
index=dns
| stats count dc(query) AS unique_queries BY src
| where unique_queries > 500
```

`stats` with `dc()` counts distinct values per `src`; `where` keeps the sources above the threshold. Saved as an event-based detection, it would create findings, or intermediate findings that add risk to each `src`. Whether one detection can output both is stated both ways on the ES 8 detections page (a single detection cannot create both, but event-based detections in 8.1.0 and later can generate both): do not rely on either.

> **Exam trap.** In ES 8, intermediate findings do not appear in the analyst queue. A stem where "the detection runs but analysts see nothing" can be a detection that writes intermediate findings to the risk index, by design, waiting for a risk threshold.

<!-- section: splunk-soar | objectives: 6.8.1 -->
## Splunk SOAR: orchestration and automation

**Splunk SOAR** "combines security infrastructure orchestration, playbook automation, and case management capabilities". Its building blocks:

| Element | Definition |
| --- | --- |
| App | A connection to a third-party security technology; provides actions |
| Asset | A specific instance of an app (one firewall, one EDR tenant) with its connection settings |
| Action | A high-level primitive such as block IP, run in playbooks or manually |
| Playbook | A series of automation tasks that act on new data entering SOAR; built in the Playbook Editor, with a Python playbook API |
| Container | A security event ingested into SOAR; holds artifacts |
| Artifact | Evidence attached to a container, such as an IP address, a hash or a host name in CEF fields |
| Case | A special container that holds other containers for a consolidated investigation |

SOAR runs an action only on assets whose product and version match the app. Owners can be asked to approve an action on an asset, with a service level agreement for the answer, so sensitive steps (isolating a server, disabling an account) keep a human in the loop.

A typical flow: an ES finding or an XDR incident reaches SOAR as a container; a playbook enriches the artifacts (reputation of the domain, owner of the host), decides, asks an approver if needed, then runs actions through apps (isolate the host in the EDR, block the domain, disable the user, open a ticket) and records everything in the case.

| Requirement | Answer |
| --- | --- |
| Correlate firewall, endpoint and email detections into one prioritized incident with built-in response | Cisco XDR |
| Retain and search all logs, write custom detections across any data source | SIEM (Splunk Enterprise Security) |
| One alert when a user accumulates risk from many weak signals | Risk-based alerting in ES |
| Run the same containment steps automatically, with approval for servers | Splunk SOAR playbook (or an XDR Automate workflow) |
| Detect a user behaving unlike their own baseline | UEBA |
| Bring Cisco product data into Splunk and XDR incidents into ES | Cisco Security Cloud App |

<!-- section: key-points -->
## Key points

- Telemetry: flows (no payload), firewall/IPS, DNS and web, endpoint (process context), identity, email, cloud; combine them, then enforce through the products in the path.
- SIEM collects, correlates, alerts and retains; SOAR orchestrates and automates response with playbooks; XDR correlates detections of integrated security products into incidents with response built in.
- Cisco XDR: incidents grouped on common indicators and mapped to MITRE ATT&CK; priority score from detection risk and asset value; agentic AI verdicts and summaries; related incidents merged (Closed: Merged); pivot-menu actions (Start Isolation through Secure Endpoint, Block this domain); Automate workflows.
- Splunk ES 8: detections, findings (formerly notable events), intermediate findings in the risk index (formerly risk events), analyst queue in Mission Control, investigations, response plans; RBA thresholds such as score 100 over 24 hours; risk modifiers in a detection, risk factors (add or multiply, for example ×1.5 for privileged users) across entities; UEBA, AI Toolkit and agents (the Triage agent never overwrites an analyst's disposition).
- Splunk SOAR: apps, assets, actions, playbooks, containers, artifacts, cases; approvals for sensitive actions.
- Cisco Security Cloud App: Cisco product data into Splunk, XDR incidents promoted to ES findings.
