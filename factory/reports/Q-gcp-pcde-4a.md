# Q-gcp-pcde-4a — questions gcp-pcde, domain observability (4.1.1–4.1.6, 4.2.1)

## Output
49 files `content/gcp-pcde/questions/observability/gcppcde-4a-*.yaml`, English only, `status: draft`.
- 7 per objective: 4.1.1 `col-*`, 4.1.2 `opt-*`, 4.1.3 `met-*`, 4.1.4 `syn-*`, 4.1.5 `lbm-*`, 4.1.6 `emit-*`, 4.2.1 `lx-*`.
- Types: single 39, multi 10 (all "Choose two." with 5 options; no scoring NOTE because multi is scored all or nothing).
- Difficulty: 10 easy / 25 medium / 14 hard.
- Correct-option positions for single: a 10, b 10, c 10, d 9.
- Check: `CERT=gcp-pcde npx tsx factory/validate.ts --prefix gcppcde-4a-` → 49 files, 0 problem(s); `npm run content:validate -- --cert gcp-pcde --prefix gcppcde-4a-` → 0 problem(s), 0 warning(s).

## Overlap avoided
I checked the existing stems: 1a-exclusion-per-sink, 1a-intercepting-sink, 2b-audit-image-pulls, the Data Access questions on secrets and Cloud Build triggers, 1c-ai-preview-compliance, and 3a-sli-exclude-health-checks. As a result, none of my questions tests that "exclusions apply per sink" or "enable Data Access logs to see reads". The exempt-principal question uses per-sink exclusions only as a reason why an option fails.

## Facts verified (WebFetch, 2026-12-01)
- Synthetic monitoring overview:
  - Uptime checks use HTTP, HTTPS or TCP, and public checks can add up to 3 ICMP pings.
  - Private checks reach internal IPs and internal L4 load balancers.
  - Synthetic monitors are 2nd gen Cloud Run functions in Node.js with the Synthetics SDK, using the Custom, Mocha or broken-link checker templates.
  - The limit is 100 per metrics scope for each kind; the synthetic monitor limit can be raised.
  - Inside a VPC Service Controls perimeter, only private uptime checks can be created.
- Create a synthetic monitor:
  - Creating one needs the Monitoring Editor and Cloud Functions Developer roles.
  - The runtime is restricted to Node.js.
  - When you create a monitor through the API, you must create the alerting policy on `uptime_check/check_passed` yourself.
  - The default policy fires after two consecutive failures.
- Log-based metrics:
  - User-defined metrics are counter or distribution only (boolean metrics are system-defined) and are not retroactive.
  - They can be project-scoped or bucket-scoped. A bucket-scoped metric counts all logs routed to the bucket, whatever their origin.
  - You can't create them on folders, organizations or billing accounts.
  - Their prefix is `logging.googleapis.com/user/`, and they are chargeable as custom metrics.
- Routing: the `_Required` sink can't be modified and has no exclusions. Exclusions don't reduce `entries.write` quota.
- Logging query language:
  - `sample()` takes a fraction between 0 and 1. `SEARCH` matches whole tokens, `:` matches substrings, and boolean operators must be uppercase.
  - A missing field evaluates to TRUE under `NOT` and to FALSE with `!=`.
- VPC Flow Logs:
  - Aggregation interval: the default is 5 s, and options go up to 15 min. You can't control primary sampling. Secondary sampling defaults to 0.5 with the Compute Engine API.
  - Ingress packets are sampled after firewall rules, so denied inbound packets aren't sampled.
  - With Shared VPC, logs go to the host project.
  - TCP connection logging covers outbound attempts and acknowledged inbound connections.
- Managed Service for Prometheus:
  - Comparison of managed, self-deployed (drop-in binary), OTel Collector and Ops Agent collection.
  - Managed collection supports non-GKE Kubernetes; credentials go through `OperatorConfig`.
  - Data is kept for 24 months.
  - Managed collection is on by default on Autopilot 1.25+ and Standard 1.27+.
  - `PodMonitoring` resources are namespaced; `ClusterPodMonitoring` covers all namespaces.
