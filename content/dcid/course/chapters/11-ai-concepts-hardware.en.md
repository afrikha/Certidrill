A design starts with what the business asks for, not with a product. This chapter shows how to turn a request into testable requirements, a method that every other chapter applies. It then covers AI applications, training and inference, and what GPUs, DPUs and SmartNICs take over from the CPU. Chapter 12 covers the network, and chapter 26 the servers.

<!-- section: reading-requirements -->
## From a request to testable requirements

"We need a fast and resilient platform for AI" can't be designed or checked. Rewrite each wish so that a proposal either passes or fails:

| Wish | Testable requirement |
| --- | --- |
| "Fast" | 95 % of the answers in less than 200 ms, with 400 users at once |
| "Resilient" | The loss of one server or one switch interrupts no user session for more than 5 seconds |
| "Scalable" | From 32 to 128 GPUs without moving existing servers or cables |
| "Secure" | The administrators of the servers can't disable the filtering |

Then separate three things:

- **Requirements**: what the platform must do, and how well.
- **Constraints**: what the design can't change, such as 20 kW per rack, two sites 40 km apart, or eight free switch ports.
- **Assumptions**: what nobody has confirmed. Write them down, because the design fails if one is false.

Next, ask the same four questions about each option:

| Question | Example of an answer |
| --- | --- |
| Which requirement does it meet? | Two leaf switches: the loss of one switch |
| What is its limit? | Half of the bandwidth remains after the loss |
| What does it cost? | Twice as many leaf ports, optics and cables, one more device to operate |
| How does it fail? | Both leaf switches fail together if they share a power feed |

The right option is the one that breaks no requirement. Extra capability that nobody asked for isn't a quality: it is a cost, and often a new way to fail.

> **Exam trap.** Don't add a requirement that the stem doesn't state. If nothing asks for a second site, "it has no disaster recovery" isn't a reason to reject an option.

<!-- section: applications-uses | objectives: 1.1.1 -->
## Applications: read the constraint, not the sector

For a designer, the sector matters less than **who waits for the result, and for how long**.

| Application | Example | When the result is needed | What dominates the design |
| --- | --- | --- | --- |
| Fraud detection, credit risk | Bank | During the payment | Response time, redundancy |
| Quality control by camera | Factory | Before the part leaves the line | Processing close to the cameras |
| Demand forecasting | Retail | Every night | Finishing in the time window, at low cost |
| Chat assistant, summaries, translation | Any | While the user reads | GPU memory, response time, number of users |
| Building or adapting a large model | Research, large companies | At the end of the job, days later | GPU-to-GPU network, storage, power |

Cisco's page on [AI workloads](https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-workloads.html) separates **real-time inference**, which must answer quickly, from **batch inference**, which processes large volumes when speed matters less, such as overnight scoring.

One application can therefore need two designs. Scoring each card payment needs redundant servers. Scoring a full year of past payments for an audit needs cheap throughput, and a job that fails can simply start again.

> **Exam tip.** Look for the verb. "Answer" and "block" point to real-time inference, "score every night" to batch inference, "build" and "adapt the model" to training.

<!-- section: learning-concepts | objectives: 1.1.2 -->
## Machine learning, deep learning, training and inference

**Machine learning** is the part of artificial intelligence in which a model learns from data instead of following written rules. **Deep learning** is the part of machine learning that uses neural networks with many layers.

| | Classical machine learning | Deep learning |
| --- | --- | --- |
| Suits | Simple data, or data already well prepared | Large volumes of data, structured or not, and unclear features: images, sound, text |
| Usual hardware | CPUs are often enough | GPUs |

