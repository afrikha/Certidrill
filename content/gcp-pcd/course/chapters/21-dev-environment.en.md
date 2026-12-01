A productive Google Cloud developer runs and tests code locally against emulators, authenticates tools without service account keys, and chooses the right environment: the console, the gcloud CLI, Cloud Code in the IDE, Cloud Shell or a managed Cloud Workstation. The exam also expects you to know how AI tooling plugs into that environment (coding assistants, MCP servers, Gemini Cloud Assist) and what its launch stage is. Questions ask which emulator command or environment variable to use, which tool fits a security or onboarding constraint, and how to give an IDE or agent access to Google Cloud with least privilege.

<!-- section: emulators | objectives: 2.1.1 -->
## Emulating Google Cloud services for local development and unit tests

Emulators run a local, in-memory imitation of a service so unit and component tests run fast, offline, at no cost and without touching shared data. Client libraries switch to an emulator when an environment variable is set; the application code does not change.

| Service | Start command | Variable read by client libraries | Default address |
| --- | --- | --- | --- |
| Firestore (Native or Datastore mode) | `gcloud emulators firestore start` | `FIRESTORE_EMULATOR_HOST` (Datastore mode: `DATASTORE_EMULATOR_HOST`) | `localhost:8080` |
| Spanner | `gcloud emulators spanner start` | `SPANNER_EMULATOR_HOST` | `localhost:9010` (gRPC), 9020 (REST) |
| Pub/Sub | `gcloud beta emulators pubsub start --project=ID` | `PUBSUB_EMULATOR_HOST` | `localhost:8085` |
| Bigtable | `gcloud beta emulators bigtable start` | `BIGTABLE_EMULATOR_HOST` | `localhost:8086` |
| Datastore (legacy emulator) | `gcloud beta emulators datastore start` | `DATASTORE_EMULATOR_HOST` | Prefer the Firestore emulator in Datastore mode |

Firestore and Spanner emulators are on the GA `gcloud emulators` track; Pub/Sub, Bigtable and Datastore are only on `gcloud beta emulators`. The Firestore emulator also emulates Datastore mode with `--database-mode=datastore-mode`.

```bash
# Pub/Sub: install, start, then export PUBSUB_EMULATOR_HOST in another shell
gcloud components install pubsub-emulator
gcloud beta emulators pubsub start --project=local-test
$(gcloud beta emulators pubsub env-init)

# Firestore with security rules, data saved on exit
gcloud emulators firestore start --host-port=localhost:8080 \
  --rules=firestore.rules --export-on-exit=./fs-data

# Spanner: a separate gcloud configuration pointed at the emulator
gcloud emulators spanner start
gcloud config configurations create emulator
gcloud config set auth/disable_credentials true
gcloud config set project local-test
gcloud config set api_endpoint_overrides/spanner http://localhost:9020/
export SPANNER_EMULATOR_HOST=localhost:9010

# Bigtable: no env-init documented, set the variable yourself
gcloud beta emulators bigtable start --host-port=localhost:8086
export BIGTABLE_EMULATOR_HOST=localhost:8086
```

Limits that change test design:

- **Data is in memory**: lost when the emulator stops (the Firestore emulator can import data and export on exit). Tests must create their own topics, tables and instances.
- **No IAM, no TLS, no authentication**: permission errors and security can't be tested with an emulator. Integration tests in a real test project cover them.
- **Pub/Sub emulator**: no IAM, no topic or snapshot updates, retention not configurable, subscriptions never expire, protobuf schemas unsupported, BigQuery subscriptions accept configuration but deliver nothing, and the console and `gcloud pubsub` commands don't work against it (use the client libraries).
- **Bigtable emulator**: no admin API for instances and clusters (any instance name works), no HBase shell.
- **Spanner emulator**: performance and some behaviors differ from production; a read-write transaction or schema change locks the whole database.

For pure unit tests, mock the client interfaces; use emulators for tests that exercise real queries, serialization and message flows locally; and use real services in a dedicated test project for performance, IAM and end-to-end checks.

> **Exam trap.** A test suite still writes to the real project after the developer started the emulator: the `*_EMULATOR_HOST` variable was not set in the shell or process that runs the tests. And `gcloud emulators pubsub start` without `beta` fails: the Pub/Sub emulator is on the beta track.

