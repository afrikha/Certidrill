# QZ-gcp-pcde-41-telemetry-collection — end-of-chapter quiz

## Output
`content/gcp-pcde/quizzes/41-telemetry-collection.yaml`: 10 questions `gcppcde-qz-41-01` to `-10`, English only, `status: draft`.
- Objectives: Q1 4.1.1, Q2 4.1.5, Q3 4.1.3, Q4 4.1.2, Q5 4.1.6, Q6 4.1.4, Q7 4.1.1, Q8 4.1.3, Q9 4.1.6, Q10 4.1.5.
- Types: 8 single, 2 multi (Q7, Q10; "Choose two.", 5 options, no scoring NOTE because multi is all-or-nothing).
- Difficulty: 1, 1, 2, 2, 2, then 3 x5.
- Check: `npx tsx factory/check-quiz.ts gcp-pcde 41-telemetry-collection` -> 0 problem(s), 0 warning(s).

## Overlap with the mock exam
Decisions chosen to avoid the bank: DATA_READ vs off-by-default (bank tests Admin Activity/inheritance), DATA_WRITE only for cost, `--enable-managed-prometheus` on a cluster where it was turned off (bank tests PodMonitoring on a 1.31 default cluster), `EVENT_ONLY` content capture (bank tests `ADK_CAPTURE_MESSAGE_CONTENT_IN_SPANS=false`), uptime check plus `time_until_ssl_cert_expires` (bank has no certificate-expiry item), logging scope or Logs Writer missing while metrics arrive, OTLP `metrics_mode: googlecloudmonitoring` as the answer (bank uses it only as a distractor), labels of an existing log-based metric can't be deleted or renamed. Residual overlap: Q7 option e (Logs Writer) is part of the answer of gcppcde-4a-col-ops-agent-files.

## Facts verified (WebFetch, docs.cloud.google.com, 2026-12-01)
- Data Access audit logs: ADMIN_READ / DATA_READ / DATA_WRITE; disabled by default except some BigQuery services; org-level config; exempted principals; charged.
- Log-based metrics: `logging.googleapis.com/user/` prefix; counter or distribution; not retroactive; count included and excluded entries; chargeable as custom metrics.
- Distribution metrics: regex capture group value extractor (`REGEXP_EXTRACT`); labels can be added when editing but not deleted, renamed or retyped.
- Managed Service for Prometheus: default on Autopilot 1.25+ and Standard 1.27+, can be turned off on Standard, `gcloud container clusters update --enable-managed-prometheus`; kubectl install is for non-GKE and isn't auto-upgraded.
- Ops Agent OTLP receiver: 2.37.0+, `combined` section, gRPC 4317, `metrics_mode` default `googlemanagedprometheus` (`prometheus.googleapis.com/`, renamed metrics, sample-based) vs `googlecloudmonitoring` (`workload.googleapis.com/`, `gce_instance`, volume-based); no logs; traces need `roles/cloudtrace.agent`.
- Ops Agent ingestion troubleshooting: missing Logs Writer / Metric Writer role, missing logging or monitoring access scope, API not enabled, firewall/proxy/DNS.
- Uptime checks: HTTP/HTTPS/TCP, at least three checkers, content match, certificate validation on by default for HTTPS, `uptime_check/time_until_ssl_cert_expires` for expiry alerts, default notification when at least two regions fail.
- ADK instrumentation: `adk web --otel_to_cloud` locally; `GOOGLE_CLOUD_AGENT_ENGINE_ENABLE_TELEMETRY='true'` for Gemini Enterprise Agent Platform; `OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT='EVENT_ONLY'` (doc: don't set it to `true`); `ADK_CAPTURE_MESSAGE_CONTENT_IN_SPANS='false'`; writer roles Cloud Telemetry Traces Writer, Logs Writer, Monitoring Metric Writer, Vertex AI User; viewer roles Logs Viewer, Monitoring Viewer, Cloud Trace User.

## Doubts / not verified
- Q7: that the default Ops Agent configuration collects syslog on Linux is standard knowledge but wasn't on a page fetched this session.
- Q4: Cloud Storage object create/overwrite/delete as DATA_WRITE (not Admin Activity) is standard; the fetched page defines DATA_WRITE generically ("write user-provided data").
- Q3: "the Ops Agent isn't for GKE nodes" in the explanation of option c wasn't re-verified this session.
- Q6: no launch stage is printed on the uptime check page; uptime checks are long GA.

## Chapter and mock-exam issues
- Chapter 41 (4.1.5): doesn't say that labels of an existing log-based metric can be added but not deleted, renamed or retyped. Worth adding.
- Mock gcppcde-4a-lbm-label-cardinality: its answer "Remove the `user_id` label, keep `error_code`" conflicts with the docs ("you can't ... delete existing labels"). It should say: create a new metric with only `error_code`, move dashboards/alerts, delete the old metric.
- Mock gcppcde-4a-emit-adk-agent-engine: answer "add `--otel_to_cloud` to `adk deploy agent_engine`". The fetched ADK page documents `--otel_to_cloud` only for `adk web` and `GOOGLE_CLOUD_AGENT_ENGINE_ENABLE_TELEMETRY='true'` for Agent Platform deployments; recheck the flag on the ADK CLI reference.
- Chapter 41 (4.1.6): ADK minimum version is given as 1.17.0, which the page still says, but the page's install command now requires `google-adk>=2.12.0`. Also, the agent writer role is Cloud Telemetry Traces Writer (`roles/telemetry.tracesWriter`), while chapter 42 and some bank items use Cloud Trace Agent for other workloads; both are fine, but worth one sentence.
- Chapter 41 (4.1.4): the uptime check table doesn't mention `uptime_check/time_until_ssl_cert_expires` for certificate-expiry alerts.
