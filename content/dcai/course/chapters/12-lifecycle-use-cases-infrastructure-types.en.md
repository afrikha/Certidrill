An AI project is a cycle, not a delivery: data is prepared, a model is built and validated, it goes into production, and what production shows sends the team back to an earlier stage. Each stage needs different infrastructure, and each stage can run in a different place. This chapter covers topics 1.2, 1.3 and 1.4: the lifecycle, the common use cases and what they demand, and the choice between cloud, on-premises, hybrid and edge. The method for evaluating a hybrid design (connectivity, synchronization, mobility) is in chapter 27.

<!-- section: ai-lifecycle | objectives: 1.2.1 -->
## The stages of the AI lifecycle

Vendors draw the lifecycle with different names and numbers of stages. The [NIST AI Risk Management Framework](https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf) gives a neutral version (Figure 3), and the exam logic is always the same: data before model, validation before deployment, monitoring after.

| Stage (NIST) | What happens | What the infrastructure must provide |
| --- | --- | --- |
| 1. Plan and design | Define the objective, the constraints, the legal and ethical requirements | Sizing assumptions, a place to run a pilot |
| 2. Collect and process data | Gather, clean, validate, label and document the data | Capacity, ingest throughput, CPU for preparation, access control |
| 3. Build and use model | Choose an algorithm or an existing model, train or fine-tune | GPUs, backend network, fast reads, checkpoint writes |
| 4. Verify and validate | Test the model on data it has not seen, calibrate | A few GPUs, versioned datasets and models |
| 5. Deploy and use | Pilot, integrate, check compliance, serve users | Low latency, redundancy, frontend network, security |
| 6. Operate and monitor | Assess outputs and impacts continuously | Telemetry, logs, alerts, a path back to training |

NIST adds two ideas that answer many questions. Testing, evaluation, verification and validation (**TEVV**) isn't a single step: it takes place throughout the lifecycle. Assumptions about design and data are tested first, then the model, then its integration in production, and monitoring continues after that. Accuracy is measured on test sets that represent the expected use, and results may be split by data segment, because a good average can hide a weak segment. And the people who verify a model should ideally not be the ones who built it.

The deliverable changes along the way: raw data, then a prepared dataset, then model weights, then a running service. Teams keep versions of all of them, because a model can be explained or rebuilt only if its dataset and settings are known.

> **Exam trap.** Validation is not monitoring. Validation tests a model before release, on data set aside for that purpose. Monitoring watches the released model on live data. A model that passed validation can still degrade in production.

<!-- section: drift-and-mlops | objectives: 1.2.1 -->
## Why the lifecycle loops: drift and MLOps

A deployed model doesn't change, but the world does. Prices rise, customers behave differently, a camera is replaced. When live data moves away from the training data, quality falls although no server, link or GPU reports a fault. This is **drift**. The [NIST framework](https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf) (Appendix B) names data, model and concept drift as a cause of more frequent corrective maintenance. Cisco's page on [AI workloads](https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-workloads.html) describes the same phenomenon and asks for monitoring after release.

Learn to separate the two families of symptoms:

| Symptom | Likely nature | Response |
| --- | --- | --- |
| Accuracy falls slowly over weeks, latency normal | Drift | Collect recent data, retrain or fine-tune, validate, redeploy |
| Latency rises at peak hours, accuracy stable | Capacity | Add replicas or GPUs, review batching |
| Wrong answers about a policy published yesterday (RAG assistant) | Stale index | Run ingestion again; no training needed |
| Accuracy drops on the day of a new release | Regression | Roll back to the previous model version |

**MLOps** applies DevOps practice to this loop. Cisco's paper on [securing AI/ML Ops](https://sec.cloudapps.cisco.com/security/center/resources/SecuringAIMLOps) describes it as a mix of machine learning, DevOps and data engineering. In practice: versioned data, code and models; automated pipelines that train, test and deploy; a registry of approved models; monitoring that can trigger retraining. The same paper describes an **AI bill of materials (AI BOM)**: it documents the model, its architecture, its use and its training data, whereas a software bill of materials (SBOM) lists the components of an application.

