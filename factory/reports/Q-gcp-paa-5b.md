# Q-gcp-paa-5b — questions GCP-PAA, governance (5.1.4, 5.2.1, 5.2.2)

46 files in `content/gcp-paa/questions/governance/`, prefix `gcppaa-5b-`: 5.1.4 = 16, 5.2.1 = 15, 5.2.2 = 15. Single 41, multi 5 ("Choose two.", 5 options, no scoring NOTE because `blueprint.scoring.multi` is all_or_nothing). Difficulty 9 easy / 23 medium / 14 hard. Correct single positions: a 9, b 11, c 11, d 10.
Checks: `CERT=gcp-paa npx tsx factory/validate.ts --prefix gcppaa-5b-` → 46 files, 0 problem(s); `npm run content:validate -- --cert gcp-paa --prefix gcppaa-5b-` → 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-01)
Agent Registry overview; Govern your agents; Agent Gateway overview; Model Armor overview; Semantic governance policies overview (Preview banner); Unified Access Policies overview; Safety (Responsible AI); adk.dev "Get action confirmation for ADK Tools"; IAM "Authenticate using 3-legged OAuth with auth manager" (auth-with-3lo-v2); IAM "Agent Identity overview". Course chapters 51 and 52 read for consistency.

## Doubts and choices
- **Reference titles**: the semantic governance page title is written as "Semantic governance policies overview | Gemini Enterprise Agent Platform | Google Cloud Documentation" (H1 confirmed, suffix assumed from sibling pages). Model Armor title "Model Armor overview | Google Cloud Documentation" as used elsewhere in the bank.
- **Weak reference fit**: `hitl-never-allowed` (remove tool/permission rather than approve) and `hitl-which-actions` (which actions need approval) rest on general guidance; their references (Safety page, ADK confirmation page) do not state the "irreversible / high-impact" rule verbatim.
- **`adk_request_confirmation` response content** (`confirmed` field) not shown on the fetched page; the question only relies on name, call ID and `/run`/`/run_sse`, which were verified.
- **Least-privilege intersection** for delegated calls (`delegated-gateway-default-deny`) is argued from the gateway default deny (verified), not from an explicit "intersection" statement (the Agent Identity overview does not describe one).
- **Semantic governance** (Preview) and **Policy Controller** (deprecated) appear only as wrong options. Token management policies ("coming soon") not used.
- **Model Armor facts used**: single-turn, no Base64 decoding, first 256 URLs for malicious URL detection, CSAM API-only, stateless processing (stored only with Cloud Logging), document types, basic vs advanced SDP, floor settings, Inspect only vs Inspect and block — all from the overview page.
- Not used because unverified: Agent Gateway `REQUEST_AUTHZ`/`CONTENT_AUTHZ` profiles and the one-policy ingress limit (not on the gateway overview page), `--add-integrated-services=GOOGLE_MCP_SERVER`, IAM deny on read-only MCP tools, `LoopAgent max_iterations`.
- Overlap with existing bank checked (2a `mcp-model-armor`, 3b `ai-*` identity questions): no repeated decision with the same answer; `delegated-statements` touches the dual-attribution theme of `gcppaa-3b-ai-dual-attribution` in a statements format.
- Batch 5a (5.1.1–5.1.3) was not yet present; Agent Gateway default-deny appears here only as context of registry/access decisions, but a 5a question on default deny could end up close to `gov-unapproved-endpoint` or `registry-per-agent-grant`.
