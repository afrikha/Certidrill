Troubleshooting questions describe a symptom (a VM unreachable, a pod restarting, a build that fails, a dashboard that stays empty, a p99 that doubled) and ask for the next diagnostic step or the fix. The winning answer uses the tool that shows the evidence directly and the least disruptive fix; restarting, recreating or granting broad roles is almost always the distractor. This chapter gives a method and the symptom-to-cause tables for infrastructure, CI/CD pipelines, applications, the observability stack itself, and performance.

<!-- section: method | objectives: 4.4.1, 4.4.3 -->
## A troubleshooting method

1. **Mitigate first** if users are affected: roll back the last change, drain traffic, add capacity; investigate afterwards (blameless postmortem).
2. **Scope**: which service, region, version, percentage of users? Start from the SLO dashboard or Cloud Hub, not from one VM.
3. **What changed**: recent rollouts (Cloud Deploy, Cloud Run revisions), configuration and IAM changes (Admin Activity audit logs), Google incidents (Personalized Service Health), quota changes.
4. **Correlate signals**: metric spike, then the matching logs, then a trace of a failing request.
5. **Fix and prevent**: the smallest change that removes the cause, then an alert, test or policy so it doesn't come back.

```text
logName:"cloudaudit.googleapis.com%2Factivity"
protoPayload.methodName:("SetIamPolicy" OR "delete" OR "patch")
timestamp>="2026-11-30T07:00:00Z"
```

> **Exam tip.** "The service broke right after a deployment" → roll back (Cloud Deploy rollback, Cloud Run traffic to the previous revision) before debugging. Debugging in production while users suffer is the wrong order.

<!-- section: infrastructure | objectives: 4.4.1 -->
## Infrastructure issues

**Compute Engine**

| Symptom | Check | Typical fix |
| --- | --- | --- |
| VM doesn't boot or hangs | Serial port output (`gcloud compute instances get-serial-port-output`), interactive serial console | Repair the boot disk on another VM, fix `fstab`, resize a full disk |
| SSH fails | Firewall rule for TCP 22 from the source (`35.235.240.0/20` for IAP), OS Login roles, guest environment running | Add the IAP range rule, grant OS Login and IAP-secured Tunnel User |
| VM can't reach a service | **Connectivity Tests** (Network Intelligence Center), firewall rule logging, VPC Flow Logs, routes, Cloud NAT logs | Missing egress or ingress rule, no route or NAT, Private Google Access off |
| MIG keeps recreating instances | Autohealing health check logs, health check firewall ranges (`35.191.0.0/16`, `130.211.0.0/22`) | Allow health check ranges, lengthen initial delay, fix the app port |
| Instance creation fails | Error message: quota (`QUOTA_EXCEEDED`) or zonal resource exhaustion | Request quota, use another zone or a reservation |
| Memory or disk metrics missing | Ops Agent installed and its service account roles | Install the Ops Agent |

**GKE**

| Pod status or event | Usual cause | First command |
| --- | --- | --- |
| `Pending` | Not enough CPU or memory on nodes, node selector or taint mismatch, autoscaler at max, quota | `kubectl describe pod` (Events) |
| `ImagePullBackOff` / `ErrImagePull` | Wrong image path or tag, node service account lacks Artifact Registry Reader, no route to the registry from a private cluster | `kubectl describe pod` |
| `CrashLoopBackOff` | Application exits at start: bad config, missing secret, failing liveness probe | `kubectl logs POD --previous` |
| `OOMKilled` (exit code 137) | Memory limit too low or a leak | Raise the limit, check with Profiler |
| `CreateContainerConfigError` | Referenced ConfigMap or Secret missing | `kubectl get events` |
| Service has no endpoints | Selector doesn't match pod labels, readiness probe failing | `kubectl get endpoints` |

```bash
kubectl get pods -n checkout
kubectl describe pod checkout-7d9f-abcde -n checkout
kubectl logs checkout-7d9f-abcde -n checkout --previous
kubectl get events -n checkout --sort-by=.lastTimestamp
kubectl top pods -n checkout
```

> **Exam trap.** A `CrashLoopBackOff` is not fixed by deleting the pod or the node; read the previous container's logs. An `ImagePullBackOff` after moving images to a new Artifact Registry repository is usually IAM (reader role for the node or workload identity), not the network.

<!-- section: pipeline-issues | objectives: 4.4.2 -->
## CI/CD pipeline issues

**Cloud Build**

