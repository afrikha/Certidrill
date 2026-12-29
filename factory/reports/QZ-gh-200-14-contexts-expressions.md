# QZ-gh-200-14-contexts-expressions — quiz report (2026-12-28)

10 questions: 7 `single`, 3 `multi` (positions 6, 7, 8). Objectives: 1.2.8 (01, 06), 1.2.9 (03, 08), 1.2.10 (05, 07, 10), 1.2.11 (04, 09), 1.2.12 (02).

## Checks
- `check-quiz.ts gh-200 14-contexts-expressions`: 0 problem(s), 0 warning(s).
- The `yaml` blocks were parsed. The commands of question 07 were run in Bash with a stub in place of `ssh`, and the four passwords of question 09 in the `printf` line: the results match the answers. No workflow was run on GitHub, and the VS Code extension wasn't run.

## Deduced from the documentation, not quoted
- 02: a generic YAML linter ignores the names inside an expression (nature of the tool). The announcement of the extension says that it reports wrong references between jobs and steps.
- 04: `add-mask` acts only on logs. The page describes the mask as a redaction of the log and doesn't speak of data sent elsewhere. The payload of an event doesn't contain the event name: it is a separate property, `github.event_name`.
- 05: `github.event.label` is empty for the activities `opened` and `synchronize` (the property belongs to the label activities in the webhook page, and a missing property gives an empty string).
- 08: "Dependabot can raise an alert" for `v0.9.0`: the pages say only that alerts need semantic versioning, not SHAs.
- 10: an empty string equals `0` and differs from `'0'` (conversion table of the expressions page). Not run on GitHub.

## Doubts of `C-gh-200-*` avoided
- No question on merge keys, `add-mask` followed by a job output, environment variables in `vars`, or lockfiles. In 08, lockfiles aren't mentioned; the two rules concern the reference only.
- `run-name` (06): the contexts page allows `github`, `inputs` and `vars`; the syntax page names only `github` and `inputs`. Both exclude `env`, which is the point tested.

## Close mock-exam questions (different decision)
- 03 / `gh200-1b-ref-*`: here the branch is the right reference.
- 07 / `gh200-1b-expr-resolved-before-shell`: choice of a command for a remote shell, not a prediction of output.
- 08 / `gh200-3a-releases-before-and-after-the-setting`, `gh200-3a-no-alert-for-a-pinned-action`: both rules combined, so the SHA is a wrong answer.
- 10 / `gh200-1b-expr-string-false`: missing output converted to `0`, not a truthy text.

## Chapter and bank
- No error found in chapter 14 or in the mock-exam questions of 1.2.8 to 1.2.12 (stems, options and answers read; explanations read for 1.2.9 and 1.2.12 only).

## Sources
docs.github.com read through the article API with `curl`; the two GitHub blog pages with WebFetch (`github.blog` redirects to `blog.github.com`). No refusal.
