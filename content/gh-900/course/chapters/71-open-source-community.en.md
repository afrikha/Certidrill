GitHub hosts a large part of the world's open source projects. The exam checks that you know why people and companies take part, which GitHub features help them, and which kind of copy (fork, template or clone) suits a need.

<!-- section: open-source-sponsors | objectives: 7.1.1 -->
## What open source brings, and who pays for it

Software is open source when its **license** lets everyone use, study, change and share it. Public visibility alone isn't enough: without a license, people can read the code but have no general right to reuse it.

| For | Benefit |
| --- | --- |
| Users | They can inspect the code, adapt it and avoid starting from zero |
| Contributors | They learn, build a public record of their work and meet other developers |
| Companies | They share the cost of common components, receive fixes from outside and make themselves known to developers |

Contributing isn't only coding: documentation, tests, translation, design, answering questions and reproducing bugs all help.

**GitHub Sponsors** lets a person or an organization give money to the people and organizations behind a project, once or every month, by choosing a **tier** set by the recipient. GitHub takes no fee on sponsorships from personal accounts. Anyone can sponsor, but receiving money requires a profile accepted by GitHub Sponsors in a supported region.

The **Sponsor** button of a repository comes from a `FUNDING.yml` file in the `.github` folder; it can also point to other funding platforms.

> **Exam trap.** Sponsoring isn't buying: it gives no ownership, no support contract and no write access. A tier may offer a reward, but the recipient decides.

<!-- section: github-support-open-source | objectives: 7.1.2 -->
## How GitHub helps open source projects

| Help | What it gives |
| --- | --- |
| Free features for public repositories | Unlimited collaborators and the full feature set, including protected branches, GitHub Pages and standard Actions runners |
| **Community profile** (Insights, then Community Standards) | A checklist: README, code of conduct, license, contributing guide, issue templates, security policy |
| `good first issue` label | Marks a task for a newcomer; helps GitHub show it to people who look for one |
| `help wanted` label | Says that the maintainers would welcome help |
| **Explore**, **Topics** and **Trending** | Ways to discover projects, some based on your own activity |
| **Discussions** | A place for questions and ideas that aren't tasks |

> **Exam tip.** "How do we make newcomers feel welcome?" The usual answers are a CONTRIBUTING file, a code of conduct and issues labelled `good first issue`. The community profile shows which files are missing.

<!-- section: following | objectives: 7.1.3 -->
## Following, watching and starring

| Action | Applies to | Effect |
| --- | --- | --- |
| **Follow** | A person or an organization | Their public activity appears on your dashboard |
| **Watch** | A repository | You receive **notifications** about its activity, all of it or only the types you choose |
| **Star** | A repository or a topic | It is saved in your list, and its maintainers see your appreciation |

Following people whose work interests you helps you discover projects: GitHub may recommend what they star. It gives you no access to their private repositories.

> **Exam trap.** To be told about new releases of a library, neither a star nor a follow is right: **watch** the repository and choose releases as a custom event.

<!-- section: marketplace | objectives: 7.1.4 -->
## GitHub Marketplace

**GitHub Marketplace** is the catalog of tools that extend GitHub. It contains two main kinds:

| | Action | App |
| --- | --- | --- |
| What it is | A reusable step for a GitHub Actions **workflow** | An integration **installed** on an account, an organization or chosen repositories |
| How you use it | You refer to it in a workflow file with `uses` | You install it and accept its permissions |
| Runs | On a runner, when the workflow runs | On its publisher's servers, when something happens on GitHub |
| Price | Free to use; the runner may be billed | Free or paid plans |
| Example of need | Install a language version before the tests | Connect an external project tracker to all repositories |

Anyone can publish an action from a public repository, and GitHub doesn't review it first. A verified badge confirms the identity of the publisher; it doesn't guarantee the quality of the code. Read the permissions that an app requests, and the source of an action, before you adopt them.

<!-- section: innersource | objectives: 7.1.5 -->
## InnerSource

**InnerSource** applies open source habits **inside a company**: other teams can find a project, read it, open an issue and propose a pull request, while the code stays invisible to the outside.

| Practice | GitHub feature |
| --- | --- |
| Make code visible to all employees | **Internal** visibility, at least Read as a base permission |
| Make projects easy to find | README files, topics, an organization profile |
| Explain how to take part | CONTRIBUTING file, named maintainers, code owners |
| Share building blocks | Template repositories, shared actions and workflows, internal packages |
| Exchange between teams | Issues, discussions, pull requests |

The benefits: less duplicated work, knowledge shared between teams, and improvements made by the people who need them. Sensitive projects can remain private.

> **Exam trap.** InnerSource doesn't publish anything. "Share with every department, but never outside" means InnerSource with internal repositories; "accept contributions from the whole world" means open source.

<!-- section: fork-template-clone | objectives: 7.1.6 -->
## Fork, template or clone

| | Fork | Template | Clone |
| --- | --- | --- | --- |
| Creates | A repository on GitHub, linked to the original (**upstream**) | An independent repository on GitHub | A copy on your computer |
| History | Kept | **Starts again** with one commit | Kept |
| Send changes to the original | Yes, by pull request | No | Yes, by push if you have write access |
| Choose it to | Contribute without write access, or experiment | Start new projects with the same structure | Work locally |

A contribution to someone else's project often uses two of them: fork, clone your fork, create a branch, commit, push, then open a pull request to the upstream repository. **Sync** your fork regularly, because it doesn't follow the original by itself.

The fork of a public repository is public, and you can't change its visibility on its own. If a public repository is deleted, its forks survive; the forks of a deleted private repository are deleted too.

> **Exam trap.** If you have write access, you don't need a fork: create a branch in the repository.

<!-- section: discoverability | objectives: 7.1.6 -->
## Making a repository easy to find

- Choose a clear name and write a short **description**.
- Add **topics**, up to 20: language, subject, purpose. People can search and browse by topic. Topic names are public, even on a private repository.
- Write a README that says what the project does and how to start.
- Add an image for the **social preview**, shown when someone shares the link.

<!-- section: key-points -->
## Key points

- Open source requires a license, not just public visibility. GitHub Sponsors funds people and organizations, once or monthly.
- Public repositories get the full feature set for free; the community profile lists the missing files.
- Follow a person or an organization, watch a repository to be notified, star it to save it.
- Marketplace: an action is a step in a workflow; an app is installed and acts by itself.
- InnerSource: open source methods with internal repositories, inside the company.
- Fork to contribute, template to start afresh, clone to work locally. Topics and a good README make a repository easy to find.
