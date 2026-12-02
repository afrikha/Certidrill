Google presents security as defense in depth: protections at every layer, from custom hardware to AI agents, plus products and threat intelligence that make Google part of the customer's security team. Most exam questions hinge on telling neighboring products apart: Security Command Center, Google Security Operations and Google Threat Intelligence; Cloud Armor, firewalls and Identity-Aware Proxy; Model Armor and AI Protection.

<!-- section: ai-stack | objectives: 5.2.1 -->
## Securing every layer of the AI stack

| Layer | How Google Cloud protects it |
| --- | --- |
| **Infrastructure** | Secure-by-design data centers and servers; Confidential Computing protects data in use, including on supported GPUs |
| **Data** | Default encryption, Sensitive Data Protection to discover and classify sensitive data, IAM |
| **Models** | Model Armor screens prompts and responses; access control on models |
| **Platform** | AI Protection in Security Command Center: AI asset inventory, posture, compliance frameworks |
| **Agents** | Least-privilege IAM permissions for agents, detection of over-privileged agents in AI Protection, Model Armor on agent traffic |

<!-- section: threat-intelligence | objectives: 5.2.2 -->
## Google Threat Intelligence

**Google Threat Intelligence** gives organizations visibility into the threat actors, malware, campaigns and vulnerabilities that target them, so they can act **before** an attack. Its analysis combines three unique sources:

| Source | Contribution |
| --- | --- |
| **Google's global visibility** | Google protects billions of users and sees millions of phishing attacks and malicious files |
| **Mandiant** | Frontline incident response investigations and human-curated intelligence from its analysts |
| **VirusTotal** | A crowdsourced threat database fed by a worldwide security community |

These feed a single verdict on whether an indicator (file, domain, IP address) is a threat. Gemini summarizes threat reports in natural language. Uses: alert prioritization, incident response, threat hunting, monitoring for leaked credentials and brand impersonation.

<!-- section: security-command-center | objectives: 5.2.3 -->
## Security Command Center

**Security Command Center (SCC)** is Google Cloud's security and risk management platform for the Google Cloud environment. It helps teams **discover, prioritize and remediate** risks:

- **Discover**: misconfigurations (public buckets, open ports, over-permissioned accounts), vulnerabilities, leaked credentials.
- **Detect threats**: malware, cryptominers, container runtime attacks.
- **Prioritize**: findings ranked by risk.
- **Remediate and prove compliance**: remediation guidance, postures with drift detection, frameworks such as CIS, NIST and PCI DSS.

SCC is offered in **Standard** and **Premium** tiers. Standard, at no additional charge, gives basic posture management; **Premium** adds threat detection, attack paths and advanced posture and compliance. The **Enterprise** tier is deprecated and shuts down on May 21, 2027.

> **Exam trap.** SCC looks at the **Google Cloud environment's posture** (configurations, vulnerabilities, threats to its resources). It is not the SIEM that ingests logs from every source of the company: that is Google Security Operations.

<!-- section: security-operations | objectives: 5.2.4 -->
## Google Security Operations

**Google Security Operations (Google SecOps)** is a unified, cloud-native security operations platform that combines **SIEM** and **SOAR**. It ingests telemetry from Google Cloud, other clouds, on-premises systems and security tools, normalizes it into a common data model and keeps months of data searchable.

Curated detections, alerts enriched with Google Threat Intelligence and automated playbooks shorten the time from alert to response.

| Need | Product |
| --- | --- |
| Find and fix misconfigurations and vulnerabilities in Google Cloud | Security Command Center |
| Collect logs from the whole company, detect, investigate and respond | Google Security Operations |
| Know which attackers target the industry and which indicators are malicious | Google Threat Intelligence |

<!-- section: secure-by-design | objectives: 5.2.5 -->
## Google's secure-by-design platform

Google builds security into its infrastructure in layers instead of adding it afterward:

- **Proprietary data centers** with multiple layers of physical security (biometrics, cameras, intrusion detection).
- **Purpose-built servers and networking equipment** designed by Google, with vetted component suppliers.
- **Custom security hardware**: the **Titan** security chip is a hardware root of trust; each server proves its identity and boot integrity, and machines that fail checks are removed.
- **Zero-trust services**: every service has a cryptographic identity and is authorized by policy; nothing is trusted because of its location.
- **Encryption by default** at rest and in transit inside Google's network. Traffic to VMs through external IP addresses leaves Google's network and is not encrypted automatically: the customer encrypts it (TLS, for example).
- **Google Front End**: terminates TLS and absorbs denial-of-service attacks before traffic reaches services.

Customers inherit protections that would be very costly to build alone.

<!-- section: ai-security-offerings | objectives: 5.2.6 -->
## AI-assisted and AI-focused security offerings

