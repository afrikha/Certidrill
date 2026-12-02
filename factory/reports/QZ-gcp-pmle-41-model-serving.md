# QZ-gcp-pmle-41-model-serving — report

File: `content/gcp-pmle/quizzes/41-model-serving.yaml` (10 questions, 8 single / 2 multi, positions 9 and 10). Check: 0 problem(s), 0 warning(s).

Pages fetched (2026-12-01): predictions/overview, predictions/custom-container-requirements, training/exporting-model-artifacts, general/deployment, model-registry/model-alias, model-registry/versioning.

## Chapter vs. current docs
- Chapter `41-model-serving`, custom containers: the doc distinguishes the **liveness check** (TCP probe on the port, up to 4 attempts 10 s apart, the container **is restarted** if it fails) from the **health check** (HTTP, 4 consecutive failures stop routing, no restart). The chapter only describes the health check; adding the liveness check would prevent confusion (quiz Q9 tests both).
- Custom containers: image URIs combining a tag and a digest are rejected at model upload; `AIP_STORAGE_URI` points to a copy in a Google-managed bucket, and a custom service account is granted Storage Object Viewer on it automatically; custom/startup probes can replace the default health checks. Not in the chapter (Q5, Q7 rely on the first two).
- Exported artifacts: the fetched excerpt names `model.joblib` for scikit-learn and `model.bst` / `model.joblib` for XGBoost; the chapter also lists `model.pkl`. The excerpt says the "filename must exactly match one of these options" without showing `.pkl`; verify the full list before relying on `model.pkl`.
- Deployment page: "rolling deployments" replace a deployed model with a new version and reuse its compute resources; some settings can be changed after deployment with `mutate` (e.g. replica counts), while location, container and compute settings require redeployment. The chapter's tip ("deployment settings cannot be changed in place") is right for machine type/accelerator but could mention mutate and rolling deployments. Launch stage of rolling deployments not checked (used only as a distractor in Q10).
- Model Registry: alias rules and `default` behaviour match the chapter.

## Doubts / unverified
- Q4 (blue/green with a 0 % traffic share) relies on the traffic-split behaviour taught by the chapter; the fetched deployment excerpt describes gradual traffic shifting but not the 0 % case explicitly.
- Q8: that the 1.5 MB limit applies to the whole request (tiles distractor) follows from "each request and response must be 1.5 MB or smaller".
- Q10 combines two decisions already tested separately in the bank (`gcppmle-4a-rollout-change-hardware`, `gcppmle-4a-rollout-ab-deployed-model-id`); 4.1.3 and 4.1.5 are nearly saturated in the bank (65 questions on 4.1.x), so only one quiz question each could be made distinct.
