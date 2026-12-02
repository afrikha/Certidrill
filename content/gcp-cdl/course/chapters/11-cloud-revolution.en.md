The first section of the exam is about vocabulary and business reasoning. You must define a handful of terms precisely, link a business statement to the cloud benefit it illustrates, recognize why organizations transform and what slows them down, and name what sets Google Cloud apart. Questions are short: a goal or a pain point, and four candidate terms or benefits.

<!-- section: key-terms | objectives: 1.1.1 -->
## Key terms

| Term | Definition | Example |
| --- | --- | --- |
| **Cloud** (cloud computing) | On-demand availability of computing resources, such as storage and infrastructure, as services over the internet. The organization doesn't manage the physical resources and pays only for what it uses | Running an online store on Google Cloud instead of on servers in an office |
| **Infrastructure** | The physical and virtual building blocks that applications run on: data centers, servers, storage, networks, and the software that virtualizes them | Compute Engine virtual machines, Google's global network |
| **Digital transformation** | Using modern digital technologies, including public, private and hybrid cloud, to create or change business processes, culture and customer experiences to meet changing business and market needs | A bank that replaces branch paperwork with a mobile app and real-time fraud detection |
| **Agentic AI** | AI focused on autonomous decisions and actions: it can set goals, plan and execute tasks with minimal human intervention, using a large language model as its "brain" and acting through tools in other systems | An agent that receives a refund request, checks the order, issues the refund and emails the customer |
| **Open source** | Software whose source code is publicly available, so anyone can use, study, modify and share it under its license | Kubernetes, TensorFlow, PostgreSQL, Apache Spark |
| **Open standard** | A publicly available specification that any vendor can implement, so products from different vendors work together | SQL, HTTP, the Apache Iceberg table format, container image formats |

Agentic AI goes further than **generative AI**: generative AI creates content (text, images, code) from a prompt; agentic AI uses that ability to plan and take actions toward a goal, perceiving, planning, acting and adjusting from the results. Google describes agentic AI as a subset of generative AI, and human oversight stays in place.

> **Exam trap.** Open source and open standard are not synonyms. Open source is about **code** you can reuse and change; an open standard is about a **specification** that lets different products interoperate. A proprietary product can implement an open standard, and both reduce lock-in in different ways.

<!-- section: cloud-benefits | objectives: 1.1.2 -->
## Benefits of the cloud for digital transformation

| Benefit | What it means | Typical stem |
| --- | --- | --- |
| **Scalability** | Add or remove capacity as demand changes, often automatically | "traffic triples during sales events" |
| **Cost-effectiveness** | No large upfront purchase (capital expenditure, CapEx); pay as you go (operating expenditure, OpEx); no idle capacity bought for the yearly peak | "avoid buying servers that sit idle most of the year" |
| **Agility** | Teams try, change and stop resources in minutes, so the business adapts quickly | "experiment with a new service without a long procurement process" |
| **Speed** | Faster time to market: resources and managed services are ready to use | "launch the app in weeks instead of months" |
| **Flexibility** | Choose the service model, location and size that fits each workload; access from anywhere | "different workloads have different needs" |
| **Enhanced security** | Providers invest in security at a depth and breadth few companies can match in their own data centers | "the company lacks a large security team" |
| **Global reach and high availability** | Deploy close to users worldwide and across several zones or regions so that one failure doesn't stop the service | "customers on three continents", "stay online if a data center fails" |
| **Data-driven insights** | Store and analyze large volumes of data, and apply AI to it | "decisions are based on intuition, not data" |
| **Strategic value and focus** | Staff stop maintaining hardware and work on what differentiates the business | "the IT team spends its time patching servers" |

> **Exam tip.** "Cost-effective" in the cloud doesn't mean "always cheaper". It means paying for what you use, turning CapEx into OpEx and not overprovisioning. A stem about an upfront hardware budget points to the CapEx to OpEx shift.

<!-- section: drivers-challenges | objectives: 1.1.3 -->
## Why organizations transform, and what holds them back

**Drivers** that motivate transformation:

- Customer expectations: fast, personalized, digital experiences on every channel.
- Competition from digital-native companies that launch and iterate quickly.
- The growth of data and the opportunity of AI, which need computing and analytics at scale.
- Pressure to reduce costs and to replace aging, end-of-life hardware.
- The need for resilience and to work from anywhere.

**Common hurdles**:

| Hurdle | Example |
| --- | --- |
| Skills gap | No one in the team has cloud or data skills |
| Legacy systems and technical debt | A monolithic application tied to old hardware |
| Culture and resistance to change | Teams afraid of losing control or their role |
| Security and compliance concerns | Uncertainty about where regulated data lives |
| Data silos | Each department keeps its own data in its own tool |
| Unclear costs and business case | Fear of uncontrolled spending without governance |

**Risks of not adopting the cloud**: losing ground to faster competitors, growing technical debt, capacity that can't follow demand, high fixed costs, and being unable to use data and AI at scale.

> **Exam trap.** Digital transformation is not only a technology project. When a stem says the new tools are in place but nothing changes, the answer is usually about **culture, skills or processes**, not about another product.

<!-- section: google-differentiators | objectives: 1.1.4 -->
## What sets Google Cloud apart

| Differentiator | What it covers |
| --- | --- |
| **World-leading AI** | Google's own Gemini models, Gemini Enterprise Agent Platform to build and run models and agents, pre-trained APIs, and AI built into products such as BigQuery and Google Workspace |
| **Openness and interoperability** | Google created and open-sourced Kubernetes and TensorFlow; Google Cloud supports open source engines (PostgreSQL, Apache Spark), open formats (Apache Iceberg) and products that run on other clouds or on premises (GKE, BigQuery Omni, AlloyDB Omni, Looker) |
| **AI Hypercomputer** | An integrated supercomputing system for AI: performance-optimized hardware (Google TPUs and NVIDIA GPUs, networking, storage), open software (PyTorch, JAX, TensorFlow, GKE) and flexible consumption (Spot VMs, reservations, Dynamic Workload Scheduler) |
| **AI-ready data platform** | BigQuery and related services that unify structured and unstructured data, analytics and AI with governance, so data can feed models directly |
| **Security** | Infrastructure secure by design, from custom hardware (Titan chips as a hardware root of trust) to encryption by default, plus Mandiant expertise and Google Threat Intelligence |
| **Global network** | Google's own private backbone: 43 regions, 130 zones and more than 200 network edge locations, linked by about 10 million kilometers of terrestrial and subsea fiber (figures of November 2026, which grow over time) |

> **Exam tip.** When a question asks what "AI Hypercomputer" offers, look for the combination of **hardware, open software and flexible consumption**. TPUs alone, or a single model, is only part of the answer.

<!-- section: key-points -->
## Key points

- Cloud = on-demand resources over the internet, pay for what you use; digital transformation = changing processes, culture and customer experience with technology.
- Agentic AI plans and acts toward a goal; generative AI creates content.
- Open source is reusable code; an open standard is a shared specification.
- Match the benefit to the stem: peaks → scalability; no upfront purchase → CapEx to OpEx; faster launch → speed; patching servers → strategic focus.
- Transformation fails on skills, legacy, culture and silos more often than on technology.
- Google Cloud's differentiators: AI, openness, AI Hypercomputer, AI-ready data, security, global network.
