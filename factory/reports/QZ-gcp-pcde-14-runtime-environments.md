# QZ-gcp-pcde-14-runtime-environments — report

Quiz: `content/gcp-pcde/quizzes/14-runtime-environments.yaml` (10 questions, 8 single, 2 multi; objectives 1.4.1–1.4.6). `npx tsx factory/check-quiz.ts gcp-pcde 14-runtime-environments`: 0 problem(s), 0 warning(s).

## Pages fetched (docs.cloud.google.com, 2026-12-01)
- kubernetes-engine/docs/concepts/maintenance-windows-and-exclusions, kubernetes-engine/docs/concepts/node-pool-upgrade-strategies
- kubernetes-engine/fleet-management/docs/team-management, kubernetes-engine/fleet-management/docs/fleet-concepts
- kubernetes-engine/multi-cloud/docs/attached/generic/concepts/overview
- kubernetes-engine/docs/concepts/machine-learning/agent-sandbox, kubernetes-engine/docs/how-to/agent-sandbox
- infrastructure-manager/docs/overview, run/docs/deploying, deploy/docs/parameters
- binary-authorization/docs/deploy-cloud-build (dry-run mode)

## Chapter issues (not edited)
- Agent Sandbox ValidatingAdmissionPolicy: the how-to page names it `secure-sandbox-policy`, says it isn't applied by default, and lists what it forbids: non-gVisor runtimes, `hostNetwork`, `hostPath`, added capabilities, running as root, and containers without resource limits. The chapter's list (privileged containers, projected service account tokens) doesn't match exactly. The how-to's template marks `automountServiceAccountToken: false` as required, and its default network policy blocks the metadata server (169.254.169.254). The chapter could say both.
- Agent Sandbox: the how-to page uses a nodeSelector/toleration on `sandbox.gke.io/runtime: gvisor` and doesn't show `--sandbox type=gvisor`; I didn't verify the chapter's node pool flag. A search result also shows a page titled "Enable Agent Sandbox on GKE" (`how-to/how-install-agent-sandbox`), which may describe a GKE-managed enablement. The concept page still says you install and upgrade the open source controller. Not fetched; worth checking before the chapter is reviewed.
- Agent Sandbox: still no launch stage printed on either page; the concept page recommends Agent Substrate for most agent workloads (the chapter mentions it).
- Maintenance exclusions: the docs recommend under six months for "No minor upgrades"; the chapter gives only the maximum.
- Cloud Run: run/docs/deploying says not every deployment creates a revision (only configuration changes do). The chapter says "Every deployment or configuration change creates a new revision", which is slightly too strong.
- Node upgrades: blue-green soak is capped at 7 days in total and defaults to one hour, and you can't roll back a node pool after the upgrade has finished. The chapter doesn't give these figures.

## Unverified / doubts
- Fleet team scopes: the team management page gives no launch stage for team management itself; only the team overview is marked "limited preview". Q7 relies on scopes, fleet namespaces and scope role bindings, not on the overview.
- Q6 assumes that the minor version stays supported through December (stated in the explanation); otherwise the exclusion can't extend past end of support.
- Q8: the parameters page says a parameter set in several places with different values makes the release fail; it gives no precedence order.
