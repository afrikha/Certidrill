The Professional Cloud DevOps Engineer exam checks that you can run production services on Google Cloud the way Google's SRE and DevOps practices describe: a governed foundation, pipelines that build once and deploy safely, SLOs that drive decisions, observability that finds problems before users do, and costs kept under control. Questions are operational decisions, not product trivia: a team has a problem or a requirement, and you pick the pipeline change, deployment strategy, alert, log route or cost action that meets it with the least risk and effort. This chapter explains the format, the version of the exam guide Certidrill follows, a reading method for scenarios, the product names in use in November 2026 and the answers the exam sets against each other.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 2 hours |
| Questions | 50 to 60 |
| Case studies | None |
| Result | Pass or fail; Google publishes no score and no passing score |
| Price and delivery | 200 USD; online proctored or at a Pearson VUE test center |
| Languages | English and Japanese (Certidrill: English only) |
| Validity | 2 years |
| Prerequisites | None; Google recommends 3+ years of industry experience, including 1+ year designing and managing production systems on Google Cloud |

Google released a **new version of the exam guide**, live since November 23 (2026). Certidrill follows it. Compared with the earlier guide it adds AI-assisted operations (Gemini Cloud Assist, Antigravity, MCP servers), agent workloads (Provisioned Throughput, GKE Agent Sandbox, token consumption) and current tooling (Application Design Center, Parameter Manager, synthetic monitors). Older study material doesn't cover these objectives.

The five sections of the guide don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1. Bootstrapping foundational infrastructure and organizational governance | about 18 % | 11 to 15 |
| 2. Building, implementing and maintaining CI/CD pipelines | about 30 % | 21 to 23 |
| 3. Applying site reliability engineering practices | about 18 % | 31 and 32 |
| 4. Implementing observability practices and troubleshooting | about 22 % | 41 to 44 |
| 5. Optimizing performance and cost | about 12 % | 51 and 52 |

Multiple choice questions have four options and one correct answer. Certidrill also trains you on multiple select items ending with "Choose two." or "Choose three.", scored all or nothing, because Google doesn't publish partial credit. There are no labs.

> **Exam tip.** Up to 60 questions in 2 hours gives 2 minutes each, but professional stems are longer than associate ones. Answer everything on a first pass, mark the doubtful ones, then come back: an unanswered question earns nothing.

<!-- section: reading-questions -->
## Reading a question

A stem describes a team, its current setup (projects, pipeline, clusters, alerts) and a symptom or a requirement, then asks "What should you do?". Read it in this order:

1. Read the last sentence and its qualifier: least operational overhead, minimize risk to users, fastest rollback, least privilege, lowest cost, Google-recommended practice, minimal changes to the existing pipeline.
2. List the hard facts: where the code lives (GitHub, GitLab, on-premises), the runtime (GKE, Cloud Run, MIGs), what must not change, which data must stay in a region, who must approve.
3. Eliminate options that break a fact or don't work: a command that doesn't exist, a feature in Preview, a tool past end of support, a role on the wrong resource.
4. Between the survivors, apply the qualifier, then SRE principles: automate, measure, reduce toil, limit blast radius.

| Words in the stem | What they usually select |
| --- | --- |
| "least operational overhead", "managed" | A managed Google Cloud service or built-in feature (Cloud Deploy, Infrastructure Manager, Managed Service for Prometheus, aggregated sinks) rather than self-hosted tooling |
| "same artifact in every environment" | Build once in Cloud Build, store in Artifact Registry, promote the same digest with Cloud Deploy |
| "limit the impact of a bad release" | Canary or traffic splitting with automated verification; fast rollback |
| "users are affected now" | Mitigate first: roll back, drain or redirect traffic, add capacity; root cause later |
| "alert only when users are affected" | SLO burn-rate alert, not an alert on CPU or a single cause |
| "no long-lived credentials", "GitHub Actions" | Workload Identity Federation, service account impersonation, never downloaded keys |
| "only images built by our pipeline" | Build provenance plus Binary Authorization |
| "logs from all projects in one place" | Aggregated sink at the organization or folder to a central log bucket |
| "must stay in the EU" | `gcp.resourceLocations`, regional resources and log buckets, Assured Workloads when personnel and keys matter |
| "reduce cost without hurting reliability" | Rightsizing recommendations, CUDs for steady load, Spot VMs only for fault-tolerant work, log exclusions |

