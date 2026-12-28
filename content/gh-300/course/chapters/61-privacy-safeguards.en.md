This chapter covers the settings that limit what Copilot reads and what it may suggest, and the method to find out why it stays silent or why a rule seems ignored. Most questions turn on three details: who sets the rule, whom it affects, and which tools respect it.

<!-- section: exclusion-scope | objectives: 6.1.1 -->
## Content exclusion: effect, levels and scope

Content exclusion makes Copilot ignore chosen files. It requires **Copilot Business or Copilot Enterprise**; individual plans don't have it. For an excluded file:

- no inline suggestion appears in it;
- its content doesn't feed suggestions in other files, nor chat answers;
- Copilot code review doesn't review it.

| Level | Who configures it | What it can target | Who is affected |
| --- | --- | --- | --- |
| Repository | Repository administrator | Files of that repository, which an organization with Copilot must own | Every Copilot user who works in the repository |
| Organization | Organization owner | Any repository, on GitHub or elsewhere, and files outside Git | Users who hold a seat **from that organization** |
| Enterprise | Enterprise owner | Same as the organization | All Copilot users of the enterprise |

A repository shows the rules it inherits, but its administrator can't edit them there. Repository rules don't exist for a personal repository, even if its owner has a seat from an organization.

| Requirement | Answer |
| --- | --- |
| Hide one folder from everyone who works in one repository | Repository exclusion |
| Hide every `.env` file for all the seats of one organization | Organization exclusion, under `"*"` |
| Same rule for the users of all the organizations | Enterprise exclusion |
| Files of a repository hosted on another platform | Organization or enterprise exclusion, with the repository address |
| Prevent a person from opening the file | Repository permissions, not Copilot |

**Which tools respect it?** Inline suggestions: Visual Studio, Visual Studio Code, JetBrains IDEs, Vim/Neovim, Xcode and Eclipse. Chat and agents: Visual Studio, Visual Studio Code, JetBrains IDEs, GitHub Copilot CLI, the GitHub Copilot app, Copilot in the cloud and Copilot code review. In **Xcode and Eclipse**, chat and agents aren't covered.

> **Exam trap.** An organization exclusion follows the **seat**, not the repository. A contractor whose seat comes from another organization isn't affected by it. To cover everyone in the repository, use a repository exclusion.

> **Exam trap.** Content exclusion isn't a security boundary. An agent may still reach the content indirectly through a command, and a third-party MCP server may ignore the rule. Protect a secret with permissions and a secret store.

<!-- section: exclusion-paths | objectives: 6.1.1 -->
## Writing exclusion paths

In a repository: **Settings > Copilot > Content exclusion**, one path per line.

```yaml
# One file, from the root of the repository
- "/config/production.yml"
# This file name, anywhere in the repository
- "credentials.json"
# This extension, anywhere
- "*.pem"
# Everything in and below the folder
- "/infra/**"
```

In an organization or an enterprise, paths are grouped under a repository reference. `"*"` means everywhere, inside or outside a Git repository.

```yaml
"*":
  - "**/.env"

payments-api:
  - "/src/keys/**"

https://gitlab.com/example-group/legacy-billing.git:
  - "/docs/*"
```

| Pattern | Matches |
| --- | --- |
| `/scripts/*` | Files directly in `/scripts` |
| `/scripts/**` | Files in `/scripts` and all its subfolders |
| `**/security/**` | Everything in or below any folder named `security` |
| `{server,session}*` | Names that start with `server` or `session` |

Patterns use the fnmatch notation and **ignore case**. The reference matches a repository whether it was cloned over HTTPS or SSH.

Each change is recorded in the organization's audit log as `copilot.content_exclusion_changed`, with the author and the resulting paths. Organization and enterprise owners can also manage rules with the REST API; the organization endpoints are in public preview, and writing through them deletes the comments in the rules.

<!-- section: personal-settings | objectives: 6.1.2 -->
## Settings in the editor and in the GitHub account

Two places, two purposes: the **editor** decides how Copilot behaves on this machine; the **GitHub account** (profile picture > **Copilot settings**) decides rules that follow you wherever you use Copilot.

| Setting | Where | Points to know |
| --- | --- | --- |
| Turn suggestions on or off, for all or for one language | Editor | VS Code: `github.copilot.enable`. JetBrains IDEs: Tools > GitHub Copilot > Completions, then restart. Visual Studio: the Copilot status icon |
| Next edit suggestions | Editor | VS Code: `github.copilot.nextEditSuggestions.enabled` |
| Suggestions matching public code | GitHub account | Allow or Block |
| Copilot access to Bing (web search in Copilot Chat) | GitHub account | **Disabled by default** |
| Allow GitHub to use my data for AI model training | GitHub account | Individual plans only |
| Repositories open to Copilot cloud agent | GitHub account | None, all or selected, for the repositories you own |

