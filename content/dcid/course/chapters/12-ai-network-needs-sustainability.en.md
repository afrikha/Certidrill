A network that serves an ordinary data center well can slow down a GPU cluster badly, and the reason is the shape of the traffic, not its volume alone. This chapter turns that traffic into design decisions: which network each flow uses, which ratio each network needs, and what is left after a failure. It then covers operational sustainability: how to keep the platform efficient in energy, and manageable by its team, for years. The transport protocols are in chapter 13, and the lossless classes in chapter 19.

<!-- section: traffic-to-requirement | objectives: 1.1.4 -->
## From the traffic to the requirement

In a **training** job spread over several servers, the GPUs calculate, then exchange their results, then start again. Cisco's paper on [AI/ML network challenges](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-addressing-ai-ml-network-challenges.html) describes the traffic of this exchange. Each property leads to one design decision:

| Property of the traffic | Why it hurts an ordinary network | Design decision |
| --- | --- | --- |
| All GPUs send at the same time | An oversubscribed uplink counts on hosts that don't all send together | No oversubscription between GPU servers |
| Few flows, each very large | A hash that places two of them on one link fills it while another link stays idle | Load balancing that takes the link load into account |
| Little variation between headers (low entropy) | The hash has few values to work with | Same decision, or a hash on another field (chapter 13) |
| The slowest transfer delays every GPU | A good average hides a bad tail latency | Judge the design on job completion time |
| RDMA suffers when packets are lost | One drop delays the whole exchange | A lossless class, with congestion signaled early |

**Inference** gives a different list. Each request is small and independent, users come from outside the cluster, and an interruption is visible at once. The network needs redundancy, low latency toward the users, load balancing and security. Cisco's design guide for training notes that inference can use existing 100 or 200 GbE data center fabrics.

> **Exam trap.** "The average link load is only 30 %" doesn't justify oversubscription for training. The GPUs send together, in bursts at full speed, so the peak decides.

<!-- section: which-network | objectives: 1.1.4 -->
## Shared network or separate networks

AI designs name networks after their role:

| Network | Carries | Needs |
| --- | --- | --- |
| **Backend**, between GPUs of different servers | RDMA exchanges of training | Non-blocking, lossless, isolated |
| **Frontend**, toward users and the rest of the data center | Requests, orchestration, in-band management, often storage | Redundant, secured; may be oversubscribed |
| **Storage**, dedicated or part of the frontend | Reading data, writing checkpoints | Enough bandwidth per server; a lossless class if RDMA is used |
| **Out-of-band management** | Management ports of servers and switches | Independent of the others (chapter 111) |

The first design question is whether the backend must exist, and whether it must be separate.

| Option | Requirement it meets | Limit and cost | If it fails |
| --- | --- | --- | --- |
| No backend | Inference, or training that fits in one server | Jobs can't grow beyond one server | Loss of one server |
| One shared network for everything | A small cluster, a limited budget, few ports | GPU exchanges compete with users and storage; QoS is needed everywhere | One fault affects every kind of traffic |
| Separate backend | Large training jobs, predictable duration | More adapters, switches and optics; one more fabric to operate | Training stops, users aren't affected |

Cisco's [networking blueprint for AI/ML](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-data-center-networking-blueprint-for-ai-ml-applications.html) shows both models: a shared 100G network for 1,024 GPUs in 128 servers, with two 100G ports per server, and a separate backend with one 400G port per GPU. The bandwidth is very different: 25 Gbps per GPU in the first design (200 / 8), and 400 Gbps in the second.

Cisco's [AI POD design guide for training](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html) gives starting values, some of them from NVIDIA's reference architecture:

| Network | Starting value | Subscription |
| --- | --- | --- |
| Backend | 200 or 400 Gbps per GPU, depending on the server | 1:1 |
| Storage | At least 12.5 Gbps per GPU | According to the storage design |
| Frontend with training and inference | At least 25 Gbps per GPU | 4:1 is a safe start |

A figure in the stem always takes precedence.

> **Exam trap.** "Shared" doesn't mean "wrong". A stem that insists on few ports and one small training job can justify a shared network with QoS.

<!-- section: sizing-failure | objectives: 1.1.4 -->
## Sizing, then losing a device

A leaf is **non-blocking** when its uplinks carry as much bandwidth as its server ports. With 400G everywhere, half of the ports go to the servers. The number of spines doesn't change the ratio in normal operation, but it decides what is left after a failure:

```text
128 GPUs with one 400G port each, switches with 64 ports of 400G
4 leaves: 32 ports to servers and 32 uplinks on each

                       2 spines          4 spines
Links per leaf-spine   16                8
Spine ports used       64 of 64          32 of 64
Normal operation       1:1               1:1
One spine lost         16 uplinks, 2:1   24 uplinks, 1.33:1
Bandwidth left         50 %              75 %
Switches               6                 8
```

Two spines meet "non-blocking" with the fewest devices. Four spines cost two more switches, meet "keep at least 70 % after the loss of a spine", and leave free ports for growth, with the same 128 cables.

Server connections follow another logic:

- **Frontend**: each server has two adapters or ports, connected to two leaf switches. The loss of a leaf halves the bandwidth, and the service continues.
- **Backend**: each GPU normally has one port, connected to one leaf. The loss of a leaf disconnects its GPUs. Cisco's paper warns that the whole training job halts even if a single GPU is cut off, for example by a failed link to its leaf. Plan for it with regular checkpoints and spare capacity.
- **Between leaf and spine**: a failed link doesn't stop the job, but its spine can receive more traffic than it can send on to that leaf. **Weighted ECMP** sends less traffic to this spine.

The wiring decides who is affected. If each server spreads its ports over several leaves (a rail-optimized design), the loss of a leaf takes some GPUs away from every server. If each server uses one leaf, it takes entire servers away and leaves the others intact.

