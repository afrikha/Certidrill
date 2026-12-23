"Two data centers" is not a requirement. The business says how much data it may lose, how long a service may stop, and which events it must survive. This chapter covers objective 1.7.2: recovery site or active/active, what replication and distance allow, how to avoid split brain, and what each site must carry alone. Chapter 110 explains how fabrics are joined, chapter 16 how an address moves.

<!-- section: recovery-objectives | objectives: 1.7.2 -->
## Start with RPO, RTO and the event

Two figures come from the business, for each application (definitions of NIST SP 800-34):

| Objective | Question | Measured | Decided mostly by |
| --- | --- | --- | --- |
| **RPO**, recovery point objective | How much data may be lost? | Backward from the outage, to the last recoverable copy | Replication and backup |
| **RTO**, recovery time objective | How long may the service be unavailable? | Forward from the outage, to the return of the service | Standby equipment, automation, traffic redirection |

The two are independent. Synchronous copies in a room without servers give an RPO of zero and an RTO of days. Two busy sites that exchange a copy every hour give a short RTO and at least an hour of possible loss.

The RTO also has a ceiling, the **maximum tolerable downtime** of the business process. If the process can stop for 8 hours, and the staff needs 3 hours to enter the missing work again, the RTO is 5 hours at most.

The last input is the **event to survive**: a flooded building and a regional disaster need different distances. NIST wants the alternate site in an area unlikely to be affected by the same hazard. Two buildings on one river bank are one risk.

NIST's planning process puts these figures early: policy, business impact analysis, preventive controls, recovery strategies, written plan, tests and training, maintenance.

> **Exam trap.** "No committed transaction may be lost" is an RPO. "The service must be back within ten minutes" is an RTO. An answer that improves only the other figure is wrong.

<!-- section: recovery-sites | objectives: 1.7.2 -->
## Recovery sites: cold, warm, hot, mirrored

NIST SP 800-34 describes the classic levels:

| Site | What is ready | Recovery | Cost | Choose it when |
| --- | --- | --- | --- | --- |
| **Cold** | Space, power, cooling | Long: equipment must be found and installed | Lowest | Days of interruption are acceptable |
| **Warm** | Part of the hardware, software and links | Medium: complete it, then restore the data | Medium | Hours to days are acceptable |
| **Hot** | Full equipment, recent data, support staff | Short: apply the last changes, redirect users | High | Short interruption, small loss of data |
| **Mirrored** | Identical site with real-time mirroring | Close to none | Highest | Nearly no interruption, nearly no loss |

A hot site may be idle or share the production load. NIST's example of the second kind is what network designers call active/active: two identical systems in production, each **built to handle the full workload**.

| | Active/standby | Active/active |
| --- | --- | --- |
| Normal use of the second site | Little or none, or test systems | Serves users every day |
| Does recovery work? | Known only if tested | Paths proven daily; full load on one site still needs a test |
| Capacity | Second site sized for the recovered applications | **Each site sized for the whole critical load** |
| Complexity | Lower | Higher: data written in two places, traffic steering, firewall paths, arbitration |

Active/active is the answer when the RTO excludes a long restart, or when the second site must earn its cost, not by default.

> **Exam trap.** Two active sites that each run at 70 % don't protect each other: the survivor would need 140 %. With two equal sites, the critical load of each must stay at or below 50 %. With three, the limit is about 66 %.

<!-- section: replication | objectives: 1.7.2 -->
## Replication: the distance decides the RPO

| | Synchronous | Asynchronous |
| --- | --- | --- |
| When the write is confirmed | After **both** sites hold it | After the local site holds it; the copy follows |
| RPO | Zero | The replication lag, above zero |
| Effect of distance | Every write waits for a round trip | None on the application |
| Bandwidth | Must follow the write **peaks**, or the application slows down | Must exceed the average, or the lag grows |

Light in fiber needs about 5 ms for a round trip between points 500 km apart, before any equipment. An older Cisco interconnection guide places synchronous replication between 50 and 300 km. The real limit is that of the **storage product**: the FlashStack design validated by Cisco with synchronous arrays accepts at most **5 ms of round-trip time**. Compare the measured time with the limit in the stem.

For asynchronous copies, compute the loss and the bandwidth:

```text
Copy cycle starts every     10 minutes
Transfer of one cycle        5 minutes
Site lost just before the end of a transfer:
  last complete copy = state 10 + 5 = 15 minutes old   -> RPO achieved: 15 minutes

Changed data per hour      450 GB
Average bandwidth          450 x 8 / 3600 = 1 Gbps
```

An interval of 10 minutes doesn't give an RPO of 10 minutes: add the transfer time. A link that carries only the average can't catch up after an interruption.

> **Exam trap.** Replication is not a backup. A deleted table or an encrypted file is copied faithfully to the other site. Human error and ransomware call for point-in-time copies, isolated from production (NIST SP 800-209).

<!-- section: split-brain | objectives: 1.7.2 -->
## Split brain and the third site

When the link between two active sites fails, neither can tell a broken link from a destroyed site. If both continue to write, the copies diverge: this is **split brain**.

The remedy is an arbiter, called witness, mediator or quorum according to the product:

| Event | What the arbiter does |
| --- | --- |
| One site is lost | It confirms that the survivor may continue, without a human decision |
| The link between the sites is lost, both sites run | It lets **one** side serve the data, so that both never write independently |

The FlashStack design requires a **third site in a separate failure domain**, and an independent path from each data center to the arbiter. An arbiter in site A, or reached only through site A, disappears with site A, exactly when site B needs it.

