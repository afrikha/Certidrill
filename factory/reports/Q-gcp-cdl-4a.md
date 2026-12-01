# Q-gcp-cdl-4a — questions GCP-CDL, domain `modernization` (EN + FR)

There are 47 files `content/gcp-cdl/questions/modernization/gcpcdl-4a-*.yaml`: 4.1.1 ×12, 4.1.2 ×12, 4.2.1 ×12, 4.2.2 ×11.
- Types: single 38, multi 9. Multi questions have 5 options and end with "Choose two." / « Choisissez deux réponses. ». They have no scoring NOTE, because `blueprint.scoring.multi` is all_or_nothing.
- Difficulty: 19 / 21 / 7 (40 / 45 / 15 %).
- Single-answer positions: a 8, b 11, c 11, d 8.

Checks:
- `CERT=gcp-cdl npx tsx factory/validate.ts --prefix gcpcdl-4a-` → 0 problem(s).
- `npm run content:validate -- --cert gcp-cdl --prefix gcpcdl-4a-` → 0 problem(s), 0 warning(s).

Existing stems were checked before writing: `2b-rehost-fastest`, `2b-replatform-term` (DB to Cloud SQL), `2b-refactor-spanner-global`, `1b-spot-batch-inference`, `1c-iaas-*` and `1c-serverless-products`. This batch tests other decisions:
- retire, retain and reimagine;
- the plan and optimize phases, and the results of assessment;
- replatform by containerization;
- the order of approaches by amount of change;
- Spot VMs as a choice of workloads and as a trade-off;
- the difference between microservices and containerization;
- the Compute Engine features (live migration, custom machine types, SUD vs CUD, MIG, machine families, Migrate to Virtual Machines).

## Verified on 2026-12-01 (WebFetch)
- **Migrate to Google Cloud: Get started**: the phases are assess, plan, deploy and optimize. The types are:
  - rehost (lift and shift);
  - replatform (lift and optimize, e.g. adopting containers);
  - refactor (move and improve);
  - re-architect (e.g. monolith to microservices);
  - rebuild (remove and replace);
  - repurchase (SaaS).
  The page defines neither retire/retain nor "workload".
- **Migration Center**: automatic discovery or uploaded inventory of servers and SQL Server/MySQL/PostgreSQL databases, TCO reports, dependency mapping and product recommendations. Only the "rapid cost estimate" is marked Preview, and no question relies on it.
- **Migrate to Virtual Machines**: sources are VMware, AWS and Azure. It does background replication, test clones and a cut-over with short downtime.
- **Spot VMs**: they use excess capacity at up to 91 % off. They can be preempted at any time, have no SLA and no maximum runtime, and are the latest version of preemptible VMs. Preemptible VMs "can only run for up to 24 hours at a time".
- **Compute Engine**:
  - IaaS that has no up-front cost and scales as needed.
  - Regions are chosen according to user latency.
  - The machine families and the workloads recommended for each come from the comparison guide (SAP HANA → memory-optimized; HPC/weather → compute-optimized).
  - Custom machine types exist "for some series".
  - Live migration happens without a reboot. GPU VMs and some other VMs cannot be live migrated, so the stem says "VMs without GPUs".
- **Discounts**:
  - SUD: automatic beyond 25 % of a month, up to 30 %, on N1, N2, N2D, C2, M1, M2… only.
  - CUD: 1 or 3 years, and 3 years gives a larger discount. Resource-based CUDs go up to 55 % (70 % memory-optimized). You are billed whether or not you use the resources.
- **MIG**: autoscaling, autohealing, regional (multi-zone), auto-updates. An unmanaged group only load balances VMs that you maintain yourself.
- **Containers, Kubernetes, serverless, microservices, cloud native, application modernization**: Google `learn` / `discover` pages.
- **Cloud Load Balancing overview**: single anycast IP, failover to healthy backends.
- **Cloud Run**: services, jobs, worker pools and functions. It scales to zero, and request-based billing charges nothing while instances are idle.

## Doubts and deviations
1. **Labels of the migration approaches (main doubt).** The exam guide pairs replatform with "move and improve". The Architecture Center pairs refactor with "move and improve" and calls monolith-to-microservices "re-architect". The guide has no re-architect, so the storefront question (`mig-refactor-storefront`) treats splitting a monolith as **refactor**, as the course chapter 41 does. No question uses the "move and improve" label.
2. **Reimagine** (exam guide term) is explained as Google's "rebuild / repurchase SaaS" (`mig-reimagine-payroll`).
3. **French label for "retire"**: this batch uses « Supprimer (retire) », the term of the French exam guide and of course chapter 41. The existing question `gcpcdl-2b-replatform-term` uses « Retirer ». One of the two should be aligned.
4. **"Landing zone" → « zone d'accueil »**: this follows course chapter 41. Google's French docs may use « zone de destination », which was not checked.
5. **Managed-services benefits** (`comp-managed-benefits`): the reference is the cloud-native page. No single fetched page lists "patching, backups, scaling" for managed services as a group; the wording follows course chapter 41.
6. WebFetch could not read `cloud.google.com/learn/what-is-serverless-computing` (404). The live page is `cloud.google.com/discover/what-is-serverless-computing`, and that is the URL used.
