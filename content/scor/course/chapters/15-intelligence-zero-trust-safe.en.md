Three descriptive topics close the concepts domain. Topic 1.7 covers the life of threat intelligence: who writes it, how it is shared (STIX, TAXII, TLP) and how security controls consume it. Topic 1.8 asks you to describe zero trust architecture, which the exam reads through NIST SP 800-207 and Cisco's own model. Topic 1.9 asks for defense in depth, illustrated by Cisco SAFE. Questions are comparison and requirement-to-concept items: which STIX object, which TAXII service, which TLP label, which zero trust component, which SAFE secure domain.

<!-- section: intelligence-lifecycle | objectives: 1.7.1 -->
## Security intelligence: authoring, sharing and consumption

Security intelligence turns observations into information that a defender can act on.

| Stage | What happens | Examples |
| --- | --- | --- |
| Authoring | Analysts and research teams produce intelligence from telemetry, malware analysis and incident response: indicators (an IP address, a domain, a URL, a file hash), behaviors and attack patterns, threat actor and campaign descriptions | Cisco Talos, which feeds Cisco security products with "automated, continuously updated threat detection"; an internal SOC writing indicators after an incident |
| Sharing | Intelligence is packaged in a standard format, labeled with sharing restrictions, and exchanged between organizations or tools | STIX objects transported by TAXII, marked with a TLP label |
| Consumption | Controls and analysts ingest the intelligence and act on it: block, monitor, enrich, hunt | Secure Firewall Security Intelligence block lists, Threat Intelligence Director, SIEM correlation, XDR investigations |

Indicators age quickly: an IP address used by an attacker today may belong to a legitimate service next month. Feeds therefore refresh on an interval, and good consumers expire indicators that stop appearing in updates (Threat Intelligence Director has a time-to-live setting for exactly this).

> **Exam trap.** An indicator of compromise is a piece of evidence (a hash, an address, a domain). A tactic or technique describes behavior. Blocking an IP address consumes an indicator; it does not describe the attacker's technique, and it fails when the attacker changes infrastructure.

<!-- section: stix-taxii-tlp | objectives: 1.7.1 -->
## STIX, TAXII and the Traffic Light Protocol

**STIX** (Structured Threat Information Expression), maintained by OASIS, is "a language and serialization format used to exchange cyber threat intelligence". STIX 2.1 objects are JSON.

| STIX 2.1 category | Members |
| --- | --- |
| STIX Domain Objects (18) | Attack Pattern, Campaign, Course of Action, Grouping, Identity, Indicator, Infrastructure, Intrusion Set, Location, Malware, Malware Analysis, Note, Observed Data, Opinion, Report, Threat Actor, Tool, Vulnerability |
| STIX Relationship Objects (2) | Relationship (links two objects), Sighting (something in CTI was seen) |
| STIX Cyber-observable Objects | Files, network addresses, domains, URLs and other observed entities, used by Observed Data |

An **Indicator** "contains a pattern that can be used to detect suspicious or malicious cyber activity". A STIX 2.1 indicator for a malicious URL, with the fields of the OASIS example:

```json
{
  "type": "indicator",
  "spec_version": "2.1",
  "id": "indicator--8e2e2d2b-17d4-4cbf-938f-98ee46b3cd3f",
  "created": "2026-12-01T09:15:00.000Z",
  "modified": "2026-12-01T09:15:00.000Z",
  "name": "Malicious download URL",
  "description": "URL serving a loader seen in a phishing campaign",
  "indicator_types": ["malicious-activity"],
  "pattern": "[url:value = 'http://198.51.100.23/4712/']",
  "pattern_type": "stix",
  "valid_from": "2026-12-01T09:15:00Z"
}
```

**TAXII** (Trusted Automated Exchange of Intelligence Information) is "an application protocol for exchanging CTI over HTTPS", with a RESTful API.

| TAXII 2.1 element | Meaning |
| --- | --- |
| Collection | "An interface to a logical repository of CTI objects provided by a TAXII Server": **request-response**, a client asks and the server answers |
| Channel | Lets producers push data to many consumers: **publish-subscribe** (not yet specified in 2.1) |
| API Root | A logical grouping of Collections and Channels; one server can host several |
| Discovery | DNS SRV records or a Discovery Endpoint |

The **Traffic Light Protocol** (FIRST, TLP 2.0 since August 2022) tells recipients how far they may pass the information on.

