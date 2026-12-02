AI systems add new assets to protect (training data, model weights, prompts, agents and their tools) and new attacks (data poisoning, prompt injection, jailbreaks, sensitive data leaking in responses, model theft). The exam does not ask you to build models. It asks which Google Cloud control addresses a given AI risk, what the customer must secure when training runs on its own VMs rather than on a managed platform, and how to lock down Gemini Enterprise Agent Platform (the platform formerly named Vertex AI, called "Agent Platform" in the documentation) with IAM, VPC Service Controls, CMEK and Model Armor.

<!-- section: ai-risks-controls | objectives: 3.3.1 -->
## AI risks and the controls that address them

Google's **Secure AI Framework (SAIF)** extends classic controls to AI: secure foundations (identity, network, encryption) apply first, then AI-specific detection and response. Map each risk to its control:

| Risk | Where it happens | Control |
| --- | --- | --- |
| Personal data memorized by a model or exposed through RAG | Training data, grounding corpora | **Sensitive Data Protection** discovery on training buckets and tables; de-identify (redact, tokenize) before training or indexing |
| Training data poisoning or tampering | Data pipelines, buckets | IAM least privilege on data, Object Versioning and retention, audit logs on writes, data lineage, separate projects for raw and curated data |
| Model or weights stolen, data exfiltrated through the API | Model Registry, buckets, endpoints | **VPC Service Controls** perimeter around Agent Platform, Cloud Storage and BigQuery; IAM on models and endpoints; CMEK |
| Prompt injection, jailbreak, malicious URLs in prompts | Inference input | **Model Armor** templates on prompts |
| Sensitive data or harmful content in responses | Inference output | **Model Armor** templates on responses (Sensitive Data Protection filter, responsible AI filters) |
| Unapproved third-party or open models used by teams | Model Garden | Organization policy `vertexai.allowedModels` |
| Vulnerable or malicious packages in training or serving containers | Images | Artifact Analysis scanning, Binary Authorization (see the automation chapter) |
| Unknown AI assets, over-privileged agents | Whole organization | **Security Command Center AI Protection**: AI asset inventory and Model Armor findings on all tiers; vulnerability, over-privileged agent and threat detection on **Premium** |
| Who used which model on which data | Everything | Cloud Audit Logs (enable Data Access logs for Agent Platform, Cloud Storage and BigQuery) |

**Model Armor** screens prompts and responses for any model, on Google Cloud or elsewhere:

| Filter | Detects |
| --- | --- |
| Responsible AI | Hate speech, harassment, sexually explicit and dangerous content, with confidence thresholds (`High`, `Medium and above`, `Low and above`) |
| Prompt injection and jailbreak | Inputs that try to override instructions or bypass safety rules |
| Sensitive Data Protection | **Basic** mode (fixed set such as credit card and US SSN numbers) or **advanced** mode using your SDP inspection and de-identification templates |
| Malicious URLs | Up to the first 256 URLs in a prompt or response |
| CSAM | On by default (configurable through the API only) |

- A **template** groups filters and thresholds; Google recommends separate templates for prompts and responses.
- **Floor settings** define minimum filters that templates must meet.
- Enforcement: **inspect only** (log violations in Cloud Logging) or **inspect and block**.
- Integrations: Agent Platform (Gemini calls screened by Model Armor), Gemini Enterprise, Agent Gateway, Apigee, Google Cloud networking services, Google Cloud MCP servers; or call the API from your application for any model.
- Processing is stateless; content is stored only if you enable logging. Regional endpoints are reached from a VPC through Private Service Connect.

> **Exam trap.** IAM and VPC Service Controls decide **who** can call a model; they do not inspect **what** the prompt says. "Users try to make the chatbot reveal its system prompt" or "responses must never contain card numbers" is Model Armor, not a deny policy or a perimeter.

<!-- section: iaas-paas-training | objectives: 3.3.2 -->
## Security requirements for IaaS-hosted and PaaS-hosted training

The shared responsibility line moves with the hosting model.

| Layer | IaaS: Compute Engine or GKE with GPUs/TPUs | PaaS: Agent Platform custom training |
| --- | --- | --- |
| Hardware, hypervisor, physical security | Google | Google |
| OS, drivers, ML frameworks, patching | **Customer** (image hardening, VM Manager Patch, GKE node auto-upgrade) | Google for the managed environment; customer for its own training container |
| Identity of the job | Attached service account / Workload Identity Federation for GKE | Default **Agent Platform Custom Code Service Agent**, or a **custom service account** (recommended) |
| Network | VPC design, no external IPs, Cloud NAT, Private Google Access, firewall rules | Google-managed tenant network; connect to your VPC with a **Private Service Connect interface** or VPC Network Peering (private services access) |
| Data in use | Confidential VM, Confidential GKE Nodes, confidential GPUs (`a3-highgpu-1g`, H100 with Intel TDX) | Managed by the service |
| Encryption at rest | CMEK on disks, buckets, datasets | CMEK on datasets, jobs, models and endpoints (supported resources) |
| Exfiltration | VPC Service Controls around data services | VPC Service Controls around Agent Platform and data services |