```json
{
  "github.copilot.enable": {
    "*": true,
    "plaintext": false,
    "yaml": false
  }
}
```

This example keeps inline suggestions everywhere except in plain text and YAML files. It's a personal preference on one machine, not an exclusion rule for the team.

**Model training.** Since 24 April 2026, GitHub may use the interactions of Copilot Free, Pro, Pro+ and Max users (prompts, answers, code snippets and their context) to train models, **unless the user opts out**: set the option to **Disabled**. The opt-out applies from then on, not to the past. Students and teachers with free access aren't affected. The data of Copilot Business and Copilot Enterprise customers isn't used for training, and the option doesn't appear for these users.

**When the seat comes from an organization**, its policies decide. The user can't change the public code setting: it's inherited. Web search depends on the policy "Copilot can search the web".

> **Exam trap.** A developer doesn't find the training option in the settings. It isn't a fault: the account probably uses a Copilot Business or Enterprise seat, whose data isn't used for training.

<!-- section: output-responsibility | objectives: 6.1.3 -->
## Ownership of the output and what remains to check

GitHub's terms of service, which govern individual plans, say that GitHub claims no ownership of what you enter or of what Copilot generates. They add the other half: **you** answer for how you use the output. It's provided as is, may contain errors or flaws, and may resemble existing code under a license. Business and Enterprise customers have their own contract, so a company reads its own terms and asks its legal team, not Copilot.

"GitHub doesn't own it" doesn't mean "nobody else has rights to it". Before you use a generated block:

| Check | How |
| --- | --- |
| Does it match public code? | Public code filter, code references |
| Is the license of the match compatible with the project? | Read the license in the source repository; ask the legal team if there is a doubt |
| Are the new dependencies real, maintained and under an accepted license? | Look at the package and its license, not only at its name |
| Is it correct and safe? | Tests, scanning, human review |

Two license cases to recognize: a copyleft license such as AGPL-3.0 in a project under a permissive license may impose obligations that the project doesn't accept; and a repository with **no license** isn't free to reuse, because the default copyright rules apply.

> **Exam trap.** The person or the team that merges the code is accountable for it. Neither GitHub, nor the model provider, nor the fact that a filter was on, transfers that responsibility.

<!-- section: public-code | objectives: 6.2.1 -->
## Suggestions that match public code

The setting **Suggestions matching public code** has two values:

| Value | Effect | Choose it when |
| --- | --- | --- |
| Block | Copilot compares the suggestion and about 150 characters around it with public code on GitHub. A match or near match isn't shown | The company wants to reduce the license risk |
| Allow | The suggestion is shown, and **code references** give the matching repositories and their license, if found | The team wants to see and judge the source |

An individual sets it in the account, whatever the plan. For a seat from an organization, the organization or the enterprise decides. If a user has seats from several organizations with different choices, the **most restrictive** one applies: a single Block is enough.

Limits of the comparison:

- The index holds public repositories on GitHub.com only: no private repository, no code hosted elsewhere.
- It's refreshed periodically, so recent code may be missing.
- For inline suggestions, a reference is recorded only when you **accept the suggestion unchanged**.

Where to find the references:

| Tool | Location |
| --- | --- |
| VS Code, inline suggestions | Output window, "GitHub Copilot Log (Code References)" |
| Visual Studio, inline suggestions | Output window, "GitHub Copilot" |
| JetBrains IDEs, inline suggestions | `idea.log`, entries `[Public Code References]` |
| Copilot Chat in these IDEs | "View matches", under the answer |
| Copilot Chat on GitHub | "Public code references", under the code |
| Copilot cloud agent | Session logs |

A license shown as `unknown` or `NOASSERTION` means that none was identified. It's a reason to check, not a permission.

> **Exam trap.** Block isn't respected everywhere. Copilot cloud agent and GitHub Copilot CLI may produce matching code even with Block; the cloud agent then shows the matches in its session logs. Review those outputs accordingly.

<!-- section: missing-suggestions | objectives: 6.2.2 -->
## Diagnosing missing or poor suggestions

First ask: **who** is affected, and **where**? One file points to an exclusion or a language setting; one machine to the extension, the sign-in or the network; everyone to a policy, a firewall or an incident.

