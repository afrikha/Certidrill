Not everything is a task or a change. This chapter covers open conversations with GitHub Discussions, the notifications that tell you about activity, and three ways to share information: gists, wikis and GitHub Pages.

<!-- section: discussions | objectives: 3.1.3 -->
## Discussions or issues

**GitHub Discussions** is the forum of a repository or an organization. It must be turned on first, in the settings.

| Choose | When |
| --- | --- |
| **Issue** | There is something to do: a bug, a task, a precise request. It is tracked and closed |
| **Discussion** | You want to ask, announce, collect ideas or opinions, without a task at the end |
| **Pull request** | You propose a precise change to files |

Every discussion belongs to a **category**, and each category has a format:

| Format | What is special |
| --- | --- |
| **Open-ended discussion** | Free conversation, for example ideas or "show and tell" |
| **Question and answer** | One comment can be marked as **the answer** |
| **Announcement** | Only people with the maintain or admin role can start one; everyone can comment |
| **Poll** | People vote for one of the options |

- The author of the question, or someone with at least the triage role, can mark the answer.
- Readers can **upvote** a discussion or a comment to bring it forward.
- Maintainers can **pin** an important discussion, lock it, close it or move it to another category.
- An issue that turns into a conversation can be **converted to a discussion**. In the other direction, an issue can be created once an idea is mature.
- **Organization** discussions cover several repositories; they are held in a source repository.

> **Exam trap.** Marking a comment as the answer works only in a question-and-answer category. In "General", no answer can be marked.

<!-- section: why-notified | objectives: 3.1.7 -->
## Why a notification arrives

You receive notifications about what you are **subscribed** to. The subscription can be automatic:

| Reason | Example |
| --- | --- |
| You participate | You opened the issue, commented on it, or closed it |
| You are mentioned | `@you` or `@organization/your-team` |
| You are assigned | An issue or a pull request is given to you |
| Your review is requested | From you or from your team |
| You watch the repository | You chose it, or you created the repository in your personal account |
| You subscribed by hand | **Subscribe** button of a conversation |

In the inbox, a label gives the reason. Start with it when you want to reduce the noise: if the reason is that you watch the repository, change the watch setting, not the conversation.

<!-- section: tuning-notifications | objectives: 3.1.7 -->
## Tuning notifications

The **Watch** menu of a repository sets how much you receive:

| Setting | You are notified of |
| --- | --- |
| **Participating and mentions** | Only the conversations that concern you |
| **All activity** | Everything that happens in the repository |
| **Custom** | The events you choose (issues, pull requests, releases, security alerts, discussions), plus what concerns you |
| **Ignore** | Nothing, not even when you are mentioned |

Notifications can reach you **on GitHub**, by **email** and through **GitHub Mobile**. The notification settings choose the channel for the repositories you watch and for the conversations you take part in. You can answer an email: the reply becomes a comment.

In the inbox, each notification can be handled in several ways:

| Action | Effect |
| --- | --- |
| **Done** | Leaves the inbox; can be found with `is:done` |
| **Save** | Kept without a time limit; the others are kept for three months |
| **Unsubscribe** | No more news of this conversation, until you or your team are mentioned or asked for a review |

Filters show a part of the inbox: `reason:mention`, `reason:review-requested`, `repo:owner/name`, `is:unread`. You can save up to 15 filters of your own.

> **Exam trap.** To hear only about new versions of a tool, don't watch all its activity: choose **Custom**, then **Releases**. A star sends nothing at all.

<!-- section: gists-wikis-pages | objectives: 3.1.8 -->
## Gist, wiki or GitHub Pages

| | Gist | Wiki | GitHub Pages |
| --- | --- | --- | --- |
| For | An extract of code or a note, outside any project | The long documentation of a project | A website: portfolio, documentation, project page |
| Where | In your personal account | In a tab of the repository | At a web address, `OWNER.github.io` or your own domain |
| Content | One or a few files, with their history | Pages in Markdown | Static files: HTML, CSS, JavaScript |
| Who can edit | Its author | By default, people with write access to the repository | Whoever can change the source files |

And who can see it?

| Tool | Visibility |
| --- | --- |
| **Public gist** | Everyone; it can be found by search |
| **Secret gist** | Not listed or searchable, but **anyone with the address** can read it |
| **Wiki** | Same as the repository: public with a public one, restricted with a private one |
| **GitHub Pages** | **Public on the internet**, even if the repository is private. Only an organization on GitHub Enterprise Cloud can restrict access to a site |

- A gist is a small Git repository: it can be cloned and forked. A secret gist can become public, but a public gist can't become secret.
- With GitHub Free, wikis and Pages are available only in **public** repositories.
- A Pages site is published from a branch (its root or its `/docs` folder) or by a GitHub Actions workflow. It runs no program on the server and isn't meant for online shops. A published site can't exceed 1 GB.
- An account has one site of its own, in a repository named `OWNER.github.io`, and each repository can have a project site.

> **Exam trap.** "Share a file that must stay confidential" never means secret gist: use a private repository. Nor does it mean GitHub Pages in a private repository, since the site itself is public by default.

> **Exam tip.** README for the first minute, wiki for the details, GitHub Pages for a real website that search engines can find.

<!-- section: key-points -->
## Key points

- Issue: work to track. Discussion: open conversation. Answers can be marked only in question-and-answer categories.
- Only maintainers and administrators start announcements; everyone can comment on them.
- You are notified because you participate, are mentioned, assigned or asked for a review, or because you watch.
- Custom watching limits the events; Ignore silences even mentions.
- Secret gist: unlisted, not private. Wiki: same visibility as the repository. GitHub Pages: public website by default.
