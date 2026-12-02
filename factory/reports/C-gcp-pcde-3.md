# C-gcp-pcde-3 — course chapters 23, 31, 32, 41 (2026-12-01)

## Output
- `content/gcp-pcde/course/chapters/23-configuration-secrets.en.md` (2.3.1–2.3.4)
- `content/gcp-pcde/course/chapters/31-slos-incident-mitigation.en.md` (3.1.1–3.1.3, 3.3.1–3.3.3)
- `content/gcp-pcde/course/chapters/32-service-lifecycle.en.md` (3.2.1–3.2.4)
- `content/gcp-pcde/course/chapters/41-telemetry-collection.en.md` (4.1.1–4.1.6)

English only, no `.fr.md`. `check-cert.ts` and `content:validate`: 0 problems for these chapters. The word counts (wc, including code and markup) are 1,835–2,220.

## Verified (WebFetch on docs.cloud.google.com, plus the local `gcloud` CLI help for command flags)
- Parameter Manager overview: formats, 1 MiB per version, global or regional. Secret references: `__REF__` syntax, max 15 per version, the parameter principal needs secretAccessor.
- WIF with deployment pipelines: an attribute condition is required in practice for GitHub. Direct access is recommended; impersonation is required for HCP Terraform.
- Short-lived credentials: 1 h default token. Key org policies: key creation and upload disabled, key expiry hours, enforced by default for orgs created on or after 2024-05-03.
- Burn-rate alerting: fast burn 10x over 1–2 h, slow burn 2x over 24 h, lookback up to 24 h for burn-rate alerts.
- SLO service types: auto-detected App Engine and Cloud Service Mesh; GKE and Cloud Run as candidates. Request-based vs windows-based; rolling vs calendar; 500 SLOs per service.
- Flex-start VMs: up to 7 days, MIG resize requests. Calendar mode up to 90 days (from a docs page title in search results only).
- Quota adjuster: 10–20 % increases. The gcloud command is beta only in this gcloud version, so it is left out of the code. Folder and org settings use a Preview API.
- Cloud Run autoscaling: CPU and concurrency targets of 60 %, not memory, 429 when saturated, `--max`/`--min` at service level vs `--max-instances` per revision, `--scaling` for manual scaling.
- Uptime checks vs synthetic monitors: no launch stage printed for synthetic monitors; 100/100 limits; VPC-SC restriction.
- Ops Agent OTLP receiver: port 4317, 2.37.0+, metrics_mode prefixes.
- Managed Service for Prometheus managed collection defaults: Autopilot 1.25+, Standard 1.27+.
- ADK OpenTelemetry instrumentation: env vars, IAM roles, `GOOGLE_CLOUD_AGENT_ENGINE_ENABLE_TELEMETRY`.

## Doubts / not verified this session (stated from prior knowledge, believed stable)
- Cloud Run concurrency default 80 / max 1000. The autoscaling page fetched did not print these numbers.
- Token lifetime extension to 12 h through `constraints/iam.allowServiceAccountCredentialLifetimeExtension`, and the role name `roles/iam.serviceAccountTokenCreator`. Neither was printed on the page fetched.
- Secret Manager 64 KiB payload limit and the `SECRET_ROTATE` rotation message. These are consistent with existing gcp-pca/gcp-pcd chapters but were not re-fetched.
- Certificate Manager details (DNS vs load balancer authorization, certificate maps, trust configs, CA Service issuance) were not re-fetched.
- The table of downtime per "nine" is plain arithmetic.
- The statements that Cloud Service Mesh gives availability and latency SLIs, and that Cloud Run request metrics give availability and latency SLIs, are partly inferred. The create-SLO page lists only "Other" for candidate (GKE, Cloud Run) services.
- Antigravity (4.1.6): no telemetry documentation was fetched. The chapter only says to instrument it with OpenTelemetry generically. A writer should check the antigravity.google docs if questions need specifics.
- Cloud Logging free ingestion allotment: the amount (50 GiB/project/month) is not printed in the chapter. The chapter only mentions "a monthly free allotment".
- I removed a claim that log-based metrics count entries excluded from `_Default`, because I could not verify it.
