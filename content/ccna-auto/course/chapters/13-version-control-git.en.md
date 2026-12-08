Scripts, playbooks, templates and device configurations change all the time, often by several people at once. Version control records every change with its author, date and reason, and lets people work in parallel and merge their work. Git is the tool the exam uses. Expect questions on why version control helps, on the three areas of a Git repository, on the command that matches a need (clone, add, rm, commit, push, pull, branch, merge, diff), on the order of commands, and on reading a merge conflict.

<!-- section: why-version-control | objectives: 1.7.1 -->
## Why use version control

| Advantage | What it gives a network automation team |
| --- | --- |
| Complete history | Every commit records what changed, who changed it, when, and the message that says why |
| Undo and roll back | Any earlier version of a file or of the whole project can be compared or restored |
| Parallel work with branches | Each person or feature works on a branch without disturbing the main line, then merges |
| Collaboration and review | Changes are shared through a remote repository and reviewed (pull or merge requests) before they are merged |
| Traceability and accountability | Audits can trace a production change back to a commit and its author |
| Automation | A commit or a merge can trigger CI/CD pipelines that test and deploy the change |
| Backup | In a distributed system, every clone holds the full history |

Systems are **centralized** (one central server holds the history; Subversion is the classic example) or **distributed** (every clone is a complete repository with the full history; Git). With Git, commits, diffs, logs and branches work offline on the local repository; the network is needed only to exchange commits with a remote (`clone`, `fetch`, `pull`, `push`).

> **Exam trap.** Version control does not replace a backup of the devices and does not test code by itself. Its advantages are history, rollback, branching, collaboration and traceability. Git is distributed: a commit is local until it is pushed.

<!-- section: git-areas | objectives: 1.8.1 -->
## Working tree, staging area and repository

Git keeps your work in three local areas, plus the remote:

| Area | Contents | Commands that move changes |
| --- | --- | --- |
| Working tree (working directory) | The files you edit | Edit, then `git add` |
| Staging area (index) | The snapshot of what will go into the next commit | `git commit` |
| Local repository (`.git` directory) | The commits, branches and history | `git push` to the remote |
| Remote repository (`origin` by default) | The shared copy on a server (GitHub, GitLab, a Git server) | `git fetch` / `git pull` to bring commits back |

Each file in the working tree is **untracked** (Git does not know it yet) or **tracked**; a tracked file is unmodified, modified, or staged. `git status` shows the state of every file: the branch, staged changes ("Changes to be committed"), unstaged changes and untracked files. `HEAD` points to the commit currently checked out, normally the tip of the current branch.

```bash
git init                      # create a new repository in the current directory
git config --global user.name "Net Ops"
git config --global user.email "netops@example.com"
git status
```

<!-- section: clone-add-commit | objectives: 1.8.1 -->
## Clone, add, remove and commit

```bash
git clone https://git.example.com/netops/automation.git   # copy a remote repository
cd automation
git add vlans.yml                 # stage a new or modified file
git add .                         # stage everything in the current directory and below
git rm old_script.py              # delete the file and stage the deletion
git rm --cached secrets.env       # stop tracking the file, keep it on disk
git mv inv.yml inventory.yml      # rename and stage the rename
git commit -m "Add VLAN 30 for the voice network"
git log --oneline                 # one line per commit: short hash and message
```

`git clone` creates a directory with the full history, sets up the remote named `origin`, creates remote-tracking branches (`origin/main`...) and checks out the remote's active branch. `-b <name>` checks out another branch; `--depth 1` makes a shallow clone with only the last commit.

`git add` stages a file **as it is at that moment**: if you edit the file again before committing, the commit contains the staged version, and you must run `git add` again to include the new edits. `git commit -a` stages every modified **tracked** file and commits in one step, but it never adds untracked files. A commit needs a message (`-m`); without `-m`, Git opens an editor.

`git rm` removes the file from the index and from the disk; a file with uncommitted changes needs `-f`. `git rm --cached` removes it from the index only: it stays on disk as an untracked file. Add its name to `.gitignore` so it is not staged again by mistake. Patterns in `.gitignore` (one per line, `#` for comments, `*.log`, `build/`, `!keep.log` to re-include) apply to untracked files only: a file that is already tracked stays tracked until `git rm --cached`.

Undoing local changes:

| Need | Command |
| --- | --- |
| Unstage a file, keep the edits in the working tree | `git restore --staged file` |
| Discard the unstaged edits of a file | `git restore file` |
| Undo a commit already pushed, by adding a new commit that reverses it | `git revert commit` |

> **Exam trap.** The order is add, then commit, then push. `git commit` records only what is staged; `git push` sends commits, not uncommitted files. A file created after the last `git add` is not in the commit, even with `git commit -a` if it was never tracked.

<!-- section: push-pull | objectives: 1.8.1 -->
## Push, fetch and pull

```bash
git remote -v                     # list remotes and their URLs
git push origin main              # send local commits of main to the remote
git push -u origin feature/vlan30 # first push of a new branch, and set its upstream
git fetch origin                  # download new commits; your branches are unchanged
git pull                          # fetch, then integrate the upstream into the current branch
```

| Command | Changes your current branch and files? |
| --- | --- |
| `git fetch` | No: updates the remote-tracking branches (`origin/main`) only, so you can inspect them (`git log main..origin/main`, `git diff main origin/main`) |
| `git pull` | Yes: `git fetch`, then merges (or rebases, with `--rebase`) the upstream branch into the current branch |
| `git push` | No local change: uploads your commits and moves the remote branch |

