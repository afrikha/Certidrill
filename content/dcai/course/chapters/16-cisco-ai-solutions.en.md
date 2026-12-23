The exam topics name three Cisco solutions, and each answers a different need. AI PODs are validated infrastructure that you order and run in your data center. Nexus Hyperfabric is a fabric operated from a Cisco cloud controller, which can include servers and storage. AI Canvas is a workspace where operators and AI agents investigate problems. This chapter covers objectives 1.6.1, 1.6.2 and 1.6.3: what each one contains, how it is managed, and how to choose. Deployment with Hyperfabric and Intersight is in chapter 310. Sources are the Cisco data sheets and FAQs of 2026, the AI POD design guide and the Cisco Cloud Control documentation. These products change quickly, so names are those of December 2026.

<!-- section: ai-pods | objectives: 1.6.1 -->
## AI PODs: validated building blocks

A **Cisco AI POD** is a modular, pre-validated combination of compute, network, storage and software for AI. AI PODs are the foundation of the **Cisco Secure AI Factory with NVIDIA**, the wider reference design that adds security and observability. An AI POD is not one product with one part number: it is a design, sized for a use case, with orderable bundles.

| Layer | Components |
| --- | --- |
| Compute | Cisco UCS: C885A M8 (8 GPUs with NVLink), C845A M8 (2 to 8 PCIe GPUs), X-Series and C-Series servers |
| Network | Cisco Nexus 9000 (N9000) switches at 400G and 800G, lossless with RoCEv2 |
| Storage | Validated partners: NetApp, Everpure (formerly Pure Storage), VAST Data, Hitachi Vantara, Nutanix |
| Platform software | Red Hat OpenShift, Nutanix Kubernetes Platform or upstream Kubernetes; NVIDIA AI Enterprise |
| Management | Cisco Intersight for servers, Cisco Nexus Dashboard for the fabric; Cisco Cloud Control for unified management |
| Security and observability | Cisco AI Defense, Isovalent, Cisco firewalls; Splunk |

Cisco distinguishes two types:

| Type | Role |
| --- | --- |
| **Workload PODs** | Run the AI work: training, optimization such as fine-tuning, inference |
| **Services PODs** | Provide shared capabilities: security, observability, data services |

What the customer gains is less design risk: sizes, cabling, software versions and settings were tested together, and the published design and deployment guides (Cisco Validated Designs) can be followed. What the customer keeps is the operation. The infrastructure is on premises, and the customer's team runs it with Intersight and Nexus Dashboard. What Intersight can do depends on the server: the [training design guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html) limits it to functions such as inventory on the C885A M8, and announces firmware management of the C885A M8 and C845A M8 for a later release.

> **Exam trap.** An AI POD is not a cloud service, and it is not limited to training. A single small configuration for inference is an AI POD too.

<!-- section: ai-pod-scale-units | objectives: 1.6.1 -->
## How an AI POD grows: scale units

The training design is built from **scale units**. A scale unit is a pair of leaf switches with the GPU servers connected to them, and you add units under the same spines. For servers with one 400G backend adapter per GPU:

| Scale unit | Two leaf switches | UCS C885A M8 servers | GPUs |
| --- | --- | --- | --- |
| Type 1 | Nexus 9332D-GX2B | 4 | 32 |
| Type 2 | Nexus 9364D-GX2A | 8 | 64 |
| Type 3 | N9364E-SG2 | 16 | 128 |

With the UCS C845A M8, two GPUs share one adapter, so the same switches connect twice as many servers and GPUs: 64, 128 and 256.

Characteristics that questions can use:

- The **backend** fabric is dedicated, non-blocking and rail-optimized. The **frontend** fabric is separate, can be oversubscribed, and carries user and management traffic. Storage uses the frontend or its own fabric.
- The minimum recommended backend has two leaves and two spines. A third tier or separate fabrics take over when two tiers are full (chapter 21).
- The design follows NVIDIA's enterprise reference architectures, for example 2-8-9-400 for HGX servers.
- The data sheet gives clusters of 32, 64 and 128 GPUs and more.

