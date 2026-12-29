Once a repository exists, you add files to it, follow what happens in it and keep it in good health. This chapter gives the size limits the exam likes, the right insight for each question, and the habits of a well-kept repository.

<!-- section: files | objectives: 2.1.5 -->
## Adding and changing files

Every action on a file ends with a **commit**, on the website as on your computer.

| Action | On the website | From a clone |
| --- | --- | --- |
| Add | **Add file**, then create or upload (up to 100 files at a time) | Copy the file, then `git add`, `git commit`, `git push` |
| Edit | Open the file, edit, preview, commit | Any editor, then commit and push |
| Rename or move | Change the name or the path in the editor | Move the file, then commit and push |
| Delete | Menu of the file or of the folder | Delete, then commit and push |

- To create a folder on the website, type its name followed by `/` in the file name.
- Some files, such as images, can't be renamed or moved on the website: use a clone.
- When you commit on the website, you can choose the current branch or a **new branch** with a pull request. A protected branch isn't edited directly: the change goes through another branch and a pull request.
- If you edit a file in a repository where you can't write, GitHub creates a fork and helps you open a pull request.

> **Exam trap.** Deleting a file removes it from the current version, not from the history. A password that was committed can still be read in older commits: consider it exposed and **revoke or replace it first**. Once it no longer works, rewriting the history is usually unnecessary.

<!-- section: large-files | objectives: 2.1.5 -->
## Size limits and Git LFS

| File size | What happens |
| --- | --- |
| Over **25 MiB** | Can't be added through the browser; use Git |
| Over **50 MiB** | Accepted by the push, with a warning |
| Over **100 MiB** | **Blocked**: use Git LFS |

**Git Large File Storage (Git LFS)** keeps a small **pointer** in the repository and stores the real file elsewhere. The maximum size of a file depends on the plan: 2 GB on Free and Pro, 4 GB on Team, 5 GB on Enterprise Cloud. Git LFS works neither with GitHub Pages sites nor with template repositories.

To distribute an installer or another large binary to users, attach it to a **release** rather than storing it among the files. Keep the repository small, ideally under 1 GB.

<!-- section: insights | objectives: 2.1.6 -->
## Reading a repository's activity

The **Insights** tab answers most questions about activity:

| Question | Insight |
| --- | --- |
| What happened this week (pull requests, issues, commits)? | **Pulse**, seven days by default |
| Who commits the most? | **Contributors**, the first 100 on the default branch |
| Who visits, from where, and how often is it cloned? | **Traffic**, last 14 days |
| How many commits per week over a year? | **Commits** |
| How many lines are added and deleted each week? | **Code frequency** |
| How do the branches and forks relate? | **Network** |
| Who forked the repository? | **Forks** |
| Which packages does the project use? | **Dependency graph** |
| Which community files are missing? | **Community Standards**, public repositories |

- Traffic can be read only by people with **push** access.
- On GitHub Free, Pulse, Contributors, Traffic, Commits, Code frequency and Network exist only for **public** repositories.
- Some data of Contributors, Commits and Code frequency is given only for repositories with fewer than 10,000 commits.
- To know who pushed, merged or force-pushed, and when, open the **activity view** from the main page of the repository.

The **dependency graph** is built from the manifest and lock files of the project. It lists the **dependencies**, what the project uses, with their versions and known vulnerabilities, and for public repositories the **dependents**, the projects that use it. Dependabot alerts rely on it, and it can export a software bill of materials (SBOM).

> **Exam trap.** Traffic isn't Contributors. Traffic counts visitors and clones; Contributors counts commits. Someone who works only on an unmerged branch doesn't appear among the contributors.

<!-- section: stars-previews | objectives: 2.1.7 -->
## Stars and feature preview

A **star** saves a repository in your list, thanks its maintainers and helps GitHub suggest similar projects. The number of stars is visible to everyone who can see the repository, and counts in several rankings. It shows **interest**, not quality or activity.

> **Exam trap.** Starring a repository doesn't send you notifications. To be told about its activity, **watch** it.

**Feature preview** is in the menu of your profile picture. It lists features in public preview and lets you turn each one on or off **for your own account**, not for your colleagues.

| Phase | Meaning |
| --- | --- |
| Private preview | Under heavy development, for a limited group |
| Public preview | Open more widely and documented, without a service commitment |
| General availability | Finished, supported, ready for production |

<!-- section: healthy-repository | objectives: 2.1.8 -->
## Keeping a repository healthy

| Habit | How |
| --- | --- |
| Welcome visitors | README, license, contributing guide, code of conduct; check them in Community Standards |
| Be found | A clear description and up to 20 **topics** |
| Make responsibilities clear | CODEOWNERS, teams with the right role |
| Protect the code | Protected default branch, Dependabot alerts, secret scanning, push protection, code scanning: free for public repositories |
| Avoid useless copies | Regular collaborators work with **branches** in one repository; forks suit outside contributors |
| Stay light | Git LFS or releases for large files, no downloaded packages in the repository |
| Close properly | **Archive** a project that is no longer maintained |

An **archived** repository becomes read-only for everyone: code, issues, pull requests, wiki. People can still fork it and star it. The operation can be reversed. Before archiving, close the open issues and pull requests and say so in the README.

> **Exam trap.** Topic names are public, even on a private repository: never put the name of a secret project or customer in a topic.

> **Exam tip.** "No longer maintained, but must stay readable" means archive, not delete.

<!-- section: key-points -->
## Key points

- 25 MiB in the browser, warning at 50 MiB, blocked above 100 MiB; Git LFS stores a pointer.
- A deleted file stays in the history.
- Pulse summarizes, Traffic counts visits and clones over 14 days, Contributors counts commits.
- A star saves and appreciates; a watch notifies. Feature preview concerns your account only.
- Healthy repository: community files, topics, owners, security features, archiving at the end.
