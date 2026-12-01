Developers need environments that are ready in minutes, identical across the team, secure enough to hold production-adjacent code, and increasingly shared with AI assistants and agents. A DevOps engineer owns that platform: Cloud Shell for quick work, Cloud Workstations for managed team environments, images that bootstrap the toolchain, AI tools used with guardrails, and MCP servers that let agents call Google Cloud with least privilege. Exam stems describe an onboarding, security or cost constraint and ask which environment, image strategy, timeout, role or MCP configuration meets it.

<!-- section: cloud-dev-environments | objectives: 1.5.1 -->
## Configuring and managing cloud development environments

| Option | What it is | Fits when |
| --- | --- | --- |
| **Cloud Shell** | Browser terminal on a temporary VM with gcloud, kubectl, Docker, Git and the Cloud Shell Editor preinstalled; free | One-off administration, tutorials, a locked-down laptop with only a browser |
| **Cloud Workstations** | Managed development environments that run in your project and VPC, created from admin-defined configurations | A team needs standard, secured, centrally managed environments; source code must stay off laptops |
| **Local machine** with the Google Cloud CLI | The developer's own tools, authenticated with ADC | Individual work with no central control requirement |

**Cloud Shell facts.** Only `$HOME` persists (5 GB); the VM is recycled after 40 minutes of inactivity, and `$HOME` is deleted if Cloud Shell isn't used for 120 days. Software installed outside `$HOME` is lost at the end of the session; a `$HOME/.customize_environment` script runs as root at each VM start to reinstall packages. Ephemeral mode starts faster and keeps nothing.

**Cloud Workstations resources.**

| Resource | Set by | Holds |
| --- | --- | --- |
| Workstation cluster | Platform admin | Region and VPC network/subnetwork; optionally a private gateway (Private Service Connect) so workstations are reachable only from inside the network |
| Workstation configuration | Platform admin | Machine type, persistent home disk, container image, service account, idle and running timeouts, public IP or not, pool of pre-started VMs |
| Workstation | Developer (or admin) | One environment created from a configuration; started, stopped, connected to |

A workstation's VM is deleted when it stops; only the persistent home disk (`/home`) survives, so tools must come from the image, not from manual installs. Developers connect through the browser (Code OSS), a local JetBrains IDE through JetBrains Gateway, SSH, or a local TCP tunnel.

```bash
gcloud workstations clusters create dev-cluster --region=europe-west1 \
  --network=projects/example-dev/global/networks/dev-vpc \
  --subnetwork=projects/example-dev/regions/europe-west1/subnetworks/workstations
gcloud workstations configs create backend-config --cluster=dev-cluster --region=europe-west1 \
  --machine-type=e2-standard-8 --pd-disk-size=200 \
  --container-custom-image=europe-west1-docker.pkg.dev/example-dev/ws-images/backend:2026.11 \
  --service-account=ws-runtime@example-dev.iam.gserviceaccount.com \
  --idle-timeout=1800 --running-timeout=43200 --disable-public-ip-addresses
gcloud workstations create alice-ws --config=backend-config --cluster=dev-cluster --region=europe-west1
gcloud workstations start alice-ws --config=backend-config --cluster=dev-cluster --region=europe-west1
```

Access is IAM-based: the Cloud Workstations Creator role on a configuration lets a developer create their own workstation from it; the Cloud Workstations User role on a workstation lets them start and use it. Both also need Cloud Workstations Operation Viewer on the project. Administrators manage clusters and configurations; developers can't change the configuration's image, network or timeouts.

Management practices:

- **Cost**: an **idle timeout** stops unused workstations; a **running timeout** caps a session even when active; the pool size keeps a few pre-started VMs for fast start-up but bills them, so size it to the team's peak start times.
- **Security**: no public IP, private gateway, VPC Service Controls on the project, organization policies, Cloud Audit Logs for workstation access, and a dedicated service account with narrow roles.
- **Separation**: one configuration per team or per sensitivity level (a configuration with GPU for ML, a hardened one for contractors).

| Requirement | Answer |
| --- | --- |
| Contractors must not copy source code to their own laptops | Cloud Workstations with no public IP, accessed through the browser; code never leaves the VPC |
| Unused environments must not run overnight | Idle timeout on the configuration |
| New hires productive the same day with identical tools | Configuration with a custom image |
| Run a single `gcloud` command from a kiosk browser | Cloud Shell |

> **Exam trap.** `apt install` inside Cloud Shell or inside a running workstation doesn't survive a restart (only the home directory persists). A durable, team-wide toolchain belongs in the workstation container image, not in instructions to developers.

<!-- section: bootstrapping-tooling | objectives: 1.5.2 -->
## Bootstrapping environments with the required tooling

**Custom Cloud Workstations images.** Start from a Google-provided predefined image (Code OSS, IntelliJ and other JetBrains IDEs, base) and add the team's tools, certificates, extensions and settings. Build the image in Cloud Build, store it in Artifact Registry, and reference it in the configuration.

