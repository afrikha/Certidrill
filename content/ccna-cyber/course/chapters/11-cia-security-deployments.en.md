Every security control, alert and incident is about protecting one or more of three properties: confidentiality, integrity and availability. This chapter defines the CIA triad the way exam questions use it, then compares the ways security is deployed: on the network, on the endpoint or in the application; with or without an agent; with legacy antivirus or modern antimalware; through log management, a SIEM and a SOAR; and in virtual, container and cloud environments, where the analyst's visibility changes.

<!-- section: cia-triad | objectives: 1.1.1 -->
## The CIA triad

The three properties are defined in US federal law (44 U.S.C. 3542), and NIST uses those definitions (FIPS 199, FIPS 200):

| Property | NIST definition (short) | Lost when | Typical controls |
| --- | --- | --- | --- |
| Confidentiality | Preserving authorized restrictions on information access and disclosure | Data is read or disclosed by someone not authorized: exfiltration, sniffing clear-text traffic, a stolen laptop, a misconfigured public bucket | Encryption at rest and in transit, access control, data loss prevention (DLP), classification |
| Integrity | Guarding against improper modification or destruction of information, including non-repudiation and authenticity | Data or systems are changed without authorization: tampered logs, defaced website, altered transaction, malware replacing a system file, man-in-the-middle modifying traffic | Hashes, digital signatures, file integrity monitoring, change control, access control |
| Availability | Ensuring timely and reliable access to and use of information | Users can't reach the data or service: denial of service (DoS, DDoS), ransomware encrypting files, deleted backups, hardware failure | Redundancy, backups, DDoS protection, capacity planning, patching |

To answer a CIA question, ask what the attacker **achieved**, not which technique was used:

| Situation in the stem | Property affected |
| --- | --- |
| An attacker captures clear-text FTP credentials on the network | Confidentiality |
| A web server's home page is replaced with a protest message | Integrity |
| A SYN flood makes the online shop unreachable | Availability |
| An insider changes salary amounts in the HR database | Integrity |
| A database dump of customer records is posted on a forum | Confidentiality |
| An attacker deletes the audit log to hide his actions | Integrity (of the logs), and it hinders accountability |

> **Exam trap.** Ransomware is the classic case with several answers. Encrypting the files denies access to them: **availability**. If the gang also steals the data before encrypting and threatens to publish it (double extortion), **confidentiality** is lost too. Read which consequence the stem describes.

Integrity also covers **authenticity** (the data comes from who it claims) and **non-repudiation** (the sender cannot deny sending it). A digital signature provides both; a hash alone detects modification but proves nothing about the author.

<!-- section: deployment-layers | objectives: 1.2.1 -->
## Network, endpoint and application security systems

Security is deployed at three layers. Each sees a different part of an attack, which is why defense in depth combines them.

| Layer | Systems | What they see and do | Blind spots |
| --- | --- | --- | --- |
| Network | Stateful and next-generation firewalls, intrusion prevention and detection systems (IPS/IDS, for example Snort), VPN gateways, web and email security gateways, network access control (NAC), NetFlow analysis | Traffic between hosts and zones: addresses, ports, protocols, and payload when it isn't encrypted. Block or alert at chokepoints | Encrypted payloads, traffic that never crosses the sensor (two hosts on the same switch or virtual switch), what happens inside the host |
| Endpoint | Antimalware, endpoint detection and response (EDR), host-based firewall, host-based IDS (HIDS), application allow lists, disk encryption | Processes, files, registry, memory, users and connections of one host, before encryption and after decryption | Unmanaged devices (IoT, guests, BYOD without an agent), network-wide patterns |
| Application | Web application firewall (WAF), secure coding and input validation, authentication and authorization in the application, application logs, API gateways | Requests and their meaning for the application: parameters, sessions, business logic | Attacks on the operating system or network underneath |

> **Exam tip.** Match the attack to the layer that sees it. SQL injection in an HTTPS form is invisible to a network IDS without decryption, but visible to a WAF that terminates TLS and in the application logs. A malicious macro that starts PowerShell is seen by the endpoint, not by the firewall.

<!-- section: agent-agentless | objectives: 1.2.2 -->
## Agent-based and agentless protections