> **Exam trap.** An option can be technically possible and still wrong because it adds toil or risk: a cron script on a VM, a manual console change in production, a shared key in a CI variable. "Google-recommended practice" means automated, declarative, least privilege and observable.

<!-- section: renamed-products -->
## Product names and launch stages in November 2026

The exam guide and Certidrill use the current names:

| Older name | Current name |
| --- | --- |
| Vertex AI | Gemini Enterprise Agent Platform ("Agent Platform"); it hosts Provisioned Throughput for generative models |
| Anthos Service Mesh | Cloud Service Mesh |
| GKE Enterprise | Merged into GKE (single offering since September 2025); fleet features are part of GKE |
| Log Analytics | Observability Analytics |
| Container Registry | Artifact Registry (Container Registry is shut down) |
| Container Analysis | Artifact Analysis |
| Cloud Functions | Cloud Run functions |
| Basic roles Owner, Editor, Viewer | Now Admin, Writer, Reader (`roles/admin`, `roles/writer`, `roles/reader`); Owner, Editor and Viewer remain as legacy basic roles; never the least-privilege answer |

Stages that decide answers:

- **Not a correct answer** unless the question is about the product itself: Gemini Cloud Assist (Preview; since 2026-04-10 investigations need a Premium Support contract or account-team access), Binary Authorization continuous validation (Preview), Parameter Manager templates (Preview).
- **Deprecated or past end of support**: Deployment Manager (end of support 2026-03-31; use Terraform or Infrastructure Manager), Policy Controller (deprecated), legacy Logging and Monitoring agents (use the Ops Agent), Monitoring Query Language (use PromQL), trace sinks.
- **GA and fair game**: Parameter Manager, remote MCP servers (GA since 2026-05-01, stage per product varies), Application Design Center, Cloud Deploy, Infrastructure Manager, Config Connector, Config Sync.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Canary | Blue/green | Canary sends a small share of traffic to the new version and grows it; blue/green switches all traffic between two full environments |
| Rolling update | Canary | Rolling replaces instances in batches without a traffic-based checkpoint; canary pauses at percentages and verifies |
| Cloud Deploy rollback | New release | Rollback redeploys the last successful release to the target; a new release renders and promotes a new artifact |
| Build-time secret | Runtime secret | Build secrets come from `availableSecrets` in Cloud Build; runtime secrets are mounted or injected from Secret Manager by the platform, never baked into the image |
| Service account key | Workload Identity Federation | A long-lived secret file versus short-lived federated tokens for external workloads |
| Exclusion filter | `_Required` bucket | Exclusions apply per sink and stop ingestion into that sink's destination; `_Required` logs can't be excluded |
| Log-based metric | Retroactive query | A log-based metric counts only entries received after it's created; Logs Explorer or Observability Analytics query the past |
| Alert on causes | Alert on symptoms | SRE alerts page on user-visible symptoms (SLO burn rate); causes go to dashboards and tickets |
| CUD | SUD | Committed use discounts need a 1- or 3-year commitment; sustained use discounts apply automatically to eligible VMs running much of the month |
| Spot VM | Standard VM | Spot is much cheaper but can be preempted at any time; only for fault-tolerant, restartable work |
| Organization policy | IAM | A policy restricts what configurations are allowed; IAM decides who may act |
| Infrastructure Manager | Config Connector | Managed Terraform runs versus Google Cloud resources as Kubernetes objects reconciled continuously |

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order: section 1 builds the foundation (hierarchy, IaC, pipeline architecture) that every later scenario assumes.
2. In a free trial project, build one end-to-end path: a Cloud Build trigger on a Git repository, an image pushed to Artifact Registry with provenance, a Cloud Deploy pipeline with two targets (one Cloud Run or GKE canary with verification), an SLO with a burn-rate alert, a log sink with an exclusion, a budget. Delete everything afterwards.
3. Practice reading real configuration: `cloudbuild.yaml`, `clouddeploy.yaml`, `skaffold.yaml`, Kubernetes manifests, PromQL queries and `gcloud` commands. Options with invented fields or flags are frequent distractors.
4. After each module, take a mock exam. For every question, say which requirement each wrong option fails.
5. Book the exam when three full mock exams in a row reach 80 % or more within 2 hours on questions you haven't seen before.