| Label | Who may receive it |
| --- | --- |
| TLP:RED | Individual recipients only, no further disclosure |
| TLP:AMBER+STRICT | The recipient's organization only |
| TLP:AMBER | The recipient's organization and its clients, on a need-to-know basis |
| TLP:GREEN | The recipient's community, not through publicly accessible channels |
| TLP:CLEAR | Anyone, no limit on disclosure |

> **Exam trap.** STIX is the format, TAXII is the transport. "Which standard describes a threat actor and its relationship to a malware family?" is STIX; "which protocol lets a firewall poll a server for new indicators over HTTPS?" is TAXII.

<!-- section: consuming-intelligence | objectives: 1.7.1 -->
## Consuming intelligence on Cisco Secure Firewall

**Security Intelligence** "uses reputation intelligence to quickly block connections to or from IP addresses, URLs, and domain names". It is "the first phase of access control, before the system performs more resource-intensive evaluation"; prefilter runs before it, and fastpathed traffic skips it.

| Source | Content |
| --- | --- |
| Cisco-provided feeds | Regularly updated Talos intelligence, organized in categories such as Attackers, Bots, CnC, Malware, Phishing, Spam, Tor_exit_node |
| Third-party feeds | Reputation feeds downloaded by the management center on a schedule |
| Custom lists and feeds | Your own IP addresses, URLs and domains (a list is static, a feed refreshes over HTTP or HTTPS) |
| Global Block and Do Not Block lists | Entries added from events |

A **Do Not Block** entry is only an exemption from the block list: the traffic still goes through access control rules and intrusion policies. **Monitor-only** logs what would have been blocked without blocking it. Domain-based Security Intelligence needs a DNS policy.

**Threat Intelligence Director (TID)** ingests external intelligence from a TAXII feed, a URL download or a file upload, publishes observables to managed devices, and creates incidents from their observations. It accepts STIX 1.0 to 1.2 and flat files (one observable per line: SHA-256, domain, URL, IPv4, IPv6). A **simple indicator** has one observable; a **complex indicator** joins several with AND/OR. Because devices act on single observables, **Block** is not offered at the source level for STIX/TAXII sources (Monitor is), and a complex indicator stays "partially realized" until its whole pattern has been matched.

> **Exam tip.** Reputation blocking is cheap and early; it is not a substitute for intrusion prevention or malware inspection, which examine content. A Security Intelligence block also cannot stop traffic that a prefilter rule fastpaths.

<!-- section: zero-trust-nist | objectives: 1.8.1 -->
## Zero trust architecture: NIST SP 800-207

Zero trust removes **implicit trust based on network location**. NIST SP 800-207 states the goal as preventing unauthorized access to resources while "making the access control enforcement as granular as possible", by focusing on authentication, authorization and "shrinking implicit trust zones". A zero trust architecture (ZTA) is the enterprise plan that applies these principles.

The seven tenets, in short:

1. All data sources and computing services are resources (including personally owned devices that access enterprise resources).
2. All communication is secured regardless of network location: being on the enterprise network grants no trust.
3. Access to each resource is granted per session, with least privilege; access to one resource does not grant access to another.
4. Access is decided by **dynamic policy**: client identity, application, the requesting asset's state, plus behavioral and environmental attributes.
5. The enterprise monitors the integrity and security posture of all owned and associated assets; no asset is inherently trusted.
6. Authentication and authorization are dynamic and strictly enforced before access, with continual monitoring and possible reauthentication (MFA for some or all resources).
7. The enterprise collects as much information as possible about assets, network and communications, and uses it to improve policy.

| Logical component | Role |
| --- | --- |
| Policy engine (PE) | Makes the decision to grant, deny or revoke access, using policy and external inputs as a **trust algorithm** |
| Policy administrator (PA) | Executes the decision: establishes or shuts down the communication path by commanding the PEPs; may generate session credentials |
| Policy enforcement point (PEP) | Enables, monitors and terminates connections between subject and resource; can be split into a client agent and a resource-side gateway |

The PE and PA together form the **policy decision point (PDP)**; they talk to PEPs on a separate control plane. Inputs to the PE include the continuous diagnostics and mitigation (CDM) system, industry compliance, threat intelligence feeds, network and system activity logs, data access policies, the enterprise PKI, the ID management system and the SIEM. NIST describes three approaches, which a full solution combines: **enhanced identity governance**, **logical micro-segmentation**, and **network-based segmentation** (network infrastructure and software-defined perimeters).

> **Exam trap.** Zero trust is not a product and does not mean "no VPN" or "no firewall". A user on the campus LAN is evaluated exactly like a remote user: location is only one attribute among many. The component that decides is the PE; the one that sits in the traffic path and enforces is the PEP.

