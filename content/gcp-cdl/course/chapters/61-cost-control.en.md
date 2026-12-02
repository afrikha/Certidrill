Moving to the cloud changes how an organization pays for IT and who must watch the bill. This chapter covers the shift from CapEx to OpEx, cloud financial governance (FinOps), the resource hierarchy and the tools that keep consumption under control.

<!-- section: capex-opex-tco | objectives: 6.1.1 -->
## From CapEx to OpEx and total cost of ownership

| | On-premises | Cloud |
| --- | --- | --- |
| Spending model | **CapEx**: buy servers, storage, network gear and datacenter space up front, then depreciate them over years | **OpEx**: pay for what you consume, as a recurring operating expense |
| Capacity | Sized for the expected peak, often idle the rest of the time | Scaled up and down with demand |
| Main risk | Over- or under-provisioning | Variable bills that grow if nobody watches them |

**Total cost of ownership (TCO)** is every cost of a solution over its lifetime, not just the purchase price: hardware and software licenses, facilities (space, power, cooling), the staff who maintain it, upgrades and downtime. Google's guidance is to evaluate TCO, including indirect and business-impact costs, rather than upfront costs alone.

The cloud usually lowers TCO because Google runs the infrastructure and capacity follows demand. For steady workloads, committed use discounts lower prices further in exchange for a one- or three-year commitment.

> **Exam trap.** OpEx doesn't mean "cheaper" or "fixed". It means no large up-front investment and costs that vary with usage; without governance, the bill can exceed the on-premises budget.

<!-- section: financial-governance | objectives: 6.1.2 -->
## Cloud financial governance and cost management tools

On-premises, finance approves purchases once per budget cycle. In the cloud, any engineer can spend money in minutes. Google recommends **cloud FinOps**: an operational framework and cultural shift that brings technology, finance and business together to drive financial accountability.

| Who | Role in managing cloud costs |
| --- | --- |
| Central FinOps team (lean, cross-functional) | Sets governance standards, provides tools and reports; it enables teams rather than doing all optimization itself |
| Workload owners (engineering teams) | Own the cost of what they run and act on optimizations, because they know the workload best |
| Finance and procurement | Forecasts, budgets, central purchases such as commitments |
| Business leaders | Business objectives and value metrics, such as cost per customer |

Google Cloud's cost management tools come at no additional charge:

| Need | Tool |
| --- | --- |
| See cost trends and the forecast for the period | Cloud Billing reports |
| Be warned when spend reaches a percentage of a plan | Budgets and budget alerts |
| Analyze detailed billing data with SQL and build dashboards | Cloud Billing export to BigQuery, with Data Studio (formerly Looker Studio) or Looker |
| Allocate costs to departments, teams or environments | Resource hierarchy (projects, folders) and labels |
| Find savings: idle or oversized resources, commitments | Recommendations (Recommender) and the FinOps hub |
| Limit usage | Quotas and spend cap budgets |
| Control who may spend and who may see costs | IAM billing roles and organization policies |

<!-- section: people-process-technology | objectives: 6.1.3 -->
## People, process and technology

The exam guide, like Google's guide to getting started with FinOps, frames cost control in three dimensions. Controlling costs needs all three. Google's current FinOps page groups the same ideas into four building blocks: accountability and enablement, measurement and realization, cost optimization, and tools and accelerators.

| Dimension | What it covers | Examples |
| --- | --- | --- |
| **People** | A culture of cost awareness and ownership; collaboration between engineering, finance and business | Teams see and own their costs; a central FinOps team |
| **Process** | An iterative lifecycle: **inform** (visibility, allocation), **optimize** (rightsizing, commitments), **operate** (continuous governance) | Cost allocation, budgeting and forecasting, reviewing recommendations |
| **Technology** | Tools for visibility, control and automation | Billing reports, budgets, recommendations, quotas |

> **Exam trap.** When engineers don't know what their resources cost or nobody feels responsible, the answer is a **people** or **process** change (visibility, accountability, a FinOps team), not another tool. Tools alone don't control costs.