| | Agent-based | Agentless |
| --- | --- | --- |
| How it works | Software installed on each protected host, reporting to a management console | Data collected without installing anything: from the network (span, tap, NetFlow), by remote scanning with credentials, or through the APIs of a hypervisor or cloud provider |
| Examples | Antimalware and EDR, HIDS, host firewall, NAC posture agent | Network IDS/IPS, NetFlow analysis, vulnerability scanning over the network, cloud API-based posture checks |
| Strengths | Deep visibility (processes, files, memory, user actions); works off-network (a laptop at home); can block locally | Nothing to deploy or maintain on hosts; covers devices that can't run an agent (printers, IoT, appliances, guests); no performance cost on the host |
| Weaknesses | Must be deployed, updated and kept running on every host; operating system support; an attacker with admin rights may stop it | Sees only what crosses the sensor or what the API exposes; no view of process activity; encrypted traffic limits analysis |

> **Exam trap.** "Unmanaged IoT devices" or "devices where the company cannot install software" points to **agentless**. "Visibility into which process opened the connection" points to **agent-based**.

<!-- section: antivirus-antimalware | objectives: 1.2.3 -->
## Legacy antivirus and antimalware

| | Legacy antivirus | Modern antimalware (next-generation, often with EDR) |
| --- | --- | --- |
| Detection | Signatures: hashes and byte patterns of known malware | Signatures plus behaviour analysis, machine learning models, reputation lookups in the cloud, sandbox detonation of unknown files |
| When | Scans files on access and on a schedule; point-in-time verdict | Continuous: records file, process and network activity; can re-evaluate a file later (retrospective detection) when new intelligence arrives |
| Updates | Local signature database updated periodically | Cloud lookups in real time plus local engines |
| Catches | Known, unchanged malware | Also new variants, polymorphic malware, fileless attacks that live in memory or in scripts, abuse of legitimate tools |
| Response | Quarantine or delete the file | Also isolate the host, kill the process tree, show the timeline of how the file arrived and what it did |

Legacy antivirus fails against a **zero-day** sample (no signature yet), against malware that changes its hash at every copy, and against attacks that don't write a malicious file at all (a PowerShell command run from memory). Antimalware with behavioural detection and continuous recording narrows these gaps; signature detection remains useful because it is fast and precise for known threats.

> **Exam trap.** A file that was "clean" when it arrived and is flagged three days later is not a failure of the product: that is retrospective detection, a capability of modern antimalware that legacy point-in-time scanning lacks.

<!-- section: siem-soar-logs | objectives: 1.2.4 -->
## SIEM, SOAR and log management

The three are layers of the same pipeline, each adding a capability to the one before:

| | Log management | SIEM | SOAR |
| --- | --- | --- | --- |
| Purpose | Collect, store and search logs | Turn logs and events into security alerts | Act on alerts consistently and fast |
| Core functions | Collection (syslog, agents, APIs), centralized storage, retention, search, access control on logs | Aggregation, **normalization** (common field names and formats), **correlation** of events from many sources, alerting, dashboards, compliance reports, long-term retention for forensics | **Orchestration** (connects tools through their APIs), **automation** (playbooks run without a human for repeatable steps), **response** (block, isolate, disable an account), case management |
| Question it answers | "What did this server log at 02:14?" | "Do these five events from three sources form an attack?" | "What do we do with this alert, every time, in seconds?" |

Correlation example: five failed VPN logins for one user, followed by a successful login from another country and a large download from the file server, are three normal-looking events in three logs. A SIEM rule that correlates them on the user name raises one alert. A SOAR playbook can then enrich the alert (geolocation, threat intelligence on the source address), disable the account and open a ticket, leaving the decision points to the analyst.

> **Exam trap.** A SIEM *can* trigger simple automated responses, and Cisco's own description says it can be integrated with SOAR "to automate workflows and playbooks". When the stem stresses **playbooks, orchestration across tools or reducing manual triage**, the answer is SOAR; when it stresses **collecting, normalizing and correlating** events, it is SIEM.

Log management is also a compliance requirement: logs must be retained for a defined period, protected against modification (integrity), and their time stamps synchronized (NTP), or correlation across sources becomes unreliable.

<!-- section: virtual-containers | objectives: 1.2.5 -->
## Container and virtual environments

| | Virtual machines | Containers |
| --- | --- | --- |
| Isolation | A hypervisor gives each VM virtual hardware and its own guest operating system | Operating-system virtualization: containers share the host's kernel, isolated by kernel features (namespaces, control groups) |
| Size and life | Gigabytes, long-lived, patched like servers | Megabytes, start in seconds, often short-lived and replaced rather than patched |
| Boundary to protect | The hypervisor: a **VM escape** lets code in a guest reach the host or other guests | The shared kernel and the container runtime: a **container escape** reaches the host and every other container on it |
| Built from | An installed operating system or a template | An **image** pulled from a **registry**, often run by an **orchestrator** (Kubernetes) |