> **Exam tip.** "Validated design", "scale unit", "on premises", "UCS with Nexus and partner storage", "start small and add units" all point to AI PODs.

<!-- section: hyperfabric | objectives: 1.6.3 -->
## Hyperfabric AI: the cloud-managed fabric

**Cisco Nexus Hyperfabric** is a data center fabric delivered as a service. The switches are on the customer's site, and a **cloud controller operated by Cisco** designs, deploys, monitors and upgrades the fabric. The exam topics say "Hyperfabric AI"; the current data sheet is titled **AI Solutions with Cisco Nexus Hyperfabric**. It has two options:

| Option | Contents | For whom |
| --- | --- | --- |
| Cloud-managed networking | Hyperfabric network only, for any AI servers and storage | Customers who already have or choose their own servers |
| Full-stack infrastructure | Hyperfabric network, Cisco UCS or Supermicro servers with NVIDIA GPUs, partner storage such as VAST Data, NVIDIA AI Enterprise as an option | Customers who want one integrated solution, compliant with an NVIDIA enterprise reference architecture |

The [FAQ](https://www.cisco.com/c/en/us/products/collateral/data-center-networking/nexus-hyperfabric/nexus-hyperfabric-ai-faq.html) states that Supermicro support starts with the NVIDIA GB300 NVL72 rack-scale system.

The life cycle is the main argument for the product:

1. **Design.** The designer in the cloud portal turns the wanted number and speed of ports into a validated blueprint, a bill of materials and a cabling plan.
2. **Order.** The bill of materials goes to Cisco's ordering tools.
3. **Deploy.** The switches are cabled, claimed, and provisioned by the controller without local configuration. The portal compares the real cabling with the design in real time.
4. **Operate.** **Assertions**, statements about what must be true in the fabric, are checked continuously. The controller also manages upgrades.

The fabric uses VXLAN with BGP EVPN, provisioned automatically. It can be a single switch, a small mesh without spines or a full spine-leaf.

| Topic | Fact |
| --- | --- |
| Loss of the cloud connection | The switches keep all the protocols locally: the fabric **continues to forward traffic**. Configuration changes wait until the connection returns. The switches buffer telemetry and send it afterward |
| Who runs the controller | Cisco only. It is not offered as software to install on site |
| Licenses | A subscription per switch. Essentials is for general fabrics, **Premier** for the full-stack AI option; all switches of a fabric use the same tier. Server management has a single tier, Essentials |
| Servers | The controller also covers servers and storage, for example with telemetry. For detailed management of GPU and storage servers, Cisco names Intersight, an option bought separately |
| Rack scale | The data sheet includes the NVIDIA GB300 NVL72, managed as one object |

> **Exam trap.** Hyperfabric is not a public cloud for AI. The GPUs, the switches and the data stay on the customer's site; only the management plane is in the cloud. For the same reason, an isolated site with no Internet access cannot be managed by it.

<!-- section: ai-canvas | objectives: 1.6.2 -->
## AI Canvas: a workspace for operations

**Cisco AI Canvas** is a shared workspace in which people and AI agents investigate and resolve IT problems together. It is part of **Cisco Cloud Control**, Cisco's unified operations platform, and is not a feature of one product. Cisco calls this way of working **AgenticOps**. AI Canvas does not train models, host applications or run on the customer's GPUs. It is a tool to **operate** the infrastructure.

| | AI Assistant | AI Canvas |
| --- | --- | --- |
| Form | Conversation: a question, an answer | Workspace with cards: charts, tables, topologies, summaries |
| Best for | A quick question, a simple task | An investigation across several products or teams |
| Sharing | Collaborators do not see each other's conversations | Other operators join by a link, see the same cards and continue the work |
| Result | An answer | A record of the investigation, which can be summarized and exported |

How an investigation works:

- You start from an empty canvas, or from an open action in Cloud Control with **Collaborate in Canvas**, which keeps its context.
- **Agents** bring the knowledge of a product, for example Nexus or Meraki. You select up to three, or let the assistant choose.
- **Default** mode answers focused questions. **Reasoning** mode is for deeper analysis: it proposes a **plan** of the products, entities and time range to examine, and the operator reviews and approves it before it runs.
- **Workflows** (beta, Default mode only) can be run from the canvas. A workflow can change the environment, so the operator checks the targets and inputs before starting it.
- The creator is the **owner** and controls the settings and access. People who join by the link are **editors**.

An operator sees only the products and data that their own Cloud Control account may see. Data arrives from the connected products: a Nexus Dashboard instance is connected through Intersight, and the administrator of a Hyperfabric organization enables data sharing.

Availability must be read with care. Cisco Cloud Control has been generally available since August 2026, in the United States only, and in December 2026 some AI Canvas functions were still limited to selected customers.

> **Exam trap.** AI Canvas does not replace Nexus Dashboard or Intersight. It works on their data. To configure a queuing policy or a server profile, use the product; to find out with two other teams why a training job slowed down last night, use AI Canvas.

Human judgment remains necessary. A recommendation from an agent rests on the data it could reach, so read the evidence and the limits it states before you apply a change.

<!-- section: choosing | objectives: 1.6.1, 1.6.2, 1.6.3 -->
## Choosing between them

| Requirement | Answer |
| --- | --- |
| Validated design for training, on premises, operated by an experienced data center team | AI POD |
| Small IT team at several sites, wants the fabric designed, deployed and upgraded from the cloud | Nexus Hyperfabric |
| Existing GPU servers of another vendor, needs only a cloud-managed AI network | Nexus Hyperfabric, networking option |
| One turnkey solution with servers, storage and network under a cloud controller | Nexus Hyperfabric, full-stack option |
| Management must stay on site, with no dependency on the cloud | Nexus Dashboard for the fabric, for example in an AI POD |
| Network, server and application teams must investigate one incident together | AI Canvas |
| Detailed server policies, firmware and inventory | Intersight, within the functions it supports on the server model |

AI PODs and Hyperfabric are two ways to **build** infrastructure, and the difference is the operating model:

| | AI POD | Nexus Hyperfabric |
| --- | --- | --- |
| Fabric management | Nexus Dashboard, usually on premises | Cisco's cloud controller |
| Who designs | The customer or a partner, from the validated guides | The cloud designer, from port requirements |
| Control of details | Full access to NX-OS features | Automated: fewer settings to manage |
| GPUs and data | On premises | On premises |
| Partner storage | Several validated partners | VAST Data in the full stack; any storage with the networking option |

AI Canvas is not a third way to build. It is used **with** either of them.

> **Exam tip.** Look for the verb in the question. "Deploy a validated stack" is AI PODs. "Manage the fabric from the cloud" is Hyperfabric. "Investigate, collaborate, use AI agents" is AI Canvas.

<!-- section: key-points -->
## Key points

- AI PODs: validated, modular UCS, Nexus, partner storage and software. Foundation of the Cisco Secure AI Factory with NVIDIA. Workload PODs run AI; Services PODs provide shared functions.
- AI PODs grow by scale units: a pair of leaves and their servers, from 32 to 128 GPUs per unit with the C885A M8.
- Hyperfabric: switches on site, controller in Cisco's cloud. Two options: networking only or full stack. The full-stack option uses the Premier tier.
- If the cloud connection is lost, a Hyperfabric fabric keeps forwarding; changes wait and telemetry is buffered.
- AI Canvas: collaborative workspace of Cisco Cloud Control for people and AI agents. Reasoning mode needs the operator to approve its plan.
- AI Assistant answers a question; AI Canvas carries an investigation.
- Nexus Dashboard is the on-premises operating model, Hyperfabric the cloud-managed one.