Two safeguards belong to the release. A [canary release](https://kubernetes.io/docs/concepts/workloads/management/) runs the new version beside the stable one and sends it a small part of the traffic, while a rolling update replaces all the replicas. And NIST asks for a mechanism, with assigned responsibilities, to disengage or deactivate a system whose results no longer match its intended use.

For the infrastructure team, two consequences matter. Training capacity is needed again after the first release, so it isn't a one-time purchase. And the training environment and the production environment have to exchange models and data for years, wherever each one is located.

> **Exam tip.** When accuracy degrades with all infrastructure indicators green, the answer is in the data: drift and retraining. More GPUs, more bandwidth or a newer switch don't restore accuracy.

<!-- section: ai-use-cases | objectives: 1.3.1 -->
## AI use cases and what they demand

Questions on use cases rarely ask for a definition. They describe a business need and ask for the workload type, the location or the resource that matters.

| Use case | Sector example | Type of AI | Requirement that dominates |
| --- | --- | --- | --- |
| Fraud detection, credit risk | Finance | Predictive, scored on each transaction | Low latency, high availability |
| Recommendations, demand forecasting | Retail | Predictive | Large history of customer data; forecasts can run in batch |
| Predictive maintenance | Manufacturing | Predictive, on sensor data | Processing near the machine |
| Visual quality inspection | Manufacturing | Computer vision | Video bandwidth, reaction within one production cycle |
| Medical imaging analysis | Healthcare | Computer vision | Privacy, large image files |
| Drug discovery | Healthcare, research | Simulation and generative models | Computing power for long jobs |
| Assistants and chatbots | Any | Generative, often with RAG | TTFT, access rights on documents |
| Translation, summarization, code | Any | Generative | Tokens per second |
| Video surveillance, anomaly detection | Public sites | Computer vision | Many permanent streams, local storage |
| Network operations assistant | IT | Generative and agentic, on telemetry | Reliable data sources, human control of changes |

Read the verb in the stem: *classify, detect, score, forecast, recommend* point to predictive AI. *Write, summarize, converse, generate* point to generative AI. *Act on its own toward a goal* points to agentic AI.

A use case can also combine placements. A manufacturer may train a defect model in its data center with images from every plant, then run inference in each plant. The training site needs GPUs and storage; the plants need small, rugged and remotely managed servers.

> **Exam trap.** The same use case can call for opposite designs. Scoring a card payment while the customer waits is real-time inference. Scoring all of last month's payments for an audit is batch inference, where throughput and cost decide.

<!-- section: cloud | objectives: 1.4.1 -->
## Cloud AI infrastructure

In the cloud, the provider owns and operates the GPUs, and you consume them on demand. [NIST SP 800-145](https://csrc.nist.gov/pubs/sp/800/145/final) defines the traits that matter here: on-demand self-service, rapid elasticity and measured service.

You can buy at two levels. **GPU instances** give you servers, and you install and run the software. This is infrastructure as a service (IaaS): the operating system and its updates remain your task. **Managed AI services** give you an API or a training platform, and the provider runs everything underneath. The second is the quickest way to a pilot, with the least control over the model and over where data is processed.

| Cloud fits when | Cloud fits poorly when |
| --- | --- |
| The need is short or irregular: a pilot, one large training job, a seasonal peak | GPUs would be busy day and night for years: a metered price adds up |
| You must start within days | The dataset is very large and lives elsewhere: moving it takes time, and providers may charge for data leaving |
| You have no suitable space, power or cooling | Law or contract forbids the data from leaving a site or a country |
| You need a managed model | The application can't tolerate a wide area network round trip |

Data gravity is easy to calculate. Moving 50 TB over a 10 Gb/s link takes at best:

```text
50 TB = 50 x 10^12 bytes x 8 = 4 x 10^14 bits
4 x 10^14 bits / 10 x 10^9 bit/s = 40,000 s = 11.1 hours
```

Real transfers are slower, because of protocol overhead and shared links.

<!-- section: on-premises | objectives: 1.4.3 -->
## On-premises AI infrastructure

On-premises means that the infrastructure runs in your facilities, and that you control hardware, data, placement and access. [Cisco](https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/what-is-ai-infrastructure.html) describes it as the model for cases where data residency, security controls or predictable performance are not negotiable. Cisco AI PODs (chapter 16) are designed for this model, for training, fine-tuning and inference.

It fits **steady, high utilization**, **sensitive or regulated data**, datasets that are already on site, and applications that need predictable performance. The price is an initial investment, a delivery time, and responsibility for everything: power, cooling, spare parts, upgrades, and staff who understand lossless networks and GPU servers. For a workload that comes back from the cloud, Cisco's [design guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html) takes the historical consumption as the starting point for sizing: what was used, not what was rented.

The first obstacle is often the room and not the budget. GPU servers draw far more power per rack than general servers, so an existing data center may lack the electrical feeds or the cooling (chapter 26).

> **Exam trap.** "Private cloud" and "on-premises" are not synonyms. For NIST, a private cloud is for the exclusive use of one organization, but it may be managed by a third party and may exist **on or off premises**. If the requirement is that data must not leave the building, "private cloud" alone doesn't guarantee it.

<!-- section: hybrid | objectives: 1.4.2 -->
## Hybrid AI infrastructure

NIST defines a hybrid cloud as two or more distinct infrastructures that remain separate but are bound together by technology that allows data and applications to move between them. The key word is *bound*. Two environments that never exchange anything are not hybrid.

| Pattern | On-premises | Cloud |
| --- | --- | --- |
| Burst | Normal load | Extra GPUs during a peak |
| Train in the cloud, serve on site | Inference near users and private data | One large training job on non-sensitive data |
| Train on site, serve in the cloud | Training on private data | Inference close to customers in many regions |
| Split by sensitivity | Regulated data | Public data, experiments |

A hybrid design adds its own conditions: encrypted and sufficiently fast connections, one source of truth for datasets and model versions, portable packaging (containers) and consistent identity and policy on both sides. For a burst, the dataset must already be in the cloud when the peak begins, because its transfer can take longer than the peak allows.

> **Exam tip.** "Steady base load plus rare peaks" is the signature of hybrid. "Regulated data plus occasional need for many GPUs" is hybrid too, provided that the data sent to the cloud is allowed to leave.

<!-- section: edge-ai | objectives: 1.4.4 -->
## Edge AI

Edge AI runs inference where the data is produced: a store, a plant, a hospital, a vehicle. Cisco's [Unified Edge design guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ucs_edge_red_hat_design.html) recommends it for latency-sensitive, bandwidth-constrained or privacy-focused environments. There are four reasons to choose it:

- **Latency**: the reaction doesn't depend on a round trip to a remote site.
- **Bandwidth**: raw streams stay local, and only results travel. For example, 40 cameras at 8 Mb/s produce 320 Mb/s, about 3.5 TB per day.
- **Autonomy**: the site keeps working when the WAN is down.
- **Privacy**: images or patient data don't leave the site.

The constraints are the opposite of those of a training cluster: little space, limited power and cooling, no IT staff on site, and hundreds of locations to manage. The Cisco example shows the scale. The UCS XE9305 chassis is 3 RU high with five slots, and the GPU slot of an XE130c M8 node accepts cards of up to 75 W. Cisco Intersight manages the sites centrally, with zero-touch provisioning. For OpenShift, the guide recommends a single-node cluster where occasional downtime is acceptable, and a compact three-node cluster where downtime must be minimal and local data must persist.

Models are therefore adapted: smaller, or quantized so that they fit in the memory of a small GPU. Training generally stays in the data center or the cloud. The central site sends new model versions to the edge, and the edge sends back selected data for the next training cycle.

> **Exam trap.** Edge AI doesn't mean training at the edge. If a stem mentions stores or plants with small servers, expect local inference with central training, not a GPU cluster on each site.

<!-- section: choosing-a-location | objectives: 1.4.1, 1.4.2, 1.4.3, 1.4.4 -->
## Choosing a location

| Requirement in the stem | Answer |
| --- | --- |
| Three-month pilot, no hardware, uncertain future | Cloud |
| GPUs busy more or less continuously for years | On-premises |
| Patient records must stay in the hospital data center | On-premises |
| Stable load, but triple the GPUs for two weeks a year | Hybrid (burst) |
| A robot must stop within milliseconds, even without a WAN | Edge |
| Cameras in 300 stores, slow WAN links | Edge inference, central training |
| Public model used through an API, no operations team | Cloud, managed service |

Apply constraints in order: first what is **forbidden** (data location, autonomy), then what is **physically impossible** (latency, bandwidth, power), and only then cost and convenience. A cheaper option that breaks a legal constraint is wrong.

<!-- section: key-points -->
## Key points

- Lifecycle: plan, prepare data, build, validate, deploy, monitor, then loop. TEVV applies throughout.
- Accuracy that falls while the infrastructure is healthy means drift: recent data and retraining.
- A stale RAG index needs ingestion, not training.
- Detect, score, forecast: predictive. Write, summarize, converse: generative.
- Cloud: elastic and fast to start. On-premises: control and steady use. Hybrid: two environments that exchange data and applications. Edge: local inference for latency, bandwidth, autonomy and privacy.
- A private cloud may be off premises.
- Eliminate by legal and physical constraints before comparing cost.
