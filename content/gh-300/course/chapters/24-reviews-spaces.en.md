Copilot helps at several points of a change: while you write it, when you describe it and when someone reviews it. The exam checks that you know what each feature reads, what it leaves out and what it never decides for you. The chapter ends with Copilot Spaces and the retired GitHub Spark.

<!-- section: request-review | objectives: 2.4.1 -->
## Requesting or automating a code review

Copilot code review reads a change, comments on possible problems and often proposes a fix that you can apply. It works in several places:

| Where | How to ask | What is reviewed |
| --- | --- | --- |
| Pull request on GitHub.com | **Reviewers > Copilot > Request** | The pull request, with the context of the repository |
| VS Code, selected code | Right-click, then **Review** | The selection |
| VS Code, Source Control view | **Copilot Code Review - Uncommitted Changes** | Changes that aren't committed yet |
| Copilot CLI | `/review` | Local changes, narrowed by a path or a prompt if you wish |

Copilot Free only includes the review of a selection in VS Code. For seats provided by an organization, the **Copilot code review** policy must be enabled for reviews on GitHub.com and in GitHub Mobile.

**Automatic reviews.** By default, nothing happens until someone requests a review. Automation can be set at three levels:

| Who | Where | Effect |
| --- | --- | --- |
| A developer on a paid plan | Personal Copilot settings | Reviews the pull requests they open |
| A repository administrator | Branch ruleset, **Automatically request Copilot code review** | Reviews the pull requests that target the chosen branches |
| An organization owner | Organization ruleset | Same, for the selected repositories |

Personal settings and rulesets are independent: a review starts if one of them asks for it, and Copilot still posts a single review. The basic trigger is a pull request opened, or a draft marked as ready **for the first time**. Two options add triggers: **Review new pushes** and **Review draft pull requests**.

> **Exam trap.** Copilot reviews a pull request **once**. After new commits, use the re-request button next to its name, or turn on **Review new pushes**. A new review can repeat comments that you already resolved.

**Members without a license.** An organization can let them use code review on GitHub.com (not in the IDE). Two settings are needed: paid usage of AI credits, and the policy that allows reviews without a license. The usage is billed to the organization.

The **review effort** goes from Lite to Balanced (the default) and Max; *Adaptive* chooses according to the change. More effort means a deeper review and more AI credits. You can't choose the model.

<!-- section: read-review | objectives: 2.4.1 -->
## Reading the result

| Question | Answer |
| --- | --- |
| What type of review does Copilot leave? | **Comment** by default: neither *Approve* nor *Request changes* |
| Does it count as a required approval? | No, by default. Administrators can allow Copilot approvals and let them count, but this is off at the start |
| Does it block the merge? | Not on its own |
| Do its comments have a priority? | Yes: high, medium or low severity |
| Does Copilot answer when I reply to its comment? | No. People see the reply; Copilot doesn't |
| How do I apply a suggestion? | Commit it, alone or in a group, or click **Fix with Copilot** to hand it to the cloud agent |

**Files left out.** Copilot doesn't review lock files and other dependency files (`package-lock.json`, `Gemfile.lock`, `go.sum`), log files, SVG images, or files in locations reserved for vendor or generated code. Some configuration files, such as `tsconfig.json`, are skipped too. Files covered by a **content exclusion** aren't reviewed either.

> **Exam trap.** "No comment on `package-lock.json`" doesn't mean that the dependencies are safe. Use Dependabot and dependency review for that. Copilot code review also has optional dependency scans, which are off by default.

**Guiding the review.** Copilot code review reads the repository's instruction files: `.github/copilot-instructions.md`, path-specific files, `AGENTS.md`, and also `REVIEW.md`. It reads them from the **head branch**, the one with your changes, so you can test a new review rule in the pull request that adds it. Chapter 25 shows how to write these files.

Copilot can miss a defect or report one that doesn't exist. It is a first pass, not the reviewer who answers for the change: keep a human review and your scanning tools.

<!-- section: coding-assistance | objectives: 2.4.2 -->
## Explaining, fixing and completing code

Daily assistance is mostly a matter of choosing the smallest tool that does the job.

| Need | Use |
| --- | --- |
| Finish the line or the function you are writing | Inline suggestion |
| Carry a change to the next related place in the file | Next edit suggestion |
| Understand unfamiliar code | Select it and use `/explain`, or Ask mode |
| Repair a selection that shows an error | `/fix`, or the Copilot action offered on the error |
| Repair a test that fails | `/fixTestFailure`, or agent mode with the instruction to run the test |
| Change a few selected lines without leaving the file | Inline chat |
| Correct a problem that spans several files | Agent mode |
| Understand a command or an error in the terminal | `@terminal`, or chat with the terminal output attached |
| Describe a commit | The generate button in the Source Control view |

Good requests share three habits:

