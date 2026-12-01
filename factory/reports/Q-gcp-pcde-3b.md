# Q-gcp-pcde-3b — questions gcp-pcde, domain sre (3.2.2, 3.2.3, 3.2.4, 3.3.1)

## Output
44 files `content/gcp-pcde/questions/sre/gcppcde-3b-*.yaml`, English only, `status: draft`.
- 3.2.2: 11 (`cap-*`), 3.2.3: 11 (`as-*`), 3.2.4: 11 (`fb-*`), 3.3.1: 11 (`drain-*`).
- Types: single 35, multi 9 (8 "Choose two." with 5 options, 1 "Choose three." with 6 options; no scoring NOTE, because the blueprint scores multi all or nothing).
- Difficulty: 9 easy / 22 medium / 13 hard (20 / 50 / 30 %).
- Correct-option positions for single: a 9, b 10, c 9, d 7.
- Check: `CERT=gcp-pcde npx tsx factory/validate.ts --prefix gcppcde-3b-` → 44 files, 0 problem(s); `npm run content:validate -- --cert gcp-pcde --prefix gcppcde-3b-` → 0 problem(s), 0 warning(s).

## Overlap avoided
I checked the stems already in the bank: 1b-pt-reserve-capacity, 1c-run-rollback-revision, 1c-run-tag-min-instances, 1c-gke-blue-green-nodes, 2b-audit-dora-events, and 2b-strat-rolling-readiness. Because of these, none of my questions tests a Cloud Run rollback to a revision, Provisioned Throughput, or collecting DORA events. 3.3.2 (adding capacity) belongs to batch 3c, so my capacity questions stay on planning: reservations, quotas, and DWS. 3a covers 3.1.x error budgets, so my feedback-loop questions don't test the error budget policy.

## Facts verified (WebFetch, 2026-12-01)
- Quota adjuster: increases of about 10–20 %, never decreases, skips quotas with a manual cap, enabled per project on the Configurations tab, alert templates. Quota usage alert from Quotas & System Limits ("Create usage alert", project-level quotas).
- Reservations: automatically consumed vs specifically targeted; shared reservations (owner allowlist `compute.sharedReservationsOwnerProjects`, 1–100 consumers); billed whether used or not; CUDs apply; quota is consumed at creation.
- Future reservations: start up to one year ahead, about 5-day review, billing from the start time for auto-created reservations, C4 supported. Calendar mode: 1–90 days, GPU/H4D/TPU, A3 Mega listed, start at least 87 h away for GPUs, review within a minute, DWS pricing.
- MIG resize requests (Flex-start): run duration 10 min–7 days, VMs created all at once, deleted at the end; prerequisites are no autoscaler, repairs off, opportunistic update type, flex-start template, and no placement policy.
- MIG autoscaler: multiple signals → largest wins; schedules; default initialization period of 60 s, which applies to scale-out only; scale-in controls; predictive autoscaling uses CPU only, daily and weekly patterns, not one-time events.
- Cloud Run: CPU and concurrency at 60 %, no memory scaling, only a request scales up from zero, a min instance is needed for work outside requests, 429 after queueing; service-level `--max` applies immediately; max instances protects databases.
- GKE: HPA utilization needs requests on every container; no HPA+VPA on the same CPU/memory metric. Cluster autoscaler: requests-based, scales up for unschedulable Pods, scale-down is blocked by PDBs.
- Connection draining: triggers (autoscaler, MIG updater, resize, abandon), removing a backend group does not trigger it, 0–3600 s. Capacity scaler: 0 means fully drained, and it isn't allowed with a single backend.
- Cloud DNS routing policies: WRR, geolocation, failover, geofencing, trickle 0–1 (1 = manual failover), internal LB health checks only in private zones and external endpoints only in public zones.
- Autohealing: separate, more conservative health check; initial delay of 0–3600 s.
- Postmortems: Well-Architected page and SRE book (triggers, blameless, draft review, sharing). DORA: five metrics, with exact names.

## Doubts / not printed on a fetched page
- **Main doubt: instance-based billing** (question `as-run-background`). It is the setting that keeps CPU allocated outside requests on Cloud Run. Its name and behavior are established knowledge but were not printed on a page I fetched.
- Node auto-provisioning (`as-gke-pending-pods`): the cluster autoscaler page I fetched calls Autopilot's mechanism "node pool auto-creation". I used "node auto-provisioning" for Standard clusters without verifying the current name on the docs.
- `kubectl cordon`/`drain`, `--force`, `--disable-eviction`, and VPA `controlledResources` come from Kubernetes knowledge, not from a fetched GKE page.
- I did not find documentation on whether a capacity scaler of 0 lets requests already in progress finish. The questions only claim that new requests stop.
- The global external ALB sending traffic to the next closest healthy region (`drain-global-alb-regions`) was not printed on the backend services page I fetched.
- Reference titles were not printed exactly by the fetch tool for the calendar-mode page and the autoscaler page. For the calendar-mode page I assumed "About future reservation requests in calendar mode | Compute Engine | …". For the autoscaler page I assumed the suffix "| Compute Engine | Google Cloud Documentation". The DNS page title is used as printed, without a product segment.
- The `enabling-connection-draining` and `tutorials/migrating-node-pool` URLs are the ones I fetched. The second one returned the page "Add and manage node pools", so it likely redirects.
- `cap-launch-plan` cites the reservations page (quota vs capacity). No fetched page covers load testing or N+1 sizing.