| Symptom | Cause | Fix |
| --- | --- | --- |
| Trigger creation fails or build can't start in a new project | New projects use the Compute Engine default service account, and triggers must name a service account | Create a dedicated build service account, grant it only what the build needs, set it on the trigger; the submitting user needs `iam.serviceAccounts.actAs` on it |
| Build with a user-specified service account fails before running | Logging option not set | Set `options.logging: CLOUD_LOGGING_ONLY` (or a `logsBucket`) |
| `PERMISSION_DENIED` pushing an image or deploying | Build service account lacks Artifact Registry Writer, Cloud Run Developer, Cloud Deploy Releaser | Grant the specific role, plus Service Account User on the runtime service account |
| Build can't reach a private network resource | Default pool runs outside your VPC | **Private pool** peered with the VPC |
| Trigger never fires | Wrong branch or tag regex, included or ignored files filter, repository connection broken | Fix the trigger filter or reconnect the repository |
| Build times out | Default timeout too short, slow steps | Raise `timeout`, larger machine type, cache layers (Kaniko or `--cache-from`) |

```bash
gcloud builds get-default-service-account
gcloud builds list --filter='status="FAILURE"' --limit=5
gcloud builds log BUILD_ID
```

```yaml
# cloudbuild.yaml fragment for a user-specified service account
serviceAccount: projects/shop-ci/serviceAccounts/build-checkout@shop-ci.iam.gserviceaccount.com
options:
  logging: CLOUD_LOGGING_ONLY
timeout: 1800s
```

**Cloud Deploy**