Without an arbiter, two choices remain:

- **A human decides.** Safe for the data, but the RTO now includes a phone call.
- **Writes stop when the copy stops.** NIST SP 800-209 calls this automated I/O suspension. The RPO stays at zero, but a failure of the *link* stops production.

<!-- section: network-role | objectives: 1.7.2 -->
## What the network must provide

**1. The addresses after a failover.**

| Method | Meets | Limits |
| --- | --- | --- |
| **Same subnet in both sites** (stretched segment) | Machines keep their addresses; live migration, automatic restart | Larger failure domain if flooding crosses; traffic may enter by the wrong site (chapters 16 and 110) |
| **Same subnet, active in one site at a time** | Addresses kept, no stretched segment | The whole subnet moves together, with its routes, by a tested procedure |
| **Different subnets, change in DNS** | Independent sites, any distance | Clients keep the old answer for its time to live; applications with fixed addresses fail |
| **Application active in both sites** | Nothing to restart | It must accept writes in two places, or send them to one |

**2. The entry point.** If both sites advertise the same prefix, the WAN chooses. Host routes (chapter 16) or one preferred site per subnet bring users to the server's site.

**3. The firewalls.** State must follow the traffic. Options of Cisco's Multi-Pod service node guide:

| Firewall design across two sites | Advantage | Price |
| --- | --- | --- |
| One active/standby pair, a unit in each site | No asymmetric path: only one active unit | Traffic of the other site crosses the interconnection twice |
| One active/active cluster over both sites | State shared; the owner of a connection handles both directions | About 20 ms of round trip at most for the cluster link; some traffic redirected between sites |
| An independent pair in each site | Sites fail separately | **State isn't shared**: steer both directions to the same pair; sessions are lost with a site |

**4. The failure domain.** Two sites under one controller cluster share every configuration mistake. ACI Multi-Pod (one APIC cluster, up to 50 ms of round trip) suits active/active sites in one region. ACI Multi-Site or VXLAN EVPN Multi-Site keeps a separate control plane per site, which suits a recovery site. Both can be combined.

Size the interconnection for the bad day: peak replication, traffic that enters by the wrong side, and storage access from the other site when only the array of a site has failed. That last case requires **uniform access**, with hosts connected to both arrays. With non-uniform access, a host reaches only the local array and loses its volumes with it.

> **Exam trap.** Storage with an RTO of zero doesn't give the application the same RTO. In the FlashStack design, virtual machines of a lost site restart on the other in about a minute. Only an application already running in both sites avoids it.

<!-- section: decision | objectives: 1.7.2 -->
## Decision table

| Requirement in the stem | Design element |
| --- | --- |
| No loss of committed data | Synchronous replication, round trip within the vendor's limit |
| No loss, and protection 1,000 km away | Two copies: synchronous nearby, asynchronous far away |
| Recovery without human action | Arbiter in a third failure domain, automatic restart |
| A configuration error in one site must not reach the other | Separate control planes, changes deployed site by site |
| Recover from corruption | Isolated point-in-time copies, in addition to replication |

<!-- section: worked-example | objectives: 1.7.2 -->
## Worked example: a payment company

**Requirements.** (a) No confirmed payment may be lost if one building is destroyed. (b) In that case the service returns within 10 minutes without human action. (c) After a regional disaster, at most 30 minutes of data are lost and the service is back in 4 hours. (d) A configuration error in the production fabric must not reach the regional recovery site.

**Facts.** Site B is 40 km from site A, 1 ms round trip. Site C is in another region, 22 ms. The arrays support synchronous replication up to 5 ms. An asynchronous cycle to C starts every 15 minutes and lasts 10.

| Option | a | b | c | d |
| --- | --- | --- | --- | --- |
| 1. A and B active/active, arbiter in A | Yes | **No**: the arbiter dies with A | **No**: same region | **No**: no regional site |
| 2. A and C, synchronous | **No**: 22 ms exceeds the 5 ms limit | – | – | – |
| 3. A and C, asynchronous, automatic failover | **No**: up to 25 minutes lost | Yes | Yes | Yes, with separate fabrics |
| 4. A and B active/active, C asynchronous, one APIC cluster for all three | Yes | Yes | Yes | **No**: one change domain |
| **5. A and B active/active and synchronous, arbiter in C, asynchronous copy to C, separate fabric in C** | Yes | Yes | Yes: 15 + 10 = 25 minutes | Yes |

**Choice: option 5.** Its costs: A and B can each carry 100 % of the critical load, C holds the equipment for a recovery in 4 hours, and the teams maintain two control planes. **Failure test.** If the link between A and B fails, the arbiter in C leaves one of them in service. If C is lost, regional protection and arbitration are lost with it: raise an alarm.

<!-- section: key-points -->
## Key points

- RPO is data lost, decided by replication; RTO is time without service, decided by readiness, automation and traffic redirection.
- Synchronous: RPO zero, every write waits for the round trip. Asynchronous: any distance, loss equal to the interval plus the transfer time.
- Two active sites: at most 50 % of the critical load each.
- Split brain needs an arbiter in a third failure domain, reached independently by each site.
- Zero RPO and regional protection together need three sites. Replication doesn't replace isolated backups.

Sources: [NIST SP 800-34 Rev. 1](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final), [NIST SP 800-209](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-209.pdf), [FlashStack with ACI Multi-Pod and synchronous arrays](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/ucs_flashstack_vsi_m5_multipod.html), [ACI Multi-Pod and Service Node Integration](https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739571.html).
