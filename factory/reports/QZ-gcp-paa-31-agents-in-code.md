# QZ-gcp-paa-31-agents-in-code — report

Quiz: `content/gcp-paa/quizzes/31-agents-in-code.yaml` (10 questions, English only). Check: `npx tsx factory/check-quiz.ts gcp-paa 31-agents-in-code` → 0 problem(s), 0 warning(s).

Objectives: 3.1.1 (Q6), 3.1.2 (Q2, Q4, Q7), 3.1.3 (Q1, Q5, Q8, Q10), 3.1.4 (Q3, Q9). Multi: Q7, Q10 (2/10, the minimum the quiz brief requires in positions 6–10; above the blueprint's 5–15 % multi share, as the task's two rules conflict on 10 questions).

## Chapter issues (against the docs fetched on 2026-11-30/12-01)

- **AgentTool vs single-turn sub-agents.** adk.dev "Simple agents with LlmAgent" now says that in Python it is preferred to set `mode='single_turn'` on an agent and add it to `sub_agents` (exposed as a tool automatically), and to avoid the direct `AgentTool(agent=...)` syntax. The chapter's code sample and parameter table use `AgentTool` without this note. The quiz does not test `AgentTool`.
- **Memory Bank CMEK, single region.** The Memory Bank page says that if the instance also deploys an agent on Agent Runtime, a single-region location is needed, because deployed runtimes don't support CMEK on multi-regional endpoints; the key can't be changed after creation. The chapter row ("Regional or `eu` location; CMEK set at creation") omits this nuance. Q8 tests it; worth adding to the chapter.
- **after_agent_callback.** adk.dev Callbacks: a `Content` returned by `after_agent_callback` is appended as an extra event, not a replacement (Q4, Q7 distractors). Not stated in the chapter; a one-line addition would help.
- **Partner models and endpoints.** "Overview of self-deployed models" says self-deployed partner models support only the shared public endpoint, and partner weights can't be exported. Not in the chapter; Q6 depends on it.
- **`wait_for_completion=False`.** The chapter names this parameter; the Memory Bank overview page only says memories can be generated in the background (asynchronously). The parameter name was not verified; Q5 avoids it.

## Unverified or partly verified

- Q6: that open models can be self-deployed to a *dedicated private endpoint based on Private Service Connect* is inferred from the self-deployed models navigation ("dedicated private endpoints based on Private Service Connect"), not from body text.
- Q9: the exact REFERENCE format of `agents-cli extension add` (a Git URL is assumed); flags `--global` (user scope; project scope by default), `--ref` (branch, tag, SHA or `:latest`) and `--yes`/`--interactive` are verified on the CLI reference.
- Q10: title of `.../memory-bank/iam-conditions` not read (title written from the page's subject); the content (attribute `aiplatform.googleapis.com/memoryScope`, project-level conditional grants, memoryViewer/memoryEditor/memoryUser, positive conditions recommended, `ListMemories`/`PurgeMemories` unsupported with conditions) was fetched.
- Launch stage of Memory Bank, Memory Bank IAM conditions and CMEK: not stated on the fetched pages.
