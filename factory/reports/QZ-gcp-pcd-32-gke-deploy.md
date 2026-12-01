# QZ-gcp-pcd-32-gke-deploy — report

Quiz: `content/gcp-pcd/quizzes/32-gke-deploy.yaml` (10 questions, 8 single, 2 multi; objectives 3.2.1 ×4, 3.2.2 ×3, 3.2.3 ×3). Check: 0 problem(s), 0 warning(s).

## Verified (fetched 2026-12-01)
- StatefulSet: sticky identity, persistent storage (Kubernetes StatefulSets).
- Pod ready only when all containers ready; readiness failure removes the Pod from EndpointSlices (Pod Lifecycle).
- HTTP probe success 200–399; HTTPS probes skip certificate verification (stated indirectly in the gRPC TLS section of the probes page).
- Tags mutable, digests immutable (About container image digests).
- Autopilot: Workload Identity Federation always enabled; principal identifier `principal://.../subject/ns/NS/sa/KSA` recommended, linking IAM SA as the alternative (Authenticate to Google Cloud APIs from GKE workloads).
- Stalled rollout: controller stops, blocked by maxUnavailable; `progressDeadlineSeconds` 600; `Progressing=False`/`ProgressDeadlineExceeded`; no automatic rollback (Deployments).
- Cloud Build → GKE: Kubernetes Engine Developer role; `gke-deploy` rewrites manifests to digests (Deploying to GKE).
- HPA: largest of per-metric counts; External/Object value optionally divided by Pod count (AverageValue); default tolerance 10 % (Horizontal Pod Autoscaling).

## Doubts / unverified
- Q8: the HPA page sentence "if some containers have no request, utilization is undefined and no action is taken" was not quoted by the fetch (page truncated); consistent with the chapter's Exam trap and long-standing Kubernetes docs.
- Q9: the Cloud Build page names "Google Kubernetes Engine Developer" (enabled on the Cloud Build Permissions page), not the role id.

## Chapter issues (not edited)
- `kubectl autoscale ... --cpu-percent=60`: the current Kubernetes HPA page shows `kubectl autoscale rs foo --min=2 --max=5 --cpu=80%`; `--cpu-percent` appears superseded in recent kubectl. Check the flag for the kubectl version bundled with current gcloud and update the chapter.
- HPA tolerance: the Kubernetes page now documents a per-HPA `behavior.scaleUp/scaleDown.tolerance` field (default cluster-wide 10 %). The chapter states a fixed 10 %; fine for the exam, but the field's stage on GKE was not checked.
- The quiz never relies on `kubectl autoscale` flags because of the point above.
