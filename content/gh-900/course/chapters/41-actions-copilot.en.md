GitHub Actions automates work when something happens in a repository. GitHub Copilot assists people while they code, and can now carry out whole tasks. The exam asks you to name their parts, recognize what they can do and choose the right Copilot plan.

<!-- section: actions-parts | objectives: 4.1.1 -->
## The parts of GitHub Actions

| Part | Role |
| --- | --- |
| **Workflow** | The automated process, described in a YAML file in `.github/workflows` |
| **Event** | What starts it: a push, a pull request, a new issue, a schedule, a manual start |
| **Job** | A group of steps that run on the same runner |
| **Step** | One command, or one action, inside a job |
| **Action** | A reusable building block, your own or from GitHub Marketplace |
| **Runner** | The machine that runs a job |

They fit together like this: an **event** starts a **workflow**, which contains one or more **jobs**; each job runs on a **runner** and executes its **steps** in order; a step runs a command or calls an **action**.

```yaml
name: Tests
on: pull_request
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - run: npm test
```

Here the event is `pull_request`, the only job is `test`, the runner uses Ubuntu, the first step calls an action and the second runs a command.

- By default, jobs run **in parallel**; a job can be made to wait for another. Steps run one after the other.
- **GitHub-hosted** runners (Linux, Windows, macOS) are maintained by GitHub. **Self-hosted** runners are your own machines: choose them for special hardware or access to an internal network, and maintain them yourself.
- Standard GitHub-hosted runners are free for public repositories. For private ones, each plan includes a monthly allowance.

> **Exam trap.** An action isn't a workflow. The workflow is the whole process; an action is a component used by one of its steps.

<!-- section: actions-uses | objectives: 4.1.2 -->
## What GitHub Actions can automate

The best-known use is **CI/CD**: continuous integration builds and tests each change; continuous delivery or deployment prepares or publishes the new version. But any event can start a workflow:

| Need | Typical event |
| --- | --- |
| Test each pull request | Pull request opened or updated |
| Deploy the site after each merge | Push to the default branch |
| Publish a package with each version | Release published |
| Add a label to new issues | Issue opened |
| Produce a report every Monday | Schedule |
| Start an operation when someone decides to | Manual start |

The result of a workflow appears in the pull request as **checks**. It can be made mandatory by the protection of the branch.

> **Exam tip.** "Automatically, each time that..." points to GitHub Actions. If the question is only about moving the items of a project when they are closed, the built-in workflows of Projects are enough.

<!-- section: copilot-assistance | objectives: 4.1.3 -->
## Copilot while you code

**GitHub Copilot** is an AI assistant available in editors, on GitHub, in GitHub Mobile and in the terminal.

| Help | What it does | Good for |
| --- | --- | --- |
| **Inline suggestions** | Proposes the rest of the code as you type, or from a comment; also predicts your next edit | Repetitive code, completing a function |
| **Chat** | Answers in natural language, explains, proposes code and tests | Understanding code, fixing an error, comparing solutions |
| **Code review** | Comments on a pull request and proposes corrections | A first opinion before a colleague's |
| **Pull request summary** | Describes the changes for reviewers | Saving time when writing the description |

You accept, change or reject each suggestion. Copilot can be wrong, use an outdated method or introduce a security flaw. The person who accepts the code remains **responsible** for it: read it, test it, have it reviewed. A setting can also block suggestions that match public code.

> **Exam trap.** Copilot assists, it doesn't guarantee. An answer that says to merge its code without review because "it has already been checked" is wrong.

<!-- section: copilot-agents | objectives: 4.1.4 -->
## Agent mode and cloud agent

An **agent** doesn't only answer: it plans, uses tools, looks at the result and corrects itself. The exam contrasts two ways to use one:

| | Agent mode in the editor | Copilot cloud agent |
| --- | --- | --- |
| Where it works | In your editor, on your files | In a separate environment in the cloud |
| Your part | You follow, redirect, and approve commands by default | You hand over the task and do something else |
| How to start | Choose **Agent** in the chat of the editor | Assign an issue to Copilot (in public preview in December 2026), or ask it on GitHub, in Mobile or in the editor |
| Result | Changes in your files, to check and commit | A branch and a **pull request** to review |
| Suits | A task you want to steer closely | A well-defined task: simple bug, missing tests, documentation |

The cloud agent was called "coding agent"; it is now part of **Copilot in the cloud**. Its pull request follows the usual path: review, checks, then merge by a person who has the right to do it.

> **Exam trap.** "While the developer watches in the editor" means agent mode. "Assign the issue, then review a pull request" means cloud agent.

<!-- section: copilot-models | objectives: 4.1.5 -->
## Several AI models

Copilot offers models from several providers, because no model is the best at everything: some answer fast, others reason longer about difficult problems. The choice affects the **quality**, the **speed** and the **cost** of the answer. With **Auto**, Copilot chooses a model according to the task and to availability.

What decides the models you can use:

| Factor | Example |
| --- | --- |
| **Plan** | Copilot Free and Student use automatic selection only; paid plans let you choose |
| **Tool** | A model may exist in one editor and not in another |
| **Policy** | An organization or an enterprise can turn models on or off for its members |
| **Time** | New models arrive, older ones are withdrawn |

Chat and agents consume **GitHub AI Credits**, according to the model and the length of the exchange. These credits replaced "premium requests" in June 2026. Inline suggestions don't consume any on paid plans.

> **Exam trap.** If a developer in a company can't find a model that a colleague elsewhere uses, think of the company's **policy** before thinking of a technical fault.

<!-- section: copilot-plans | objectives: 4.1.6 -->
## Choosing a Copilot plan

| Plan | For | What to remember |
| --- | --- | --- |
| **Copilot Free** | An individual who wants to try | Limited: 2,000 completions a month, automatic model selection |
| **Copilot Student** | Verified students | Free of charge |
| **Copilot Pro** | An individual who uses it regularly | Unlimited completions, a choice of models, a monthly allowance of credits |
| **Copilot Pro+**, **Copilot Max** | Individuals with heavy use | More credits and access to the most advanced models |
| **Copilot Business** | Organizations and enterprises | Seats assigned to members, central policies, files excluded from Copilot |
| **Copilot Enterprise** | Enterprises on **GitHub Enterprise Cloud** | Everything in Business, a larger pool of credits, priority access to models |

- With an individual plan, the person pays and decides. With Business or Enterprise, the company pays, assigns **seats** and sets the **policies**.
- An organization on GitHub Free or GitHub Team can buy Copilot Business, not Copilot Enterprise.
- Copilot isn't available for GitHub Enterprise Server.

> **Exam trap.** Excluding confidential files from Copilot and imposing rules on all members require Business or Enterprise. No individual plan does this, not even the most expensive.

> **Exam tip.** The Copilot plan and the GitHub plan are two different things: GitHub Team doesn't include Copilot Business.

<!-- section: key-points -->
## Key points

- Event, workflow, jobs, steps: each job runs on a runner, each step runs a command or an action.
- Jobs run in parallel by default, steps in order. Workflows are in `.github/workflows`.
- Actions automates tests and deployment, but also issues, labels, schedules and manual operations.
- Copilot suggests, a person checks and remains responsible.
- Agent mode: in the editor, with you. Cloud agent: in the background, up to a pull request.
- The available models depend on the plan, the tool and the company's policy.
- Business for central management, Enterprise for companies on GitHub Enterprise Cloud.
