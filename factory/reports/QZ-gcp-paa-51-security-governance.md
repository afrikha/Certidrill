# QZ-gcp-paa-51-security-governance — end-of-chapter quiz

File: `content/gcp-paa/quizzes/51-security-governance.yaml` — 10 questions (8 single, 2 multi at positions 8 and 10), English only. Objectives: 5.1.1 (q3, q9), 5.1.2 (q1, q6), 5.1.3 (q2, q5, q7), 5.1.4 (q4, q8, q10). Difficulty 1,1,2,2,2,3,3,3,3,3.
Check: `npx tsx factory/check-quiz.ts gcp-paa 51-security-governance` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-01)
Agent Gateway overview; Delegate authorization with Service Extensions; Principal access boundary policies; Deny policies; Model Armor overview; Integrate Model Armor with Google and Google Cloud MCP servers; Agent Identity auth manager overview; Code Execution (Agent Platform sandbox).

## Doubts and unverified points
- **Code Execution launch stage**: the page shows no Preview banner (checked 2026-12-01). It was Preview under Agent Engine in 2025; if a banner reappears, q3's correct answer must change (e.g. to GKE Agent Sandbox, if GA).
- **q6 deny policy**: deny policies attach to org/folder/project and are inherited (verified). Not verified that the BigQuery table delete permission is in the list of permissions supported by deny policies; the stem names it generically ("delete BigQuery tables"). Check the "permissions supported in deny policies" page.
- **q9**: the auth manager overview lists API keys as a supported credential type and header injection (`X-Goog-Api-Key` given as an example), but does not mention `roles/agentidentity.user`; that role comes from the chapter and the mock bank (3LO page). It does not say whether a custom header name can be used for third-party API keys.
- **q8**: the MCP integration page doesn't state a launch stage, and doesn't say explicitly that no agent code change is needed (inferred from the floor-setting-only configuration). Floor settings at folder/organization level were not checked; the option about "every project in the organization" is wrong because the team updated the project floor setting.
- **q10**: semantic governance "Preview" is taken from the profile and chapter (not re-fetched in this task).

## Chapter issues (not edited)
- Chapter section "Governance and policy enforcement", Model Armor table: the MCP floor-setting row should say that `tools/list`, `resources/*` and notifications are **not** sanitized (only `tools/call`, `prompts/get` and tool execution errors), and that floor-setting changes also affect other integrated services. Worth a line, since poisoned tool descriptions arrive through `tools/list`.
- The floor-setting command in the chapter omits `--google-mcp-server-enforcement-type` (the doc's example sets `INSPECT_AND_BLOCK`) and `--enable-google-mcp-server-cloud-logging`.
- Agent Gateway overview: Code Execution / sandbox is named "Agent Platform Code Execution" in the chapter; the doc page title is just "Code Execution" under Agent Platform "Sandboxes". Fine, but no stage stated.
- The auth manager overview gives no "when to use 3LO vs 2LO" rule; the chapter's table is a reasonable reading, not a quote.
