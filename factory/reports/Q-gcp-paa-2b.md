# Q-gcp-paa-2b — questions 2.2.1 / 2.2.2 (gcp-paa, coding-agents)

Files: `content/gcp-paa/questions/coding-agents/gcppaa-2b-*.yaml` (42 files: 2.2.1 = 21, 2.2.2 = 21).
Mix: single 38, multi 4 ("Choose two.", 5 options, no scoring NOTE because `blueprint.scoring.multi` is `all_or_nothing`); difficulty 8 easy / 22 medium / 12 hard.
Check: `CERT=gcp-paa npx tsx factory/validate.ts --prefix gcppaa-2b-` → `42 files, 0 problem(s)`.
No other gcp-paa question existed when the batch was written (nothing to grep), so stems were only checked against each other: each tests a different decision.

## Sources fetched (2026-12-01)
antigravity.google/docs: hooks, rules, skills, subagents, plugins, build-plugins, permissions. google.github.io/agents-cli: home, CLI reference (two passes), skills reference, extensions guide, deployment guide, evaluation guide, observability guide.

## Doubts
- **Reference titles**: only "Hooks | Google Antigravity Docs", "Skills reference · agents-cli" and "Observability · agents-cli" were seen as page titles. The others follow the same pattern without being confirmed (the proxy blocks curl to these hosts): "Rules | …", "Agent Skills | …", "Custom Subagents | …", "Plugins | …", "Build Plugins | …" (Google Antigravity Docs); "agents-cli", "CLI reference · agents-cli", "Deployment · agents-cli", "Evaluation · agents-cli". A reviewer should check them.
- **Agents CLI extensions** are marked experimental (`v1alpha1` schema). I did not make them a correct answer. They appear only as a distractor (`extension update`). The course chapter's exam tip makes extensions the answer, which conflicts with "never a Preview/experimental answer". Worth a look.
- **Course vs docs, tool names**: hook matchers use the tool names `run_command`, `write_to_file`, `replace_file_content`, `multi_replace_file_content`, `view_file`, `grep_search` (hooks page). The chapter's permission-rule examples use `write_file`/`read_file`, which are permission action names, not tool names. Both are correct in their own context.
- **Hook decision values**: the docs list a sixth value, `deny_unless_prior_grant`, which the chapter omits. It is used as a distractor. The chapter could add it.
- **Subagent `branch` mode** is an `invoke_subagent` workspace option (`inherit` / `branch` / `share`), not a frontmatter field. The question says "invoked with the branch workspace mode".
- **CMEK (`--key`)**: the docs say "set on create only". The answer "deploy a new agent with the key, move clients, delete the old one" is inferred from that limit. The docs do not describe a migration procedure.
- **`agents-cli setup` / `update`**: the commands come from the skills reference. The CLI reference page was truncated and showed no detail for them, so `acli-setup-skills` names no exact command.
- **Agent Gateway egress** on Agent Runtime: the profile says it is available for Agent Platform agents, and Limited Preview only for Cloud Run. The question uses Agent Runtime.
- **Agent Identity** has no stage banner on the pages read (same as the architect report).