- Render and deploy operations run as Cloud Build jobs under the **execution service account** of the target: a failed render (Skaffold or Kustomize error) or deploy (missing permission on the GKE cluster or Cloud Run) shows its log in the rollout details and in Cloud Build.
- The execution service account needs Cloud Deploy Runner plus deploy rights on the runtime (Kubernetes Engine Developer on GKE; on Cloud Run, Cloud Run Developer and Service Account User on the service's runtime service account); the user or pipeline creating releases needs Cloud Deploy Releaser and Service Account User on the execution service account.
- A rollout stuck "pending approval" waits for a Cloud Deploy Approver; a failed **verify** job means the post-deploy tests failed, not the deployment.
- To recover production quickly, use **rollback** to the last successful release on that target; fix forward with a new release afterwards.

```bash
gcloud deploy rollouts list --delivery-pipeline=checkout --release=rel-042 --region=europe-west1
gcloud deploy targets rollback prod --delivery-pipeline=checkout --region=europe-west1
```

> **Exam trap.** Granting the build service account Editor or Owner "to make it work" fails least privilege; grant the missing predefined role. A flaky deployment is not fixed by re-running the trigger until it passes.

<!-- section: application-issues | objectives: 4.4.3 -->
## Application issues

| Symptom | Where to look | Typical cause |
| --- | --- | --- |
| New exception types after a release | **Error Reporting** (grouped by stack trace, first seen, linked to the version) | Code regression; roll back |
| Cloud Run revision doesn't become ready | Revision logs: "failed to start and listen on the port" | App not listening on `PORT` (8080 by default), startup too slow for the startup probe, missing secret or permission |
| Cloud Run 503 or 429 at peaks | Request count, instance count, `max-instances`, concurrency | Max instances reached, concurrency too low, slow dependency |
| Cloud Run 504 | Request latency near the timeout | Request timeout (default 300 s) too short for the work, or a hung dependency |
| HTTP 5xx only from the load balancer | Load balancer logs `statusDetails`, backend health | Unhealthy backends, timeouts between proxy and backend |
| Errors after a secret rotation | Logs mention authentication failures | App pinned a disabled secret version or cached the value |
| Intermittent failures for some users | Trace of failing requests, logs filtered by `trace` | One dependency or one region failing |

```bash
gcloud run services describe checkout --region=europe-west1 --format='yaml(spec.template)'
gcloud run revisions list --service=checkout --region=europe-west1
gcloud logging read 'resource.type="cloud_run_revision" AND resource.labels.service_name="checkout" AND severity>=ERROR' --freshness=1h --limit=50
```

Error Reporting recognizes stack traces in logs from Cloud Run, GKE, App Engine and Compute Engine (with the Ops Agent) and from its API; it can notify on new error groups.

> **Exam tip.** "Users see errors only since revision 12" → shift Cloud Run traffic back to revision 11 (`gcloud run services update-traffic --to-revisions=checkout-00011-abc=100`), then read Error Reporting and the revision's logs.

<!-- section: observability-issues | objectives: 4.4.4 -->
## Observability issues

When the evidence itself is missing, check the pipeline from source to screen.

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| VM logs or memory metrics absent | No Ops Agent, legacy agent conflict, VM service account lacks Logs Writer or Monitoring Metric Writer, API disabled, no egress to Google APIs | Install or fix the Ops Agent, grant roles, enable Private Google Access |
| Logs reach `_Default` but not the export | Sink filter wrong, writer identity not granted on the destination, destination deleted | Fix the filter, grant Logs Writer and the destination role |
| Some logs vanished after a cost project | An exclusion filter on `_Default` (or on the aggregating sink) matches them | Narrow the exclusion; excluded entries are lost |
| Logs from another project not visible | Log scope or log view not granted, `--intercept-children` on an organization sink | Add to the log scope, grant Logs View Accessor |
| Log-based metric shows nothing for last week | Metrics count only entries received after creation (a user-defined metric counts excluded entries too; system metrics count only stored ones) | Wait for new data; use Observability Analytics for history |
| Logs not structured, severity always DEFAULT | Multi-line or non-JSON stdout | Write one-line JSON with `severity` and `message` |
| Metrics from other projects missing on a dashboard | Project not in the metrics scope | Add it as a monitored project |
| Alert never fires | Condition filter matches no series, alignment hides spikes, absence vs threshold confusion, notification channel not verified | Test the query in Metrics Explorer, adjust aligner and window |
| Too many alerts | Cause-based thresholds, short retest windows, no grouping | Move to SLO burn-rate alerts, lengthen windows |
| PromQL query error "multiple resource types" | Metric exists on several resource types | Add `monitored_resource` |
| Logs and traces don't link | `logging.googleapis.com/trace` missing or not in `projects/PROJECT_ID/traces/TRACE_ID` form; trace context not propagated | Use the OpenTelemetry logging bridge or client library; propagate `traceparent` |
| Large entries rejected | A log entry over the size limit (256 KB) | Log a summary or reference to the payload |

> **Exam trap.** "Nothing appears in BigQuery after creating the sink" is a writer-identity question nearly every time. "Old errors are missing from the new log-based metric" is expected behaviour, not a bug.

<!-- section: performance-latency | objectives: 4.4.5 -->
## Performance and latency issues

| Question | Tool |
| --- | --- |
| Which tier or region is slow, since when? | Latency distribution metrics (load balancer `total_latencies`, Cloud Run `request_latencies`), percentiles in Metrics Explorer |
| Which call in a request takes the time? | **Cloud Trace** waterfall, Trace Explorer heatmap outliers |
| Which function burns CPU or allocates memory? | **Cloud Profiler** (CPU, heap, wall time; continuous, low overhead; data kept 30 days) |
| Which SQL statement is slow? | Query Insights (Cloud SQL, AlloyDB), BigQuery execution details |
| Is the network the problem? | Network Intelligence Center (Performance Dashboard, Connectivity Tests), VPC Flow Logs RTT |
| Is it Google's side? | Personalized Service Health |

Common latency causes and fixes:

| Cause | Signal | Fix |
| --- | --- | --- |
| Cold starts on Cloud Run | Latency spikes on the first requests after scale-up | `--min-instances`, startup CPU boost, lighter container |
| CPU throttling on Cloud Run | Slow background work outside requests | Instance-based billing (CPU always allocated) |
| Under-provisioned GKE pods | CPU throttling, high saturation | Right-size requests and limits, HPA on the right metric |
| Saturated database connections | Wait time in traces before the query | Connection pooling, more read replicas |
| Cross-region calls | Long spans to another region | Co-locate services and data |
| N+1 calls | Many short sequential spans | Batch or parallelize |
| Noisy dependency | One span dominating at p99 | Timeouts, retries with backoff and jitter, caching |

```bash
gcloud run services update checkout --region=europe-west1 --min-instances=2 --cpu-boost
```

> **Exam trap.** Average latency can stay flat while p99 doubles: always look at percentiles. Adding instances fixes saturation, not a slow query or a slow dependency; find the slow span first.

<!-- section: key-points -->
## Key points

- Mitigate (roll back, drain, add capacity) before root-causing; check what changed in audit logs and rollouts.
- VMs: serial port output, Connectivity Tests, firewall and health-check ranges, quotas. GKE: `kubectl describe` events, `logs --previous`, Artifact Registry Reader for image pulls.
- Cloud Build: user-specified service account plus `CLOUD_LOGGING_ONLY` or a logs bucket, specific roles, private pools for private resources. Cloud Deploy: execution service account, verify failures, rollback.
- Applications: Error Reporting, Cloud Run `PORT` and timeouts, traffic back to the previous revision.
- Observability gaps: agent and roles, sink writer identity, exclusions, scopes, non-retroactive log-based metrics, trace field format.
- Performance: percentiles, Trace for where, Profiler for which function, Query Insights for SQL; min instances for cold starts.
