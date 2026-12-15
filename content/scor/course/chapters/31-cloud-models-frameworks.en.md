Cloud security questions on SCOR start from vocabulary: which service model a workload uses, which deployment model the organization chose, and therefore which security tasks remain with the customer. This chapter covers the three descriptive cloud topics: who is responsible for what in the shared responsibility model (3.1), which capabilities, deployment models, frameworks and policy management to choose (3.2), and which solution fits a public, private, hybrid or community cloud, a SaaS, PaaS or IaaS service, or a need for a Cloud Access Security Broker (3.3). The definitions come from NIST SP 800-145, which the exam topics name.

<!-- section: nist-definitions | objectives: 3.3.1 -->
## NIST SP 800-145: characteristics, service models and deployment models

NIST SP 800-145 defines cloud computing as a model for ubiquitous, convenient, on-demand network access to a shared pool of configurable computing resources that can be rapidly provisioned and released with minimal management effort or service provider interaction. It has five essential characteristics, three service models and four deployment models.

| Essential characteristic | Meaning |
| --- | --- |
| On-demand self-service | The consumer provisions capabilities alone, without human interaction with the provider |
| Broad network access | Capabilities reached over the network by standard mechanisms from heterogeneous clients |
| Resource pooling | Multi-tenant pools assigned dynamically; location independence (the customer may only choose a country, state or datacenter) |
| Rapid elasticity | Capabilities scale out and in rapidly, sometimes automatically |
| Measured service | Usage is metered, monitored, controlled and reported |

The service models differ by what the consumer controls:

| Service model | The consumer controls | The consumer does not control |
| --- | --- | --- |
| SaaS | At most limited user-specific application configuration settings | Network, servers, operating systems, storage, even individual application capabilities |
| PaaS | The deployed applications and possibly configuration settings of the hosting environment | Network, servers, operating systems, storage |
| IaaS | Operating systems, storage, deployed applications; possibly limited control of select networking components (host firewalls) | The underlying cloud infrastructure |

| Deployment model | Definition |
| --- | --- |
| Private cloud | Exclusive use by a single organization (possibly several business units); owned and operated by it, a third party or both; on or off premises |
| Community cloud | Exclusive use by a community of organizations with shared concerns (mission, security requirements, policy, compliance); on or off premises |
| Public cloud | Open use by the general public; exists on the premises of the cloud provider |
| Hybrid cloud | Two or more distinct clouds (private, community or public) that remain unique entities but are bound by technology enabling data and application portability, such as cloud bursting |

> **Exam trap.** "Private" is about exclusive use, not location: a private cloud can be hosted off premises by a third party. A group of hospitals sharing a cloud built for their common compliance needs is a **community** cloud, not a hybrid one; hybrid means two or more distinct clouds bound together.

<!-- section: shared-responsibility | objectives: 3.1.1 -->
## The cloud shared responsibility model

Moving to the cloud transfers part of the security work to the provider; how much depends on the service model. Cisco sums it up as: the provider secures the cloud, and the customer secures what runs in it, being responsible only for the layers above the provider's boundary. AWS uses the same split, **security of the cloud** (the provider protects the infrastructure that runs its services) and **security in the cloud** (the customer's responsibility, determined by the services the customer selects). Reading the NIST control definitions layer by layer gives this split:

| Layer | IaaS | PaaS | SaaS |
| --- | --- | --- | --- |
| Data, identities, access policy | Customer | Customer | Customer |
| Applications | Customer | Customer (the applications it deploys) | Provider (customer: at most limited user-specific settings) |
| Hosting environment settings | Customer | Customer, for the settings the service exposes | Provider |
| Operating system | Customer (guest OS) | Provider | Provider |
| Network | Customer: segmentation, access controls, traffic policy, host firewalls; provider: its own network and hypervisor | Provider | Provider |
| Physical hosts, network and datacenter | Provider | Provider | Provider |

