Topic 1.1 names two documents: NIST SP 800-207, which defines what a zero trust architecture is, and the CISA Zero Trust Maturity Model v2.0, which measures how far an organization has gone. The first gives you components, approaches and deployment models; the second gives you pillars, stages and cross-cutting capabilities. Questions are descriptive: match a component to its role, a design to its limits, a practice to its pillar or a situation to its maturity stage.

<!-- section: definitions-tenets | objectives: 1.1.1 -->
## What NIST SP 800-207 defines

NIST published SP 800-207 in August 2020. It separates two terms that questions like to swap:

| Term | Definition |
| --- | --- |
| Zero trust (ZT) | A collection of concepts that minimize uncertainty in enforcing accurate, least-privilege, per-request access decisions, on a network viewed as compromised |
| Zero trust architecture (ZTA) | The enterprise's cybersecurity **plan** that uses these concepts: component relationships, workflow planning, access policies |

The goal is to prevent unauthorized access to resources and to make enforcement as granular as possible. The **implicit trust zone**, the area behind the last checkpoint where everything is trusted, must become as small as possible, which means moving the checkpoints closer to the resource.

The document sets seven tenets. For the exam, know what each one changes in a cloud access scenario:

| Tenet | What it means in practice |
| --- | --- |
| 1. All data sources and computing services are resources | SaaS counts; personally owned devices may count too |
| 2. All communication is secured, whatever the network location | Being on the office LAN gives no exemption |
| 3. Access is granted per session | Access to one resource doesn't open another |
| 4. Access is determined by dynamic policy | Identity, application, device state, behavior and environment are inputs |
| 5. The posture of all owned and associated assets is measured | A vulnerable or unmanaged device can be treated differently, down to a full denial |
| 6. Authentication and authorization are dynamic and strictly enforced before access | Continual monitoring, possible reauthentication during the session |
| 7. As much information as possible is collected and used to improve posture | Logs and telemetry feed the policy |

These tenets apply inside an organization and with its partners, not to anonymous public or consumer-facing services.

NIST added **SP 800-207A** in September 2023 for cloud-native applications in multicloud environments. It moves the emphasis from network segments to **identities**, of applications and services as well as users, enforced by API gateways, sidecar proxies and an application identity infrastructure.

> **Exam trap.** Zero trust is not a product, and ZTA in NIST's text means zero trust *architecture*. In Secure Access documentation, ZTA means Zero Trust *Access*, a way to reach private applications. Let the context decide.

<!-- section: components-trust-algorithm | objectives: 1.1.1 -->
## Components, planes and the trust algorithm

| Component | Role | Plane |
| --- | --- | --- |
| Policy engine (PE) | Makes and logs the decision to grant, deny or revoke access | Control |
| Policy administrator (PA) | Executes the decision: tells the enforcement point to open or close the path; may create the session credentials | Control |
| Policy enforcement point (PEP) | Enables, monitors and terminates the connection between subject and resource | Both: receives orders on the control plane, sits on the data path |

The PE and the PA together form the **policy decision point** (PDP). The control plane and the data plane are logically separate: users and resources never talk to the PE, and the PEP is the only component that reaches the PA in a business flow.

The order of a request:

1. The subject requests a resource; the PEP (its agent or its gateway) forwards the request to the PA.
2. The PA passes it to the PE.
3. The PE runs its trust algorithm and decides.
4. If the answer is yes, the PA configures the PEP on the control plane.
5. The session starts on the data plane.
6. The PEP monitors the session and ends it when it finishes or when the PA orders it (time-out, failed reauthentication, security alert).

The **trust algorithm** combines the access request, the subject database, the asset database, the resource requirements and threat intelligence. Implementations differ on two independent axes:

| Axis | Option A | Option B |
| --- | --- | --- |
| How factors are evaluated | **Criteria-based**: every required attribute must be met | **Score-based**: weighted values give a confidence level, compared with the threshold of the resource; below it, the request is denied or the privileges are reduced (read without write, for example) |
| How requests relate to each other | **Singular**: each request alone; faster, but blind to an attack that stays within the user's role | **Contextual**: takes recent history into account; needs state, detects unusual behavior |

NIST prefers contextual algorithms where the infrastructure allows them. Example: a human resources employee normally opens 20 to 30 records a day. More than 100 in one day may trigger an alert with a contextual algorithm; a singular one sees only valid requests.

<!-- section: approaches-deployments | objectives: 1.1.1 -->
## Approaches and deployment models

NIST describes three **approaches**, by the main source of policy. A full solution has elements of all three:

| Approach | Policy is driven by | Fits |
| --- | --- | --- |
| Enhanced identity governance | The identity of the actor and its attributes | SaaS, where the enterprise can't install its own components; open networks with visitors |
| Micro-segmentation | A gateway or firewall in front of a resource or small group, or a software agent on the host | Data centers and workloads |
| Network infrastructure and software-defined perimeters | An overlay network that the PA reconfigures like a network controller | Agent and gateway designs |

It also describes four **deployment models**, by where the PEP sits:

| Model | PEP | Strength | Limit |
| --- | --- | --- | --- |
| Device agent/gateway | Split: an agent on the device, a gateway directly in front of the resource | Strong device information; suits a robust device management program | Access only from devices with the agent |
| Enclave | Agent on the device, gateway at the edge of a group of resources | Protects legacy applications that can't have their own gateway | Resources behind the gateway may not be protected one by one; users may see some that they have no right to open |
| Resource portal | One portal in front of the resources | No software on the client: flexible for BYOD and partners | Little information about the device, only while it is connected; the portal can be discovered and attacked |
| Application sandboxing | Vetted applications run in isolation on the device | Protects the application from a compromised host | Every sandboxed application must be maintained |

Keep the first and third models in mind when you reach chapter 49, which teaches client-based and browser-based access.

For a **multicloud** enterprise, NIST places a PEP at the access point of each application and data source; the PE and PA can be services in either cloud or in a third one. Users then connect to the PEPs directly, without a detour through the enterprise network. Resources should not be reachable without going through a PEP, and remote users should not need the corporate network to reach a cloud service.

> **Exam tip.** Match the constraint to the model. "Nothing can be installed on the partners' laptops" points to the resource portal; "legacy database without an API" to the enclave; "only company-managed laptops, with detailed device state" to the agent and gateway.

<!-- section: cisa-model | objectives: 1.1.1 -->
## The CISA Zero Trust Maturity Model v2.0

CISA, the U.S. cybersecurity agency, published version 2.0 in April 2023 as a roadmap toward a zero trust architecture. It has three dimensions:

- **Five pillars:** Identity, Devices, Networks, Applications and Workloads, Data.
- **Three cross-cutting capabilities**, which apply inside every pillar: Visibility and Analytics, Automation and Orchestration, Governance.
- **Four stages:** Traditional, Initial, Advanced, Optimal.

| Stage | Signature |
| --- | --- |
| Traditional | Manual configuration and response, static policies, pillars in silos, least privilege set only at provisioning |
| Initial | Automation starts; first cross-pillar solutions; aggregated visibility of **internal** systems |
| Advanced | Automated controls coordinated across pillars where applicable; centralized visibility and identity control; least privilege adjusted to risk and posture; externally hosted resources included |
| Optimal | Fully automated, just-in-time lifecycles; dynamic policies from observed triggers; dynamic, just-enough access; continuous monitoring across pillars |

Each pillar is divided into **functions**, and the stage is assessed function by function.

> **Exam trap.** Count carefully. "Visibility and Analytics" is a cross-cutting capability, not a sixth pillar, and "Governance" is not a stage. The first stage is Traditional, and **Initial** comes second.

<!-- section: reading-maturity | objectives: 1.1.1 -->
## Placing a situation in the model

