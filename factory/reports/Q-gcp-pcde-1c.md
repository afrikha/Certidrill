# Q-gcp-pcde-1c — questions, gcp-pcde, domain foundations (1.4.3–1.4.6, 1.5.1–1.5.4)

## Files
32 files in `content/gcp-pcde/questions/foundations/gcppcde-1c-*.yaml`, English only, `status: draft`.
- 4 per objective (1.4.3, 1.4.4, 1.4.5, 1.4.6, 1.5.1, 1.5.2, 1.5.3, 1.5.4).
- Types: single 26, multi 6 (one each in 1.4.4, 1.4.5, 1.4.6, 1.5.2, 1.5.3, 1.5.4; "Choose two.", 5 options, no scoring NOTE since `multi` is all_or_nothing).
- Difficulty: 7 easy (22 %), 16 medium (50 %), 9 hard (28 %).

## Check
`CERT=gcp-pcde npx tsx factory/validate.ts --prefix gcppcde-1c-` → 32 files, 0 problem(s).
`npm run content:validate -- --cert gcp-pcde --prefix gcppcde-1c-` → 0 problem(s), 0 warning(s).

## Overlap check
No other gcp-pcde question covers 1.4.3–1.5.4. The 1a batch already tests Token Creator + `--impersonate-service-account` (gcppcde-1a-impersonation-token-creator), so the ADC question here tests a different decision (`gcloud auth login` vs `gcloud auth application-default login`).

## Facts verified by WebFetch (2026-12-01)
- GKE maintenance windows and exclusions: "No upgrades" max 90 days; minor scopes until end of support; scope restriction requires a release channel; Google may override for critical vulnerabilities.
- How fleets work: one fleet per project, namespace/service/identity sameness, untrusted clusters in their own fleet, team scopes, Config Sync, fleet WIF depends on sameness.
- Node upgrade strategies: surge defaults (maxSurge 1, maxUnavailable 0), blue-green phases, soak default 3600 s, max 7 days, double resources; autoscaled blue-green is Preview (not used).
- Rollout sequencing: custom stages recommended for new setups, up to five fleets, same release channel required, soak up to 30 days.
- About Agent Sandbox on GKE: CRDs, warm pool / claim, default-deny NetworkPolicy per SandboxTemplate only, suspend semantics, Pod snapshots, Kata unsupported. No launch stage printed.
- Cloud Run rollbacks/traffic: `--no-traffic`, `--tag`, `--to-tags`, `--to-latest`, split persists until `--to-latest`, tagged revisions keep revision-level min instances.
- Cloud Run automatic base image updates: buildpacks base images only, `--base-image` + `--automatic-updates`, no new revision.
- VM Manager Patch: patch deployments, Patch dashboard, MIG VMs excluded by default.
- Cloud Workstations architecture (VM deleted at stop, /home persists, private gateway, idle timeout, pool refresh 12 h), Customize container images (startup scripts, /home overwritten by persistent disk, weekly rebuild + scanning), Access control (Creator on configuration, User on workstation, Admin).
- How Cloud Shell works: 5 GB $HOME not expandable, 40 min inactivity, 120 days, ephemeral mode, customization script at boot.
- ADC local dev environment page; Gemini Cloud Assist overview (Preview); MCP overview (toolsets, Model Armor, Cloud Audit Logs); Control MCP use with IAM (`roles/mcp.toolUser`, product permissions also needed, allow conditions `resource.service`/`tool.name` only, `tool.isReadOnly` in deny policies).

## Doubts
- **Main doubt: 1.5.3 references.** No Google Cloud docs page on reviewing AI-generated changes was found; `ai-terraform-review` cites a Google Cloud Blog post and `ai-hypothesis-mitigate` cites the Google SRE workbook (sre.google; the page's title tag reads "Google SRE - Root Cause Analysis for Probing Incident", used as-is although the heading is "Chapter 9 - Incident Response"). Antigravity is not used as a correct answer: its current launch stage could not be confirmed (the fetched launch blog says public preview).
- Agent Sandbox: no launch stage printed; title "About Agent Sandbox on GKE | ..." built from the page heading (the search result showed a lowercase title).
- Cloud Workstations architecture page title taken as "Cloud Workstations architecture | Google Cloud Documentation" (as the fetch reported), not checked against other workstations pages' "| Cloud Workstations |" pattern.
- Written from established knowledge, not on a fetched page: running timeout behavior (ws-idle-timeout distractor); `gcloud auth login` does not create ADC (adc-terraform-credentials); "investigations shut down April 2026" (from the profile); MCP tool lists are not filtered by IAM roles (mcp-toolset-endpoint distractor c, worded as "calls fail" only); Observability Analytics as a GA name (from the profile).
- gke-exclusion-peak assumes the cluster's minor version stays supported until January 31 (Google recommends minor exclusions under six months; five months used).
