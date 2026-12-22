Topics 4.4, 4.7 and 4.8 ask you to describe where firewall events go after the Management Center: Cisco XDR to investigate an incident across products, Cisco Security Analytics and Logging (SAL) to keep more events for longer, and Splunk to search them with the rest of the company's logs. Topic 4.8 adds AI-driven threat intelligence; no Cisco product has this name, so this chapter covers the documented functions that fit it, SnortML and the Encrypted Visibility Engine.

<!-- section: choose-destination | objectives: 4.4.1, 4.7.1, 4.8.1 -->
## Three destinations, three purposes

The Management Center stores events in a local database of limited size: when it is full, the oldest events are deleted.

| Requirement | Answer |
| --- | --- |
| Correlate firewall events with endpoint, e-mail and cloud detections, and respond from one console | **Cisco XDR** |
| Keep all connection events for months, still searchable from the firewall tools | **SAL** |
| Keep them on the company's premises | **SAL (On Premises)** |
| Keep them in the Cisco cloud, without storage to manage | **SAL (SaaS)** |
| Search firewall logs with those of servers and other vendors, in the SIEM the SOC already uses | **Splunk** |
| Open a web search about an address from an event | Contextual cross-launch in the Management Center |

They can be combined. Cisco XDR is not a log archive.

> **Exam trap.** "Cisco SecureX" is a retired product (ended on July 31, 2024), replaced by Cisco XDR.

<!-- section: xdr-events | objectives: 4.4.1 -->
## Sending firewall events to Cisco XDR

Cisco XDR is a cloud service with its own subscription. There are two ways to send it events:

| | Direct | Syslog |
| --- | --- | --- |
| Path | Threat Defense devices to the Cisco cloud (Security Services Exchange) | Devices to an on-premises virtual **Cisco Security Services Proxy**, then to the cloud |
| Events | Intrusion, file and malware, high-priority connection events | **Intrusion events only** |
| Internet access | Needed on the devices (outbound HTTPS) | Only on the proxy |
| Licensing with an on-premises Smart Software Manager | Not supported | Supported |
| Extra server | None | The proxy |

For direct sending, the Management Center is registered to the cloud through **Security Cloud Control** (or Smart Licensing), then **Send events to the cloud** and the event types are selected. Points to know:

- **The devices send their events themselves**: each one, including every member of a high availability pair or cluster, needs internet access. The Management Center needs outbound HTTPS too: it sends the retrospective malware events, and the impact flag and packets of intrusion events.
- You choose a **regional cloud**. Data cannot be merged between regions: all devices that must be analysed together use the same region.
- Even if you send all connection events, XDR uses only the **security-related connection events** (Security Intelligence and similar).
- Disable syslog for the same events, otherwise they arrive twice.
- If the Management Center is registered with a Security Cloud Control account, that account needs a **SAL licence** to forward events to XDR.

**Security Services Exchange** is the relay: it receives the events, consolidates duplicates, and promotes the significant ones to XDR. **Automatic promotion** is configured there. Events from **custom Security Intelligence objects** and from **Threat Intelligence Director** are promoted only if you create a rule for them.

> **Exam trap.** The events are visible in Security Services Exchange but no incident appears in XDR: the connection works, promotion is what is missing. Promotion makes events appear in the Incident Manager; their ingestion by XDR analytics and automatic correlation need SAL (next section). If nothing arrives at all, check the region, the devices' internet access and the selected event types.

<!-- section: xdr-investigation | objectives: 4.4.1 -->
## Investigating and responding with XDR

| Term | Meaning |
| --- | --- |
| Observable | A value to look up: IP address, domain, URL, file hash and others |
| Judgment | A disposition given to an observable for a set time |
| Disposition | Malicious, Suspicious, Common, Unknown or Clean |
| Verdict | The still valid judgment with the highest priority. Between equal priorities, the order is Clean, Malicious, Suspicious, Common, Unknown |
| Incident | Correlated detections, ranked by a priority score: risk of the detections and value of the assets |

**Incidents** group detections from several products about the same assets. With SAL, firewall events are ingested by XDR analytics and correlated automatically into incidents. Without SAL the integration is partial: it serves investigation and response.