```text
FROM us-central1-docker.pkg.dev/cloud-workstations-images/predefined/code-oss:latest
RUN apt-get update && apt-get install -y --no-install-recommends \
      openjdk-21-jdk maven postgresql-client && rm -rf /var/lib/apt/lists/*
COPY corp-root-ca.crt /usr/local/share/ca-certificates/corp-root-ca.crt
RUN update-ca-certificates
COPY 200_configure-gcloud.sh /etc/workstation-startup.d/
```

- Scripts in `/etc/workstation-startup.d/` run at every start, in name order: use them for per-start setup (default gcloud project, Git settings), not for installing large packages.
- Google updates the predefined images with security fixes; a **custom image doesn't update itself**. Rebuild it on a schedule (a Cloud Build trigger on a cron through Cloud Scheduler) and on base image updates, so new workstation starts pick up the patched image.
- The configuration's service account needs Artifact Registry Reader on the image repository to pull a private image.
- Scan the image with Artifact Analysis like any other container.

**Google Cloud SDK bootstrapping.** The CLI ships in Cloud Shell and the predefined images. Configure it rather than hand out keys:

```bash
gcloud config configurations create dev
gcloud config set project example-dev
gcloud config set compute/region europe-west1
gcloud auth login
gcloud auth application-default login --impersonate-service-account=app-dev@example-dev.iam.gserviceaccount.com
gcloud components install kubectl gke-gcloud-auth-plugin
```

- `gcloud auth login` authorizes the CLI; `gcloud auth application-default login` creates Application Default Credentials for client libraries and tools such as Terraform. Impersonation tests with the application's permissions without a key file.
- On a workstation or Cloud Shell, the environment provides credentials; no JSON key is ever needed.

**IDE.** Cloud Code extensions (VS Code, JetBrains, the Cloud Shell Editor) add Cloud Run and Kubernetes run and debug, Skaffold integration and YAML schema help. Preinstall the extensions the team needs in the image, and pin versions for reproducibility.

**Local container-based alternative.** A dev container definition in the repository (image plus extensions) gives the same reproducibility for developers who work locally; the same image can serve Cloud Workstations.

| Requirement | Answer |
| --- | --- |
| Every developer needs the corporate CA certificate and JDK 21 | Custom workstation image built in Cloud Build, stored in Artifact Registry |
| The custom image must receive OS security fixes | Scheduled rebuild from the updated predefined image |
| Set the default gcloud project at each start | Script in `/etc/workstation-startup.d/` |
| Terraform on a workstation must authenticate without keys | ADC from the workstation identity or `gcloud auth application-default login` |

> **Exam tip.** "Lowest maintenance and always patched" favors a predefined image; "team-specific toolchain" favors a custom image, which then needs its own rebuild pipeline. A question that names both constraints wants the custom image plus automated rebuilds.

<!-- section: ai-assistance | objectives: 1.5.3 -->
## Leveraging AI to assist with development and operations

The exam guide names two Google offerings; know what each is for and its status, then apply the guardrails that every AI-assisted workflow needs.

| Tool | What it does | Status to know |
| --- | --- | --- |
| **Antigravity** | Google's agent-first development platform: an IDE (and CLI) in which agents plan, write, run and test code across the editor, terminal and browser, producing reviewable artifacts | Replaced the Gemini Code Assist IDE extensions and Gemini CLI for the individual, Google AI Pro and Ultra tiers from 2026-06-18 |
| **Gemini Cloud Assist** | AI assistance in the Google Cloud console for operations: describing and designing architectures, explaining resources, cost questions, assisted troubleshooting from logs and errors | **Preview**; since 2026-04-10, creating, running and editing investigations needs Premium Support or account-team access (earlier results stay viewable) |
| Gemini Code Assist Standard and Enterprise | IDE assistance (completion, chat, smart actions, agent mode) for organizations | No longer sold to new customers after 2026-10-09; existing subscriptions renew until 2027 |

Uses the exam expects a DevOps engineer to recognize:

- **Development**: generate Terraform modules, `cloudbuild.yaml`, Kubernetes manifests and tests from a description; explain unfamiliar code; propose fixes for failing builds.
- **Operations**: summarize a log entry or error group, propose a likely cause, draft a runbook step or a query, explain a cost spike. The output is a hypothesis to verify with metrics, logs and traces.

Guardrails, which decide most answers:

| Practice | Why |
| --- | --- |
| Review every generated change through the normal pull request, tests and pipeline | The assistant is an author, not a gate |
| Run agents with a dedicated, least-privilege identity; production write access requires the same approvals as for humans | An agent can do whatever its credentials allow |
| Keep secrets, keys and customer data out of prompts and context; exclude sensitive files (`.aiexclude`) | Prompt context leaves the developer's environment |
| Prefer read-only access for investigation tools | Diagnosis rarely needs write permissions |
| Check data location and terms (Preview features are under Pre-GA terms) | Compliance requirements may forbid Preview services or data processing outside a region |
| Keep the audit trail: changes made by agents go through Git, Cloud Build and Cloud Deploy, and API calls appear in Cloud Audit Logs | Accountability for automated changes |

