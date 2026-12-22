Topic 3.8 asks you to recommend the Cisco solution that detects or prevents a given threat; topic 3.11 asks what each product does with threat intelligence. Both rest on one question: where does the product sit, so what can it see and stop? Stems give a need and one deciding constraint ("the laptop is off the network", "without installing an agent"). Start from the constraint: it removes most of the options.

<!-- section: vantage-point | objectives: 3.8.1 -->
## What each product sees and what it can stop

| Solution | Vantage point | Sees | Can stop | Blind to |
| --- | --- | --- | --- | --- |
| **Cisco Umbrella** | DNS resolver (and web proxy, depending on the package) | Every domain asked for through its resolvers, on or off the network with the roaming client | The resolution of a malicious domain, before any connection exists | Connections made directly to an IP address, clients that use another resolver, the process that asked |
| **Cisco Secure Firewall** (the topics say "Firepower") | In the path of the traffic | Connections, applications, URLs, files and intrusion attempts that cross it | Packets, sessions and files in transit | Traffic that does not cross it, content that is encrypted and not decrypted, what happens inside a host |
| **Cisco Secure Endpoint** | Agent (connector) on the host | Files, processes, command activity and network connections of that host | Execution, by quarantine or blocking; the host itself, by isolation | Devices without the connector |
| **Cisco Secure Network Analytics** | Flow telemetry (NetFlow, IPFIX) exported by the network | Who talked to whom, when and how much, including internal traffic | Nothing by itself in the path: it raises alarms | Payload, file names, processes |
| **Cisco Secure Malware Analytics** (formerly Threat Grid) | Sandbox | What a submitted file does when it runs | Nothing: its verdict feeds the other products | Files that nobody submits |
| **Cisco XDR** | Cloud, above the others | The detections of the integrated products, correlated into incidents | Through the integrated products: isolate a host, block a domain | Anything that no integrated product reports |

"Prevent", "block" and "stop" in a stem need a product **in the path or on the host**. "Detect" and "gain visibility" accept a product that watches a copy or a summary. Read the deployment too: a firewall installed in passive mode detects and blocks nothing.

> **Exam trap.** Secure Network Analytics finds lateral movement that no perimeter firewall sees, but the alarm does not stop it. If the stem asks for detection **and** automatic containment, the answer needs a second product: isolation by Secure Endpoint, a firewall block, or an ISE action.

<!-- section: choose-solution | objectives: 3.8.1 -->
## Choosing from the need and the constraint

| Need stated in the stem | Recommend | Detail that decides |
| --- | --- | --- |
| Roaming laptops must not reach phishing or command-and-control domains, with or without VPN | Umbrella, with its roaming client | The control follows the user and acts at DNS level |
| Block exploit attempts against a published server while patching is prepared | Secure Firewall, inline, with an intrusion policy | An intrusion rule must drop the packet in transit |
| Find a workstation that scans or copies data between internal segments | Secure Network Analytics | Internal traffic; also right for devices that accept no agent |
| Find which process launched a file, and remove the file from every PC | Secure Endpoint | Parent process and quarantine exist only on the host |
| A file has an unknown disposition and its behavior must be known | Secure Malware Analytics | Hash lookups say "unknown"; only execution shows behavior |
| Alerts from four consoles must become one incident | Cisco XDR | Correlation, not a new sensor |

Then check the environment:

- **Encryption.** Flow records and DNS logs still work when TLS hides the content. File inspection and most intrusion rules on the firewall need decryption. An endpoint agent sees the file after it is decrypted and written.
- **Path.** Two servers on the same VLAN may exchange traffic that never crosses the firewall. Flow export from the switch covers it.
- **Resolver.** DNS protection covers only the queries that reach the service. Block DNS to other resolvers on the firewall.
- **Mode.** An endpoint policy in audit mode records and does not block.

