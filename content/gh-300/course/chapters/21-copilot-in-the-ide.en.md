The editor is where most people meet Copilot. This chapter covers access and setup, the switches that turn suggestions off for everything or for one language, the ways to obtain and accept a suggestion, the choice between inline suggestions, chat, agent mode and the command line, and what changes when files are excluded.

<!-- section: access-and-setup | objectives: 2.1.1 -->
## Getting access, installing and signing in

Three conditions must be met before the first suggestion appears: an account with **access to Copilot**, a **supported editor** with the Copilot integration, and a **sign-in** with that same account.

| Who | How access is obtained |
| --- | --- |
| Individual developer | Copilot Free, with monthly limits, or a paid individual plan |
| Verified student, eligible teacher or maintainer of a popular open source project | A free plan or free access, after verification |
| Member of an organization | An administrator assigns a **seat** of Copilot Business or Copilot Enterprise. Membership alone gives nothing |

Copilot Free is only for people who have no access through an organization or an enterprise. A member without a seat can request one in the Copilot settings on GitHub when the organization allows it, or ask an administrator.

| Editor | Installation |
| --- | --- |
| VS Code | Nothing to download by hand: the first setup installs the required extensions. Sign in from the title bar, the Accounts menu or the Copilot icon in the status bar |
| Visual Studio | Built in since Visual Studio 2022 version 17.10; an extension for 17.8 and 17.9. Add the GitHub account to Visual Studio |
| JetBrains IDEs | Install the GitHub Copilot plugin from the Marketplace, restart, then **Tools > GitHub Copilot > Login to GitHub** and enter the device code in the browser |
| Vim and Neovim | Install the `github/copilot.vim` plugin (Node.js required), then `:Copilot setup` and `:Copilot enable` |
| Xcode, Eclipse | Install the GitHub Copilot extension, then sign in |

Not every editor has every feature. Vim and Neovim offer code completion, without chat or agent mode. VS Code, Visual Studio, JetBrains IDEs, Eclipse and Xcode offer completion, chat and agent mode.

> **Exam trap.** A developer with two GitHub accounts, one personal and one with the company's seat, sees no suggestions or the wrong policies when the editor is signed in to the wrong account. Check the account before you reinstall anything.

If VS Code opens a folder in Restricted Mode, trust the workspace: this mode blocks the Copilot setup and prevents agents from running tools or editing files.

<!-- section: enable-disable | objectives: 2.1.1 -->
## Switching Copilot on or off

You can stop inline suggestions globally or for one language without uninstalling anything:

| Editor | Everything | One language |
| --- | --- | --- |
| VS Code | Copilot menu in the status bar, or `"*": false` in `github.copilot.enable` | Same menu, for the language of the active file, or an entry in `github.copilot.enable` |
| JetBrains | Status icon, then **Disable Completions** | Status icon, or the list of languages in **Settings > Tools > GitHub Copilot > Completions** |
| Visual Studio | Copilot status icon, global option | Copilot status icon, option for the current language |

In VS Code, the setting takes a value for each language identifier. The `*` entry is the default, and a language entry overrides it:

```json
{
  "github.copilot.enable": {
    "*": true,
    "markdown": false,
    "yaml": false
  }
}
```

With this configuration, Copilot suggests code everywhere except in Markdown and YAML files. To allow a single language, set `*` to `false` and that language to `true`. JetBrains IDEs follow the same logic: Copilot is active for all languages after installation, and in the `languageAllowList` of `github-copilot.xml`, a specific language overrides the wildcard. Restart the IDE after a change.

Other switches:

- **Snooze**, in the Copilot menu of VS Code, pauses suggestions for a few minutes. It suits a demonstration or a moment of concentration.
- `chat.disableAIFeatures` in VS Code hides chat and inline suggestions and disables the extension.
- If a device is lost, revoke the authorization in the GitHub settings, under **Applications**. An open VS Code session can continue for up to 30 minutes.

> **Exam trap.** Turning Copilot off for a language is a comfort setting on one machine. It doesn't prevent chat from reading the file, and it doesn't affect colleagues. To keep Copilot away from content, an administrator configures content exclusion.

<!-- section: inline-suggestions | objectives: 2.1.2 -->
## Working with inline suggestions

Inline suggestions take two forms:

| | Ghost text | Next edit suggestions |
| --- | --- | --- |
| Question answered | How does this line or block continue? | After my change, what should change next, and where? |
| Location | At the cursor, in dimmed text | At the cursor or elsewhere in the file |
| Typical case | Write a function from its name or from a comment | Update the uses of a renamed variable or of a new parameter |
| Sign in the editor | Dimmed text | An arrow in the gutter that points to the change |

To obtain a suggestion, start typing: a function signature, a class name, or a comment that describes the result. You can also trigger one explicitly with the command **Trigger Inline Suggestion**.

```text
// Return the invoices that are more than 30 days late,
// sorted by amount, largest first. An empty list if there are none.
function lateInvoices(invoices, today) {
```

A comment that states the rule, the order and the empty case leaves less to guess than `// get invoices`. Open related files, use precise names and include the imports you intend to use, because Copilot looks at the code around the cursor and at open files.

Then decide what to do with the suggestion:

| Need | Action |
| --- | --- |
| Accept everything | `Tab` |
| Accept the beginning only | **Accept Word**, or the command that accepts the next line |
| Compare alternatives | Next and previous controls on the suggestion |
| See several proposals together | Open the additional suggestions in a separate tab or pane |
| Refuse | `Esc`, or keep typing |
| Follow a next edit suggestion | `Tab` to go to the change, review it, then `Tab` again to accept |

