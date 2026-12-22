Topic 2.1 tests five Git operations on the repository that holds playbooks, Terraform files and pipeline definitions: merging a branch (with squash and conflict resolution), `git cherry-pick`, `git reset`, `git checkout` and `git revert`. CCNA Automation basics (clone, add, commit, push, pull, branches) are assumed. The exam shows a commit graph, a command and its output, or a requirement ("undo the change the pipeline already deployed") and asks which command, option or resulting state is correct. Behaviours come from the git-scm.com reference pages and were checked on Git 2.43.

<!-- section: merge-options | objectives: 2.1.1 -->
## Merge, no-fast-forward and squash

`git merge` integrates the named branch **into the current branch**:

| Command | When the current branch has no new commit | When both branches have new commits | Resulting history |
| --- | --- | --- | --- |
| `git merge feature/ntp` (default `--ff`) | Fast-forward: the branch pointer moves, no merge commit | Merge commit with two parents | Every feature commit is kept |
| `git merge --no-ff feature/ntp` | Merge commit anyway | Merge commit | Feature commits kept, the merge is visible as one point |
| `git merge --ff-only feature/ntp` | Fast-forward | Refused, non-zero exit status | Linear, or nothing |
| `git merge --squash feature/ntp` | Index and working tree updated, **no commit** | Same | One ordinary commit, made by your next `git commit` |

`--squash` produces the working tree and index "as if a real merge happened" but does not commit, move `HEAD` or record `MERGE_HEAD`; `git commit` then creates a **normal single-parent commit** with all the branch's changes (`--squash` cannot be combined with `--commit`). Git records no link between this commit and the branch, so their common ancestor does not move: if you keep working on the branch and squash it again, the same changes can conflict. Delete the branch after the squash and start a new one.

```bash
git switch main
git merge --squash feature/ntp
git commit -m "NTP and logging servers for the branch routers"
git branch -d feature/ntp      # refused: the branch is "not fully merged"
git branch -D feature/ntp      # force-delete once the squash commit is pushed
```

Strategy options are a classic trap:

| Option | Effect |
| --- | --- |
| `-X ours` (option of the default `ort` strategy) | Conflicting hunks are resolved with our version; non-conflicting changes from the other branch are still merged |
| `-s ours` (a separate strategy) | The result is always the current branch's tree; all changes of the other branch are ignored |

> **Exam trap.** After `git merge --squash` nothing is committed until `git commit`, the result is one ordinary commit (no second parent), and `git branch -d` still sees the branch as unmerged. `-X ours` is not `-s ours`: only the strategy throws away the other branch entirely.

<!-- section: merge-conflicts | objectives: 2.1.1 -->
## Resolving merge conflicts

When both sides changed the same lines, the merge stops; clean paths are already updated. For each conflicting path the index keeps up to three versions: **stage 1** the common ancestor, **stage 2** `HEAD` (ours), **stage 3** `MERGE_HEAD` (theirs); `git ls-files -u` lists them and `git show :1:r1.cfg`, `:2:` and `:3:` print them. The working tree file contains the markers:

```text
$ git merge --squash feature/ntp
Auto-merging r1.cfg
CONFLICT (content): Merge conflict in r1.cfg
Squash commit -- not updating HEAD
Automatic merge failed; fix conflicts and then commit the result.
$ cat r1.cfg
hostname R1
<<<<<<< HEAD
ntp server 203.0.113.10
=======
ntp server 198.51.100.10
logging host 192.0.2.50
>>>>>>> feature/ntp
```

The block between `<<<<<<<` and `=======` is the current branch; the block between `=======` and `>>>>>>>` is the branch being merged. With `merge.conflictStyle=diff3` (or `zdiff3`), a `|||||||` section also shows the common ancestor's text.

Resolution (`gitmergeconflicts`): `git status` lists the "both modified" paths; edit each file, keeping one side, the other or a combination, and delete every marker line (or take a whole side with `git checkout --ours r1.cfg` or `--theirs`); `git diff --check` reports any leftover marker; `git add r1.cfg` marks the path resolved; `git merge --continue` (or `git commit`, the same thing during a merge) records the merge commit.

To give up, `git merge --abort` reconstructs the pre-merge state; it is equivalent to `git reset --merge` when `MERGE_HEAD` is present. After a **squash** conflict there is no `MERGE_HEAD`, so `git merge --abort` and `git merge --continue` both fail with "MERGE_HEAD missing": finish with `git add` and `git commit`, or cancel with `git reset --merge`.