**Worked case.** A radiology console, on which no software may be installed, opens connections to 60 internal hosts on port 445 in one minute. Umbrella sees nothing (connections by IP address), the internet firewall is not in the path, and Secure Endpoint cannot be installed. Secure Network Analytics detects it from flow records; containment is then a network action, such as a quarantine VLAN.

> **Exam tip.** When two products could both help, choose the one that acts **earliest** if the question says "prevent", and the one that holds the **evidence asked for** if it says "determine". "Which process" is always the endpoint; "how much data" is flow data.

<!-- section: umbrella-intelligence | objectives: 3.11.1 -->
## Threat intelligence in Cisco Umbrella

Umbrella turns the DNS requests that its resolvers process worldwide into intelligence. It has two roles: enforcement by security category (malware, phishing, command and control, cryptomining), and research with **Umbrella Investigate**.

Its DNS log is a CSV line: timestamp (UTC), most granular identity, identities, internal IP, external IP, action, query type, response code, domain, categories, most granular identity type, identity types, blocked categories, rule ID, destination countries, organization ID.

```text
"2026-11-18 08:14:52","LAP-2231","LAP-2231,Branch-02","10.30.7.22","198.51.100.9",
"Blocked","1 (A)","NOERROR","cdn-status.example.org.","Command and Control",
"Anyconnect Roaming Client","Anyconnect Roaming Client,Networks",
"Command and Control","506171","","1234567"
```

(One line, wrapped here.) **It proves** that LAP-2231 asked for this domain and that the query was blocked because of its security category. **It does not prove** which program asked, nor that the laptop is clean now: malware can fall back to an IP address or to another domain. **Next step:** find the process in the endpoint view for the same minute, and search the DNS logs for other identities that asked for the domain.

Investigate accepts a domain, an IP address, an autonomous system number, a registrant email address or a file hash:

| View | What the investigator gets |
| --- | --- |
| Risk score | 0 to 100, from the name and its DNS behavior: high 90 to 100, medium 40 to 90, low 0 to 40 |
| Passive DNS | Up to four years of DNS history: earlier addresses of the domain, without a live query that could warn the attacker |
| Related domains | Names often requested within 60 seconds before or after this one: leads to the rest of the campaign |
| Associated samples | Files related to the destination, from Secure Malware Analytics, with threat score and SHA-256 |

> **Exam trap.** A normal domain can have malicious samples associated with it, because malware contacts well-known sites to test connectivity. A sample is a lead, not a verdict.

**Lifecycle.** The exam topics still name Umbrella, but Cisco has announced its end of sale: last order on January 31, 2027, last date of support on January 31, 2029. **Cisco Secure Access** replaces it (DNS Defense for the DNS-only use) and includes its own Investigate.

<!-- section: firewall-intelligence | objectives: 3.11.1 -->
## Threat intelligence in Cisco Secure Firewall

The firewall uses intelligence in four ways. Learn which one fits the indicator you hold.

| Capability | Indicators | How it works |
| --- | --- | --- |
| **Security Intelligence** | IP addresses, URLs, domains | Block lists and feeds, among them the categories kept up to date by Cisco Talos. It is the first phase of access control, before the costly inspection |
| **Threat Intelligence Director** | IPv4, IPv6, URLs, domains, SHA-256 | Ingests third-party intelligence in STIX (from a TAXII server, a URL or an uploaded file) or in flat files, publishes the observables to the devices and creates incidents when they are seen |
| **Malware cloud lookup** | SHA-256 | Asks the cloud for the disposition of a file; can send unknown files to Secure Malware Analytics |
| **Intrusion rules** | Patterns of traffic | Snort rules written by Talos, and your own |

- An analyst can add an address, URL or domain from an event to the **Global Block list** immediately.
- **Monitor-only** logs what would have been blocked. Use it to test a new feed.
- Threat Intelligence Director cannot block a **complex** indicator (several observables combined). TAXII and STIX sources therefore start in Monitor; you can set Block on a simple indicator or on a single observable.
- When a disposition changes later, the firewall records a **retrospective** malware event. The file is already delivered: search the hosts.