Providers publish their own matrices, and some mark cells such as network controls in PaaS as **shared**: read the matrix of the provider in question rather than assuming a universal one. What never moves to the provider, whatever the model: the **data** (classification, protection, encryption decisions, governance), the **identities**, and **access policy** (who may do what, multifactor authentication). Cisco notes that even in SaaS, where the provider handles most operational security, the customer remains responsible for identity, access policy and the data it puts into the application; the provider supplies identity tooling, the customer configures and enforces it. Some controls are **shared** in a different sense: AWS lists patch management (the provider patches its infrastructure, the customer patches its guest operating systems and applications), configuration management, and awareness and training (each party trains its own staff).

Reading a scenario:

| Situation | Who acts |
| --- | --- |
| Critical vulnerability in the guest OS of an IaaS virtual machine | Customer patches it |
| Same vulnerability in the OS under a PaaS web app | Provider |
| Public storage bucket exposing customer records | Customer: configuration and data are always theirs |
| Phished SaaS administrator without MFA | Customer: identities and access management |
| Hypervisor escape on the provider's hosts | Provider |

> **Exam trap.** SaaS does not move data protection to the provider. Even in SaaS, the customer still owns its data, its accounts and who can access what; breaches through misconfigured sharing or stolen credentials are the customer's side of the model.

<!-- section: capabilities-frameworks | objectives: 3.2.1 -->
## Security capabilities, frameworks and policy management

**Capabilities** to know by what they solve:

| Capability | What it does |
| --- | --- |
| CSPM (cloud security posture management) | Checks and improves the configuration of cloud resources against policies and benchmarks; finds misconfigurations |
| CWPP (cloud workload protection platform) | Protects workloads (virtual machines, containers, databases, serverless functions): hardening, vulnerability assessment, runtime threat detection |
| CNAPP (cloud-native application protection platform) | Unifies CSPM, CWPP and code/DevSecOps security across the application lifecycle |
| CASB (cloud access security broker) | Visibility and control of SaaS usage and the data in it (next sections) |
| Cloud network firewall and IPS | Inspection of ingress, egress and east-west traffic: Cisco Multicloud Defense gateways, Secure Firewall Threat Defense Virtual (available in AWS, Azure, Google Cloud and Oracle Cloud Infrastructure) |
| Microsegmentation | Allow-list policy between workloads: Cisco Secure Workload |

**Deployment models of the security controls** themselves: a cloud-delivered service (SaaS controller, security service edge), a virtual appliance or gateway deployed in the customer's VPC or VNet, an agent on each workload, or an API connection to the provider or SaaS application (agentless, out of band). Agents see inside the workload; API connectors see configuration and stored data without touching traffic; inline gateways can block traffic in real time.

**Frameworks** give the control catalog and the vocabulary:

| Framework | Use |
| --- | --- |
| NIST SP 800-145 | Definitions of cloud characteristics, service and deployment models |
| CSA Cloud Controls Matrix (CCM) v4.1 | Cloud control framework: 207 control objectives in 17 domains; it defines security roles between providers and customers, and now includes the CAIQ, a set of yes/no questions to assess providers |
| CSA STAR registry | Providers publish their CAIQ-based self-assessment (STAR Level 1) |
| NIST Cybersecurity Framework 2.0 | Six functions for any security program: Govern, Identify, Protect, Detect, Respond, Recover |
| CIS Benchmarks | Prescriptive configuration recommendations, including Foundations benchmarks for AWS, Microsoft Azure, Google Cloud Platform and Oracle Cloud Infrastructure; CSPM tools check against them |

**Policy management** in the cloud means defining a policy once and enforcing it consistently: centralized policy across accounts and clouds, policies attached to **tags** and labels rather than IP addresses (addresses change as workloads scale), policy as code in the same pipeline as Infrastructure as Code, and continuous compliance checks against a framework or benchmark. Cisco examples: Multicloud Defense applies tag-based policies discovered in near real time across AWS, Azure, Google Cloud and Oracle Cloud; Secure Workload applies label-based policies that follow workloads into and out of inventory; Cisco Security Cloud Control manages firewall policy from the cloud.

> **Exam tip.** Match the verb to the capability: "detect a storage bucket open to the internet" is CSPM; "detect a crypto-miner process in a container" is CWPP; "discover unsanctioned SaaS apps" is CASB; "block lateral movement between application tiers" is microsegmentation.

<!-- section: casb | objectives: 3.3.1 -->
## Cloud Access Security Broker (CASB)