| Symptom | Likely cause | Action |
| --- | --- | --- |
| Nothing works, for everybody | Incident, policy or firewall | GitHub status page, then the organization's policies and the network allowlist |
| "Could not connect to server. Extension activation failed" | No plan or seat, or no token obtained | Check the seat, then sign out and in again |
| Same message with `ETIMEDOUT` or `ECONNRESET` | Proxy or network | Check the proxy; an address in `https://` isn't supported |
| "Unable to verify the first certificate" | Corporate proxy that inspects the traffic | Install the company certificate in the system's trust store |
| Signed in to GitHub, but Copilot isn't available | Wrong account or expired session | Sign out, reload the window, sign in with the account that has the seat |
| Nothing in one language | Copilot disabled for that language | `github.copilot.enable`, or the language list of the IDE |
| Nothing in some files, icon crossed by a diagonal line | Content exclusion | Hover over the icon to see which setting applies |
| A common algorithm never appears | Filter set to Block | Rephrase, or review the setting with its owner |
| Chat missing or outdated in VS Code | Old version of the editor | Update VS Code and the extension |
| A feature is missing for the members of one organization | Policy disabled | An organization owner enables it |
| Rate limit message | Too many requests | Wait for the reset or try another model |

To test the network:

```bash
# Inline suggestions: expect HTTP 200
curl --verbose https://copilot-proxy.githubusercontent.com/_ping
# Copilot Chat
curl --verbose https://api.githubcopilot.com/_ping
# Same test through the proxy
curl --verbose -x http://proxy.example.com:3128 -i -L https://copilot-proxy.githubusercontent.com/_ping
```

In VS Code, the command **Developer: Chat Diagnostics** has a *Reachability* section, and the Output window shows the Copilot log. JetBrains IDEs offer **Tools > GitHub Copilot > Log Diagnostics**. In Vim/Neovim, run `:Copilot status`.

If suggestions appear but are **poor**, the cause is rarely the network. Open the relevant files and close the others, give clear names and a comment that states the intent, reference the right files in chat, start a new conversation for a new subject, or try another model. A language with little public code gives weaker results.

> **Exam trap.** Ignoring certificate errors (clearing **Proxy Strict SSL**) may make Copilot work, but it weakens security. The right answer is to install the company certificate.

<!-- section: exclusion-problems | objectives: 6.2.3 -->
## Diagnosing an exclusion that does not apply

Check in this order:

| Question | If the answer is no |
| --- | --- |
| **Plan**: Business or Enterprise? | Exclusion isn't available |
| **Scope**: does the user's seat come from the organization that wrote the rule? | Use a repository or an enterprise rule |
| **Delay**: has the editor reloaded the rules? | An open IDE can take up to **30 minutes** |
| **Tool**: does this feature support exclusion? | Chat and agents in Xcode and Eclipse don't |
| **Path**: does the pattern really match? | `/*` instead of `/**`, wrong root, wrong repository reference |
| **File**: is it an ordinary local file? | Symbolic links and repositories on remote file systems aren't covered |

To apply a change at once: in VS Code, run **Developer: Reload Window**; in JetBrains IDEs and Visual Studio, close and reopen the application. Vim/Neovim reads the rules each time a file is opened.

To test a rule:

1. In a file that **isn't** excluded, make an edit that normally triggers a suggestion. If nothing appears, the problem isn't the exclusion.
2. Make the same edit in the excluded file: no suggestion should appear.
3. In chat, close the other files, attach the excluded file and ask `explain this file`. Copilot shouldn't use it, nor list it among its references.

Sometimes the rule works and Copilot still seems to know something. The IDE may pass on indirect information: the type of a symbol, the definition shown on hover, the build configuration. The same content may also exist in another file that isn't excluded.

If the rule worked yesterday, look for a recent change in the audit log.

> **Exam tip.** When only some users of a repository see excluded content, think of the seat. When everyone sees it a few minutes after the change, think of the delay. When it happens in a single tool, think of its support.

<!-- section: key-points -->
## Key points

- Content exclusion requires Business or Enterprise. Repository rules affect everyone who works there; organization rules follow the seat; enterprise rules cover all its Copilot users.
- `/dir/*` is one level, `/dir/**` is the whole tree, and case is ignored.
- Exclusion guides Copilot; it doesn't replace permissions. Symbolic links and remote file systems aren't covered.
- Individual users can opt out of model training; Business and Enterprise data isn't used for it.
- Web search in Copilot Chat is off by default in personal settings.
- GitHub claims no ownership of the output, but you answer for its use, its licenses and its quality.
- Block hides matches with public code; Allow shows them with code references. The most restrictive organization wins, and the cloud agent and the CLI may not respect Block.
- An exclusion can take 30 minutes to reach an open IDE: reload before you conclude.