<!-- section: zero-trust-cisco | objectives: 1.8.1 -->
## Zero trust in Cisco's model

Cisco's zero trust white paper sums up the principle as "Never Trust AND Always Verify", applied to every connection, session and access request, with least privilege and continuous verification of users and devices rather than only at login. It groups trusted access into three areas:

| Area | Requirement | Examples of Cisco building blocks |
| --- | --- | --- |
| Workforce | Users and devices are authenticated and authorized, and their access continuously monitored | Cisco Duo (MFA, device trust), Cisco Secure Access (zero trust access to private applications) |
| Workplace | Access controlled across the whole workplace, including cloud and edge | Cisco ISE (network access control, segmentation with SGTs) |
| Workloads | Granular access control across application stacks: containers, hypervisors, microservices, data centers | Cisco Secure Workload (micro-segmentation) |

Cisco's suggested path follows the same logic as NIST: identify devices, sensitive data and workloads; map how sensitive data flows; design a least-privilege segmentation policy; implement policies and posture; continuously monitor with security analytics.

| Requirement | Zero trust answer |
| --- | --- |
| A contractor's laptop must reach one internal application, never the network | Per-application access (ZTNA), not a full network tunnel |
| Access must be cut when the device fails posture mid-session | Continuous evaluation, then the PA tells the PEP to terminate the session |
| Lateral movement between servers in the same VLAN must stop | Micro-segmentation of workloads |
| Stolen passwords must not be enough | MFA plus device trust in the policy decision |

<!-- section: defense-in-depth-safe | objectives: 1.9.1 -->
## Defense in depth and Cisco SAFE

NIST defines defense in depth as an "information security strategy integrating people, technology, and operations capabilities to establish variable barriers across multiple layers and missions of the organization"; another NIST definition adds the intent: layering heterogeneous technologies "to ensure that attacks missed by one technology are caught by another". A phishing email that passes the email filter should still meet DNS-layer blocking, endpoint protection, MFA, segmentation and monitoring.

**Cisco SAFE** (Secure Architecture for Everyone) is "a security model and method used to secure business". Its **key** organizes security in two dimensions:

| Dimension | Content |
| --- | --- |
| Places in the Network (PINs), the infrastructure | Branch, Campus, Data Center, Edge, Cloud, WAN |
| Secure Domains, the operations | Management, Security Intelligence, Compliance, Segmentation, Threat Defense, Secure Services |

| Secure Domain | Scope |
| --- | --- |
| Management | Centralized control of devices for consistent policy, change management and patching |
| Security Intelligence | Global detection and aggregation of emerging malware and threats, so policy is enforced dynamically |
| Compliance | Internal and external policies; one solution can satisfy several controls |
| Segmentation | Boundaries for data and users, from VLANs and firewalls to automated, identity-aware policy |
| Threat Defense | Visibility into evasive threats with telemetry, reputation and context |
| Secure Services | Access control, VPNs, encryption, protection of applications, collaboration and wireless |

SAFE is applied in three phases: **capability** (define business flows and match security capabilities to their threats, risks and policies), **architecture** (arrange capabilities into a logical architecture), and **design** (products, configuration, services and cost).

> **Exam trap.** In SAFE, "Security Intelligence" and "Segmentation" are **secure domains** (operational functions), while "Edge" and "Data Center" are **places in the network**. A question listing six items to sort into two groups is testing exactly this split.

<!-- section: key-points -->
## Key points

- Intelligence lifecycle: authoring (Talos, SOC), sharing (STIX over TAXII, TLP labels), consumption (Security Intelligence, TID, SIEM, XDR); indicators expire.
- STIX 2.1: JSON, 18 domain objects, Relationship and Sighting; Indicator objects carry a pattern. TAXII 2.1: HTTPS, Collections (request-response), Channels (publish-subscribe), API Roots.
- TLP 2.0: RED, AMBER+STRICT, AMBER, GREEN, CLEAR.
- Security Intelligence is the first phase of access control (after prefilter); Do Not Block only exempts from the block list; TID accepts STIX 1.x and flat files, Block not available at source level for STIX/TAXII.
- NIST SP 800-207: no implicit trust from location, per-session least privilege, dynamic policy; PE decides, PA executes, PEP enforces; PE plus PA is the PDP.
- Cisco: "Never Trust AND Always Verify" across workforce, workplace and workloads.
- Defense in depth: layered, heterogeneous controls. SAFE: PINs (branch, campus, data center, edge, cloud, WAN) and secure domains (management, security intelligence, compliance, segmentation, threat defense, secure services); capability, architecture, design.
