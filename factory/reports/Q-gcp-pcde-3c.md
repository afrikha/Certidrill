# Q-gcp-pcde-3c — questions gcp-pcde, domain sre (3.3.2, 3.3.3)

## Output
22 files `content/gcp-pcde/questions/sre/gcppcde-3c-*.yaml`, English only, `status: draft`.
- 3.3.2: 11 (`add-*`), 3.3.3: 11 (`rb-*`).
- Types: single 18, multi 4 (all "Choose two." with 5 options; no scoring NOTE, as in batch 3b).
- Difficulty: 4 easy / 11 medium / 7 hard (18 / 50 / 32 %).
- Correct-option positions for single: a 4, b 5, c 5, d 4.
- Check: `CERT=gcp-pcde npx tsx factory/validate.ts --prefix gcppcde-3c-` → 22 files, 0 problem(s). `npm run content:validate -- --cert gcp-pcde --prefix gcppcde-3c-` → 0 problem(s), 1 warning (helm.sh reference host, see below).

## Overlap avoided
The bank already tests: Cloud Deploy `targets rollback` (2b-strat-cd-rollback, 1b-cd-rollback-target), Cloud Run revision rollback and split persistence (1c-run-*), Cloud Deploy automatic repair rollback (2a-trig-deploy-repair), feature flags for gradual exposure (2b-strat-feature-flag), GKE blue-green node upgrades (1c-gke-blue-green-nodes), immutable tags and cleanup keep policies (2a-ar-*), MIG canary creation (2b-strat-mig-canary), reservations/quotas/DWS/autoscaling (3b-cap-*, 3b-as-*), and enabling cluster autoscaling or NAP for Pending Pods (3b-as-gke-pending-pods). My questions test other decisions: MIG resize, Cloud Run max + concurrency, read replicas for a saturated DB, Spanner processing units, HPA max vs `kubectl scale`, placeholder Pods priority cutoff, BALANCED distribution shape, second-region backend, Spot VMs for a fault-tolerant backlog, autoscaler max + quota together, `kubectl scale` without HPA; `kubectl rollout undo` on a stalled rollout, `helm rollback`, MIG canary rollback, digest/unique-tag references for rollback, Git revert under Config Sync, Cloud SQL PITR, Terraform revert through the pipeline, expand/contract, surge upgrade cancel + node pool rollback, flag-off vs binary rollback, ConfigMap not versioned by Deployment revisions.

## Facts verified (WebFetch, 2026-12-01)
- MIG rollback = new `rolling-action start-update` with the old template (no rollback command); fully roll back a canary before another; `restart` keeps templates; config changes apply to new VMs.
- Regional MIG shapes: EVEN retries the stocked-out zone; BALANCED favors zones with capacity while staying as even as possible; ANY may concentrate; ANY_SINGLE_ZONE doesn't switch zones.
- Cloud Run: service-level `--max` applies immediately; max reached → "No available container instances" (429 anchor); concurrency default 80 (×vCPU for gcloud), max 1,000; higher concurrency → fewer instances for the same load.
- Spanner: 1,000 PU = 1 node; scale-ups usually complete within minutes.
- GKE placeholder Pods: low-priority PriorityClass, expendable cutoff -10 (below it the autoscaler doesn't add nodes), Autopilot and NAP clusters.
- Cloud SQL: read replicas read-only and offload reads; PITR always creates a new instance, needs binary logging + backups.
- Kubernetes Deployments: `rollout undo`, rollout only on Pod template change, `ProgressDeadlineExceeded` → no automatic action.
- Config Sync: built-in self-healing reverts drift and can't be disabled; admission webhook is opt-in.
- Node upgrades: cancel doesn't roll back upgraded nodes; rollback reverts a partially upgraded pool; no rollback after a successful upgrade.
- Helm `rollback <RELEASE> [REVISION]`; Spot VMs preemptible at any time; Cloud Deploy target rollback creates a rollout of a previous release; Terraform/Cloud Build GitOps (push to `prod` branch applies).

## Doubts / not printed on a fetched page
- **Main doubt: `add-alb-second-region`.** The fetched page says the closest healthy backend that has capacity is chosen only for the classic Application Load Balancer. I assumed the global external ALB does the same.
- `add-spanner-compute`: the fetched page doesn't say explicitly that increasing compute capacity causes no downtime (established knowledge).
- `add-gke-hpa-max`: the HPA overriding `kubectl scale` and manifest replicas is Kubernetes knowledge, not printed on the fetched Deployments page. That page is also cited for `add-gke-scale-workers` and `rb-image-digest`, which it doesn't fully cover (digest behavior of tags is established knowledge).
- `add-mig-resize`, `add-mig-max-and-quota`: `resize --size` and `update-autoscaling --max-num-replicas` weren't printed on the fetched autoscaler page (truncated); the quota-blocks-autoscaler behavior wasn't printed either.
- `rb-node-pool-surge-rollback`: the commands (`gcloud container operations cancel`, `gcloud container node-pools rollback`) are on the "Upgrading a cluster" page, which I didn't fetch, so the options name the actions without commands.
- `rb-schema-expand-contract`: no Google page I fetched describes expand/contract; the Spanner schema best-practices page only says to stop reading/writing a column before dropping it.
- `rb-helm-rollback` cites helm.sh (the only page covering the command): content:validate warns about the host. Replace it with an allowed host if needed.
- Reference titles assumed for the capacity-provisioning page (suffix "| Google Kubernetes Engine (GKE) | Google Cloud Documentation") and the Terraform GitOps page (as printed, without suffix). The Hyperdisk modify page couldn't be read, so no Hyperdisk question was written.