<!-- section: developer-tools | objectives: 2.1.2 -->
## Developer tools: console, Cloud SDK, Cloud Code, Cloud Shell, Cloud Workstations, Gemini Cloud Assist

| Tool | What it is | Typical exam use |
| --- | --- | --- |
| **Google Cloud console** | Web UI | Explore and configure resources, read logs and metrics, one-off tasks |
| **Cloud SDK** (gcloud CLI with `gcloud storage`, `bq`, `kubectl` components) | Command line and scripting | Repeatable commands, scripts, CI, local credentials (ADC) |
| **Cloud Code** | IDE plugins for VS Code and IntelliJ, also in the Cloud Shell Editor | Build, run and debug Cloud Run and Kubernetes apps from the IDE, Kubernetes YAML and Skaffold support, Secret Manager and Cloud Storage browsing; Gemini Code Assist is a separate extension |
| **Cloud Shell** | Browser terminal on an ephemeral Debian VM with gcloud, Docker, Git, kubectl and other tools preinstalled, plus the Cloud Shell Editor | Quick tasks with nothing installed locally; 5 GB persistent `$HOME` |
| **Cloud Workstations** | Managed, secure development environments running in your project and VPC | Standardized, policy-controlled environments for a team, source code kept off laptops |
| **Gemini Cloud Assist** | AI assistance in the console (design, troubleshooting investigations, cost questions) | Know it exists; it is a **Preview** offering |

**gcloud configurations and credentials.** Named configurations switch project, region and account sets (`gcloud config configurations create dev`, `activate`). Two credential stores matter:

- `gcloud auth login` authorizes the **gcloud CLI** itself.
- `gcloud auth application-default login` creates the **Application Default Credentials** file used by **client libraries** in your local code. Add `--impersonate-service-account=SA` to test with a service account's permissions without downloading a key.

```bash
gcloud config configurations create dev
gcloud config set project example-dev
gcloud config set run/region europe-west1
gcloud auth login
gcloud auth application-default login \
  --impersonate-service-account=app-dev@example-dev.iam.gserviceaccount.com
```

**Cloud Shell facts.** The session ends after 40 minutes of inactivity and the VM is discarded; only `$HOME` (5 GB) persists. If Cloud Shell isn't used for 120 days, `$HOME` is deleted (an email warns first). Ephemeral mode starts faster but loses every file at session end. Software installed outside `$HOME` disappears; customize the environment with a `.customize_environment` script or a custom Cloud Shell image.

**Cloud Workstations model.**

