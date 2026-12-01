# C-gcp-pcde-2 — course chapters 14, 15, 21, 22 (gcp-pcde, English only)

## Files
- content/gcp-pcde/course/chapters/14-runtime-environments.en.md (1.4.1–1.4.6)
- content/gcp-pcde/course/chapters/15-development-environments.en.md (1.5.1–1.5.4)
- content/gcp-pcde/course/chapters/21-building-pipelines.en.md (2.1.1–2.1.5)
- content/gcp-pcde/course/chapters/22-deployment-strategies-security.en.md (2.2.1, 2.2.2, 2.4.1–2.4.3)

## Check
`npx tsx factory/check-cert.ts gcp-pcde 14-runtime-environments 15-development-environments 21-building-pipelines 22-deployment-strategies-security` → course problems (your chapters): 0. `npm run content:validate -- --cert gcp-pcde --course --chapters ...` → 0 problem(s) in these chapters.

## Facts verified on docs.cloud.google.com (fetched 2026-12-01)
- GKE Agent Sandbox concept + install pages: open source SIG Apps controller installed by the user (v1.0.6 in the guide), CRDs Sandbox / SandboxTemplate / SandboxWarmPool / SandboxClaim (`agents.x-k8s.io/v1beta1`, `extensions.agents.x-k8s.io/v1beta1`), gVisor or microVMs through GKE Sandbox, `--sandbox=type=gvisor` node pool on Standard, automatic on Autopilot, default-deny NetworkPolicy per template only, recommended VAP, suspend via `spec.operatingMode`, Pod snapshots (gVisor, GKE 1.35.3-gke.1234000+, possibly Preview), Kata not a Google product, Agent Substrate recommended for density. **No launch stage printed** on either page.
- Policy Controller deprecation page: deprecated 2026-11-12, end of support 2027-12-31, not supported on GKE 1.39+; replacements ValidatingAdmissionPolicy (GKE 1.30+), Pod Security Admission, self-managed Gatekeeper (not supported by Customer Care).
- Rollout sequencing concept: up to five fleets, same release channel required, soak up to 30 days, custom stages recommended for new setups, maintenance windows/exclusions still apply.
- Maintenance windows and exclusions: "No upgrades" max 90 days (under 30 recommended), max three, 48 h availability in a 92-day rolling window; minor-upgrade scopes until end of support; 20 exclusions per cluster; one node pool exclusion, release channel required; Google may override for critical vulnerabilities. (Note: older material says 30 days for "No upgrades"; the current page says 90.)
- Cloud Deploy notifications: topics `clouddeploy-resources`, `clouddeploy-operations`, `clouddeploy-approvals`, `clouddeploy-advances`, created by the user.
- Cloud Deploy attached cluster targets: `anthosCluster.membership` (location always global), Connect gateway with the execution service account, Kubernetes RBAC, imagePullSecret possibly needed, cluster may be in another project.
- Cloud Run automatic base image updates: buildpacks base images only, no new revision, `--base-image` + `--automatic-updates` for source deploys, on by default for functions, compiled languages may need rebuild. No launch stage printed.
- Reused from verified sibling reports (C-gcp-pcd-2, FIX-gcp-pcd-course, gcp-pca chapters): Cloud Shell limits, Cloud Workstations model, Gemini Code Assist / Antigravity dates, remote MCP servers (`roles/mcp.toolUser`, conditions, toolsets, JSON config), Cloud Build schema and provenance (SLSA 3, `requestedVerifyOption`), `built-by-cloud-build` attestor, Artifact Analysis 30-day continuous analysis, Cloud Deploy approvals/automation rules/rollback, Deployment Manager end of support.

## Doubts / written from established knowledge (not fetched this session)
- Main doubt: GKE Agent Sandbox has no printed launch stage; the chapter teaches it because objective 1.4.6 names it and says the stage is not printed.
- Cloud Workstations gcloud flags (`--container-custom-image`, `--pd-disk-size`, `--idle-timeout`, `--running-timeout`, `--disable-public-ip-addresses`), roles Workstations Creator/User, `/etc/workstation-startup.d/`, predefined image path `us-central1-docker.pkg.dev/cloud-workstations-images/predefined/code-oss:latest`, JetBrains Gateway access.
- Cloud Build approvals (`approvalConfig.approvalRequired`, `roles/cloudbuild.builds.approver`, `gcloud builds approve`), `cloud-builds` topic, Artifact Registry `gcr` topic, trigger flags (`--included-files`, 2nd-gen `--repository`).
- Infrastructure Manager `previews create` / `deployments apply` flags (`--git-source-repo/-directory/-ref`).
- Artifact Registry cleanup policy JSON keys and `set-cleanup-policies --dry-run`.
- On-Demand Scanning commands (`images scan --remote`, `list-vulnerabilities` format), Binary Authorization `clusterAdmissionRules` key format and `DRYRUN_AUDIT_LOG_ONLY`, `--binauthz-evaluation-mode=PROJECT_SINGLETON_POLICY_ENFORCE`, continuous validation Preview (from profile).
- Cloud Deploy `gatewayServiceMesh` canary fields, `canaryDeployment.verify: true`, `multiTarget`, custom targets, `executionConfigs`, deploy policies (restricted time windows; GA status not re-checked), `roles/clouddeploy.releaser`.
- Config Sync `RootSync` example (`configsync.gke.io/v1beta1`) and drift prevention; fleet memberships commands and team scopes; "a project hosts one fleet".
- GKE blue-green node upgrade description and surge flags; release channel list including Extended.
- Antigravity description (agent-first IDE + CLI, artifacts): no launch stage found (A-gcp-pcde report says the same).
- Feature flags: no Google first-party product named on purpose.

## Length
Prose words (code excluded): 14 ≈ 3,060 (six objectives, over the 2,200 target), 15 ≈ 2,230, 21 ≈ 2,250, 22 ≈ 2,480 (five objectives from two subsections). Trimming chapter 14 could be considered in the fix pass.
