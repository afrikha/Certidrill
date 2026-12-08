# QZ-ccna-auto-13-version-control-git — report

File: `content/ccna-auto/quizzes/13-version-control-git.yaml`, 10 questions (`ccnaauto-qz-13-01` to `-10`), English only, `status: draft`.
Check: `npx tsx factory/check-quiz.ts ccna-auto 13-version-control-git` → 0 problem(s), 0 warning(s) (run before and after the candidate reread).

## Layout

| Pos. | Objective | Type | Diff. | Decision tested |
| --- | --- | --- | --- | --- |
| 1 | 1.7.1 | single | 1 | Distributed Git: which operation needs the remote (`git fetch`) |
| 2 | 1.8.1 | single | 1 | Unstage but keep edits: `git restore --staged` |
| 3 | 1.8.1 | single | 2 | `git commit -a` never adds an untracked file |
| 4 | 1.7.1 | dragdrop | 2 | Team needs → version control capability (branch, pull request, restore, history) |
| 5 | 1.8.1 | single | 2 | `git diff HEAD` = staged and unstaged changes together |
| 6 | 1.8.1 | ordering | 3 | Pull, `switch -c`, add, commit, `push -u` under stated team rules |
| 7 | 1.8.1 | dragdrop | 3 | `clone --depth 1`, `clone -b`, `rm -f`, `mv` (distractors `rm --cached`, `switch -c`) |
| 8 | 1.8.1 | multi (2 of 5) | 3 | Divergent `git pull` refused by default: `--rebase` or `--no-rebase` |
| 9 | 1.8.1 | single | 3 | Hunk header arithmetic (`@@ -8,7 +8,9 @@`): new line number and old range |
| 10 | 1.8.1 | multi (3 of 6) | 3 | Commit graph after fetch: fast-forward, three-dot diff, `branch -d`, pull |

Mock-exam questions of 1.7.1 and 1.8.1 (40 files in `questions/software/ccnaauto-1c-*`) were read first; none of their decisions is repeated with the same answer (no conflict-marker reading, no merge-conflict ordering, no `rm --cached` single, no `push -u` single, no `fetch` inspection, no fast-forward reading, no three-dot single, no revert/blame).

## Sources fetched (2026-12-08)

git-scm.com: git-pull, git-merge, git-commit, git-diff, git-restore, git-rm, git-clone, git-mv, git-branch, git-switch, git-push, Pro Git "What is Git?", "About Version Control", "Branches in a Nutshell"; www.gnu.org: "Detailed Unified (Comparing and Merging Files)".

## Doubts and notes

- Q8: the current git-pull page says `--ff-only` is the default when no reconciliation method is configured (pull refuses divergent histories). The same page also labels `--rebase=true` "the default" under the `--rebase` option (it means the default value of the flag when given without a value); the page does not resolve the wording. The stem describes the refusal in prose instead of quoting Git's error text, which was not verified verbatim.
- Q9: the hunk is shown without the optional function-context text that Git may print after the second `@@` (the chapter's example shows `vlans:` there); the question presents it as a unified diff hunk, as the mock question `ccnaauto-1c-git-diff-read` does. The hunk-header semantics come from the GNU diffutils manual (git-scm's git-diff page describes only the combined-diff header).
- Q10: the exhibit shows `origin/HEAD` next to `origin/main`, as in a clone; the `HEAD -> branch` decoration form follows Pro Git's `git log --oneline --decorate` example. Git was not run locally (no git commands), so the graph is hand-built from the documented format.
- Q4: the "pull request" capability comes from the chapter (collaboration and review); no git-scm page was fetched for pull requests specifically (references cover restore/history and branches).
- Chapter: no error found. Minor: the chapter says `git switch` keeps work when creating a branch without detail; git-switch documents that switching aborts if local changes would be lost (not an issue for `switch -c`, which starts at the current commit).