1. **Give the evidence.** Paste the exact error and attach the file or the failing test. "It doesn't work" leaves Copilot guessing.
2. **State what must not change**: public signatures, behavior, dependencies.
3. **Ask for a check**, then run it yourself.

A weak request and a better one:

```text
Fix this.

This function throws "Cannot read properties of undefined (reading 'id')"
when the cart is empty. Return an empty array in that case. Keep the function
signature, and add a test for the empty cart.
```

> **Exam trap.** `/fix` proposes a change for the code it sees. If the cause lies in another file, the proposal can silence the symptom: ask for an explanation of the cause first, then fix.

An explanation is generated text too. For old or critical code, compare it with the tests, the documentation or a run in the debugger before you build on it.

<!-- section: pr-summary | objectives: 2.4.3 -->
## Pull request summaries

A summary describes a pull request for its reviewers: a paragraph of overview, then a list of the main changes with links to the lines. To create one, click in the description field, or in a comment, then choose the Copilot icon and **Summary**.

| Point | Rule |
| --- | --- |
| Source | The **code diffs** of the pull request |
| Existing description | **Not taken into account**: start from an empty field, then add your context |
| Large files | A file with more than 400 added and deleted lines is left out |
| New commits | The summary **isn't updated**; generate it again and read it again |
| Language | English only |
| Plans | Every plan except Copilot Free |

The summary can say *what* changed. It can't know *why* you made the change, which ticket it answers or which risk you accepted. Read it, correct it and add those points before you publish.

> **Exam trap.** A summary isn't a review. It looks for no defects and gives no opinion; Copilot code review does that. A question that says "help reviewers understand the change" points to the summary, and "find problems before a colleague reads it" points to code review.

If offensive words appear in the pull request, the summary can repeat them: one more reason to read it.

<!-- section: spaces | objectives: 2.4.4 -->
## Copilot Spaces

A **space** collects the context of a subject so that you, or your team, stop explaining it in every chat. Anyone with a Copilot plan can create one, Copilot Free included.

A space contains:

- **Instructions**: free text about the role, the focus and what to avoid.
- **Sources**: repositories, folders, files, issues, pull requests, uploaded files, images and notes.

GitHub sources stay **in sync** with the main branch: you don't upload a file again when it changes. An uploaded file or a pasted note is a copy that you maintain. The *description* of the space informs people, but doesn't influence the answers.

| Source | How Copilot uses it | Best for |
| --- | --- | --- |
| Whole repository | Searches it and retrieves what matches the question | Broad questions over a lot of content |
| Individual file | Loads the full content for every question | A short reference document that must always count |

Sharing depends on the owner:

| Owner | Can be shared with |
| --- | --- |
| Organization | Its members, as viewer, editor or admin; *No access* hides the space |
| Personal account | Named users, or anyone with the link (read-only) |

An editor changes the content and the instructions. Only an admin changes the sharing or deletes the space.

> **Exam trap.** Sharing a space doesn't open the repositories in it. In a publicly shared space, each viewer only sees the sources they already have access to.

**In the IDE**, spaces are read through the remote **GitHub MCP server**, in agent mode. The spaces toolset isn't part of the default configuration, so add it:

```json
{
  "servers": {
    "github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/",
      "headers": {
        "X-MCP-Toolsets": "default,copilot_spaces"
      }
    }
  }
}
```

Whole repositories and uploaded files aren't available there. The other sources and the instructions are.

Choose between a space and its neighbors with the need:

| Need | Answer |
| --- | --- |
| Onboard new colleagues with documents, issues and code from several places | Space owned by the organization |
| Apply coding rules automatically in one repository | Custom instructions |
| Give live access to an outside system | MCP server |

<!-- section: spark | objectives: 2.4.4 -->
## GitHub Spark, a retired tool

GitHub Spark built and hosted small web applications from a description in natural language. The exam outline still names it, but the product is gone:

- **4 August 2026**: no new users and no new apps.
- **31 August 2026**: end of access for existing users, who could export their code to a repository until then.
- Apps that were already deployed keep running, but calls to Spark's `llm()` function stopped working on 30 July 2026, when GitHub Models was retired.

GitHub now points to VS Code, Copilot CLI and the GitHub Copilot app for the same work. If a scenario set today asks for a prototype from a description, agent mode or one of these tools is the answer, not Spark.

<!-- section: key-points -->
## Key points

- Copilot code review leaves a *Comment* by default: no approval, no block, no answer to your replies.
- It reviews once, unless **Review new pushes** is on; it skips lock files, logs, SVG files and excluded content.
- Personal settings and rulesets can both start an automatic review; only one review is posted.
- Pull request summaries come from the diffs, ignore the existing description and aren't refreshed.
- Spaces group instructions and sources; GitHub sources follow the main branch, uploads don't.
- In a space, attach a file that must always count and a repository for wide searches.
- Spark is history: closed to new apps on 4 August 2026, access ended on 31 August.