Questions may describe a practice and ask for the pillar, the stage or the next step. These functions show clear progressions:

| Pillar: function | Initial | Advanced | Optimal |
| --- | --- | --- | --- |
| Identity: authentication | MFA, which may include a password | Phishing-resistant MFA begins for all identities | Identity validated continuously with phishing-resistant MFA, not only at sign-in |
| Identity: access management | Access expires, with automated review | Need-based and session-based access | Automated just-in-time, just-enough access |
| Devices: resource access | Some devices report characteristics, used to approve access | Verified device information considered at initial access | Real-time risk analytics of the device |
| Networks: segmentation | Critical workloads isolated | Ingress and egress micro-perimeters on more of the network | Fully distributed micro-perimeters, extensive micro-segmentation by application profile |
| Applications: access | Contextual information per request, with expiration | Automated decisions with more context, least privilege | Continuous authorization with real-time risk |
| Data: inventory | Inventory begins to be automated; first protections against data loss | Automated enterprise-wide; loss prevention based on static attributes or labels | Continuous inventory; suspected exfiltration blocked dynamically |

The wording usually helps: "begins to" and "some" suggest Initial, "most" and "consolidated" suggest Advanced, "continuous", "real time" and "just in time" suggest Optimal.

Example: a company requires passkeys for every sign-in, but never evaluates the user again until the session ends. In the authentication function it is **Advanced**; continuous validation is what separates it from Optimal.

<!-- section: using-both | objectives: 1.1.1 -->
## Using the two documents together

Use NIST SP 800-207 to design the access path and choose where to enforce (PE, PA, PEP, trust algorithm). Use the CISA model to assess the current state and plan the next step (pillar, stage, cross-cutting capability).

**Migration.** NIST calls the move a journey, done one business process at a time; zero trust and perimeter-based workflows coexist, possibly for an indefinite period. The steps are: identify the actors, identify the assets, identify key processes and their risks, formulate the policies, choose candidate solutions, deploy and monitor, then expand. A good first candidate is a low-risk process, used by an identified subset of users rather than by everyone (a purchasing system rather than email), or one that relies on cloud resources or remote workers. A new workflow can first run in **reporting-only** mode: most requests are granted and logged, then the logs are compared with the intended policy. Basic rules, such as refusing a failed MFA, stay enforced.

**Remaining risks.** NIST also lists threats that a zero trust architecture doesn't remove:

| Threat | Mitigation in the text |
| --- | --- |
| Subversion of the decision process | Configure and monitor the PE and PA; log and audit every change |
| Denial of service on the PEP, PE or PA | Host enforcement in a secured cloud environment or replicate it in several locations |
| Stolen credentials, insiders | MFA, contextual algorithm; the account still reaches what it is authorized to reach |
| Encrypted traffic that can't be inspected | Analyze its metadata |
| Stored logs and policy data become a target | The most restrictive access policies |

> **Exam trap.** Zero trust limits lateral movement; it doesn't make stolen credentials harmless. An attacker with a valid account and device can still open the resources that account is allowed to use, unless the behavior looks abnormal to the policy engine.

<!-- section: key-points -->
## Key points

- NIST SP 800-207: zero trust is a set of concepts, a zero trust architecture is the enterprise's plan; seven tenets, no trust from location, access per session.
- PE decides, PA executes, PEP enforces; PE plus PA is the PDP; control plane and data plane are separate.
- Trust algorithm: criteria-based or score-based, singular or contextual.
- Three approaches (identity governance, micro-segmentation, network and SDP) and four deployment models (agent/gateway, enclave, resource portal, sandboxing).
- CISA ZTMM v2.0: five pillars (Identity, Devices, Networks, Applications and Workloads, Data), three cross-cutting capabilities (Visibility and Analytics, Automation and Orchestration, Governance), four stages (Traditional, Initial, Advanced, Optimal).
- Initial starts automation, Advanced centralizes and coordinates, Optimal is continuous, dynamic and just in time.