> **Exam trap.** Gemini Cloud Assist is Preview: when a stem requires a supported, GA mechanism (or an SLA), the answer is the GA tooling, such as Logs Explorer, Observability Analytics, Error Reporting and alerting, not the Preview assistant. And "let the agent apply its fix directly in production because it found the cause" is never the answer.

<!-- section: mcp-servers | objectives: 1.5.4 -->
## Configuring and leveraging MCP servers

The **Model Context Protocol (MCP)** is an open protocol through which an AI client (an IDE agent, Antigravity, Gemini CLI, a custom agent) discovers and calls **tools** exposed by an MCP server. Two deployment styles:

| Style | Transport | Example | Who operates it |
| --- | --- | --- | --- |
| Local server | stdio, a process on the developer's machine | An open source server started by the client | The developer; runs with the developer's local credentials |
| Remote server | Streamable HTTP | Google Cloud remote MCP servers at endpoints such as `https://bigquery.googleapis.com/mcp` | Google; IAM-controlled like any Google API |

Google Cloud **remote MCP servers** have been GA since 2026-05-01, but the launch stage varies by product server; several (for example the Gemini Cloud Assist and Google Cloud CLI servers) are Preview. Some servers are regional, and some are split into **toolsets** so a client loads only the tools it needs.

Setup steps:

1. Enable the product's API in the project (`gcloud services enable`).
2. Grant the identity that the client uses **MCP Tool User** (`roles/mcp.toolUser`, permission `mcp.tools.call`) plus the product roles needed for the resources the tools touch.
3. Configure the client: server URL, transport, authentication (ADC or OAuth) and a quota project header.

```json
{
  "mcpServers": {
    "bigquery": {
      "httpUrl": "https://bigquery.googleapis.com/mcp",
      "authProviderType": "google_credentials",
      "oauth": { "scopes": ["https://www.googleapis.com/auth/bigquery"] },
      "headers": { "x-goog-user-project": "example-ops" }
    }
  }
}
```

**Controlling what agents can do.** IAM allow and deny policies apply to remote MCP calls. In allow policy conditions on MCP access, only `resource.service` and `tool.name` are usable; `tool.isReadOnly` (and `request.auth.oauth.client_id`) are available only in **deny policies**, which also accept `resource.service` and `tool.name`, for example to deny every tool that isn't read-only to the agents' group. Combine with product roles: an agent with BigQuery Data Viewer can't modify data whatever tool it calls.

```bash
gcloud services enable bigquery.googleapis.com --project=example-ops
gcloud projects add-iam-policy-binding example-ops \
  --member=serviceAccount:ops-agent@example-ops.iam.gserviceaccount.com --role=roles/mcp.toolUser
gcloud projects add-iam-policy-binding example-ops \
  --member=serviceAccount:ops-agent@example-ops.iam.gserviceaccount.com --role=roles/bigquery.dataViewer
```

Operational practices:

- A **dedicated service account** (or a workload identity) per agent, never a developer's personal account or a downloaded key.
- Use **toolset endpoints** to keep the tool list small: fewer tokens in context and fewer actions available.
- Audit agent activity through Cloud Audit Logs of the underlying APIs; alert on unexpected write calls.
- Treat third-party and local MCP servers as code you run: review their source, pin versions, and give them only scoped credentials.

| Requirement | Answer |
| --- | --- |
| An operations agent may read logs and query BigQuery but must never change resources | MCP Tool User plus read-only product roles; deny policy on tools that aren't read-only |
| The agent's context is overloaded with irrelevant tools | Use a toolset endpoint |
| Production agents must not use personal credentials | Dedicated service account with Workload Identity Federation or attached identity |
| Calls fail with permission denied although the product role is granted | Missing `roles/mcp.toolUser` (or the API isn't enabled) |

> **Exam trap.** Granting Editor "so the MCP tools work" fails least privilege. The pair to remember is MCP Tool User for calling tools plus the narrowest product roles for the resources those tools touch.

<!-- section: key-points -->
## Key points

- Cloud Shell: quick, free, ephemeral; 5 GB `$HOME`, 40-minute idle recycle, `$HOME` deleted after 120 days unused, `.customize_environment` to reinstall tools.
- Cloud Workstations: cluster (region, VPC, optional private gateway), configuration (machine, image, service account, idle and running timeouts, no public IP, pool), workstation; only the home disk persists.
- Creator role on a configuration, User role on a workstation; admins own images, network and timeouts.
- Custom images extend predefined ones, live in Artifact Registry, and must be rebuilt on a schedule to stay patched; per-start scripts go in `/etc/workstation-startup.d/`.
- ADC and impersonation instead of keys; Cloud Code and other extensions preinstalled in the image.
- Antigravity for agent-driven development; Gemini Cloud Assist is Preview; every AI-generated change goes through review and the pipeline, with least-privilege identities and no secrets in prompts.
- Remote MCP servers: enable the API, grant `roles/mcp.toolUser` plus minimal product roles, authenticate with ADC or OAuth, use toolsets, restrict with deny policies on `tool.isReadOnly`.