The first line follows a Cisco paper on [AI/ML trends](https://www.cisco.com/c/en/us/solutions/collateral/executive-perspectives/ai-ml-overview-of-industry-trends.html). So "machine learning" in a stem doesn't prove that GPUs are needed.

**Training** calculates the parameters of a model from existing data. **Inference** uses the trained model to make predictions on new data, without changing it. **Fine-tuning** is a shorter training that starts from an existing model. For a large model, Cisco's AI POD guide gives 32 to 64 GPUs as typical.

| | Training | Inference |
| --- | --- | --- |
| Who waits | A team, for the end of the job | A user or an application, for each answer |
| Main measure | Job completion time | Response time, and requests per second |
| GPUs | Many GPUs work on the same job | Often one GPU or one server per copy of the model |
| Dependence between GPUs | Strong: each step waits for the slowest GPU | Weak between copies: each request is independent |
| Traffic | Between servers, large and synchronized | Between users and servers, small for each request |
| Loss of one server | The job stops, then restarts from its last saved state (checkpoint) | The other copies answer, if there are any |

So **redundancy has a different meaning**. For inference, it is a second copy of the model on another server, behind a load balancer. For training, it is regular checkpoints on shared storage, and a network that still works, more slowly, after a failure.

There is an exception. When a model is split over several servers, or when reading the prompt and generating the answer run on different machines, inference also needs RDMA between servers. Without it, NVIDIA's [disaggregated serving](https://docs.nvidia.com/dynamo/dev/kubernetes/disaggregated-serving) falls back to TCP, and the transfers can dominate the response time.

> **Exam trap.** "Inference is light, so one server is enough" ignores availability. When the only server fails, the users have no service. A training job only loses the work done since its last checkpoint.

<!-- section: gpus | objectives: 1.1.3 -->
## GPUs: parallel calculation, and memory

The CPUs of a GPU server run the operating system, move the data and prepare it. The **GPUs** (graphics processing units) apply the same operation to many numbers at once, which is what neural networks need. A CPU that is too slow leaves GPUs idle.

Three figures decide the design:

1. **GPU memory.** The model and its working data must fit. If they don't, the model is split over several GPUs.
2. **Number of GPUs that must work together**, and whether one server can hold them.
3. **Power and heat** (chapter 12).

| Where the GPUs are | How they exchange data | Use it when |
| --- | --- | --- |
| Same server, with a GPU interconnect such as NVLink | Directly between GPUs, without the network adapters | The job fits in one server |
| Same server, without this interconnect | PCI Express, more slowly | Independent services on each GPU |
| Different servers | Network adapters and switches | The job needs more GPUs than one server holds |

```text
Model weights                                90 GB
Working memory for the planned users         22 GB
Total for one copy                          112 GB
Memory of one GPU                            96 GB  -> does not fit

Two GPUs per copy, eight GPUs per server  -> 4 copies per server
Peak load = 5 copies                      -> 2 servers
Loss of one server: 4 copies left, 5 needed -> 3 servers
```

Size in this order: the model, the load, then the failure.

> **Exam trap.** If a model doesn't fit in one GPU, adding more copies changes nothing, because each copy needs all the memory. Choose a GPU with more memory, or split one copy over several GPUs.

<!-- section: dpus-smartnics | objectives: 1.1.3 -->
## DPUs and SmartNICs: infrastructure work away from the CPU

A **SmartNIC** or a **DPU** (data processing unit) is a network adapter with its own programmable processors. It can take over network, storage and security functions that would otherwise use the CPUs of the server. The exam topic puts the two words together, so read the function in the stem, not the label.

NVIDIA BlueField shows how one card can play two roles. In [DPU mode](https://networking-docs.nvidia.com/doca/archive/3-6-1/bluefield-modes-of-operation), its own Arm processors are active, and all the network traffic of the server passes through a virtual switch that they control. A stricter variant, **Zero Trust mode**, takes the control of the card away from the server: it can't own the port or flash the firmware, for example. In NIC mode, the Arm processors are inactive, and the card is a fast adapter. NVIDIA calls the versions intended for traffic between GPUs [SuperNICs](https://networking-docs.nvidia.com/bf3dpu/introduction), and they ship in NIC mode.

Cisco's [AI POD design guide for training](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html) places them accordingly: SuperNICs on the network between GPUs, and DPUs on the network toward users and storage.

A DPU can also sit in a switch. The [Cisco N9300 Series Smart Switches](https://www.cisco.com/c/en/us/products/collateral/switches/9300-series-smart-switches/n9300-series-smart-switch-faq.html) combine switching with DPUs. Their first use is stateful Layer 3 and Layer 4 segmentation at the top of the rack. The DPUs stay powered down until the Cisco Hypershield services, a separate subscription, are enabled.

| Option | Requirement it meets | Limit and cost | If it fails |
| --- | --- | --- | --- |
| Software on the server CPU | Few servers, moderate traffic | Uses CPU cores; an administrator of the server can stop it | Affects this server |
| Fast adapter (SuperNIC, NIC mode) | RDMA between GPUs at full speed | No separate control point | The GPU behind it loses its path |
| DPU in the server | CPU relief, control separated from the server | One card per server, its own software to update | The server loses the paths of this card |
| DPUs in the top-of-rack switch | Stateful filtering for all servers of the rack, nothing to install on them | Doesn't filter traffic that stays inside one server | Affects the rack, unless a second switch takes over |

> **Exam trap.** A DPU doesn't replace a GPU. It runs no training and doesn't enlarge the GPU memory.

<!-- section: worked-example | objectives: 1.1.1, 1.1.2, 1.1.3 -->
## Worked example: one request, two workloads

A regional bank wants "an AI platform for fraud". After the interviews, the requirements are:

1. Each card payment is scored in less than 50 ms, and scoring continues in a site after the loss of one server.
2. The model is retrained each month within 48 hours. The job uses four GPUs and takes about 30 hours.
3. The filtering of the traffic between applications is enforced on each server, but the server administrators can't disable it.
4. The existing data center network is kept. No new fabric is approved this year.

| Option | Verdict |
| --- | --- |
| A. One server with eight GPUs for scoring and training | Fails requirement 1: the loss of this server stops the scoring |
| B. A 64-GPU cluster with its own network between GPUs, and scoring on the same cluster | Fails requirement 4: it needs a new fabric. |
| C. Two small inference servers, one training server with four GPUs, filtering by an agent in the operating system | Meets 1, 2 and 4. Fails requirement 3: an administrator can stop the agent |
| D. The servers of option C, with a DPU in each server that enforces the filtering | Meets all four |

Training fits in one server, so the existing network is enough. If the job stops after 15 hours and restarts from zero, it ends after 45 hours, still within the limit. Option D costs one card per server, and one more software platform to keep up to date.

Now change one requirement: training must use 32 GPUs. With eight GPUs per server, the job needs four servers, and the traffic between GPUs enters the network. The questions of chapter 12 begin.

<!-- section: key-points -->
## Key points

- Turn each wish into a requirement that can pass or fail.
- For an application, ask who waits for the result and for how long.
- Deep learning is a part of machine learning. Classical machine learning often runs on CPUs.
- Training: one job, many dependent GPUs, job completion time, checkpoints. Inference: independent requests, response time, several copies.
- Size GPUs in this order: memory for one copy, load at the peak, load after a failure.
- GPUs calculate. DPUs and SmartNICs take network, storage and security work away from the CPU, in a server or in a switch.
