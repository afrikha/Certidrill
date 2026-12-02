Running in the cloud changes how teams operate: instead of checking servers one by one, they observe whole systems, set measurable reliability targets and design for failure. This chapter covers Google Cloud Observability, the core operations vocabulary, resilient design, the four golden signals, and the DevOps and SRE concepts behind SLIs, SLOs and SLAs.

<!-- section: observability | objectives: 6.2.1 -->
## Modernizing operations with Google Cloud Observability

**Google Cloud Observability** (formerly the operations suite, and before that Stackdriver) is the set of managed services that collect metrics, logs and traces so that teams understand the behavior, health and performance of their applications.

| Product | What it does | Typical question |
| --- | --- | --- |
| **Cloud Monitoring** | Collects metrics; dashboards, alerting policies, uptime checks, SLO monitoring | "Alert the team when response time rises" |
| **Cloud Logging** | Collects, stores, searches and routes logs, including audit logs | "Find who deleted a VM yesterday" |
| **Error Reporting** | Finds errors in logs and groups them, so new errors stand out | "Count and group the crashes of an application" |
| **Cloud Trace** | Follows a request across the components of a distributed application and shows where latency comes from | "Which microservice slows down checkout?" |
| **Cloud Profiler** | Continuously analyzes CPU and memory use of the code in production, with low overhead | "Which function consumes the most CPU?" |
| **Managed Service for Prometheus** | Collects Prometheus metrics without running Prometheus storage | "Keep our Prometheus tooling, managed" |

Cloud Monitoring and Cloud Logging are enabled by default in every project. Observability modernizes operations by replacing reactive, manual checks with one central, data-driven view of every service: teams detect problems before users report them, find root causes faster and automate responses.

> **Exam tip.** Trace answers "where is the request slow?", Profiler answers "which code burns resources?", Error Reporting answers "which errors are new?". Monitoring alerts; Logging keeps the evidence.

<!-- section: operations-terms | objectives: 6.2.2 -->
## Cloud operations terms

| Term | Meaning |
| --- | --- |
| **Operational excellence** | Designing, running and managing cloud solutions so that they deliver value, performance, security and reliability; also a culture of continuous improvement. A pillar of the Google Cloud Well-Architected Framework |
| **Reliability** | A system's ability to consistently perform its intended functions within the defined conditions |
| **Availability** | The share of time a service is usable, usually expressed as a percentage ("three nines" = 99.9 %) |
| **High availability** | A design that keeps a service available despite the failure of a component, through redundancy |
| **Resilience** | The ability to withstand failures and recover from them |
| **Disaster recovery** | Restoring service and data after a major event, such as the loss of a region |

The operational excellence pillar has five principles: ensure operational readiness and performance using CloudOps (SLOs, monitoring, capacity planning), manage incidents and problems, manage and optimize cloud resources, automate and manage change, and continuously improve and innovate.

> **Exam trap.** High availability keeps the service running when a component fails; disaster recovery brings it back after a major event; backups protect data, not uptime. Read which one the question asks for.

<!-- section: resilient-design | objectives: 6.2.3 -->
## Designing resilient infrastructure and processes

Google Cloud is organized in **regions**, independent geographic areas made of **zones**. A zone is a failure domain: deploy across several zones for high availability, and across regions to survive a regional outage.

| Technique | Protects against | Google Cloud examples |
| --- | --- | --- |
| **Redundancy**: duplicate critical components | Failure of one instance or one zone | Several VMs in different zones behind a load balancer; regional services |
| **Replication**: keep copies of data in other locations | Loss of a zone or region | Multi-region Cloud Storage, Spanner multi-region configurations, Cloud SQL high availability |
| **Scalable infrastructure**: add instances as load grows | Overload during traffic peaks | Autoscaling managed instance groups, GKE, Cloud Run |
| **Backups**: point-in-time copies kept separately | Corruption, accidental deletion, ransomware | Backup and DR Service, with immutable backup vaults |

Resilient **processes** matter as much as infrastructure. Google's reliability pillar asks you to set realistic targets based on user experience, design for graceful degradation (keep core functions when a part fails), test recovery from failures and from data loss regularly, and conduct thorough postmortems.

Two targets drive backup and recovery choices: the **recovery time objective (RTO)**, the maximum acceptable time to restore service, and the **recovery point objective (RPO)**, the maximum acceptable data loss measured in time.

> **Exam trap.** Replication is not a backup: a deletion or corruption is replicated too. To recover yesterday's data, you need a backup.

<!-- section: golden-signals | objectives: 6.2.4 -->
## Measuring performance and reliability: the four golden signals

Google's SRE practice says that if you can measure only four metrics of a user-facing system, focus on these:

| Signal | Measures | Example |
| --- | --- | --- |
| **Latency** | The time it takes to serve a request; track failed requests separately, since a slow error is worse than a fast one | 95th percentile response time |
| **Traffic** | The demand placed on the system | HTTP requests per second, transactions per minute |
| **Errors** | The rate of requests that fail, explicitly (HTTP 500) or implicitly (success code with wrong content) | Percentage of failed checkouts |
| **Saturation** | How full the most constrained resource is; performance often degrades before 100 % | CPU, memory or disk usage, queue length |

Latency and traffic describe **performance** (how fast, how much); errors and availability describe **reliability** (how consistently). Percentiles reveal what averages hide: a few very slow requests are invisible in an average.

<!-- section: devops-sre | objectives: 6.2.5 -->
## DevOps, SRE and service levels

**DevOps** is a culture and set of practices that brings development and operations together to deliver changes faster and more safely. **Site Reliability Engineering (SRE)** is Google's concrete way of implementing it ("class SRE implements interface DevOps"): engineers apply software engineering to operations.

| DevOps idea | SRE practice |
| --- | --- |
| Reduce organizational silos | Shared ownership of production between developers and SREs |
| Accept failure as normal | Blameless postmortems; error budgets |
| Implement gradual change | Small, frequent releases with automated tests and fast rollback |
| Leverage tooling and automation | Reduce **toil**: manual, repetitive work that a machine could do |
| Measure everything | SLIs and SLOs |

| Term | Definition | Example |
| --- | --- | --- |
| **SLI**, service level indicator | A measurement of performance | Share of requests answered successfully in under 300 ms |
| **SLO**, service level objective | A target value for an SLI over a period | 99.9 % of requests over a rolling 30 days |
| **SLA**, service level agreement | A contractual commitment to customers, with consequences (such as service credits) if missed | 99.5 % monthly availability |
| **Error budget** | 1 minus the SLO: the unreliability the team may spend on releases and experiments | 0.1 % of requests |

When the error budget is spent, the team slows feature releases and works on reliability; while budget remains, it can release faster.

> **Exam trap.** The SLO must be **tighter** than the SLA so the team reacts before customers are owed anything. A 100 % SLO is bad practice: it leaves no error budget and blocks all change.

<!-- section: key-points -->
## Key points

- Google Cloud Observability: Monitoring (metrics, alerts), Logging (logs, audit), Error Reporting (grouped errors), Trace (request latency), Profiler (code resource use).
- Reliability = performing consistently; high availability = surviving component failures through redundancy; disaster recovery = recovering after major events.
- Resilience: redundancy across zones, replication, autoscaling, backups, and tested recovery processes. Replication isn't a backup.
- Golden signals: latency, traffic, errors, saturation.
- SLI measures, SLO targets, SLA contracts; SLO tighter than SLA; error budget = 1 − SLO.