> **Exam trap.** Saving the edited file does not resolve the conflict: Git waits for `git add`. During a rebase (`git rebase`, `git pull --rebase`) the labels are swapped: `--ours` is the branch you are rebasing onto and `--theirs` is your own work being replayed.

<!-- section: cherry-pick | objectives: 2.1.2 -->
## Cherry-picking a fix to another branch

`git cherry-pick` applies the change of one or more existing commits and records a **new commit** (new hash) for each on the current branch; the working tree must be clean. Typical use: a fix on `main` must reach `release/2026` without the rest of `main`.

```bash
git switch release/2026
git cherry-pick -x 4dfbec4             # one commit
git cherry-pick main~4 main~2          # two commits, applied in that order
git cherry-pick A..B                   # commits reachable from B but not from A (A itself excluded)
git cherry-pick -n 4dfbec4 9c1e2aa     # apply both to index and working tree, commit nothing
```

| Option | Effect |
| --- | --- |
| `-x` | Appends "(cherry picked from commit ...)" to the message; useful between public branches (backports), useless from a private branch |
| `-n`, `--no-commit` | Apply the changes to the index and working tree only; `CHERRY_PICK_HEAD` is not recorded, so the later `git commit` makes you the author |
| `-m 1` | Required to cherry-pick a merge commit: names the parent (from 1) treated as the mainline |

On a conflict, the branch stays at the last successful commit, `CHERRY_PICK_HEAD` points to the commit that failed, clean paths are updated, and conflicting paths get markers:

```text
$ git cherry-pick -x 4dfbec4
Auto-merging vlans.cfg
CONFLICT (content): Merge conflict in vlans.cfg
error: could not apply 4dfbec4... Fix: add VLAN 30
$ git status
On branch release/2026
You are currently cherry-picking commit 4dfbec4.
```

Fix the file, `git add vlans.cfg`, then `git cherry-pick --continue`. `--skip` drops the current commit and goes on with the rest of a sequence, `--abort` returns to the state before the sequence, and `--quit` only forgets the operation in progress. `git revert` uses the same four subcommands.

> **Exam trap.** A cherry-picked commit is a copy, not a move: the original stays on its branch with its own hash, and both commits exist after a later merge. A range `A..B` does not include `A`. Cherry-picking a merge commit without `-m` fails.

<!-- section: reset | objectives: 2.1.3 -->
## git reset: moving the branch

`git reset [mode] [commit]` moves the current branch (and `HEAD`) to `commit` (default `HEAD`) and saves the old tip in `ORIG_HEAD`. The mode decides what happens to the index and working tree:

| Mode | Branch and `HEAD` | Index (staging area) | Working tree | Typical use |
| --- | --- | --- | --- | --- |
| `--soft` | Moved | Unchanged: the undone commits' changes stay staged | Unchanged | Redo the last commit, or combine the last N commits into one |
| `--mixed` (**default**) | Moved | Reset to the new `HEAD`: changes become unstaged | Unchanged | Undo commits but keep the edits to restage selectively |
| `--hard` | Moved | Reset | Overwritten with `commit`; tracked files not in it are removed | Throw away commits and local changes |
| `--merge` | Moved | Reset | Updates files that differ between `commit` and `HEAD`, keeps unstaged local changes | Abort a conflicted merge (what `git merge --abort` runs) |

```bash
git reset --soft HEAD~3        # three commits become one staged change
git commit -m "Add OSPF area 0 to the branch routers"
git reset HEAD~1               # --mixed: last commit undone, its edits unstaged
git reset --hard ORIG_HEAD     # go back to where the branch was before the last reset or merge
git reset -- vlans.yml         # path form: unstage only, same as git restore --staged vlans.yml
```

The path form never moves the branch: it only sets the staged version of the path, the opposite of `git add`. Commits removed by a reset are not deleted at once: `git reflog` shows the earlier positions of `HEAD`, and a reset or branch to that hash brings them back.

