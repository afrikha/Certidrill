The security section starts with concepts that apply to any cloud. The exam describes an incident, a requirement or a control and asks which threat, principle or term it illustrates. Learn the terms by pairs, because the distractors are usually the neighboring term.

<!-- section: threats | objectives: 5.1.1 -->
## Cybersecurity threats and their business impact

| Threat | What it is | Business impact |
| --- | --- | --- |
| **DDoS** (distributed denial of service) | Floods a service with traffic from many sources until it stops answering | Lost sales, unavailable services, damaged reputation |
| **Ransomware** | Malware that encrypts or steals data and demands a ransom | Operations stopped, ransom and recovery costs, data leaks |
| **Cryptomining** | Attackers use stolen credentials or vulnerable resources to mine cryptocurrency | Unexpected cloud bills, a sign the environment is compromised |
| **Malware, viruses** | Malicious software; a virus attaches to files and spreads when they run | Data theft, damaged systems, a foothold for further attacks |
| **Phishing** | Fraudulent messages that trick people into revealing credentials or running malware | Account takeover, the most common entry point of attacks |
| **Misconfiguration** | A setting that exposes resources, such as a public storage bucket or an open firewall port | Data exposure; one of the most frequent causes of cloud breaches |
| **Unsecured third-party systems** | A supplier, library or partner system with weak security that connects to yours | Supply chain attacks through a trusted path |
| **Physical damage** | Fire, flood, power loss or theft affecting hardware | Downtime and data loss without redundancy and backups |
| **LLM attacks** | Prompt injection and jailbreaks that manipulate a model, sensitive data leaking in responses, poisoned training data | Harmful or false answers, data leaks, actions taken by a manipulated AI agent |

<!-- section: cloud-vs-onprem | objectives: 5.1.2 -->
## Cloud security versus on-premises security

On premises, the organization secures **everything**: buildings, hardware, network, operating systems, applications, data and identities, with its own staff and budget. In the cloud, security is a **shared responsibility**: the provider secures the infrastructure, and the customer secures what it puts on it.

| Layer | On premises | IaaS (Compute Engine) | PaaS or serverless (Cloud Run) | SaaS (Google Workspace) |
| --- | --- | --- | --- | --- |
| Physical data center, hardware, network | Customer | Google | Google | Google |
| Operating system and runtime | Customer | Customer | Google for the hosts and its own base images; the customer for a container image it builds itself | Google |
| Application | Customer | Customer | Customer | Google |
| Data, identities and access | Customer | Customer | Customer | Customer |

The customer always remains responsible for its **data** and for **who can access it**. Google goes further with **shared fate**: secure defaults, blueprints and guidance to help customers configure their part correctly. Cloud security also benefits from the provider's scale: specialist teams, automatic encryption, patching and threat monitoring that few organizations can afford alone.

> **Exam trap.** Moving to the cloud does not transfer all responsibility. A public bucket or an over-privileged account is the customer's misconfiguration, whatever the service model.

<!-- section: security-model | objectives: 5.1.3 -->
## Control, compliance, confidentiality, integrity and availability

| Principle | Meaning | Example of a control |
| --- | --- | --- |
| **Control** | The organization decides who accesses its data and resources, where they are stored and with which keys | IAM policies, customer-managed encryption keys, location restrictions |
| **Compliance** | Meeting laws, regulations and industry standards, and proving it | Audit reports, certifications, audit logs |
| **Confidentiality** | Only authorized people and systems can read the data | Encryption, least-privilege access |
| **Integrity** | Data is accurate and has not been altered without authorization | Checksums, digital signatures, change logs |
| **Availability** | Systems and data are accessible when needed | Redundancy across zones and regions, backups, DDoS protection |

Confidentiality, integrity and availability form the **CIA triad**. A ransomware attack hits availability (and often confidentiality); an unauthorized change to records hits integrity; a leaked file hits confidentiality.

<!-- section: security-terms | objectives: 5.1.4 -->
## Key security terms

