# Q-gcp-pcd-3c — 21 questions, objective 3.2.3 (HPA), prefix gcppcd-3c-

Check: `CERT=gcp-pcd npx tsx factory/validate.ts --prefix gcppcd-3c-` → 21 files, 0 problem(s) (single 17, multi 4). Difficulty: 4 easy, 11 medium, 6 hard.

## Verified (fetched 2026-11-30)
- kubernetes.io "Horizontal Pod Autoscaling": formula, 0.1 default tolerance, largest of several metrics, missing-metric and not-ready-Pod handling, default behavior (scaleUp 0 s window, 100 % / 4 Pods per 15 s, Max; scaleDown 300 s, 100 % per 15 s), selectPolicy Disabled, remove spec.replicas from manifests when an HPA is used, ContainerResource stable since 1.30, DaemonSet not scalable.
- GKE "Horizontal Pod autoscaling": 15 s recalculation, 300 s scale-down window default, requests needed for utilization, metric unavailable → scale up but not down, no HPA+VPA on CPU/memory (combinable on other metrics), target the Deployment not the ReplicaSet, HPA doesn't add nodes.
- GKE "Optimize Pod autoscaling based on metrics": Custom Metrics Stackdriver Adapter, roles/monitoring.viewer to KSA custom-metrics/custom-metrics-stackdriver-adapter, External Pub/Sub metric with AverageValue, Pods metric from Managed Service for Prometheus.

## Deliberately avoided
- `kubectl autoscale` flags: upstream now documents `--cpu=80%` (the older `--cpu-percent` is the course's form); not tested, and the course chapter 32 may need an update.
- Configurable `behavior.*.tolerance` (stable only since Kubernetes 1.37) and HPA scale to zero (beta 1.37, GKE 1.37+); HPA rightsizing with VPA (Preview); traffic-based autoscaling (not verified).

## Doubts (not on a fetched page, from established Kubernetes API knowledge)
- Allowed target types per metric source (Resource: Utilization/AverageValue; Pods: AverageValue only; External/Object: Value/AverageValue) — used in gcppcd-3c-hpa-valid-metric-specs and -pods-custom-metric.
- `ScalingLimited` condition semantics (clamped to min/max) — gcppcd-3c-hpa-max-replicas-limited; message wording paraphrased, reason name not given.
- HPA scale-down not subject to PodDisruptionBudgets (ReplicaSet deletes Pods directly, no Eviction API) — gcppcd-3c-hpa-scale-down-rate.