`-u` (`--set-upstream`) links the local branch to its remote branch, so that later `git push` and `git pull` work without arguments. A push is **rejected** when the remote branch has commits that you do not have locally: pull (fetch and integrate) first, resolve any conflict, then push again. Recent Git versions refuse to pull divergent histories until you choose how to integrate them, `git pull --no-rebase` (merge) or `git pull --rebase`.

> **Exam trap.** `git fetch` never modifies your working tree; `git pull` is `git fetch` plus a merge (or a rebase). When a question asks how to see what colleagues pushed **without** changing local files, the answer is `git fetch`.

<!-- section: branches | objectives: 1.8.1 -->
## Branches

A branch is a movable pointer to a commit. Creating one is instant and cheap; commits made on it do not affect other branches until they are merged.

```bash
git branch                        # list local branches; * marks the current one
git branch -a                     # include remote-tracking branches
git branch feature/vlan30         # create a branch, stay on the current one
git switch feature/vlan30         # move to the branch (older form: git checkout feature/vlan30)
git switch -c feature/ntp         # create and switch in one step (older: git checkout -b feature/ntp)
git branch -d feature/vlan30      # delete a branch that is merged
git branch -D feature/old         # force-delete a branch that is not merged
```

A typical workflow: create a feature branch from `main`, commit on it, push it, open a pull request for review, merge into `main`, delete the branch.

<!-- section: merge-conflicts | objectives: 1.8.1 -->
## Merging and handling conflicts

`git merge` integrates another branch **into the current branch**: to bring `feature/vlan30` into `main`, switch to `main` first.

```bash
git switch main
git merge feature/vlan30
```

| Case | Result |
| --- | --- |
| `main` has no new commit since the branch was created | **Fast-forward**: `main` simply moves to the branch's last commit, no merge commit (`--no-ff` forces one, `--ff-only` refuses anything else) |
| Both branches have new commits, on different lines or files | Three-way merge: Git creates a **merge commit** with two parents |
| Both branches changed the same lines of the same file | **Conflict**: the merge stops and you resolve it |

During a conflict, Git writes both versions into the file between markers:

```text
hostname R1
<<<<<<< HEAD
ntp server 192.0.2.10
=======
ntp server 198.51.100.10
>>>>>>> feature/ntp
logging host 192.0.2.50
```

The part between `<<<<<<<` and `=======` is the current branch (`HEAD`, here `main`); the part between `=======` and `>>>>>>>` is the branch being merged (`feature/ntp`). Lines outside the markers merged cleanly. `git status` lists the file as "both modified".

Resolution steps:

1. Edit the file: keep one version, the other, or a combination, and **delete the three marker lines**.
2. `git add` the file to mark it resolved.
3. `git commit` (or `git merge --continue`) to create the merge commit.

To give up instead, `git merge --abort` returns to the state before the merge.

> **Exam trap.** After editing a conflicted file you must still `git add` it, then commit: saving the file is not enough. Markers left in the file are committed as text and break the playbook or script. And `HEAD` in the marker is **your current branch**, not the incoming one.

<!-- section: git-diff | objectives: 1.8.1 -->
## Comparing with git diff

| Command | Compares | Shows |
| --- | --- | --- |
| `git diff` | Working tree with the staging area | Changes not yet staged; empty if everything is staged |
| `git diff --staged` (same as `--cached`) | Staging area with the last commit (`HEAD`) | What the next commit will contain |
| `git diff HEAD` | Working tree with the last commit | All uncommitted changes, staged or not |
| `git diff main feature/ntp` (or `main..feature/ntp`) | Two commits or branch tips | Every difference between them |
| `git diff main...feature/ntp` | The common ancestor with `feature/ntp` | Only what the branch changed since it left `main` |
| `git diff --stat`, `--name-only` | Any of the above | A summary per file, or only the file names |

```text
diff --git a/vlans.yml b/vlans.yml
--- a/vlans.yml
+++ b/vlans.yml
@@ -3,3 +3,5 @@ vlans:
     name: users
   - id: 20
     name: voice
+  - id: 30
+    name: cameras
```

The output is a unified diff: `---` is the old version, `+++` the new one, `@@ -3,3 +3,5 @@` gives the start line and line count of the hunk in each version (three lines from line 3 before, five after), `+` lines are added, `-` lines removed, and lines with a leading space are unchanged context.

> **Exam trap.** If you staged everything, `git diff` prints nothing: use `git diff --staged` to see what you are about to commit.

<!-- section: key-points -->
## Key points

- Version control gives history (who, what, when, why), rollback, branches for parallel work, collaboration with review, traceability and CI/CD triggers. Git is distributed: every clone has the full history.
- Three local areas: working tree, staging area (index), repository; `git add` stages, `git commit` records the staged snapshot, `git push` uploads commits.
- `git rm` deletes and stages the deletion; `git rm --cached` stops tracking but keeps the file; `.gitignore` affects untracked files only.
- `git fetch` downloads without touching your files; `git pull` is fetch plus merge (or rebase); a rejected push means pull first.
- `git switch -c` or `git checkout -b` creates and switches; `git branch -d` deletes a merged branch.
- `git merge` brings a branch into the current one: fast-forward, merge commit, or conflict. Resolve: edit and remove markers, `git add`, `git commit`; `git merge --abort` to cancel.
- `git diff` = unstaged changes, `git diff --staged` = staged changes, `git diff a b` = between commits or branches.
