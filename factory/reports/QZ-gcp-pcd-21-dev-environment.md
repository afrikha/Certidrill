# QZ-gcp-pcd-21-dev-environment — end-of-chapter quiz

## Output
`content/gcp-pcd/quizzes/21-dev-environment.yaml`: 10 questions `gcppcd-qz-21-01`..`10`, English only, status draft.
- Objectives: 2.1.1 (Q1, Q5, Q7, Q10), 2.1.2 (Q2, Q3, Q6), 2.1.3 (Q4, Q8, Q9).
- Types: 8 single, 2 multi (Q7, Q8; "Choose two.", 5 options, no scoring NOTE because multi is all_or_nothing).
- Difficulty: 1, 1, 2, 2, 2, 3, 3, 3, 3, 3.
- Check: `npx tsx factory/check-quiz.ts gcp-pcd 21-dev-environment` → 0 problem(s), 0 warning(s).
- The 63 mock-exam questions of 2.1.1–2.1.3 (`gcppcd-2a-*`) were read first. The quiz tests other decisions: GA vs beta emulator track (Spanner), cluster vs configuration, `configurations activate` (persistent) vs `--configuration`/`CLOUDSDK_ACTIVE_CONFIG_NAME`, MCP Tool User plus the product permission (`bigquery.datasets.get`), Firestore emulator `--rules`, idle vs running timeout, a two-emulator setup on a non-default port, ADC impersonation of a read-only identity for an MCP agent, allow-policy condition on `resource.service`, Pub/Sub emulator retention limit. Q8 combines two facts that the bank tests separately (impersonation, MCP read-only roles) in a new scenario.

## Pages fetched (2026-12-01)
Firestore emulator; Pub/Sub emulator; Spanner emulator; `gcloud emulators firestore start`; Cloud Workstations overview; Managing gcloud CLI configurations; Control MCP use with IAM; Set up ADC for a local development environment; Cloud Code for VS Code overview.

## Doubts / facts not fully confirmed on a fetched page
- Q6 (timeouts): exact definitions of idle timeout ("no user traffic") and running timeout ("time after start", 0 = never) come from the local `gcloud workstations configs create --help`; the overview page only says both stop unused workstations and help pick up configuration changes.
- Q3: that the activated configuration persists for new terminals is not stated on the configurations page (it says only one configuration is active and the env var is terminal-scoped). Stem set on a laptop on purpose: the Cloud Shell page says gcloud preferences don't persist across Cloud Shell sessions.
- Q4: BigQuery Metadata Viewer contains `bigquery.datasets.get` — from knowledge; the MCP IAM page only names the permission.
- Q8: that ADC impersonation works with the MCP client's `google_credentials` auth is assumed (impersonated ADC is a standard ADC credential type); not on a fetched page.
- Q9: the MCP IAM page says allow policies support only `resource.service` and `tool.name`, and `tool.isReadOnly` is for deny policies; Q9 relies on that.

## Chapter issues (not edited)
- Chapter section "AI coding assistants" says Gemini Code Assist Standard/Enterprise can't be purchased since 2026-10-09. The fetched "Code with Gemini Code Assist Standard and Enterprise" page (2026-12-01) now carries a banner: starting 2026-06-18 Gemini Code Assist IDE extensions and Gemini CLI "stopped serving requests" for affected users, who should migrate to Antigravity. The chapter should check which tiers are affected and say so (it also says Cloud Code "ships with the Gemini Code Assist extension"; the Cloud Code overview says it is a separate plugin, not enabled by default).
- Table row "Firestore (Native or Datastore mode)" and Pub/Sub row: the Pub/Sub emulator listens on IPv6 localhost (`::1`) by default per the current page; the chapter says `localhost:8085`, fine but could mention `--host-port` for IPv4-only clients.
- The Firestore emulator page lists new limits not in the chapter (no `search(...)` text search stage; `--edition` flag standard/enterprise in `gcloud emulators firestore start`).
- The chapter doesn't mention `--rules` (only in the code block) nor allow-policy conditions for MCP (`resource.service`, `tool.name`); Q5 and Q9 rely on the code block and the study guide scope respectively.
