# Q-gcp-paa-3b — 69 questions, gcp-paa, domain custom-agents (3.1.4, 3.2.1, 3.2.2)

Files: `content/gcp-paa/questions/custom-agents/gcppaa-3b-*.yaml` (English only).
Counts: 3.1.4 = 23, 3.2.1 = 23, 3.2.2 = 23. Types: single 62, multi 7 ("Choose two.", no scoring NOTE because the blueprint scores multi all_or_nothing). Difficulty: 14 easy / 35 medium / 20 hard. Correct positions of singles: a 16, b 16, c 15, d 15.
Check: `CERT=gcp-paa npx tsx factory/validate.ts --prefix gcppaa-3b-` → 69 files, 0 problem(s).
Before writing, no gcp-paa question existed (`content/gcp-paa/questions/` was empty), so nothing to de-duplicate against.

## Sources fetched (2026-12-01)
google.github.io/agents-cli (home, `cli/` full reference, `reference/skills/`, `guide/extensions/`); adk.dev/plugins/; docs.cloud.google.com: iam/docs/agent-identity-overview, gemini-enterprise-agent-platform/scale/runtime/agent-identity, iam/docs/compare-agent-identity-service-accounts, iam/docs/auth-manager-overview, iam/docs/principal-access-boundary-policies, rag-engine/rag-overview, rag-engine/retrieval-and-ranking, rag-engine/vector-db-choices, rag-engine/fine-tune-rag-transformations, models/embeddings/task-types, vector-search-2/overview, vector-search-2/query-search/reranking.

## Doubts and choices
- **"Agent vs. human mode" (3.1.4)**: no page uses these words. Tested as `--yes`/`--auto-approve` (non-interactive, defaults) versus `--interactive` (prompts "for human use"), `login` requiring `--interactive`, `setup --skip-auth`, `run` (single non-interactive prompt) versus `playground`. Same reading as the C-gcp-paa-1 chapter.
- **"Plugins" (3.1.4)**: Agents CLI has no plugins; tested the BigQuery Agent Analytics plugin (`--bq-analytics`) and ADK plugins (scope on `App`, precedence/short-circuit, `--extra_plugins`, prebuilt Reflect and Retry Tools). Agents CLI **extensions are experimental** (schema `v1alpha1`): never used as an answer or distractor.
- **`--memory-bank`** is documented as "templates that support it, e.g. the Claude Agent SDK template"; `gcppaa-3b-cli-sessions-memory-flags` assumes the `adk_python` template supports it (the course chapter shows the same command). Verify.
- **`agents-cli install`**: described as installing project dependencies, inferred from its flags (`--clean` deletes `.venv`/`node_modules`, `--locked`); no description text was read.
- **`agents-cli playground`**: described as a local web interface for a person (flags `--port`, `--host`); no description text was read.
- **Launch stages**: Agent Identity, auth manager, Agent Retrieval and RAG Engine reranking pages show no stage banner. RAG Engine options: RagManagedDb, Vector Search, Pinecone GA; Feature Store and Weaviate Preview (used only as wrong answers). `combine.sorts` is Preview (wrong answer only).
- **SDK distractor `service_account`** in `gcppaa-3b-ai-sdk-identity-type`: assumed to be a real create-config field of Agent Runtime (not re-verified).
- **Agent identity platform list** (Agent Runtime, Gemini Enterprise, Cloud Run, GKE) from the overview page; Compute Engine/App Engine stated as not listed.
- **Deny policy for agents** (`gcppaa-3b-ai-deny-delete`): the Agent Runtime identity page mentions IAM deny policies for agents but the exact principal syntax wasn't checked; the question doesn't depend on it.
- **"Redeploy creates a new principal"**: the Agent Runtime page says redeploying creates a new principal; the overview says deleting/recreating does. The question uses delete-and-recreate only.
- **Reference titles**: built as "<H1> | Google Cloud Documentation" (or with the product segment when the fetch returned it); Agents CLI title "CLI reference · agents-cli" and ADK title "Plugins - Agent Development Kit (ADK)" are inferred from sibling pages, not read.
- RAG Engine region availability (allowlist changes) deliberately not tested: it moves too often.