> **Exam tip.** A question on redundancy in the backend usually wants the consequence: how much bandwidth is left, which jobs restart. A question on redundancy in the frontend wants two independent paths.

<!-- section: sustainability-energy | objectives: 1.1.5 -->
## Operational sustainability: energy

For energy, separate three measures:

| Measure | Question it answers | Limit |
| --- | --- | --- |
| Power, in kW | Do the rack, the feed and the cooling support the load? | Says nothing about the useful work |
| Energy, in kWh | How much does a job or a year of service use? | Needs a period |
| **PUE** | How much energy does the building add to the IT equipment? | Ignores idle servers and the source of the electricity |

Power usage effectiveness is the [total energy of the facility divided by the energy delivered to the IT equipment](https://www.energystar.gov/products/data_center_equipment/16-more-ways-cut-energy-waste-data-center/reduce-energy-losses-power-distribution-units-pdus). It approaches 1 as the building becomes more efficient.

A network can waste the energy of all the GPUs that wait for it. An example:

```text
Servers: 400 kW     PUE: 1.3

                       Oversubscribed    Non-blocking
Network                10 kW             20 kW
Duration of the job    100 h             80 h
IT energy              41,000 kWh        33,600 kWh
Facility energy        53,300 kWh        43,680 kWh
```

The network with twice the power uses 18 % less energy for the same job. Compare the **energy per job**, never the power of the switches alone.

> **Exam trap.** A better PUE doesn't always mean less energy. PUE compares the building with its IT load. Removing idle servers lowers the total, yet it can raise the PUE, because the cooling and the lighting don't shrink as much.

<!-- section: sustainability-operations | objectives: 1.1.5 -->
## Operational sustainability: utilization, life cycle and team

Cisco's paper on [the sustainability of its own data centers](https://www.cisco.com/c/en/us/solutions/collateral/enterprise/cisco-on-cisco/cisco-it-dc-sustainability-wp.html) shows the levers of an operator: fewer sites, high utilization of the space and power that are paid for, containment of the cold air, outside air when the climate allows it, replacement of old equipment by more efficient models, reuse of what is removed, and renewable electricity.

| Goal | Design decision | What it costs, or its limit |
| --- | --- | --- |
| Fewer idle GPUs | Inference by day and training by night on the same servers; several services on one GPU | Scheduling, isolation between teams |
| Less cooling energy | Containment of hot and cold air, before new cooling units | Work in the room |
| Racks that respect their limit | Fewer GPU servers per rack, more racks | Space, longer cables |
| Growth without replacement | Leaf and spine blocks, free spine ports, modular chassis | Ports paid before they are used |
| Lower emissions | Renewable electricity; jobs that can wait moved to a cleaner site or hour | Doesn't reduce the consumption itself |
| A small team | Same switches, tools and templates in every network | Less freedom to optimize each one |
| Decisions based on facts | Energy measured by device and by site | Sensors, intelligent power units |

The last two lines matter as much as the energy. A fabric that only one engineer understands isn't sustainable. [Nexus Dashboard](https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/nexus-dashboard/datasheet-c78-744371.html) serves both goals: its Energy Management function follows energy use and carbon impact by site and by device, and its AI functions show congestion through ECN and PFC counters.

> **Exam trap.** Renewable electricity reduces emissions. It gives no extra kilowatt to a rack at its limit and removes no heat. Match the lever to the requirement.

<!-- section: worked-example | objectives: 1.1.4, 1.1.5 -->
## Worked example: a first training cluster

A research institute buys eight servers with eight GPUs, one 400G backend port per GPU. Every candidate switch has 64 ports of 400G. The requirements:

1. A job on all 64 GPUs has no oversubscription between any two servers.
2. After the loss of one backend switch, at least four servers can restart a job among themselves.
3. The cluster can double by adding switches, without moving an existing cable.
4. The backend starts with at most four switches, because of the power available.

| Option | Verdict |
| --- | --- |
| A. One switch, 64 ports to servers | Meets 1 and 4 with the least power. Fails 2: its loss stops everything. Fails 3: no free port |
| B. Two leaves connected to each other by 32 links | Meets 1, 2 and 4. Fails 3: all ports are used, so two more leaves have nowhere to connect |
| C. Two leaves with 32 uplinks each, two spines | Meets all four |
| D. Two leaves with 16 uplinks each, two spines | Fails 1: 32 ports to servers for 16 uplinks is 2:1 |
| E. Two leaves with 32 uplinks each, four spines | Meets 1, 2 and 3. Fails 4: six switches |

In option C, servers 1 to 4 use the first leaf, and servers 5 to 8 the second. Each leaf has 16 links to each spine:

- **Loss of a leaf**: four servers remain, with their full bandwidth.
- **Loss of a spine**: all servers remain, at 2:1 between the leaves.
- **Growth to 128 GPUs**: two more leaves add 64 uplinks. The spines have used 32 ports each and take 32 more, so they are full. Beyond this point, more spines are needed.

If requirement 3 disappears, option B wins: the same bandwidth with two switches instead of four, so less power and less to operate.

<!-- section: key-points -->
## Key points

- Training traffic is synchronized, made of few large flows, and sensitive to loss. It needs a non-blocking, lossless network with good load balancing.
- Inference needs redundancy, latency and security, and often fits on the existing fabric.
- A separate backend is justified by training over several servers, not by the word AI.
- The number of spines decides the bandwidth left after a failure: 50 % with two, 75 % with four.
- PUE measures the building, kWh per job measures the work, and kW limits the rack.
- A stronger network can reduce total energy, because GPUs that wait still use power.
- Sustainable also means operable: few designs, shared tools, measured energy, planned growth.