> **Exam trap.** `git reset` rewrites history: never reset commits already pushed to a shared branch (the push is rejected, and forcing it breaks colleagues' history); use `git revert`. The default is `--mixed`: after `git reset HEAD~1` the changes are in the working tree, unstaged.

<!-- section: checkout | objectives: 2.1.4 -->
## git checkout: branches, commits and files

`git checkout` switches branches or restores files, depending on its arguments:

| Command | What it does | Newer equivalent |
| --- | --- | --- |
| `git checkout release/2026` | Switches to the branch; keeps uncommitted changes unless they touch files that differ between the two commits (then it fails) | `git switch release/2026` |
| `git checkout -b hotfix/acl origin/main` | Creates the branch at the start point and switches to it (`-B` resets an existing one) | `git switch -c hotfix/acl origin/main` |
| `git checkout 4dfbec4` or a tag | Detached `HEAD`: `HEAD` points to a commit, not a branch | `git switch --detach 4dfbec4` |
| `git checkout main -- r1.cfg` | Replaces the file with its version from `main` **and stages it** | `git restore --source main --staged --worktree r1.cfg` |
| `git checkout -- r1.cfg` | Restores the file from the index: discards unstaged edits | `git restore r1.cfg` |

`--` marks what follows as paths. An ambiguous name is treated as a branch: with a branch called `vlans.yml`, `git checkout vlans.yml` switches branch, while `git checkout -- vlans.yml` restores the file.

In detached `HEAD`, new commits belong to no branch and are eventually garbage-collected after you switch away; keep them with `git switch -c <new-branch>`, or find them later in `git reflog`.

> **Exam trap.** `git checkout <commit> -- <file>` moves neither `HEAD` nor the branch: it overwrites that file in the working tree and the index, so `git status` shows it staged. `git checkout -- <file>` silently discards uncommitted edits, with no undo.

<!-- section: revert | objectives: 2.1.5 -->
## git revert: undoing a published change

`git revert` records **new commits** that reverse earlier ones. History is not rewritten, so it is the safe way to undo a change already pushed or deployed by the pipeline.

```text
$ git revert --no-edit HEAD
[main 9812681] Revert "Fix: add VLAN 30"
 1 file changed, 2 deletions(-)
$ git log -1 --format=%B
Revert "Fix: add VLAN 30"

This reverts commit 4dfbec4a4a78aadd43483869e87d81713b3da453.
$ git revert 5eafd29
error: commit 5eafd291ec7254d56006a5f1da4fd98089fbcffa is a merge but no -m option was given.
fatal: revert failed
```

| Option | Effect |
| --- | --- |
| `-n`, `--no-commit` | Applies the reverse changes to the index and working tree without committing; combine several reverts into one commit |
| `-m 1` | Required to revert a merge commit: parent 1 (the branch you merged into) is the mainline, so the changes brought by parent 2 are reversed. `-m 2` would keep the feature branch's side and reverse the changes of `main` instead |

As usual, `A..B` excludes `A`: `git revert -n main~5..main~2` reverts `main~4`, `main~3` and `main~2` and commits nothing.

Reverting a merge "declares that you will never want the tree changes brought in by the merge": a later merge of that branch brings only newer commits. To bring the feature back, revert the revert.

> **Exam trap.** `git revert HEAD~3` reverts only the fourth last commit, not the last four. A revert requires a clean working tree, and it never removes the original commit from `git log`.

<!-- section: choosing-command | objectives: 2.1.1, 2.1.2, 2.1.3, 2.1.4, 2.1.5 -->
## Choosing the right operation

| Requirement | Answer |
| --- | --- |
| Integrate a feature branch as one commit on `main` | `git merge --squash feature`, then `git commit` |
| Copy one hotfix from `main` to a release branch, traceably | `git cherry-pick -x <commit>` on the release branch |
| Combine your last three local commits before pushing | `git reset --soft HEAD~3`, then `git commit` |
| Take one file back from an older commit | `git checkout <commit> -- file` |
| Undo a change the pipeline already deployed from `main` | `git revert <commit>`, push, let the pipeline redeploy |
| Undo a merge commit already pushed | `git revert -m 1 <merge-commit>` |

<!-- section: key-points -->
## Key points

- Merge: fast-forward by default, `--no-ff` forces a merge commit, `--ff-only` refuses anything else; `--squash` stages without committing or recording `MERGE_HEAD`, then `git commit` makes one ordinary commit.
- Conflicts: stages 1 ancestor, 2 ours, 3 theirs; edit, `git add`, `git merge --continue`; `git merge --abort` cancels (`git reset --merge` after a squash). `-X ours` is not `-s ours`.
- Cherry-pick copies commits as new ones; `-x` records the source, `-n` does not commit, `-m` for merges.
- Reset moves the branch: `--soft` keeps changes staged, `--mixed` (default) unstages, `--hard` discards; never on pushed commits.
- Checkout switches branches, detaches `HEAD`, or restores files (`<commit> -- file` also stages); `--` forces a path.
- Revert adds a reversing commit, the safe undo for shared history; `-m 1` for a merge commit.