- A **workstation cluster** groups workstations in one region and attaches them to a VPC network (it is not a GKE cluster).
- A **workstation configuration** is the template set by administrators: machine type, persistent home disk, container image (predefined images such as Code OSS, IntelliJ, PyCharm, or a **custom image** with the team's tools and certificates), idle and running timeouts, public IP or not, service account.
- **Workstations** are created from a configuration; developers get access through IAM on the configuration or workstation and connect from a browser or a local IDE. When a workstation stops, its VM is deleted and only the persistent home disk remains.

| Requirement | Tool |
| --- | --- |
| Contractors must not keep source code on their laptops; environments reachable only from the corporate VPC | Cloud Workstations with no public IP and a custom image |
| New hires productive in minutes with identical toolchains | Cloud Workstations configuration with a custom container image |
| Run one `gcloud` command from a browser on a locked-down laptop | Cloud Shell |
| Iterate on a Cloud Run service locally with breakpoints | Cloud Code in VS Code or IntelliJ |
| Unused workstations must stop to save cost | Idle timeout in the workstation configuration |

> **Exam trap.** Installing tools with `apt` in Cloud Shell does not persist: only `$HOME` survives the session. For a durable, shared, centrally managed toolchain the answer is a Cloud Workstations custom image, not Cloud Shell.

<!-- section: ide-ai-integration | objectives: 2.1.3 -->
## Configuring IDEs with Cloud SDK and AI tooling

**Cloud SDK integration.** IDE plugins (Cloud Code) and the code under test use the same local identity:

- Install the gcloud CLI, sign in, set the project, then create ADC. Client libraries running from the IDE pick up ADC automatically, so no key file path appears in code or launch configurations.
- Use service account **impersonation** for ADC when the developer's own account has broader rights than the app should have, so local tests fail on missing permissions the same way production would.
- Never commit ADC files or service account keys; on Cloud Workstations and Cloud Shell the identity is provided by the environment.

**AI coding assistants.** Gemini Code Assist plugins for VS Code and JetBrains IDEs (also available in the Cloud Shell Editor and Cloud Workstations) provide chat, code completion, code generation and smart actions; agent mode runs multi-step tasks that use system tools and MCP servers. Files listed in `.aiexclude` or `.gitignore` are excluded from the context sent by default. Status to know: since 2026-06-18 the Gemini Code Assist IDE extensions and the Gemini CLI no longer serve requests for the Gemini Code Assist for individuals, Google AI Pro and Google AI Ultra tiers, whose users migrate to **Antigravity** and the Antigravity CLI. New Gemini Code Assist Standard and Enterprise subscriptions can't be purchased after 2026-10-09; existing ones can be renewed until 2027-01-31 (annual) or 2027-12-31 (monthly). Exam questions test the practice, not a product's menus: review generated code, keep secrets out of prompts and context, and scope what the assistant can reach.

**MCP servers.** The Model Context Protocol lets an assistant call tools exposed by a server. Google Cloud offers **remote MCP servers** for many products, reached over Streamable HTTP at endpoints such as `https://bigquery.googleapis.com/mcp` (some regional, some split into toolsets to load fewer tools). Several, including the Gemini Cloud Assist and Google Cloud CLI servers, are Preview. Setup:

1. Enable the product's API in the project (`gcloud services enable`).
2. Grant the user or agent identity **MCP Tool User** (`roles/mcp.toolUser`, permission `mcp.tools.call`) plus the product roles needed for the resources the tools touch (for example BigQuery Data Viewer for read-only queries).
3. Configure the client with the endpoint, transport and authentication (ADC or an OAuth client), and a quota project header.

```json
{
  "name": "bigquery-tools",
  "version": "1.0.0",
  "mcpServers": {
    "bigquery": {
      "httpUrl": "https://bigquery.googleapis.com/mcp",
      "authProviderType": "google_credentials",
      "oauth": { "scopes": ["https://www.googleapis.com/auth/bigquery"] },
      "headers": { "x-goog-user-project": "example-dev" }
    }
  }
}
```

IAM allow and deny policies control Google Cloud remote MCP servers like any other API call: the agent can do only what its identity can do. Conditions on MCP access in allow policies can use only `resource.service` and `tool.name`; `tool.isReadOnly` is for deny policies (for example, deny every tool that isn't read-only). For production agents, use a dedicated service account or workload identity with narrow roles, not a developer's personal account.

| Requirement | Configuration |
| --- | --- |
| An IDE agent may query analytics data but never modify it | MCP Tool User plus BigQuery Data Viewer and Job User on the dataset's project; no Data Editor |
| Limit the number of tools loaded into the agent's context | Use a toolset endpoint of the MCP server |
| Local code must call Google APIs from the IDE without key files | ADC from `gcloud auth application-default login` (with impersonation if needed) |
| Prevent proprietary config files from reaching the coding assistant | List them in `.aiexclude` |

> **Exam trap.** Giving an AI agent a downloaded service account key with the Editor role "so the MCP tools work" violates least privilege twice. The answer is ADC or a dedicated identity with MCP Tool User plus the minimum product roles.

<!-- section: key-points -->
## Key points

- Emulators: Firestore and Spanner on `gcloud emulators`; Pub/Sub, Bigtable, Datastore on `gcloud beta emulators`. Client libraries switch through `*_EMULATOR_HOST`. In memory, no IAM, no TLS.
- `gcloud auth login` is for the CLI; `gcloud auth application-default login` is for client libraries; impersonation avoids keys.
- Cloud Code: IDE plugins for Cloud Run and Kubernetes development. Cloud Shell: ephemeral VM, 5 GB `$HOME`, 40-minute idle end, `$HOME` deleted after 120 days unused.
- Cloud Workstations: cluster (region and VPC), configuration (machine, image, timeouts, IP), workstation; custom images for standard toolchains, no public IP for code that must stay inside the network.
- Gemini Cloud Assist is Preview; Gemini Code Assist stopped serving the individuals, Google AI Pro and Ultra tiers on 2026-06-18 (Antigravity replaces it), and Standard and Enterprise are no longer sold after 2026-10-09.
- Google Cloud remote MCP servers: enable the API, grant `roles/mcp.toolUser` plus minimal product roles, authenticate with ADC or OAuth.
