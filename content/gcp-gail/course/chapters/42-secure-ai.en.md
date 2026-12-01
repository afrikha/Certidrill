Secure AI means protecting AI systems, their data and their users from malicious attacks and misuse, at every stage of the ML lifecycle. AI brings new attack types (prompt injection, data poisoning, model theft) on top of the usual ones. The exam checks that you can place a risk in the lifecycle, describe the purpose of Google's Secure AI Framework (SAIF) and match a need to a Google Cloud security tool.

<!-- section: lifecycle-security | objectives: 4.2.1 -->
## Security throughout the ML lifecycle

| Stage | Main risks | Protections |
| --- | --- | --- |
| **Data ingestion and preparation** | **Data poisoning** (corrupted training or tuning data that degrades the model or plants a backdoor); training on data you are not allowed to use; exposure of sensitive data | Trusted, verified data sources; access control on datasets; discover and de-identify sensitive data (Sensitive Data Protection); encryption; data lineage |
| **Model training and tuning** | **Model source tampering** (altered code, dependencies or weights through the supply chain); excessive handling of user data | Secure, controlled pipelines; vetted models and libraries (for example from Model Garden); least-privilege access to training resources; versioning |
| **Model deployment** | Deployment tampering; **model exfiltration** (theft of the model or its weights); exposed endpoints | IAM on endpoints and models; network perimeters (VPC Service Controls); private connectivity; encryption |
| **Use (inference) and applications** | **Prompt injection** and jailbreaks; **sensitive data disclosure** in responses; insecure output passed to other systems; denial of service; agents taking **rogue actions** | Screen prompts and responses (Model Armor); safety filters; validate outputs; rate limits; least-privilege permissions for agents; human approval for sensitive actions |
| **Monitoring and management** | Undetected attacks, drift, misconfigurations | Logging and audit (Cloud Audit Logs), monitoring, threat detection, posture management (Security Command Center), patching |

**Prompt injection** deserves special attention: an attacker places instructions in the input, either **directly** (typed by the user) or **indirectly** (hidden in a web page, email or document that the model reads), to make the model ignore its rules, leak data or misuse its tools.

> **Exam trap.** **Data poisoning** attacks the model **before** it is deployed, through its training or tuning data. **Prompt injection** attacks the model **at inference time**, through its input. Match the attack to the lifecycle stage described in the scenario.

<!-- section: saif | objectives: 4.2.2 -->
## Google's Secure AI Framework (SAIF)

**SAIF** is Google's conceptual framework for securing AI systems. It gives organizations guidance to manage the risks of AI and ML models, including their security and privacy, so that models are protected when they are deployed. Its **six core elements**:

| Core element | Meaning in practice |
| --- | --- |
| **Expand strong security foundations to the AI ecosystem** | Reuse proven controls (secure-by-default infrastructure, access control, supply chain security) for AI systems |
| **Extend detection and response to bring AI into an organization's threat universe** | Monitor AI inputs and outputs, include AI in threat intelligence and incident response |
| **Automate defenses to keep pace with existing and new threats** | Use AI itself to detect and respond at the speed of AI-driven attacks |
| **Harmonize platform-level controls to ensure consistent security across the organization** | Apply the same controls across all AI platforms and tools, avoid fragmented protections |
| **Adapt controls to adjust mitigations and create faster feedback loops for AI deployment** | Test continuously (for example red teaming), learn from incidents, update protections |
| **Contextualize AI system risks in surrounding business processes** | Assess risk end to end, with the business use, data and people around the model |

The elements are not a fixed sequence. SAIF also publishes a **risk map** divided into four component areas (data, infrastructure, model, application), with a separate diagram for AI agents, and **15 risks**, such as data poisoning, unauthorized training data, model source tampering, model exfiltration, prompt injection, sensitive data disclosure, insecure model output and rogue actions, each with the controls that address it and whether the model creator or the model consumer is responsible. Google extends SAIF through industry collaboration in the **Coalition for Secure AI (CoSAI)**.

Benefits for an organization: a **common vocabulary** for AI risk shared by security, data and business teams; a **structured way to identify risks and controls**; alignment with an industry-backed approach rather than ad hoc protections.

> **Exam tip.** SAIF is a **framework** (principles, risks, controls), not a product you deploy. A question asking for a "framework to guide how the organization secures its AI systems" points to SAIF; a question asking for a "service that blocks prompt injection" points to a product such as Model Armor.

<!-- section: security-tools | objectives: 4.2.3 -->
## Google Cloud security tools and their purpose

| Tool | Purpose | Choose it when |
| --- | --- | --- |
| **Secure-by-design infrastructure** | Google designs its own hardware (including the **Titan** security chip as a hardware root of trust), data centers with multiple physical security layers, services that don't trust each other by default, data **encrypted at rest by default** and encrypted in transit; customers can manage their own keys with Cloud KMS | The question is about the foundation that protects every workload without extra configuration |
| **Identity and Access Management (IAM)** | Controls **who** (users, groups, service accounts, agents) can do **what** on **which** resource, through roles: basic, predefined and custom. Apply the **principle of least privilege**: grant the most limited predefined or custom role, and avoid basic roles in production | Restricting who can use a model, read a dataset or deploy an endpoint |
| **Security Command Center** | Google Cloud's security and risk management platform: finds misconfigurations, vulnerabilities and threats, prioritizes them and helps prove compliance. **AI Protection** inventories AI assets (models, data, endpoints, agents), flags risks such as over-privileged agents and shows Model Armor findings | A central view of the security posture of the Google Cloud environment, including AI workloads |
| **Model Armor** | Screens prompts and responses for prompt injection and jailbreak attempts, sensitive data, malicious URLs and harmful content; can block or only log; works whether AI is deployed on Google Cloud or on other clouds; bought standalone or as part of Security Command Center | Protecting a gen AI application at inference time |
| **Sensitive Data Protection** | Discovers, classifies and de-identifies sensitive data such as personally identifiable information | Preparing training or grounding data, or keeping personal data out of prompts and responses |
| **VPC Service Controls** | Creates a security perimeter around Google Cloud services to reduce the risk of data exfiltration | Keeping AI data and models inside a defined perimeter |
| **Workload monitoring tools**: Cloud Logging, Cloud Monitoring, Cloud Audit Logs | Collect logs and metrics, alert on anomalies, record who did what and when | Detecting unusual usage, investigating incidents, auditing access to models and data |

> **Exam trap.** IAM answers "**who can access** what". Security Command Center answers "**what is at risk** in my environment". Model Armor answers "**is this prompt or response** safe". Audit logs answer "**who did** what, and when". Pick the tool whose question matches the scenario.

<!-- section: key-points -->
## Key points

- Secure each lifecycle stage: data (poisoning, sensitive data), training (supply chain), deployment (exfiltration, tampering), use (prompt injection, data disclosure, rogue actions), monitoring.
- Prompt injection can be direct or indirect (hidden in content the model reads).
- SAIF: Google's conceptual framework with six core elements: foundations, detection and response, automated defenses, harmonized controls, adapted controls, business context. Risk map with 15 risks. CoSAI extends it.
- Secure-by-design infrastructure: Titan, encryption at rest by default and in transit, zero trust between services.
- IAM with least privilege; Security Command Center and AI Protection for posture and threats; Model Armor for prompts and responses; Sensitive Data Protection for personal data; logging, monitoring and audit logs.
