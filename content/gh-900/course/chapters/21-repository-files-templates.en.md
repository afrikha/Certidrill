A repository is easier to use when visitors find the files they expect, and easier to maintain when its branches stay tidy. This chapter gives the role of each key file, then explains how to create a repository, from nothing or from a template, and how to manage its branches.

<!-- section: readme-license-contributing | objectives: 2.1.1 -->
## README, LICENSE and CONTRIBUTING

| File | Role | Effect on visitors |
| --- | --- | --- |
| **README** | Says what the project does, why it is useful, how to start and where to get help | Displayed on the main page of the repository |
| **LICENSE** | Says what others may do with the content | License shown on the repository page when GitHub recognizes it; repositories can be searched by license |
| **CONTRIBUTING** | Explains how to propose a change or open a good issue | Link offered when someone opens an issue or a pull request, and a tab next to the README |

Where to put them:

- README and CONTRIBUTING: in `.github`, at the root or in `docs`. If there are several, GitHub shows the first one found in **that order**.
- LICENSE: at the root, usually as `LICENSE`, `LICENSE.txt` or `LICENSE.md`.

A README should stay short: longer documentation belongs in a wiki or on a website. A public repository that has the same name as your username is a special case: its README appears on **your profile**.

> **Exam trap.** A public repository without a license isn't open source. Everyone can read it and fork it on GitHub, but by default the author keeps all rights: others may not reuse, change or distribute the code.

An owner can store **default** files, such as CONTRIBUTING, SECURITY or issue templates, in a public repository named `.github`. They apply to every repository of the account that lacks its own version. A license can't be shared this way: each repository needs its own.

<!-- section: codeowners-security | objectives: 2.1.2 -->
## CODEOWNERS and SECURITY.md

**CODEOWNERS** links files to the people or teams responsible for them. When a pull request changes one of these files, GitHub **requests their review automatically**.

```text
*        @my-org/maintainers
*.css    @my-org/design
/docs/   @writer-one @writer-two
```

What decides the answer:

| Point | Rule |
| --- | --- |
| Location | `.github`, root or `docs` |
| Branch | The file is read on the **base branch** of the pull request |
| Several lines match a file | The **last** matching line wins |
| Rights of the owners | They need **write** access; otherwise they aren't requested |
| Draft pull request | No request until it is marked as ready for review |
| Several owners on a line | All are requested; the approval of one is enough when a code owner review is required |

> **Exam trap.** CODEOWNERS alone doesn't block a merge. To make the approval mandatory, a branch protection rule or a ruleset must require a review from code owners.

**SECURITY.md** is the security policy: which versions are supported and how to report a vulnerability. Its aim is to have a flaw reported in the way you choose, and not in a public issue that everyone can read before the fix. You can create it from the **Security and quality** tab of the repository.

<!-- section: create-repository | objectives: 2.1.3 -->
## Creating a repository

| Setting | What to know |
| --- | --- |
| **Owner** | Your personal account, or an organization where you have the right to create repositories |
| **Name** | 100 characters at most; letters, digits, `.`, `-` and `_` |
| **Visibility** | Public (everyone) or private (chosen people). Internal exists only for organizations of an enterprise account |
| **README** | Lets you describe the project and clone it at once |
| **.gitignore** | List of files that Git must ignore; models exist for many languages |
| **License** | Can also be added later, as a file |

> **Exam trap.** To upload a project that already exists on your computer, create an **empty** repository: no README, no .gitignore, no license. Otherwise the two histories differ and the first push fails or causes a conflict.

<!-- section: templates | objectives: 2.1.3 -->
## Starting from a template

A **template repository** is an ordinary repository on which someone selected **Template repository** in the settings. Anyone who can access it can then choose **Use this template** and obtain a new repository with the same folders and files.

By default only the default branch is copied; an option includes all branches.

| | Repository from a template | Fork |
| --- | --- | --- |
| History | Starts again with a single commit | Keeps the whole history |
| Link with the original | None: no pull request back to it | Pull requests to the original are possible |
| Purpose | Start a new project quickly | Contribute to an existing project |

> **Exam tip.** "Each new project must start with the same structure" means template. "Propose a fix to a project where I have no write access" means fork. Files stored with Git LFS can't be part of a template.

<!-- section: branches | objectives: 2.1.4 -->
## Keeping branches tidy

The **default branch** is the one visitors see first, and the base proposed for new pull requests. It is usually `main`, and an administrator of the repository can choose another one.

| Action | What happens |
| --- | --- |
| **Rename** a branch | Web addresses are redirected; open pull requests that target it follow. People with a local copy must update it. A pull request whose **own** branch is renamed is closed |
| **Delete** after a merge | The **Delete branch** button of the pull request, or the setting **Automatically delete head branches** |
| **Restore** | Open the closed or merged pull request, then **Restore branch** |
| Find **stale** branches | The branches page lists those without a commit for three months |

- Someone with write access can rename or delete most branches. Renaming the default branch or a protected one takes an administrator.
- You can't delete the default branch before choosing another one.
- Prefer short, descriptive names: `add-code-of-conduct` says more than `test2`.

> **Exam trap.** Deleting a merged branch doesn't lose the work: the change is in the branch that received it, and the pull request keeps its commits and comments.

<!-- section: key-points -->
## Key points

- README presents, LICENSE authorizes, CONTRIBUTING explains how to take part, CODEOWNERS routes reviews, SECURITY.md says how to report a flaw.
- Without a license, a public project can be read but not freely reused.
- Code owners need write access; the last matching line wins; drafts don't trigger a request.
- A template gives a new history; a fork keeps the history and allows pull requests to the original.
- Delete branches after the merge, by hand or automatically; restore them from the pull request.
