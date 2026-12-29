This chapter covers the ground you stand on when you use GitHub: which account and plan fit a need, the workflow that GitHub recommends, the Markdown you write everywhere, and when to use Desktop or Mobile rather than the website.

<!-- section: account-types | objectives: 1.2.1 -->
## Types of accounts

| Account | What it is | Choose it for |
| --- | --- | --- |
| **Personal** | Your identity on GitHub: you sign in with it, and every action is attributed to it. It can own repositories | One person, their own projects and their contributions |
| **Organization** | A shared account that owns repositories. Its members have roles and can be grouped into **teams** | A company, a team or an open source project |
| **Enterprise** | An account above several organizations, to manage their policies and billing centrally | A company with several organizations |

Nobody signs in **to an organization**: each person signs in with their own account, then acts in the organizations they belong to. One personal account can belong to several organizations, and is usually enough for both work and personal projects.

A **managed user account** is a particular case: an enterprise on GitHub Enterprise Cloud creates it and controls it. It can't create public content or contribute outside the enterprise.

> **Exam trap.** A new employee who already has a personal account doesn't need another one to join an ordinary organization: invite the existing account. Only Enterprise Managed Users requires an account created by the company.

<!-- section: plans | objectives: 1.2.2 -->
## Plans

| Plan | For | What it adds |
| --- | --- | --- |
| **GitHub Free** (personal) | Individuals | Unlimited public and private repositories, unlimited collaborators; **limited features in private repositories** |
| **GitHub Pro** | Individuals | In private repositories: protected branches, required reviewers, code owners, wikis, GitHub Pages, all insights graphs. Support by email |
| **GitHub Free** (organization) | Small teams, open source | Same limits as Free, plus teams to manage access |
| **GitHub Team** | Organizations | The private repository features of Pro for an organization, team reviewers, support by email |
| **GitHub Enterprise** | Companies | SAML single sign-on, internal repositories, more control over security and compliance |

GitHub Enterprise exists in two forms:

| | GitHub Enterprise Cloud | GitHub Enterprise Server |
| --- | --- | --- |
| Hosted by | GitHub | The company, on its own infrastructure |
| Choose it for | An enterprise account without servers to maintain, Enterprise Managed Users, a 99.9 % monthly uptime commitment | A requirement to host the platform yourself |

> **Exam trap.** The limits of GitHub Free concern **private** repositories. A public repository has the full feature set, protected branches included. "Protect `main` in a private repository" therefore needs at least Pro (individual) or Team (organization).

<!-- section: github-flow | objectives: 1.2.3 -->
## GitHub flow

**GitHub flow** is a light workflow based on branches. It suits code, documentation or policies alike.

| Step | What you do | Why |
| --- | --- | --- |
| 1. Create a branch | Give it a short, descriptive name | Work without affecting the default branch |
| 2. Make changes | Commit and push, one complete change per commit | Save the work and make it visible |
| 3. Create a pull request | Describe the change, link the issue | Ask for feedback; open it as a draft if it isn't finished |
| 4. Address review comments | Push more commits to the same branch | The pull request updates by itself |
| 5. Merge the pull request | Once approved and free of conflicts | The change reaches the default branch |
| 6. Delete the branch | Click the button on the merged pull request | Show that the work is finished, avoid using an old branch |

Deleting the branch loses nothing: the commits and the pull request remain, and the branch can be restored.

> **Exam trap.** After a review, you don't open a second pull request. You push new commits to the same branch.

<!-- section: markdown | objectives: 1.2.4 -->
## Markdown basics

Markdown is the light formatting language used in issues, pull requests, discussions, wikis and `.md` files.

| To write | Type |
| --- | --- |
| A heading | `# Title`, `## Subtitle`, up to six `#` |
| Bold, italic, strikethrough | `**bold**`, `*italic*`, `~~removed~~` |
| A bulleted list | `- item` |
| A numbered list | `1. item` |
| A link | `[text](https://example.com)` |
| An image | `![alternative text](image.png)` |
| A quote | `> quoted text` |
| Code inside a sentence | One backtick on each side |
| A block of code | Three backticks on the line before and the line after |