- Ops Agent OTLP:
  - Requires Ops Agent 2.37.0+, uses the `combined` section, and accepts gRPC only.
  - `metrics_mode` determines the metric prefixes.
  - Traces need `roles/cloudtrace.agent`.
  - The OTLP receiver doesn't collect logs.
- Cloud Run:
  - A Google-Built OTel Collector sidecar uses the container-dependencies annotation, `localhost:4317`, and Monitoring Metric Writer.
  - For services that already expose Prometheus metrics, the page recommends the Prometheus sidecar.
- Data Access audit logs:
  - They are off by default except for some BigQuery services.
  - A child can't disable a type that its parent organization enabled.
  - Exempted principals can be set.
- Logs Explorer:
  - Refine scope can select projects, log views or log scopes.
  - Show all logs for this trace.
  - The Actions menu includes creating a metric, sink or log alert.
  - Investigate log uses only the selected entry's text.
- Observability Analytics: works on an upgraded bucket, needs no linked dataset for SQL, and charts can be saved to dashboards.
- GKE logs:
  - `SYSTEM` is required. `API_SERVER`, `SCHEDULER` and `CONTROLLER_MANAGER` are optional, and Autopilot doesn't support `NONE`.
  - Unstructured stdout is stored as INFO and stderr as ERROR. Single-line JSON is parsed.
- Structured logging: the special JSON keys include `logging.googleapis.com/trace`.
- Cloud Service Mesh: traffic logs are on by default; Envoy access logs are off by default and are enabled with `accessLogFile` or the Telemetry API.
- ADK (adk.dev):
  - `adk deploy agent_engine --otel_to_cloud` exports telemetry.
  - `ADK_CAPTURE_MESSAGE_CONTENT_IN_SPANS` is set to false automatically only for agent_engine deploys and must be set explicitly on Cloud Run or GKE.
  - Span names include `invoke_agent`, `call_llm` and `execute_tool`.
- Workload Identity Federation: gives on-premises and multicloud workloads access without keys.

## Doubts / not printed on a fetched page
- **Main doubt: `lbm-excluded-entries`.** Its premise is that project-level user-defined log-based metrics still count entries that an exclusion filter drops, while bucket-scoped metrics count only stored entries. The fetched page says system metrics are calculated from included logs only. The tool's summary of the user-defined case was garbled. The premise matches the long-standing documentation, but I couldn't read the exact sentence. The exclusions page (`logging/docs/routing/exclusions`) failed to load.
- The Ops Agent `exclude_logs` processor (`opt-write-quota-source`) comes from the C-gcp-pcde-4 report, not from a page fetched for this task.
- Firewall Rules Logging recording denied connections (`col-flow-denied-ingress`), the Ops Agent Nginx integration (`met-vm-nginx-integration`), and Cloud Service Mesh golden-signal metrics and topology (`met-mesh-golden-signals`) are established knowledge, not printed on a page I fetched.
- In `col-onprem-collector-wif` and `opt-long-retention-archive`, the claim that Cloud Storage Archive is cheaper than log bucket retention beyond 30 days is a pricing comparison based on knowledge. Logging retention is $0.01/GiB/month according to the course report.
- The Investigate log data-residency statement and the Preview stage of Gemini Cloud Assist come from the course report and the profile; the Logs Explorer page I fetched doesn't print a stage.
- `emit-gke-collector-identity` cites the OTLP page (which covers `roles/cloudtrace.agent`), because no Workload Identity Federation for GKE page was fetched.
- The ADK reference is on adk.dev, which isn't a Google Cloud docs host. The validator reported no warning.
- I avoided Antigravity (no stage or page verified), and GKE workload-log disabling on Autopilot (the page was ambiguous).
