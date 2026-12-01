# QZ-gcp-paa-21-coding-agents — end-of-chapter quiz

File: `content/gcp-paa/quizzes/21-coding-agents.yaml` (10 questions, English only, 8 single + 2 multi in positions 7 and 8).
Check: `npx tsx factory/check-quiz.ts gcp-paa 21-coding-agents` → 0 problem(s), 0 warning(s); `npm run content:validate -- --cert gcp-paa` → 0 problem(s).

Objectives: 2.1.1 (Q1, Q3, Q9), 2.1.2 (Q7), 2.1.3 (Q5, Q10), 2.2.1 (Q2, Q6, Q8), 2.2.2 (Q4). These avoid the decisions already tested by the 107 mock questions: stdio `command`/`args`, the `manual` rule trigger, the global vs workspace `mcp_config.json`, `create --deployment-target cloud_run`, a bounded and measurable optimization task, a PostToolUse hook that can't block, the sandbox facts under the Default preset, the subagent `model: flash` plus `description`, `enabledTools` (allowlist) vs `disabledTools`, and the full refactor workflow.

## Pages fetched (2026-12-01)
Antigravity docs: Rules, Hooks, Custom subagents, MCP, Terminal sandbox, Artifacts. agents-cli: CLI reference, Observability.

## Doubts and unverified points
- Q6: the Hooks page documents PostToolUse output as an empty object `{}`, with no decision field. It never says outright that the hook "cannot block". The explanation infers this, consistent with the chapter's "PostToolUse only observes".
- Q8 distractor e uses `commandExecutionPolicy: eager`. The page lists the values `off`, `auto`, `eager` and `sandbox` (default `sandbox`) but does not define each one. The explanation only says that the field governs how commands are executed.
- Q4 infers that `create` without `--prototype` includes CI/CD and Terraform. The reference describes `--prototype` as "minimal project without CI/CD or Terraform infrastructure".
- Q5 and Q10 (2.1.3) cite the Antigravity Artifacts page (plans and review before execution). No Google page fetched for this task states the test-first, baseline-measurement loop. That loop comes from the chapter and general practice.

## Chapter issues (no edit made)
- **Auto preset**: the sandbox page says Auto "isn't offered to business or enterprise accounts". `--mode=auto` in the CLI is for personal accounts only, and the CLI also has `agentMode: "auto"` and `toolPermission: "proceed-in-sandbox"`. The chapter presents Auto, and `agy --mode=auto`, with no restriction. This matters because enterprise scenarios are the exam's default.
- **Exam tip on Agents CLI extensions**: the CLI reference marks the whole `extension` command group as **experimental**. Experimental features are never a correct answer, yet the chapter's exam tip makes "Agents CLI skills and an extension" the answer. The tip should be reworded, or should state the stage. The bank should be checked for the same issue.
- **Manual rules**: the Rules page says "The CLI doesn't support rule mentions", so `manual` rules work only in the app. Also missing: rule files are truncated above 24 KB, and global rules count in the 20,000-token always-on budget.
- **Span names**: the chapter lists the trace spans `invoke_agent`, `call_llm` and `execute_tool`. The Observability page names no spans. These names were not verified.
- **Hooks**: the Hooks page also lists the decision `deny_unless_prior_grant` and a default hook timeout of 30 seconds. PreInvocation and PostInvocation can return `terminationBehavior`. Hooks in `~/.gemini/antigravity-cli/settings.json` aren't loaded. The chapter has none of these points.
- **Subagents**: the chapter omits the global location `~/.gemini/config/agents/`, the `mainAgent` and `subagent` flags, the `share` workspace mode and the nesting limit of 10.