> **Exam trap.** With next edit suggestions, the first `Tab` only moves the cursor to the proposed edit. The second one accepts it. Read the change between the two.

In VS Code, next edit suggestions depend on the setting `github.copilot.nextEditSuggestions.enabled`. In Visual Studio, enable them in the Copilot options. For VS Code with Copilot Business or Enterprise, the documentation also requires the **Editor preview features** policy. In JetBrains IDEs, Eclipse and Xcode, next edit suggestions are still a preview.

Nothing is written to the file until you accept. After that, the code is yours to test, format and commit.

<!-- section: entry-points | objectives: 2.1.3 -->
## Choosing the entry point

The same model can be reached in several ways. Choose according to who holds the pen and how far the task extends:

| Entry point | Who writes | Best for |
| --- | --- | --- |
| Inline suggestion | You; Copilot completes | Finishing a line or a function, repetitive code, code from a comment |
| Inline chat | Copilot, in the selected code | A focused change described in words, without leaving the file |
| Chat, Ask | You, with explanations and examples | Understanding code, comparing approaches, a larger block to refine by dialogue |
| Chat, Plan | Nobody yet | A large or ambiguous task: agree on the steps before any edit |
| Agent mode | Copilot, in several files | A task with several steps: find the files, edit, run commands, correct errors |
| Copilot CLI | Copilot, from the terminal | Git and shell work, terminal-first development, scripts and pipelines |

Four questions lead to the answer:

1. Is the need a **question** or a **change**? For a question, choose Ask: it answers without setting out to edit the project.
2. Does the change stay **at the cursor**? Use an inline suggestion. In **one selection**? Use inline chat.
3. Does it involve **several files, commands or tests**? Use agent mode, preceded by Plan when the scope is unclear.
4. Does the work start **in a terminal**, or must it run **without a person**? Use Copilot CLI.

Agent mode chooses the files, applies the edits and proposes terminal commands. By default you approve commands before they run, although your settings or your administrator can allow some of them automatically. If **Agent** is missing from the list of modes, the organization may have disabled it.

| Situation | Entry point |
| --- | --- |
| Write the tenth mapping function similar to the previous nine | Inline suggestion |
| "What does this regular expression reject?" | Chat, Ask |
| Convert the selected loop to a stream | Inline chat |
| Replace a logging library in 14 files and make the tests pass | Agent mode |
| Summarize the commits of the week in a nightly job | Copilot CLI |

> **Exam trap.** Agent mode isn't "better chat". For a question or a one-line change, it costs more, takes longer and touches more than you asked. The exam rewards the lightest tool that does the job.

<!-- section: exclusions-in-editor | objectives: 2.1.4 -->
## What happens when files are excluded

**Content exclusion** makes Copilot ignore the files that match given paths. It exists for Copilot Business and Copilot Enterprise only, and it's configured on GitHub by a repository administrator, an organization owner or an enterprise owner, not in the editor. Chapter 61 explains the syntax. In the editor, predict these effects:

| Question about an excluded file | Answer |
| --- | --- |
| Do inline suggestions appear in the file? | No |
| Does its content inform suggestions in other files? | No |
| Can chat use it to answer? | No. The file isn't listed in the references of the answer |
| Can agent mode read it with Copilot's tools? | No, and identifiable paths in commands are checked too |
| Can you still open, edit and commit it? | Yes. Exclusion affects Copilot, not Git or the editor |
| How do you recognize it? | The Copilot icon has a diagonal line, and its tooltip names the setting that applies (in Visual Studio, the same line can also mean that Copilot is disabled) |

A quick test: open a file that isn't excluded and check that suggestions appear. Then make the same edit in the excluded file: none should appear. This order proves that Copilot works and that the exclusion is the cause.

Support depends on the tool. VS Code, Visual Studio and JetBrains IDEs apply exclusions to inline suggestions, chat and agents. Vim and Neovim have only inline suggestions, which are covered. In **Xcode and Eclipse**, inline suggestions are covered but **chat and agents aren't**.

Know the limits as well:

- A change can take **up to 30 minutes** to reach an IDE that is already open. Reload the VS Code window, or restart JetBrains IDEs and Visual Studio, to apply it at once. Vim and Neovim fetch the rules each time a file is opened.
- The IDE can pass on **indirect information**, such as the type of a symbol or the text shown on hover, even if the file is excluded.
- **Symbolic links** and repositories on **remote file systems** aren't covered.
- An agent might reach a file indirectly, and a third-party MCP server isn't guaranteed to respect the rules.

> **Exam trap.** Content exclusion is a guardrail, not a security boundary. To protect a secret, remove it from the repository, rotate it, store it in a secret manager and use file permissions. Excluding `.env` alone is an incomplete answer.

Worked example. An organization excludes `/config/**` in a repository. Developer A, who has a seat, opens `config/db.yaml` and gets no suggestion: this is expected. Developer A then writes `src/db.js`, and Copilot invents the name of a key because it can't use the YAML file: also expected. Give the names of the keys, without their values, in a comment or in the prompt.

<!-- section: key-points -->
## Key points

- Access, supported editor and the right account: check these three before anything else.
- `github.copilot.enable` switches languages on and off; a specific language overrides `*`.
- Ghost text completes at the cursor; next edit suggestions propose another change, reached with a first `Tab` and accepted with a second.
- Question: Ask. Unclear scope: Plan. Several files and commands: agent mode. Terminal or automation: Copilot CLI.
- An excluded file gets no suggestions and isn't used as context, but remains a normal file for you and for Git.
- Exclusions need Copilot Business or Enterprise, take up to 30 minutes in an open IDE, and aren't a security boundary.