| Offering | What it does | Use case |
| --- | --- | --- |
| **Gemini in Google Security Operations** | AI assistance for analysts: natural-language search, case summaries, rule and playbook generation, triage agents | A small team that must investigate faster without learning query languages |
| **AI Protection** | In Security Command Center: inventory of AI assets, posture and compliance for AI workloads, detection of threats to AI systems; most of it requires the **Premium** tier (Standard keeps baseline findings and the Model Armor integration) | A company that wants to know which AI models and agents it runs and whether they are protected |
| **Model Armor** | Screens LLM prompts and responses for prompt injection, jailbreaks, sensitive data, malicious URLs and harmful content; inspects only or blocks; works for AI in Google Cloud or elsewhere | A customer chatbot that must not leak personal data or be manipulated |

> **Exam trap.** Gemini in Google SecOps uses AI **to help defenders**; Model Armor and AI Protection **protect AI systems**. Some AI Protection components are in Preview (for example Agent Platform Threat Detection): a Preview feature is never the expected answer.

<!-- section: other-security-offerings | objectives: 5.2.7 -->
## Other Google Cloud security offerings

| Offering | Function | Typical use |
| --- | --- | --- |
| **Cloud VPC** | Private, isolated network for Google Cloud resources | Segment applications; keep resources off the internet |
| **Cloud VPN** | Encrypted IPsec tunnel over the internet to the VPC | Quick, low-cost private connection from an office or data center |
| **Cloud Interconnect** | Dedicated or partner physical connection to Google's network | High bandwidth, private traffic that does not cross the public internet |
| **Firewalls** | Rules that allow or deny traffic to and from VMs | Allow only the ports an application needs |
| **Cloud Armor** | DDoS protection and web application firewall at Google's edge, in front of load balancers | Block attacks such as SQL injection and floods on a public website |
| **Cloud Logging** | Collects and stores logs, including audit logs | Investigate incidents, keep evidence for audits |
| **IAM** | Who can do what on which resource | Apply least privilege |
| **Sensitive Data Protection** | Discovers, classifies and de-identifies sensitive data (masking, tokenization) | Find card numbers in a data lake; mask personal data before analytics |
| **Confidential Computing** | Encrypts data in use in hardware-based trusted execution environments | Process regulated data, collaborate on sensitive data |
| **Certificate Manager** | Obtains, deploys and renews TLS certificates | HTTPS for many domains without manual renewals |
| **Identity-Aware Proxy (IAP)** | Grants access to applications and VMs by user identity and context, without a VPN | Zero-trust access to internal applications for employees |

> **Exam trap.** Cloud Armor filters **malicious web traffic** at the edge; firewall rules filter traffic **by IP address, port and protocol**; IAP decides **which users** may reach an application. Cloud VPN encrypts traffic over the internet; Cloud Interconnect is a private physical link.

<!-- section: customer-trust | objectives: 5.2.8 -->
## How Google Cloud earns customer trust

| Mechanism | What it gives the customer |
| --- | --- |
| **Transparency reports** | Google's Transparency Report publishes the government requests for enterprise cloud customer data that Google receives |
| **Access Transparency** | Logs of Google personnel's access to customer data, with the justification; **Access Approval** lets the customer approve or deny such access first |
| **Third-party audits** | Independent auditors certify Google Cloud against standards such as ISO/IEC 27001 and SOC 2 |
| **Compliance Reports Manager** | Self-service download of ISO/IEC certificates, SOC reports and self-assessments, at no additional cost |
| **Digital sovereignty** | Control over data, operations and software: Google Cloud Data Boundary (controls on the public cloud), Google Cloud Dedicated (operated by a local partner), Google Distributed Cloud air-gapped (disconnected from the internet) |
| **Data residency** | Choose the regions where data is stored and enforce that choice with policies |

> **Exam tip.** "Prove to auditors that the provider meets ISO 27001" is Compliance Reports Manager. "See when Google staff accessed our data" is Access Transparency. "Keep data in the EU" is data residency.

<!-- section: key-points -->
## Key points

- AI stack: Confidential Computing, Sensitive Data Protection, Model Armor, AI Protection, least privilege for agents.
- Google Threat Intelligence (Google, Mandiant, VirusTotal): who targets you. SCC: posture and threats in Google Cloud (Standard, Premium). Google SecOps: SIEM and SOAR over all telemetry.
- Secure by design: own data centers, custom servers, Titan chip, default encryption.
- Gemini in SecOps helps analysts; Model Armor screens prompts and responses; AI Protection secures AI workloads.
- Cloud Armor (web attacks, DDoS), firewalls (ports), IAP (user access), VPN (encrypted tunnel), Interconnect (private link).
- Trust: transparency reports, Access Transparency, audits, Compliance Reports Manager, sovereignty, data residency.