**IaaS checklist** (you own the stack): use hardened, trusted images (`constraints/compute.trustedImageProjects`, which doesn't restrict custom images in the local project or image files in Cloud Storage; Shielded VM); patch OS and GPU drivers; no external IP addresses; dedicated least-privileged service accounts, never the default Compute Engine service account with Editor; OS Login for SSH; on GKE use private nodes, Workload Identity Federation for GKE, Binary Authorization and Confidential GKE Nodes for sensitive data; encrypt disks and checkpoints with CMEK.

**PaaS checklist** (you configure the service):

- Custom training runs as the Custom Code Service Agent by default, which can read BigQuery and Cloud Storage broadly. Run each job as a **custom service account** with access to only its bucket or table; the user launching it needs `iam.serviceAccounts.actAs` (Service Account User) on that account.
- Prediction containers for custom models run as a service account managed by Agent Platform whose permissions you cannot change: set a custom service account on the `DeployedModel` to control what serving code can reach.
- Private networking: Google recommends **Private Service Connect** over private services access (transitivity, fewer IP addresses).
- Data residency: choose the region of datasets, jobs and endpoints; Agent Platform offers data residency at rest (except Vertex AI Feature Store and Vertex Data Labeling).

```bash
gcloud ai custom-jobs create --region=europe-west4 --display-name=fraud-train \
  --service-account=fraud-train@ml-prod.iam.gserviceaccount.com \
  --worker-pool-spec=machine-type=n1-standard-8,replica-count=1,container-image-uri=europe-west4-docker.pkg.dev/ml-prod/train/fraud:1.4
```

> **Exam trap.** Moving training from Compute Engine to Agent Platform removes OS patching from the customer's duties, but not data access design: the job still needs a dedicated service account, VPC Service Controls and CMEK. And a custom service account cannot be used to pull images from Artifact Registry; the default identity does that.

<!-- section: agent-platform-controls | objectives: 3.3.3 -->
## Security controls for Gemini Enterprise Agent Platform

**IAM roles** (grant to groups, on the project or on specific resources):

| Role | Scope |
| --- | --- |
| `roles/aiplatform.admin` | Full access including IAM policies on Agent Platform resources |
| `roles/aiplatform.user` | Use resources: create jobs, datasets, endpoints, run predictions; no IAM policy management |
| `roles/aiplatform.viewer` | View resources; mostly read-only, but it includes a few query permissions (for example `aiplatform.endpoints.explain`), not `aiplatform.endpoints.predict` |
| Agents roles (`roles/aiplatform.agentsAdmin`, `agentsUser`, `agentsViewer`) | Beta: check the launch stage before relying on them |

**VPC Service Controls** (service: Gemini Enterprise Agent Platform, plus Notebooks API for Workbench):

- Protects training data, models, online and batch inference, Gemini model calls, Model Registry, Vector Search, Colab Enterprise and Agent Runtime against exfiltration.
- When Agent Platform is in a perimeter, **public internet access to the project's Agent Platform APIs is blocked**; callers outside need an access level or ingress rule.
- The Google-managed environment loses default **internet egress**: downloads from the internet need a proxy in your VPC plus Cloud NAT.
- Add the project to the perimeter **before** creating endpoints or deploying agents on Agent Runtime; endpoints created earlier can fail.
- Limits: request-response logging is not available with VPC Service Controls; public dedicated endpoints of Model Garden one-click deployments are not supported (use private endpoints).

**Data governance commitments and settings**:

- Google does not use customer data to train or fine-tune its models without prior permission or instruction.
- Supported Gemini models cache data by default (in memory and durable caching, deleted within 24 hours; durable cache uses Google default encryption, not CMEK). For zero data retention, disable caching for the project, leave request-response logging off, and avoid features that store data (Grounding with Google Search keeps query logs for up to three days; use Web Grounding for Enterprise instead).
- Agent Platform supports **data residency at rest, CMEK, VPC Service Controls and Access Transparency**; support varies by model and feature, so check the security controls table for each one. Security controls do not apply to **Preview models**.

**Model access and content controls**:

- `vertexai.allowedModels` organization policy: allow or deny Model Garden models by name and action (`predict`, `deploy`, `tune`), for example `publishers/google/models/MODEL:predict`, at organization, folder or project level. It does not apply to models in Model Registry.
- **Model Armor** integration with Agent Platform screens Gemini prompts and responses with your templates or floor settings.
- Private access: Private Service Connect endpoints for online inference, Private Service Connect for Google APIs from on-premises.
- Audit: Admin Activity logs for configuration changes; enable **Data Access** logs on `aiplatform.googleapis.com` to record predictions and data reads.

```yaml
name: projects/ml-prod/policies/vertexai.allowedModels
spec:
  rules:
  - values:
      allowedValues:
      - publishers/google/models/gemini-3.5-flash:predict
      - publishers/google/models/gemini-3.5-flash:tune
```

```bash
gcloud access-context-manager perimeters update ml-perimeter --policy=POLICY_ID \
  --add-restricted-services=aiplatform.googleapis.com,storage.googleapis.com,bigquery.googleapis.com
```

> **Exam trap.** CMEK on Agent Platform resources does not cover Gemini's durable response cache, which uses Google default encryption. When a requirement says "no prompt or response may be stored at rest outside our keys", disable caching (and do not enable request-response logging) in addition to CMEK.

<!-- section: key-points -->
## Key points

- Map AI risks: data leakage → Sensitive Data Protection before training; prompt injection and response leakage → Model Armor; exfiltration → VPC Service Controls; unapproved models → `vertexai.allowedModels`; AI inventory and detection → SCC AI Protection (full features on Premium).
- Model Armor filters: responsible AI, prompt injection and jailbreak, Sensitive Data Protection (basic or advanced), malicious URLs, CSAM; inspect only or inspect and block; works with any model.
- IaaS training: the customer patches OS and drivers, hardens images, uses Confidential VMs or GPUs and isolates the network. PaaS training: run jobs with a custom service account, connect with Private Service Connect, protect with VPC Service Controls and CMEK.
- A perimeter around Agent Platform blocks public access and the managed environment's internet egress; add the project before creating endpoints.
- Google does not train on customer data; caching is on by default and must be disabled for zero data retention.