A CASB is a security policy enforcement point between users and cloud services. The category, defined by Gartner, rests on four pillars:

| Pillar | Example |
| --- | --- |
| Visibility | Discover every cloud service in use, including unsanctioned ones (shadow IT), with risk information per app |
| Compliance | Enforce data and access policy aligned with regulations |
| Data security | Protect data at rest in cloud services and in transit (DLP) |
| Threat protection | Detect and block threats targeting cloud services, such as malware in shared files |

CASB functions work in two ways:

| Mode | How | Strengths | Limits |
| --- | --- | --- | --- |
| Inline (proxy, DNS or firewall path) | Sees user traffic to cloud apps as it happens | App discovery, blocking or controlling apps in real time, real-time DLP | Sees only traffic that passes through it |
| API (out of band) | Connects to the sanctioned SaaS or cloud tenant through the provider's API after the administrator authorizes it | Scans data already stored, whatever device uploaded it; retroactive scans | Acts after the file is stored (near-time), not in the upload path; depends on the provider's API and its rate limits |

Cisco does not publish this two-mode table as such; it is a way to sort the Secure Access CASB functions. Cisco Secure Access detects, reports on and blocks cloud apps in use (vendor category, application name, volume of activity, and risk information such as web reputation score, financial viability and compliance certifications); application settings in the access policy block or control apps. **Cloud Malware** protection works on authorized tenants: the scan starts when the tenant is authenticated and inspects new and updated files as they change, a retroactive scan of existing files follows one week later, and a response action (monitor, delete or quarantine, depending on the platform) can be applied automatically. The DLP policy has both kinds of rule: **Real Time** rules inspect web traffic passing through the proxy (inline), **SaaS API** rules use the tenants' APIs to assess changed files in cloud storage in near time (out of band), and on-demand **Discovery Scans** find matching files already stored in a tenant.

> **Exam trap.** A CASB in API mode cannot stop an upload as it happens; it finds and remediates the file afterwards. A requirement to block an upload in real time needs the inline path; a requirement to find malware already sitting in a sanctioned tenant needs the API path.

<!-- section: selecting-solutions | objectives: 3.3.1 -->
## Selecting security solutions per cloud model

| Requirement | Solution |
| --- | --- |
| SaaS adoption with unknown apps and sensitive files in sanctioned apps | CASB: inline discovery plus API scanning and DLP |
| IaaS VMs exposed to the internet, need IPS and WAF on inbound traffic | Cloud firewall or gateway inline in the VPC (Multicloud Defense ingress gateway, Threat Defense Virtual) |
| Outbound traffic from IaaS workloads must go only to approved FQDNs | Egress filtering (Multicloud Defense egress gateway, FQDN and URL filtering) |
| PaaS application: misconfigurations and exposed services across accounts | CSPM against CIS Foundations benchmarks |
| Hybrid cloud: same segmentation for on-premises and cloud workloads | Label-based microsegmentation with Secure Workload |
| Community cloud shared by organizations with common compliance needs | Shared framework controls (CCM), provider assessments (CAIQ, STAR) |
| Private cloud: the organization operates the whole stack | The organization keeps all layers of the responsibility model, as on premises |

> **Exam tip.** The more the provider manages (IaaS, then PaaS, then SaaS), the more the customer's controls move from infrastructure (firewalls, patching, hardening) to identity, data and configuration (MFA, DLP, CASB, CSPM).

<!-- section: key-points -->
## Key points

- NIST SP 800-145: five characteristics (on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service), three service models (SaaS, PaaS, IaaS), four deployment models (private, community, public, hybrid).
- IaaS: customer manages OS, storage, applications and some networking; PaaS: applications and hosting settings; SaaS: limited user settings.
- Data, identities and access policy always stay with the customer; read each provider's own matrix for cells it marks as shared.
- CSPM for configuration, CWPP for workloads, CNAPP combining them, CASB for SaaS, microsegmentation for east-west.
- Frameworks: CSA CCM v4.1 (207 control objectives, 17 domains, with the CAIQ), STAR, NIST CSF 2.0 (Govern, Identify, Protect, Detect, Respond, Recover), CIS Foundations benchmarks.
- CASB pillars: visibility, compliance, data security, threat protection; inline for real time, API for data at rest.