NIST SP 800-190 (Application Container Security Guide) groups container risks by component: **images** (unpatched packages, configuration defects such as no non-root user to run as, embedded secrets such as passwords or keys, malware), **registries** (insecure connections, stale images, weak access control), **orchestrators** (unrestricted administrative access, mixing workloads of different sensitivity on the same hosts), **containers** themselves (runtime vulnerabilities, unrestricted network access, insecure runtime configurations such as privileged mode) and the **host operating system** (a large attack surface, shared kernel). Countermeasures follow: scan images in the build pipeline, sign them and pull only from trusted registries, run containers with least privilege, and use a minimal container-specific host OS.

What changes for the analyst:

- **East-west traffic** between two VMs or containers on the same host goes through a virtual switch and never reaches the physical network sensor. Visibility needs virtual taps, host-based sensors or flow logs from the virtual network.
- **Ephemeral workloads**: a container that is deleted takes its local logs and file system with it. Logs must be shipped to a central collector while the container runs, and the image identifier recorded to know what was running.
- **Addresses are reused** quickly: an IP address in an alert may belong to a different container an hour later. Correlate with the orchestrator's records (pod, image, node, time).

> **Exam trap.** Containers are not "lightweight VMs" for security purposes: they don't have their own kernel. A kernel vulnerability on the host affects every container on it, whereas a guest kernel vulnerability in a VM affects only that VM.

<!-- section: cloud-deployments | objectives: 1.2.6 -->
## Cloud security deployments

NIST SP 800-145 defines three service models (IaaS, PaaS, SaaS) and four deployment models (public, private, community, hybrid). Security in the cloud follows the **shared responsibility model**: the provider secures the cloud itself, the customer secures what he puts and configures in it, and the split moves with the service model.

| Layer | On premises | IaaS | PaaS | SaaS |
| --- | --- | --- | --- | --- |
| Data, identities and access | Customer | Customer | Customer | Customer |
| Application | Customer | Customer | Customer | Provider |
| Operating system, runtime | Customer | Customer | Provider | Provider |
| Virtualization, servers, network, facilities | Customer | Provider | Provider | Provider |

Cloud security deployments that appear in questions:

| Need | Deployment |
| --- | --- |
| Filter traffic to cloud workloads | Provider-native security groups and network ACLs, virtual next-generation firewalls in the virtual network |
| Find misconfigurations (a storage bucket open to the internet, logging disabled) | Cloud security posture management (CSPM), using the provider's APIs (agentless) |
| Protect the workloads themselves (VMs, containers, serverless) | Cloud workload protection (CWPP): agents or agentless scanning of workloads |
| Control and see the use of SaaS applications by employees, including unsanctioned ones (shadow IT) | Cloud access security broker (CASB) |
| Secure users wherever they are, with security delivered from the cloud | Cloud-delivered web gateway, DNS-layer security and zero trust network access, combined with networking in SASE |
| Know who did what in the cloud account | The provider's audit logs of API and console activity, sent to the SIEM |

> **Exam trap.** A data breach caused by a storage bucket left public is the **customer's** responsibility in every service model: configuration of access to your data is never the provider's job. In SaaS, the customer still manages user accounts, MFA and the data stored.

<!-- section: key-points -->
## Key points

- Confidentiality = unauthorized disclosure; integrity = unauthorized change (including authenticity and non-repudiation); availability = loss of access. Classify by the result, not the technique.
- Network controls see traffic between hosts, endpoint controls see what happens inside a host, application controls see what a request means to the application.
- Agent-based: deep host visibility, must be installed everywhere. Agentless: covers unmanaged devices, sees only network or API data.
- Legacy antivirus = signatures, point in time. Modern antimalware adds behaviour, machine learning, sandboxing, cloud reputation and retrospective detection.
- Log management stores and searches; SIEM normalizes and correlates into alerts; SOAR orchestrates and automates the response with playbooks.
- VMs isolate through a hypervisor and a guest OS each; containers share the host kernel. Ephemeral workloads and east-west traffic reduce visibility.
- Shared responsibility: data, identities and access stay with the customer in IaaS, PaaS and SaaS.
