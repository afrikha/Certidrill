An eight-GPU server can draw more than 12 kW, so power and cooling often decide how many GPUs a site can host before network ports or floor space do. This chapter covers objective 2.4.1: sizing racks and power feeds, choosing a cooling method, using power usage effectiveness (PUE) correctly, and judging a renewable energy claim. The Intersight power policies themselves are in chapter 36.

<!-- section: power-and-energy | objectives: 2.4.1 -->
## Power, energy and what each one limits

| Quantity | Unit | What it decides |
| --- | --- | --- |
| Power | W, kW | Whether the PSUs, the PDU, the circuit and the cooling can carry the load at a given moment |
| Energy | kWh, or joules (1 kWh = 3.6 MJ) | The electricity bill and the emissions over a period |
| Heat | kW of IT load, or BTU/h (1 kW = about 3,412 BTU/h) | The cooling capacity: practically all the power an IT device draws becomes heat |

A server that draws 12.5 kW for one hour uses 12.5 kWh and releases about 42,650 BTU/h that the room must remove.

AI workloads change the profile of the load as well as its size:

- **Training** keeps all the GPUs of a job busy together for hours or days, so the servers rise and fall as one. NVIDIA's [multi-node tuning guide](https://docs.nvidia.com/multi-node-nvlink-systems/multi-node-tuning-guide/power-thermals.html) describes the large power swings of synchronous workloads. Size for the maximum of the whole group, not for an average with some servers idle.
- **Inference** follows user demand. The peak decides the power and cooling capacity, the average decides the energy.
- **Idle GPUs** draw power without results, so better sharing (chapter 24) saves energy too.

Compare two platforms by the **energy per job**, not by their power:

| | Power during the job | Duration | Energy |
| --- | --- | --- | --- |
| Cluster A | 100 kW | 50 h | 5,000 kWh |
| Cluster B | 140 kW | 30 h | 4,200 kWh |

Cluster B needs a larger feed and more cooling, but uses less energy for the same result.

> **Exam trap.** kW and kWh answer different questions. A rack limit is in kW. A cost or carbon target over a year is in kWh.

<!-- section: rack-power | objectives: 2.4.1 -->
## Sizing racks and power feeds

The Cisco UCS C885A M8, the air-cooled eight-GPU server of the Cisco AI POD training design, shows the scale. Its [server specifications](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/hw/c885A/install/b_c885a-m8-server-hig/m_server-specifications.html) give a maximum system power of about 12.5 kW, six 3,000 W power supplies in 4+2 redundancy, 200–240 VAC input, and an operating range of 5 to 35 °C at sea level, reduced by 1 °C for every 304.8 m of altitude.

The [AI POD training design guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/cisco_ai_pod_for_training_design.html) plans a 256-GPU cluster with racks of 42 RU and 30 kW:

| Step | Calculation | Result |
| --- | --- | --- |
| Servers | 256 GPUs / 8 per server | 32 servers |
| Servers per rack | 30 kW / 12.5 kW = 2.4, rounded **down** | 2 servers, 25 kW |
| Server racks | 32 / 2 | 16 racks |
| Server power | 32 × 12.5 kW | 400 kW, before switches and storage |

The rack space is far from full: **power is the limit, not rack units**. A 40 kW rack would take three servers (37.5 kW) and reduce the count to 11 racks. The network counts too: the same guide allows about 3 kW for each N9364E-SG2 spine and 1.5 kW for each 9364D-GX2A leaf.

A room has several limits at once: the electrical supply divided by the PUE, the cooling capacity, and the racks. Calculate the number of servers for each limit, after you subtract the network and the storage. The smallest number decides.

**Redundancy** must be read against the way the supplies are cabled:

| Mode | Survives | Does not guarantee |
| --- | --- | --- |
| N+1, N+2 | The failure of one or two PSUs | The loss of a whole power feed |
| Grid (N+N) | The loss of one of two feeds, if each feed can carry the full load | A second failure, on the surviving feed |

With 4+2 supplies split three and three between feeds A and B, the loss of one feed leaves three supplies, 9 kW, where four (12 kW) are needed for the full load. To keep four supplies after the loss of any feed, spread them over a third feed, or use a server with more supplies. The same reasoning applies upstream: when racks have an A and a B feed, each feed must be able to carry the **whole** rack alone, so in normal operation neither may be loaded above half of its own rating.

When the feed cannot grow, the options are:

