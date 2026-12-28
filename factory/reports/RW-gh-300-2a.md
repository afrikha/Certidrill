# RW-gh-300-2a — rewrite of 18 feature questions (2026-12-28)

## What changed
- The 18 questions of the task rewritten: stem facts, options, explanations. Ids, objectives, difficulty (3 easy, 12 medium, 3 hard) and `status: draft` kept. The product facts tested are the same, but five questions now ask for something else than before, so the earlier check of the keys doesn't fully cover them:
  - `explain-excluded-file`: interpret a finished test (before: predict the result).
  - `list-my-issues`: what to do (before: why it works).
  - `plan-mode-guard`: read the state of a session after `/plan`.
  - `tab-moves-first`: how to apply the change (before: explain the behavior).
  - `prove-exclusion`: choose the control file after a first test in the folder.
- The wrong options are now real commands, settings or products that fit a neighboring need (`/delegate`, `/fleet`, `/worktree`, `--web-flow`, saved approvals, `ignore-scripts`, snooze, reload of the window...).
- Usual "wise" sentence as a wrong option (7): `agent-edits-excluded` (ask an owner), `explain-excluded-file` (test again), `list-my-issues` (configure or sign in first), `metered-connection` (reload, check the setting), `old-extension-script` (upgrade), `seat-assigned` (authorize again), `steer-now` (cancel and start again).
- Key positions a/b/c/d: 3 / 4 / 6 / 5 for the 18 questions, 12 / 11 / 7 / 11 for the 41 single questions of the batch.
- `validate.ts`: 0 problem. `dups.py` at 0.25: two pairs contain a rewritten question, `deny-wins` with `gh300-1b-approve-rm-for-session` (scope of an approval, another decision) and `old-extension-script` with `gh-and-copilot` (already close before).
- No blind review was run: only the author reread the options without the stems.

## Second answer still close
- `lost-laptop`: removing the seat would also stop Copilot; ruled out by the work on the other computer.
- `ssh-sign-in`: a token or `gh` would work; ruled out by the two company rules.
- `neovim-agent`: agent mode in VS Code would do the work; ruled out by "doesn't want to use another editor".
- `plan-before-edit`: Ask could also list steps if asked to. The option asks for an explanation of the data model only. The key is still the usual "plan first".

## Answers that may still be guessed without the stem
- `plan-before-edit`, `seat-assigned`, `what-is-it`.

## Doubts for the human reviewer
- `node-version`: the documentation gives Node.js 22 as a prerequisite. That `copilot` doesn't start with version 18 is our example, not run.
- `ssh-sign-in`: that the laptop's browser doesn't reach the web flow of the server is deduced from the "local loopback callback" (without an SSH tunnel).
- `list-my-issues`: a personal plan was chosen because an organization's MCP policy could block the built-in server.
- `lost-laptop`: that an SSH key plays no part in Copilot's sign-in is deduced from the setup page.
- `old-extension-script`: that Copilot CLI has no `suggest` command is deduced from its command reference. The changelog page wasn't opened again.
- `indirect-type-info`: the documentation says that Copilot "may" use such information; the example is ours.