**Investigate** starts from text or observables pasted by the analyst. XDR queries **every integrated product** and shows the assets concerned, a relations graph, a timeline and the disposition of each observable. The firewall's part of the answer: which internal hosts contacted this address, did an intrusion rule match, was this hash downloaded? A saved investigation is a snapshot of the results at that time.

**Respond.** Response follows four phases: Identification (confirm the incident), Containment (isolate, block), Eradication (re-image the host), Recovery (validate it, end the isolation). XDR acts through the products:

- Isolate a host: Secure Endpoint. Disable a user: Duo. Quarantine e-mails: Secure Email Threat Defense.
- Block an IP address, URL or domain at the firewall: the playbook adds the observable to an **XDR intelligence feed**, and the Management Center consumes this feed by its URL as a Security Intelligence feed. Prepare it before an incident: feed object, Block list of the access control policy, deployment. Later changes of the content need no deployment.
- Run a workflow: with XDR Automation enabled in the Management Center's cloud integration, workflows can act on it with a chosen user role (Access Admin by default).

> **Exam tip.** XDR never blocks traffic itself. For "block this address on all firewalls from the incident", look for a feed used by Security Intelligence, or an automation workflow.

<!-- section: sal | objectives: 4.7.1 -->
## Security Analytics and Logging

| | SAL (On Premises) | SAL (SaaS) |
| --- | --- | --- |
| Storage | Secure Network Analytics: Flow Collector, Data Store, Manager | Cisco cloud |
| Who sizes and maintains it | You | Cisco; you buy a subscription |
| Sending | Devices send syslog to the Flow Collector (UDP 8514 by default) | **Direct** to the cloud, or syslog through a **Secure Event Connector** |
| Events | Connection, Security Intelligence, intrusion, file and malware, and data plane (Lina) syslog | Connection, Security Intelligence, intrusion, file and malware |
| Where events are read | **In the Management Center**, by remote query, or in the Manager by cross-launch | In **Security Cloud Control** (live and historical views), or Secure Cloud Analytics |
| Analytics | Secure Network Analytics | Secure Cloud Analytics, with the matching licence |

**On premises.** A wizard in the Management Center asks for the Manager and the Flow Collectors, creates a read-only account on the Manager and the cross-launch links. After that, analysts keep using the Management Center's event pages: the data source is chosen from the time range. An analyst who selects **Local** sees only the local events, without a warning, and the choice remains after signing out. From version 10.0, only a deployment **with a Data Store** can be configured; the former "Manager only" option remains only for existing integrations.

Once events are stored remotely, **stop storing low-priority connection events** on the Management Center: an option of the logging page does it, and setting **Maximum Connection Events** to 0 in the database settings has the same effect. The high-priority connection events (Security Intelligence, and those linked to intrusion, file and malware events) are still kept. Existing connection events are deleted at once and permanently: check first that the remote store has what you need.

The Management Center queries the Manager through its web proxy if it has one, and supports no proxy exclusion. If queries time out, make the exception on the proxy or by routing.

**SaaS.** Direct sending needs no extra server and suits branches, but uses resources of the firewall and internet access, and is not supported with an on-premises Smart Software Manager. Its region must be the one used for direct integration with XDR, because data cannot be merged between regions. The Secure Event Connector, a virtual machine on your network, suits high event rates and offloads the firewall. Cisco sells per-device management with event storage for a rolling 90 days, or a separate SAL subscription with a chosen volume and retention of 1, 2 or 3 years.

> **Exam trap.** On premises, the devices send the events to the Flow Collector; the Management Center does not relay them. Each firewall must be able to reach the Flow Collector, and uses the default one until you assign it to another.

<!-- section: splunk | objectives: 4.8.1 -->
## Splunk integration

**On the firewall side**

| Method | Sent by | Use |
| --- | --- | --- |
| **Splunk wizard** (new in 10.0) | Syslog from the devices or from the Management Center, chosen per event type | Recommended method in version 10; also for another SIEM that accepts syslog |
| **Syslog** set by hand (platform settings and access control logging) | Devices | Mainly before 10.0 |
| **eStreamer** | Management Center, which adds processing load | Client applications that request events with a certificate (port 8302); full event detail. Cisco has deprioritized its client |

The wizard steps: the server, protocol (UDP, TCP or TLS) and port; the event types and their source; the devices and interfaces; certificates if TLS is used; review. The Management Center sends its events as soon as the profile is saved, the devices only after a **deployment**. Details that make a difference:

- By default, connection, file and malware events come from the devices, and **intrusion events from the Management Center**, because events sent by the device have **no impact flag**. Retrospective malware, correlation, discovery and user activity events exist only on the Management Center.
- One profile cannot use both sources for the same event type. For connection events, **Security** sends only the high-priority ones and **All** sends all of them. Sending them from the Management Center can slow it down.
- TLS with certificate authentication works from the devices only through their **management interface**, not through data interfaces.
- Existing syslog settings are not migrated. If you leave them, or create two profiles for the same device, events are **duplicated**.
- In high availability, the profile is synchronized and only the active unit sends.

Security events sent by syslog are recognized by their message ID:

| ID | Event |
| --- | --- |
| 430001 | Intrusion |
| 430002 | Connection, logged at the beginning |
| 430003 | Connection, logged at the end |
| 430004 | File |
| 430005 | Malware |

**On the Splunk side**, use the **Cisco Security Cloud** app, which brings many Cisco products into Splunk with ready-made dashboards. The former Secure Firewall App for Splunk reached end of life on July 15, 2024. For Secure Firewall, the app has three input methods: eStreamer, syslog and API; one input uses one of them. Its syslog input accepts UDP and TCP but **not TLS**: for encryption, place a syslog server that ends TLS on the Splunk side.

> **Exam trap.** An access control rule logged at the beginning **and** at the end produces two syslog messages (430002 and 430003) for one connection. Byte counts, duration and the final application are known only at the end: for Splunk volume and quality, log at the end.

<!-- section: ai-threat-intelligence | objectives: 4.8.1 -->
## AI-driven detection: SnortML and the Encrypted Visibility Engine

Signatures describe known exploits: written tightly, they miss variants; written broadly, they produce false positives. Cisco Talos research and Cisco's machine learning models complete them in two places.

| | SnortML | Encrypted Visibility Engine (EVE) |
| --- | --- | --- |
| Question it answers | Does this HTTP request look like an exploit, even without a signature? | Which client process opened this encrypted session, and is it malicious? |
| Input | HTTP request parameters: SQL injection first, command injection from version 10.0 | The TLS or QUIC **Client Hello** and the destination |
| Method | Neural network trained on malicious and normal traffic, returns a probability | Fingerprint compared with a database built by machine learning |
| Decryption | Needed for HTTPS, since it reads the HTTP content | **Not needed** |
| Result | Intrusion event, rule **411:1**; can block | Process name, threat confidence, indication of compromise; can block |
| Updates | Lightweight security packages (LSP), the same as intrusion rules | Vulnerability database (VDB) |

- SnortML works **with** the signatures in Snort 3, not instead of them. It is an inspector of the network analysis policy plus one intrusion rule: both must be active. Because it costs performance, only the strictest base policies inspect traffic with it by default, and the list depends on the version: check yours. The body of a request, such as a form sent with POST, is examined only from version 10.1 and if `client_body_depth` is not 0.
- EVE needs Snort 3, an IPS licence and a Management Center. It does not see the content, so it does not replace decryption for file inspection.
- Both give probabilities, not proofs. Start by detecting, handle false positives (EVE exceptions, rule action for SnortML), then block.

> **Exam tip.** "Detect a new variant of SQL injection for which no rule exists" is SnortML. "Identify malware in TLS sessions that you cannot decrypt" is EVE. "Block addresses known as malicious" is Security Intelligence.

<!-- section: key-points -->
## Key points

- XDR correlates and responds, SAL stores, Splunk searches across vendors.
- XDR direct sending: devices to Security Services Exchange, same region for all, promotion rules for custom Security Intelligence and TID events. The syslog proxy carries intrusion events only.
- SAL on premises: devices to Flow Collector and Data Store, remote query from the Management Center. SAL SaaS: direct or Secure Event Connector, read in Security Cloud Control.
- With remote storage, stop keeping low-priority connection events locally, after checking the remote copy.
- Splunk: wizard from version 10.0, message IDs 430001 to 430005, impact flag only in intrusion events from the Management Center, Cisco Security Cloud app in Splunk.
- SnortML: neural network for HTTP exploits, rule 411:1. EVE: Client Hello fingerprints, no decryption.
