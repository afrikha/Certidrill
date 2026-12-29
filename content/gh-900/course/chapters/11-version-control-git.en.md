Git records the history of a project; GitHub hosts that history and helps people work on it together. This chapter covers what version control brings, where Git stops and GitHub starts, and the few Git concepts the exam expects: commits, branches, merges and remotes.

<!-- section: version-control | objectives: 1.1.1 -->
## Why use version control

A **version control system** records every change made to a set of files. For each change it can answer four questions: what changed, who changed it, when, and why.

| Problem without version control | What version control brings |
| --- | --- |
| Copies named "final", "final-2", "final-really" | One project with its complete history |
| A change breaks something | Any earlier version can be recovered |
| Two people overwrite each other's work | Work happens in parallel, then is combined |
| Nobody remembers why a line exists | Each change has an author, a date and a message |

It is useful to a person working alone as well as to a team, and for any kind of file: code, documentation, configuration, web pages.

There are two families of systems:

| | Centralized | Distributed (Git) |
| --- | --- | --- |
| Full history | On one central server | In **every** copy of the project |
| Working offline | Very limited | Commit, create branches and browse the history without a network |
| Loss of the server | History may be lost if there is no backup | Any complete copy can restore the project |

> **Exam trap.** "Distributed" doesn't mean that a shared repository is forbidden. Teams still agree on one, usually on GitHub; but nobody depends on it to commit.

<!-- section: git-and-github | objectives: 1.1.2 -->
## Git and GitHub

**Git** is free, open source software installed on a computer. It works alone, without an account and without the internet. **GitHub** is an online platform that hosts Git repositories and adds what people need to work together.

| Git does | GitHub adds |
| --- | --- |
| Record commits | Hosting and backup in the cloud |
| Create and merge branches | Pull requests, reviews and protected branches |
| Compare versions, show the history | Issues, discussions and projects |
| Exchange commits with a remote repository | Accounts, teams and permissions |
| | Automation (GitHub Actions), Copilot, security alerts, wikis, GitHub Pages |

You can use Git without GitHub, for instance with another host. On GitHub's website, you use Git without typing a command: saving a file creates a commit.

> **Exam trap.** Pull requests, issues and forks belong to GitHub, not to Git. Commits, branches and merges belong to Git.

<!-- section: commits | objectives: 1.1.3 -->
## Commits and history

A **repository** contains the files of a project and the history of each one. In a local repository, a change goes through three places:

| Place | State of the change | Command that moves it on |
| --- | --- | --- |
| **Working directory** | Modified: the file has changed on disk | `git add` |
| **Staging area** | Staged: chosen for the next commit | `git commit` |
| **Repository** | Committed: saved in the history | `git push`, to send it to GitHub |

The staging area lets you choose what goes into a commit. If you edited five files, you can commit two of them now and the others later. `git status` shows which files are untracked, modified or staged.

A **commit** is a snapshot of the project at one moment. It has:

- a unique identifier (a hash, also called SHA);
- an author and a date;
- a **commit message**, which says briefly what the change does.

Good habits: one commit for one complete change, so that it can be undone without touching the rest; a message that a colleague understands without opening the files ("Fix rounding in invoice total" rather than "update").

`git init` turns a folder into a new repository. A `.gitignore` file lists the files that Git must leave out, such as temporary files.

> **Exam trap.** `git commit` saves in your **local** repository only. Until you push, nobody sees the commit on GitHub.

<!-- section: branches-merges | objectives: 1.1.4 -->
## Branches, merges and conflicts

A **branch** is a separate line of development in the same repository. You work on it without affecting the others, in particular the **default branch**, usually called `main`. Create one for each feature, correction or experiment.

A **merge** brings the commits of one branch into another. Git combines the changes by itself when they concern different files or different lines.

A **merge conflict** appears when Git can't choose:

| Situation | Conflict? |
| --- | --- |
| Two branches change the same line of the same file in different ways | Yes |
| One branch edits a file that the other deletes | Yes |
| Two branches change different files | No |
| Two branches change lines far apart in the same file | No |

A person then decides on the final content and commits the result. On GitHub, a pull request with a conflict can't be merged until it is resolved: simple line conflicts can be resolved on the website, the others in a local copy.

> **Exam tip.** Short-lived branches, merged often, give fewer conflicts. A conflict isn't an error or a loss of work: Git is asking you to choose.

<!-- section: local-and-remote | objectives: 1.1.5 -->
## Local copy and remote repository

A **remote** is a repository stored elsewhere, for example on GitHub. After a clone, Git names it `origin`.

| Command | Direction | What it does |
| --- | --- | --- |
| `git clone` | GitHub to computer | Creates the first local copy: files, branches and full history |
| `git fetch` | GitHub to computer | Downloads new commits **without** changing your branches |
| `git pull` | GitHub to computer | Fetches, **then merges** into your current branch |
| `git push` | Computer to GitHub | Sends your local commits |

A typical sequence:

```bash
git clone https://github.com/OWNER/REPOSITORY.git
cd REPOSITORY
git switch -c fix-typo
git add README.md
git commit -m "Fix typo in README"
git push --set-upstream origin fix-typo
```

If a colleague pushed to the same branch before you, your push is **rejected**, so that their commits aren't lost. Pull their changes, resolve any conflict, then push again.

To connect to GitHub from the command line, use an HTTPS address with a personal access token or a credential manager, or an SSH address with a key. The password of the account isn't accepted for Git operations.

> **Exam trap.** To see what colleagues have done without touching your own work, choose `git fetch`. If the question says "download **and** integrate", choose `git pull`.

<!-- section: key-points -->
## Key points

- Version control shows what changed, who did it, when and why, and lets you go back.
- In a distributed system, every copy holds the full history; you can commit offline.
- Git records versions; GitHub hosts repositories and adds pull requests, issues, permissions and automation.
- Working directory, then `git add` to the staging area, then `git commit` to the local history, then `git push` to GitHub.
- A conflict comes from different changes to the same line, or from a file edited on one side and deleted on the other.
- Clone: first copy. Fetch: download only. Pull: fetch and merge. Push: send.