| Term | Definition |
| --- | --- |
| **Data loss prevention (DLP)** | Technologies that discover, classify and protect sensitive data (card numbers, personal data) to stop it from leaking |
| **Privileged access** | Elevated permissions, such as administrator rights, that can change critical systems; it must be limited, monitored and ideally temporary |
| **Least privilege** | Give each user or service only the permissions it needs for its task, and nothing more |
| **Zero-trust architecture** | Never trust a request because of its network location; verify identity, device and context for every access |
| **Security by default** | Products ship with protections on, without the customer having to enable them, such as default encryption |
| **Security posture** | The overall security status of an environment: its configurations, vulnerabilities and controls, and its readiness to face threats |
| **Cyber resilience** | The ability to keep operating during an attack and recover quickly afterward |
| **Firewall** | Allows or denies network traffic according to rules (source, destination, port, protocol) |
| **Encryption** | Transforming readable data (plaintext) into unreadable data (ciphertext) with a key |
| **Decryption** | Turning ciphertext back into plaintext, possible only with the right key |

> **Exam trap.** Least privilege is about **how much** access is granted; zero trust is about **verifying every request** instead of trusting the network. A VPN that grants access to the whole internal network once connected is the opposite of zero trust.

<!-- section: encryption-states | objectives: 5.1.5 -->
## Encryption of data in its three states

| State | Data that is | Protection in Google Cloud |
| --- | --- | --- |
| **At rest** | Stored on disks, in databases, in buckets | Encrypted by default with AES-256, without any customer action; customers can also manage their own keys in Cloud KMS (customer-managed encryption keys) |
| **In transit** | Moving across a network | TLS between users and Google's front end; Google encrypts traffic inside its network by default. Traffic to VMs through external IP addresses leaves Google's network and is not encrypted automatically |
| **In use** | Being processed in memory | **Confidential Computing** keeps data encrypted in memory inside a hardware-based trusted execution environment |

Encryption makes stolen data useless without the key; protecting the three states covers the whole data lifecycle.

> **Exam tip.** "Protect data while it is being processed", "even from the cloud operator" or "joint analysis of sensitive data with a partner" points to data **in use** and Confidential Computing.

<!-- section: authn-authz-audit | objectives: 5.1.6 -->
## Authentication, authorization and auditing

| Concept | Question it answers | Examples |
| --- | --- | --- |
| **Authentication** | Who are you? | Password, **multi-factor authentication (MFA)**, **two-step verification (2SV)**, security keys |
| **Authorization** | What are you allowed to do? | **IAM**: a role (a set of permissions) granted to a principal (user, group, service account) on a resource |
| **Auditing** | Who did what, where and when? | Cloud Audit Logs record administrative actions and data access |

MFA requires two or more independent factors: something you know (password), something you have (phone, security key) or something you are (fingerprint). 2SV is Google's name for adding a second step after the password. Authentication always comes first: a system authorizes an identity it has already verified.

> **Exam trap.** MFA strengthens **authentication**; it does not limit what a user can do. Restricting permissions is **authorization** (IAM). Reviewing who changed a firewall rule is **auditing**.

<!-- section: secops-terms | objectives: 5.1.7 -->
## Security operations (SecOps) terms

| Term | Meaning |
| --- | --- |
| **Security operations (SecOps)** | The people, processes and tools that continuously monitor, detect, investigate and respond to threats |
| **Security posture** | The current security status of the environment; posture management finds and fixes misconfigurations and vulnerabilities before attackers use them |
| **Threat intelligence** | Knowledge about attackers, their tools, techniques and indicators of compromise, used to anticipate and prioritize threats |
| **Threat detection** | Identifying malicious activity in logs and telemetry |
| **Threat response** | Containing, eradicating and recovering from an incident, often with automated playbooks |
| **SIEM** | Security information and event management: collects and analyzes security telemetry to detect threats |
| **SOAR** | Security orchestration, automation and response: automates the response with playbooks and case management |

Posture is **proactive** (reduce risk before an attack); detection and response are **reactive** (act when an attack happens); threat intelligence feeds both.

<!-- section: key-points -->
## Key points

- Threats: DDoS (availability), ransomware (encrypts and extorts), cryptomining (hijacked resources), phishing (stolen credentials), misconfiguration (exposed resources), LLM attacks (prompt injection, data leaks).
- Shared responsibility: Google secures the infrastructure; the customer always owns its data and access. Shared fate: Google helps customers secure their part.
- CIA: confidentiality, integrity, availability; plus control and compliance.
- Least privilege limits permissions; zero trust verifies every request; security by default means protections are on out of the box.
- Encryption at rest (default AES-256), in transit (TLS), in use (Confidential Computing).
- Authentication: who you are (MFA, 2SV). Authorization: what you can do (IAM). Auditing: what happened (audit logs).
- SecOps: posture (proactive), threat intelligence, detection and response; SIEM detects, SOAR automates the response.