<!-- section: resource-hierarchy | objectives: 6.1.4 -->
## The resource hierarchy

| Level | What it is |
| --- | --- |
| **Organization node** | The root, representing the company; requires a Google Workspace or Cloud Identity account |
| **Folders** (optional) | Group projects and other folders, typically by department, team or environment; provide isolation boundaries |
| **Projects** (required) | The fundamental organizing entity: services, resources and billing are managed per project. The project ID is chosen at creation and can't change; the project name can |
| **Resources** | Compute Engine VMs, Cloud Storage buckets, BigQuery datasets... each belongs to exactly one project |

Every resource except the organization has exactly one parent.

| Benefit | How the hierarchy provides it |
| --- | --- |
| **Access control** | An IAM role granted on a folder is inherited by every folder and project in it: grant once, at the right level |
| **Inheritance and propagation** | Allow, deny and organization policies flow down. The effective allow policy is the **union** of the resource's own policy and the inherited ones |
| **Security and compliance** | Organization policies set guardrails on **what** can be configured (for example, the locations where resources may be created); IAM controls **who** can act |
| **Visibility and auditing** | Administrators see every project, which prevents shadow projects; audit logs and costs can be reviewed per project, folder or organization |

**Labels** (key-value pairs such as `team:marketing` or `env:prod`) complete the hierarchy for cost allocation: billing reports can group and filter costs by label.

> **Exam trap.** A role granted on a folder can't be removed by a more restrictive policy on a project below it: allow policies add up. Grant access as low as needed (least privilege).

<!-- section: consumption-control | objectives: 6.1.5 -->
## Controlling cloud consumption

| Mechanism | What it does | Effect on spend |
| --- | --- | --- |
| **Resource quotas** | Limit how much of a resource a project can use or how fast. An administrator can lower a quota, for example API requests per day, to cap usage | Blocks usage beyond the quota |
| **Budgets and threshold rules** | A budget tracks spend (billing account, projects, services or a label) against an amount. Threshold rules alert at percentages of **actual** or **forecasted** spend (default 50 %, 90 %, 100 % of actual) by email or Pub/Sub | Alerts only, unless Pub/Sub notifications trigger an automated action |
| **Spend cap budgets** | For one project and one eligible service (Gemini API, Gemini Enterprise Agent Platform, Cloud Run, Cloud Run functions), pause new usage when estimated spend exceeds the amount | Pauses that service; persistent resources keep running |
| **Cloud Billing reports** | Charts of costs by project, service, SKU or label, with a forecast | Visibility only |
| **Dynamic Workload Scheduler** | Capacity scheduling for GPUs and TPUs (AI Hypercomputer). **Flex-start**: get accelerators when available, for up to seven days, at a discounted price. **Calendar mode**: reserve capacity for a chosen start date and duration | Avoids holding expensive accelerators idle "just in case" |
| **Spot VMs** | Excess Compute Engine capacity at large discounts (up to 91 %); Compute Engine can preempt them at any time and no SLA covers them | Lowers cost of fault-tolerant work |

| Requirement | Answer |
| --- | --- |
| Be warned before the overrun happens | Threshold rule on forecasted spend |
| Prevent a runaway script from calling an API millions of times | Lower the API's quota |
| Run interruptible batch jobs at the lowest price | Spot VMs |
| Get GPUs for a two-week training run that starts next month | Dynamic Workload Scheduler, Calendar mode |

> **Exam trap.** A regular budget never stops spending: it only alerts. Spot VMs suit batch and stateless work, never a database or a workload that must not be interrupted.

<!-- section: key-points -->
## Key points

- Cloud shifts CapEx to OpEx; compare total cost of ownership, not purchase prices.
- FinOps brings technology, finance and business together; workload owners own their costs. It needs people, process and technology.
- Organization, folders, projects, resources: policies are inherited downward; allow policies add up.
- Quotas limit usage, budgets alert, spend caps pause eligible services, reports give visibility, Spot VMs and Dynamic Workload Scheduler lower compute and accelerator costs.
