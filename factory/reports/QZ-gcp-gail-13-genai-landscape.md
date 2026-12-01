# QZ-gcp-gail-13-genai-landscape — report

Quiz: `content/gcp-gail/quizzes/13-genai-landscape.yaml`, 10 questions (8 single, 2 multi at positions 7 and 9). Check: 0 problem(s), 0 warning(s).

## Coverage
1.3.1 (q4, q6), 1.3.2 (q5), 1.3.3 (q1, q7), 1.3.4 (q2, q8, q10), 1.3.5 (q3, q9). The mock bank already holds ~70 questions on 1.3.x; the quiz avoids their decisions (bot classification, Spot VM consumption, inference cost, RAG Engine + Agent Runtime, orchestration failure, hosting a custom agent in Gemini Enterprise, app-layer-only needs, FNOL agent design).

## Facts verified (fetched 2026-12-01)
- AI Hypercomputer overview: consumption models = Flex-start VMs, Spot VMs, Reservations, Dynamic Workload Scheduler; covers training and inference/serving.
- Agent Platform overview: RAG Engine, Agent Runtime, Agent Garden, Agent Studio, Model Garden described as used; no Preview label. AutoML is not mentioned on the overview page.
- Gemini Enterprise docs: can host custom agents; prebuilt agents in the Agent Gallery; permissions-aware search; connectors (Confluence, Jira, SharePoint, ServiceNow).
- What are AI agents (cloud.google.com/discover): bots follow pre-programmed rules; planning and memory are agent features.

## Doubts / chapter issues
- Chapter lists "Orchestration" as an agent element; the Google page cited names model, tools, memory, planning, persona, not "orchestration" as such. q8 uses "orchestration loop" (the chapter's term) and cites the planning text.
- Gemini app "Gems": the Gemini Apps Help page says Gems go away on personal Google accounts starting November 2026 and transition to "skills". The chapter's Applications table ("custom expert assistants called Gems") is out of date for personal accounts. Not tested.
- gemini.google/overview still says Gems are "coming soon" (stale page): do not cite it for Gems.
- Flex-start VMs page could not be fetched (client error), so Flex-start was not used as a distractor.
- Chapter Models table presents Imagen as a current family; Imagen models were retired on Agent Platform on 2026-06-30 and are shut down in the Gemini API (see QZ-gcp-gail-14 report).
