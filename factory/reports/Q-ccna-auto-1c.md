# Q-ccna-auto-1c — CCNA Automation questions, objectives 1.7.1 and 1.8.1 (English only)

Files: 40 questions in `content/ccna-auto/questions/software/ccnaauto-1c-*.yaml`
- 1.7.1 (advantages of version control): 20 questions, ids `ccnaauto-1c-vc-*`
- 1.8.1 (Git operations): 20 questions, ids `ccnaauto-1c-git-*`
- Types: single 29, multi 7 (six "Choose two.", one "Choose three."), dragdrop 3, ordering 1. Difficulty: 12 easy, 20 medium, 8 hard (6/10/4 per objective).
- 14 questions have a `text` exhibit (git log, git status, git push/fetch/merge/commit output, a conflicted file, `.gitignore`, a unified diff).

Checks: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-1c-` gives 0 problem(s). `npm run content:validate -- --cert ccna-auto --prefix ccnaauto-1c-` gives 0 problem(s) and 0 warning(s).

## Sources fetched on 2026-12-08 (git-scm.com)

Pro Git: About Version Control, What is Git?, Recording Changes to the Repository, Viewing the Commit History, Undoing Things, Working with Remotes, Branches in a Nutshell, Basic Branching and Merging, Distributed Workflows, Contributing to a Project. Reference pages: git-push, git-pull, git-merge, git-diff, git-clone, git-branch, git-commit, git-revert, git-restore, git-blame. No git command was run. The unified diff exhibit was computed with `diff -u` in the scratch folder.

## Doubts and choices

1. **Output not shown on a fetched page.** These exhibit lines come from current Git output, not from a page I fetched:
   - the rejected-push reason `(non-fast-forward)`. The Pro Git example shows the older `(non-fast forward)`, and the git-push page gives the line format (`!`, rejected) but no reason string.
   - `Your branch is up to date with 'origin/main'.` in `git status`.
   - the deletion hint `(use "git add/rm <file>..." to update what will be committed)`.
   - the commit summary ` 1 file changed, 3 insertions(+), 1 deletion(-)`. The book shows the older form with `0 deletions(-)`.

   The `git fetch` line `From https://git.example.com/netops/automation` (with `.git` stripped) follows the Pro Git example. Please check these lines against a recent Git version.
2. **Diff exhibit** (`ccnaauto-1c-git-diff-read`): it is called a "unified diff". To avoid an invented `index` hash, it has no `diff --git` or `index` header lines. The `@@` hunk header comes from `diff -u`, without Git's function-context suffix.
3. **`git pull` default**: the git-pull page now documents `--ff-only` as the default when no reconciliation method is configured, and contradicts itself in the `--rebase` entry. No question depends on how `git pull` handles divergent histories. Questions use pull only as "fetch, then integrate" and say "nobody else has pushed" where that matters.
4. **SHA-1**: `ccnaauto-1c-vc-integrity-checksum` and `-vc-branch-cheap` follow the Pro Git wording (SHA-1, 40 characters, 41-byte branch file). Git also has a SHA-256 object format, which is not mentioned.
5. **Distractor "Long-running branches workflow"** (`-vc-integration-manager`): this is a Pro Git branching workflow (§3.4, not fetched today). It is not one of the three distributed workflows, and that is why it is wrong there.
6. **Commit message guidelines** (`-vc-commit-message`): the stem attributes them to Pro Git ("Contributing to a Project"), so the answer does not rest on an unstated convention.
7. **Scope of 1.7.1**: 20 questions on "advantages of version control" is a lot for a narrow objective. Several 1.7.1 items show an advantage through a concrete Git capability: history with `git log`, attribution with `git blame`, rollback with `git revert`, file recovery with `git restore --source`, and protection against overwrites with a rejected push. Their decisions differ from the 1.8.1 items, but a reviewer may want to move one or two to 1.8.1.
8. **`ccnaauto-1c-vc-dd-git-terms`** (commit, branch, HEAD, origin, index) is a terminology matching item assigned to 1.7.1. It could also sit under 1.8.1.