1. **Spread the servers** over more racks. This costs space and longer cables, and it must not break the rail-optimized cabling (chapter 21).
2. **Cap the power.** An Intersight [Power Group](https://intersight.com/help/saas/configure/power_groups) gives several devices one budget in watts, typically the limit of a rack PDU, and moves unused power to the chassis that need it. Its members are chassis, fabric interconnects and FEXes. **UCS C-Series servers and X-Series Direct are not supported.**
3. **Add circuits**, a facility project to plan long before the servers arrive.

A cap set too low reduces performance. In synchronous training, one capped server slows all the others, so apply the same limit to every server of the job.

> **Exam trap.** Dividing the rack budget by the server power and rounding up overloads the circuit. Round down, and add the switches, storage and management nodes of that rack.

<!-- section: cooling | objectives: 2.4.1 -->
## Choosing the cooling

| Method | How it works | Choose it when |
| --- | --- | --- |
| Air, hot aisle and cold aisle, with containment | Cold supply air and hot exhaust no longer mix | Densities the room airflow can still serve; the first improvement in an existing room |
| In-row cooling or rear-door heat exchanger | Heat is moved to water close to the rack; the servers stay air-cooled | Dense air-cooled racks in a room whose air handlers are at their limit |
| Direct-to-chip liquid cooling | Cold plates on GPUs and CPUs, a liquid loop and a coolant distribution unit (CDU) | High GPU density and rack-scale systems |
| Immersion | The servers sit in a dielectric fluid | Purpose-built sites with compatible hardware |

Cisco's [rack-scale FAQ](https://www.cisco.com/c/en/us/solutions/collateral/artificial-intelligence/cisco-secure-ai-factory-nvidia-rackscale-faq.html) (October 2026) says that rack-scale systems such as NVIDIA NVL72 can exceed 200 kW per rack, and calls liquid cooling "a system-level requirement rather than an option". The [liquid-cooled HGX B300 server](https://www.cisco.com/site/us/en/solutions/global-partners/supermicro/nvidia-hgx-b300-liquid-cooled-ds.html) in Cisco's catalog fits eight GPUs in 4U instead of the 8U of its air-cooled equivalent. It needs a facility water loop, or a liquid-to-air sidecar where there is none. A CDU [passes the heat of the server loop to facility water or to air](https://docs.nvidia.com/dsx-exchange/bms-integration). With the second type, the air handlers of the room must remove all this heat.

Check these prerequisites before you recommend liquid cooling:

- facility water or space for a sidecar, CDU capacity and CDU redundancy;
- leak detection and maintenance procedures;
- **residual air cooling**: direct-to-chip systems still have fans for the parts without a cold plate, so the room keeps some air cooling, and this share of the heat can limit the number of racks;
- floor loading and pipe routes.

Three air-side measures often come first because they are cheap:

- **Containment and blanking panels.** ENERGY STAR reports [cooling savings of 10 to 35 %](https://www.energystar.gov/products/data_center_equipment/16-more-ways-cut-energy-waste-data-center/containmentenclosures) for hot and cold aisle layouts, and containment goes further.
- **A higher supply temperature.** The range recommended by ASHRAE is [64.4 to 80.6 °F](https://www.energystar.gov/products/data_center_equipment/5-simple-ways-avoid-energy-waste-your-data-center/raise-temperature) (18 to 27 °C), **measured at the server inlet**, not at the return of the air handler.
- **Economizers**, which use outside air, or outside conditions through the cooling towers, instead of running the chillers. Warmer supply temperatures increase the hours when they can run. [Water-side economizers](https://www.energystar.gov/products/data_center_equipment/16-more-ways-cut-energy-waste-data-center/consider-water-side-economizers) with evaporative towers use a great deal of water, which matters in a dry region.

> **Exam trap.** The warmest permitted inlet temperature is not always the most efficient. Above a certain point the server fans speed up, and their extra power can cancel the savings made on the chillers.

<!-- section: pue | objectives: 2.4.1 -->
## Power usage effectiveness

PUE is "the ratio of total energy used by a data center facility to the energy delivered to IT equipment" ([ENERGY STAR](https://www.energystar.gov/products/data_center_equipment/16-more-ways-cut-energy-waste-data-center/reduce-energy-losses-power-distribution-units-pdus)):

```text
PUE = total facility energy / IT equipment energy

Facility 1,300 MWh, IT 1,000 MWh:  1,300 / 1,000 = 1.30
Overhead (cooling, UPS, distribution, lighting) = 0.30 kWh for each IT kWh
```

The best possible value is 1.0, and **lower is better**. Servers, storage and switches are on the IT side. Chillers, pumps, air handlers, UPS losses, transformers and lighting are the overhead.

Use PUE to turn an IT load into a facility load. For the 400 kW of servers above:

| PUE | Facility power | Difference over a year of constant load |
| --- | --- | --- |
| 1.60 | 640 kW | |
| 1.35 | 540 kW | 100 kW × 8,760 h = 876 MWh less |

PUE has limits that exam scenarios use:

- It measures the **building, not the computing**. Ten racks of idle GPUs have the same effect on PUE as ten racks of useful work.
- **Reducing the IT load can raise the PUE.** A site at 1,000 MWh of IT and 300 MWh of overhead (1.30) consolidates to 800 MWh of IT and 280 MWh of overhead. Its PUE becomes 1,080 / 800 = 1.35, yet it uses 220 MWh less. The opposite also happens: the same site adds 400 MWh of new servers and only 50 MWh of overhead. Its PUE falls to 1,750 / 1,400 = 1.25, and it uses 450 MWh more.
- **Server fans count as IT energy.** Moving to liquid cooling removes much of that fan power from the denominator, so PUE can stay flat while the total falls. Compare total energy as well.
- It says nothing about the **source** of the electricity or about water.
- Compare annual values: a cold night with the economizer running flatters the site.

> **Exam trap.** When a proposal lowers total energy and raises PUE, it is still the more efficient choice for the same work. Look at the total and at the energy per job before you look at the ratio.

<!-- section: renewable | objectives: 2.4.1 -->
## Renewable energy and carbon

Emissions depend on two factors that must be multiplied:

```text
Emissions = IT energy x PUE x carbon intensity of the electricity

Site A: 1,000 MWh x 1.2 x 500 kg/MWh = 600 t CO2e
Site B: 1,000 MWh x 1.5 x  50 kg/MWh =  75 t CO2e
```

Site B has the worse PUE and one eighth of the emissions. When the requirement is carbon, the electricity source can outweigh the building. For capacity or cost, PUE and hardware efficiency matter more.

| Approach | What it gives | Limit |
| --- | --- | --- |
| On-site generation, such as solar | Local, visible, reduces the grid draw | Small compared with an AI cluster, and variable |
| Purchase contract with a wind or solar developer | Large volumes, helps finance new plants | The energy is usually matched over a year: at night the site may still run on the regional grid mix |
| Site in a region with a low-carbon grid | Lower emissions at every hour | Latency, data residency, available power |

Cisco's own [data center sustainability paper](https://www.cisco.com/c/en/us/solutions/collateral/enterprise/cisco-on-cisco/cisco-it-dc-sustainability-wp.html) combines these levers with air-side economizers, fewer sites and newer servers. Its largest data center is designed for a PUE below 1.35.

**Workload placement** is the lever of the AI team. Training and batch inference can be delayed or moved to a site and an hour with cleaner electricity, provided that the data may move and that checkpoints allow a pause. Interactive inference must stay close to its users and follows their schedule.

> **Exam tip.** Renewable energy does not add capacity to a rack or remove heat. If the scenario describes a tripped circuit or a hot spot, a renewable contract is never the answer.

<!-- section: measure-and-choose | objectives: 2.4.1 -->
## Measuring with Cisco tools, then choosing

- **Intersight** separates the two quantities in its [metrics catalog](https://intersight.com/help/saas/monitoring/monitoring_supported_metrics/monitoring_supported_metric): `hw.host.power` is the instantaneous power of a server in watts, `hw.host.energy` its energy in joules, and `hw.gpu.power` the power of a GPU in watts. The [energy tutorial](https://intersight.com/help/saas/monitoring/monitoring_tutorial_user_stories/tutorial_analyzing_energy_consumption) charts the **sum of energy**, then groups by host name to find the top consumers.
- **Nexus Dashboard** has an Energy Management function that follows the energy use and carbon impact of sites and devices, and it can use a Panduit PDU as a source ([data sheet](https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/nexus-dashboard/datasheet-c78-744371.html)).
- **The facility side of PUE** (chillers, UPS losses) comes from the building meters, not from the server and switch metrics above.

| Requirement in the scenario | Answer |
| --- | --- |
| Rack limited to 30 kW, 12.5 kW servers | Two servers per rack, more racks |
| Keep running at full load after losing feed A | Grid redundancy, with feed B sized for the whole load |
| Rack-scale system above 100 kW per rack | Direct-to-chip liquid cooling, with facility water and CDUs |
| Hot spots in an air-cooled room with spare cooling capacity | Containment and blanking panels before new air handlers |
| Lower the overhead of the building | Economizers, warmer supply air, efficient UPS and distribution: the PUE levers |
| Lower the UPS losses of a cluster that will grow | Modular UPS: [efficiency generally drops](https://www.energystar.gov/products/data_center_equipment/16-more-ways-cut-energy-waste-data-center/reduce-energy-losses-uninterruptible-power-supply-ups-systems) below 50 % of the UPS capacity |
| Lower the emissions of a training job that can wait | Low-carbon site or hours, then the total energy of the job |
| Several X-Series chassis that share a PDU limit | Intersight Power Group |

<!-- section: key-points -->
## Key points

- Power (kW) limits racks, feeds and cooling. Energy (kWh) decides cost and emissions. Compare platforms by energy per job.
- A C885A M8 draws up to about 12.5 kW: two fit in a 30 kW rack. Always round down and count the switches.
- N+1 or N+2 covers PSU failures. Grid redundancy, with each feed sized for the full load, covers the loss of a feed.
- Containment and inlet temperature come first for air cooling. Rack-scale systems need direct-to-chip liquid cooling, which still leaves some heat to the air.
- PUE = facility energy / IT energy, at best 1.0. It ignores useful work, carbon and water, and it can rise when the IT load falls.
- Emissions = IT energy × PUE × carbon intensity. A clean grid can outweigh a better PUE.
- Intersight Power Groups cap chassis, fabric interconnects and FEXes under one budget, not C-Series servers.
