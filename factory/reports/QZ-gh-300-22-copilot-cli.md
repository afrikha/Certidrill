# QZ-gh-300-22-copilot-cli — report (2026-12-28)

File: `content/gh-300/quizzes/22-copilot-cli.yaml`. 10 questions: 7 single, 3 multi (6, 9, 10). Objectives: 2.2.1 ×1, 2.2.2 ×2, 2.2.3 ×3, 2.2.4 ×2, 2.2.5 ×2. Check: 0 problem, 0 warning.

## Decisions kept away from the mock exam
`-p` against `-i`; what the CLI does that the extension couldn't; `/add-dir` against `/cwd`; `--no-auto-update`; which prompt to select in `/undo`; what remains unavailable without a GitHub sign-in; exact Git subcommands against `shell(git:*)`; where an autopilot run must take place and with which permissions; `--available-tools` combined with `--allow-tool`; commit + `/fork` + `/undo` together.

Closest bank questions, read one by one:
- Q8 and `gh300-2a-continue-alone`: both answers contain autopilot. There, the permissions are already complete and the mode is missing. Here, the four options are about autonomous work, and the place (local or cloud) and the permissions decide.
- Q10 and `gh300-4b-second-design-first-one-kept`: there, `/fork` alone is enough, from the present state. Here, an earlier state and the code must be handled too.
- Q10, Q5 and `gh300-2a-rewind-result`: there, the result for a file edited by hand.
- Q7 and `gh300-2b-tests-not-written`: there, `write` is missing.

`gh300-2a-*` questions were being rewritten during this task: compare again once they are final.

## Facts needed by the quiz and absent from the chapter (verified on docs.github.com, worth adding)
- In autopilot mode with manual approval, a request that needs approval is **denied**, not displayed (Q8).
- Without a GitHub sign-in (own model provider), the GitHub MCP server is unavailable, not only `/delegate` (Q6).
- `--allow-tool` has no effect on a tool that `--available-tools` leaves out (Q9; the chapter's exam trap suggests it without saying it).
- `-i` starts an interactive session with a first prompt (wrong option of Q1); `/list-dirs` displays the allowed folders (wrong option of Q3).

## Deduced, not stated word for word
- Q6: that `/compact` works with the developer's own provider, and that the issues of a private repository can't be listed without a sign-in, a token or `gh`.
- Q7: that `shell(git add)` and `shell(git commit)` also cover these commands with arguments. The documentation speaks of a "first-level subcommand" for `git`, but the programmatic reference calls `shell(npm test)` an "exact command".
- Q10: that `/undo` can restore files in one of the two sessions after `/fork`. The command reference recommends `/fork` before a rewind, without describing the file tracking of the copy. The stem says "one session", without naming which.

## Points that no question depends on
Free plan and the CLI, name of the manual mode (`default` or `manual`), wildcards in `write(...)`, scope of "approve for longer", nesting depth of subagents, Microsoft Entra sign-in, `/every` and `/after`.

## Chapter or bank errors
- No error found in the chapter. Detail to add: on resume, folder approvals and approvals given by the safety review aren't restored.
- No error found in the mock-exam questions read (2.2.x).

## Not tested
No command was run with Copilot CLI. Options were reread without the stems by the author only.