> **Exam trap.** A feed of SHA-256 values cannot go into Security Intelligence, which knows only addresses, URLs and domains. Use Threat Intelligence Director with a malware file policy, or a custom detection list in Secure Endpoint.

<!-- section: endpoint-intelligence | objectives: 3.11.1 -->
## Threat intelligence in Cisco Secure Endpoint

- **Cloud disposition.** Each file is identified by its SHA-256 and judged clean, malicious or unknown.
- **Retrospective detection.** Files seen by a connector whose disposition later changes to malicious are quarantined after the fact. A file wrongly convicted is restored in the same way.
- **Cisco Intelligence Feed.** IP addresses that Talos considers to have a poor reputation, used by the network engine for detection or blocking. It is flushed every 24 hours.
- **Endpoint IOC scanner** (Windows). You import indicators written in OpenIOC-based files (name, size, hash, process, service, registry entry) and scan one device or a whole policy. A **flash** scan covers less than a **full** scan, so an indicator can be missed by the first and found by the second.
- **Cloud indications of compromise.** Built from several events on one host. Cisco describes them as a notification to investigate, not a conclusion.
- **Low prevalence.** Lists files executed on few machines: targeted files that no feed knows.
- **Talos Threat Hunting**, with the Premier subscription: analysts look for threats that automatic controls missed, and report incidents in the console.

A hash list finds what somebody already described; cloud indications and low prevalence can reveal something that has no indicator yet.

> **Exam tip.** "The file was clean on Monday, and on Thursday it disappeared from the PC with an alert" is retrospective quarantine by Secure Endpoint.

<!-- section: network-analytics-intelligence | objectives: 3.11.1 -->
## Threat intelligence in Cisco Secure Network Analytics

Secure Network Analytics builds a baseline of normal behavior, then reports deviations. Intelligence is its second input: the **Threat Feed**, powered by Talos and licensed for each Flow Collector, compares local flows with known command-and-control servers and campaigns.

Security events add **index points** to alarm categories; a category that passes its limit raises a host alarm.

| Category | Meaning |
| --- | --- |
| Recon | Unauthorized scans over TCP or UDP |
| Command and Control | Bot-infected hosts trying to contact a control server |
| Exploitation | Hosts that try to compromise each other: worm propagation, password guessing |
| Data Hoarding | A host downloads an unusual amount of data from other hosts |
| Exfiltration | An abnormal amount of data is transferred out |
| Concern Index and Target Index | The same events, counted for the **source** (concern) or for the **victim** (target) |

Compare two events. **Bot Infected Host - Successful C&C Activity** means that the host exchanged traffic with a **known** control server: an intelligence match, worth 32,000 points by default. **Suspect Quiet Long Flow** means a long, two-way connection with little data: typical of a heartbeat, worth 4,000 points, but a harmless website can cause it too. Check the first too: if many hosts, or old traffic, show the same destination, Cisco notes that the server may be wrongly classified.

The Flow Collector keeps months of flows or more, so you can ask "who has talked to this address since September?", which a live block list cannot answer.

> **Exam trap.** A new feed entry protects from now on. To learn whether you were **already** compromised, search flow records, DNS logs and file trajectory.

<!-- section: key-points -->
## Key points

- Decide by vantage point: DNS, path, host, flow records, sandbox or correlation.
- Prevention needs a product in the path or on the host. Secure Network Analytics detects; another product contains.
- "No agent" removes Secure Endpoint; "connects by IP address" removes DNS protection.
- Umbrella Investigate: risk score, passive DNS, related domains, samples. Cisco Secure Access replaces Umbrella.
- Secure Firewall: Security Intelligence for addresses, URLs and domains; Threat Intelligence Director for STIX, TAXII and hashes, with no Block on complex indicators.
- Secure Endpoint: retrospective quarantine, IOC scans, Talos hunting. Secure Network Analytics: baseline, Threat Feed, long flow history.