A table uses vertical bars, and a row of hyphens under the headings:

```text
| Browser | Tested |
| ------- | ------ |
| Firefox | Yes    |
```

After the opening backticks of a code block, the name of the language turns on syntax highlighting. To link to another file of the repository, prefer a **relative** link such as `docs/CONTRIBUTING.md`: it follows the branch and works in a clone.

> **Exam trap.** An image is a link with an exclamation mark in front. Without the `!`, readers see only a clickable text.

<!-- section: github-markdown | objectives: 1.2.5 -->
## What GitHub adds to Markdown

| Addition | Type | Effect |
| --- | --- | --- |
| **Task list** | `- [ ] to do`, `- [x] done` | Checkboxes; an issue shows its progress |
| **Mention** | `@username`, `@organization/team` | Notifies the person or the whole team |
| **Reference** | `#42`, `owner/repository#42` | Link to an issue or a pull request |
| **Alert** | `> [!NOTE]`, then the text on the next quoted line | Colored box: `NOTE`, `TIP`, `IMPORTANT`, `WARNING` or `CAUTION` |
| **Suggested change** | A suggestion block in a review comment on a line | The author applies the proposed text in one click, as a commit |
| **Emoji** | `:tada:` | Displays the emoji |

- A mention notifies a person only if they can read the repository; in an organization's repository, they must also be a member.
- References such as `#42` become links in conversations, **not** in files of the repository or in wikis.
- A task that refers to another issue is checked automatically when that issue is closed.

> **Exam trap.** Task lists still exist. The older "tasklist blocks" have been retired: to divide an issue into tracked pieces, use **sub-issues**.

<!-- section: github-desktop | objectives: 1.2.6 -->
## When to use GitHub Desktop

**GitHub Desktop** is a free, open source application for Windows and macOS. It gives Git a visual interface.

| Need | Best tool |
| --- | --- |
| Correct one file quickly, install nothing | GitHub website |
| Work on local files, see the changes, clone, commit and push without learning commands | **GitHub Desktop** |
| Use every Git command, write scripts | Command line, with GitHub CLI for pull requests and issues |
| Edit several files in the browser, without a terminal | github.dev |

Desktop also makes less common operations easy, such as committing only some lines of a file or adding a co-author. It doesn't replace an editor: you change the files in the editor of your choice.

> **Exam trap.** GitHub Desktop isn't offered for Linux in GitHub's list of supported systems. On Linux, choose the command line or an editor with Git support.

<!-- section: github-mobile | objectives: 1.2.7 -->
## When GitHub Mobile is enough

**GitHub Mobile** is the application for Android and iOS. It is made for short, important actions away from a computer:

- sort and clear notifications, and receive push notifications when you are mentioned;
- read, comment and review issues and pull requests, and edit files in a pull request;
- browse and search repositories, and ask Copilot questions;
- approve a sign-in, as a method of two-factor authentication or to verify an unknown device.

It isn't the tool for working on a local copy or running a project: for that, use a computer or a codespace.

> **Exam tip.** "On the train, a manager must approve a pull request" points to Mobile. "A designer wants to commit local files without the command line" points to Desktop.

<!-- section: key-points -->
## Key points

- Personal account: one person. Organization: shared ownership with teams. Enterprise: several organizations under the same policies and billing.
- You sign in with a personal account, never to an organization.
- GitHub Free limits private repositories, not public ones. Enterprise Cloud is hosted by GitHub, Enterprise Server by the company.
- GitHub flow: branch, commits, pull request, review, merge, delete the branch.
- `@` notifies, `#` refers to an issue or pull request, `- [ ]` creates a task.
- Desktop: visual Git on Windows and macOS. Mobile: triage, reviews, notifications, sign-in approval.
