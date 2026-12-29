An issue says what must be done; a pull request proposes the change that does it. This chapter follows work from the first description to the merge, and shows how links, templates, filters and assignments keep it under control.

<!-- section: issues | objectives: 3.1.1 -->
## Issues

An **issue** describes something to track in a repository: a bug, an idea, a task, some feedback. It has a title, a description in Markdown, comments and information in the sidebar: assignees, labels, type, milestone, projects.

| Need | Feature |
| --- | --- |
| Divide a large piece of work | **Sub-issues**: up to 100 per parent, on up to eight levels |
| Say what kind of work it is, in the same way across an organization | **Issue type**: task, bug and feature by default; others can be created |
| Show that one issue must wait for another | **Dependency**: blocked by, or blocking |
| List small steps inside one issue | Task list |
| Classify freely inside a repository | Labels |

An issue can be **closed** for one of three reasons:

| Reason | Use it when |
| --- | --- |
| **Completed** | The work is done |
| **Not planned** | The team won't do it |
| **Duplicate** | Another issue already covers it |

A closed issue isn't deleted: it can be searched, read and reopened. An issue in the wrong place can be **transferred** to another repository of the same owner, but not from a private repository to a public one.

> **Exam trap.** Sub-issues show a **hierarchy** (this task is part of that one). Dependencies show an **order** (this task waits for that one). "Can't start before" means dependency.

<!-- section: pull-requests | objectives: 3.1.2 -->
## Pull requests, reviews and checks

A **pull request** proposes to merge the commits of one branch, the *head*, into another, the *base*. Its tabs separate the conversation, the commits, the checks and the changed files.

A **draft** pull request shows unfinished work. It can't be merged, and code owners aren't asked to review it until someone marks it as **ready for review**.

A reviewer ends a review with one of three decisions:

| Decision | Meaning |
| --- | --- |
| **Comment** | Feedback, without a verdict |
| **Approve** | The change is ready to merge |
| **Request changes** | Something must be corrected first |

Anyone who can read the repository can comment and review. **Merging** requires write access. **Checks** are automatic controls, such as tests run by GitHub Actions; their result appears in the pull request. Reviews and checks block a merge only if the branch is protected and makes them **required**. A required approval counts only if it comes from a person with write access.

<!-- section: merge-methods | objectives: 3.1.2 -->
## Merge methods

| Method | Result on the base branch | Choose it when |
| --- | --- | --- |
| **Merge commit** (default) | All the commits, plus one merge commit | The complete history matters |
| **Squash and merge** | One single commit | The branch contains many small corrections |
| **Rebase and merge** | Each commit, without a merge commit | You want a linear history and the commits are clean |

An administrator chooses which methods are allowed in the repository. **Auto-merge**, if it is enabled, merges the pull request as soon as the required reviews and checks have passed.

A pull request can also be **closed without merging**. If a merged change causes a problem, **Revert** creates a new pull request that undoes it: the history isn't erased.

> **Exam trap.** "A single commit on `main` for the whole pull request" means squash. "No merge commit, but keep each commit" means rebase.

<!-- section: linking | objectives: 3.1.4 -->
## Linking a pull request to an issue

A link shows that a correction is in progress, and can close the issue at the right time. There are two ways to create it:

| Way | How |
| --- | --- |
| **Keyword** in the description of the pull request | `Closes #42`, `Fixes #42`, `Resolves #42`, and their other forms (`close`, `fixed`...) |
| **By hand** | **Development** section in the sidebar; needs write access |

For an issue in another repository, write `Fixes owner/repository#42`. For several issues, repeat the keyword: `Closes #42, closes #43`.

When does the issue close?

| Situation | Result |
| --- | --- |
| Pull request with a keyword, merged into the **default** branch | The issue closes |
| Pull request with a keyword, targeting **another** branch | The keyword is ignored: no link, the issue stays open |
| The description only says "see #42" | A reference is created, the issue stays open |
| Pull request closed without merging | The issue stays open |
| Keyword in a commit message | The issue closes when the commit reaches the default branch, but the pull request isn't listed as linked |

An administrator can turn off this automatic closing in the settings of the repository.

> **Exam trap.** The merge closes the issue, not the opening or the approval of the pull request. And it must be a merge into the default branch, not into `develop` if the default branch is `main`.

<!-- section: templates | objectives: 3.1.5 -->
## Templates for issues and pull requests

| Tool | Location | What the contributor sees |
| --- | --- | --- |
| **Issue template** | `.md` file in `.github/ISSUE_TEMPLATE` | Text already filled in, free to edit |
| **Issue form** (preview) | `.yml` file in the same folder | A form with fields, lists and checkboxes; fields can be required |
| **Template chooser** | `config.yml` in the same folder | The list of templates, with links to other sites; blank issues can be turned off for contributors |
| **Pull request template** | `pull_request_template.md`, at the root, in `docs` or in `.github` | Description already filled in |

These files must be on the **default branch**. A template can also set a title, labels and assignees in advance.

> **Exam trap.** Forms exist for issues, not for pull requests. To **oblige** people to give the version number of the product, choose an issue form: a simple template can be erased by its author.

<!-- section: find-and-assign | objectives: 3.1.6 -->
## Finding and distributing work

The search bar of the Issues and Pull requests tabs accepts filters. A space between two filters means "and":

| Filter | Finds |
| --- | --- |
| `is:open is:issue assignee:@me` | Open issues assigned to you |
| `no:assignee` | Items that nobody has taken |
| `label:"bug" label:"urgent"` | Items with **both** labels |
| `label:"bug","urgent"` | Items with **either** label |
| `is:pr review-requested:@me` | Pull requests that wait for your review; they leave the list once you have reviewed them |
| `is:pr is:draft` | Draft pull requests |
| `is:closed reason:"not planned"` | Issues closed without being done |
| `-author:USERNAME` | Everything except the items of this author |

The address of the page contains the filter: copy it to share the same view.

| Role | Who | For |
| --- | --- | --- |
| **Assignee** | Up to 10 people on an issue or a pull request | Says who is responsible |
| **Reviewer** | A person or a team, on a pull request | Is asked for an opinion on the change |

To request a review you need write access, or the triage role in an organization. After corrections, you can ask the same reviewer again.

> **Exam tip.** "Who is working on it?" means assignee. "Who must check it?" means reviewer.

<!-- section: key-points -->
## Key points

- Sub-issues divide, dependencies order, types and labels classify.
- An issue closes as completed, not planned or duplicate.
- A draft can't be merged. A review ends with comment, approve or request changes.
- Merge commit keeps everything, squash makes one commit, rebase gives a linear history.
- `Closes #42` works only when the pull request is merged into the default branch.
- Templates live on the default branch; issue forms can make a field mandatory.
