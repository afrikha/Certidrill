GitHub lets you work on code without installing anything on your computer. The exam asks what happens to a codespace between its creation and its deletion, what a dev container fixes for everyone, and when the lighter github.dev editor is enough.

<!-- section: codespace-basics | objectives: 4.1.7 -->
## What a codespace is

A **codespace** is a development environment that runs in the cloud. GitHub starts a Linux virtual machine, runs a container on it and clones your repository inside. You get an editor, a terminal and enough compute to build, run and debug the project.

- **Where it starts from**: a branch or a commit of a repository, or a template when no repository exists yet. On the website: **Code**, then the **Codespaces** tab.
- **How you connect**: a browser, Visual Studio Code on your computer, or GitHub CLI.
- **How big it is**: you choose a machine type, from 2 to 32 cores.
- **How many**: several per repository, even several per branch. GitHub limits how many you can own and how many can run at once.

Whatever your own operating system, the environment inside the codespace is Linux. An internet connection is required.

<!-- section: codespace-lifecycle | objectives: 4.1.7 -->
## From creation to deletion

| Event | What happens to the codespace | What happens to your work |
| --- | --- | --- |
| You close the browser tab | It **keeps running** until it times out | Kept |
| No activity for 30 minutes (default) | It stops by itself | Saved changes are kept |
| It reaches 12 hours of running time | It stops, even if you are using it | Kept; restart to continue |
| You stop it | Running processes end | Saved changes are kept |
| You rebuild the container | The environment is built again from its configuration | Kept inside `/workspaces`, lost elsewhere |
| It stays stopped for 30 days (default) | It is **deleted automatically** | Lost if not pushed |
| You delete it | It disappears | Lost if not pushed |

You can change two defaults in your personal settings: the idle timeout, from 5 to 240 minutes, and the retention period, from 0 to 30 days. An organization can impose shorter values for the codespaces of its repositories that it pays for. Opening a codespace again resets the retention period. The **Keep codespace** option exempts one codespace from automatic deletion, unless an organization's retention policy applies to it.

> **Exam trap.** Automatic deletion does not wait for you to push. Saving a file protects it when the codespace stops, not when it is deleted: only commits pushed to GitHub survive.

<!-- section: codespace-cost | objectives: 4.1.7 -->
## What a codespace costs

Two meters run separately:

| Meter | Runs while the codespace is | How to stop it |
| --- | --- | --- |
| **Compute** | Active, even if nobody is typing | Stop the codespace |
| **Storage** | In existence, active or stopped | Delete the codespace |

Personal accounts receive a monthly allowance: 120 core hours and 15 GB-month of storage with GitHub Free, 180 and 20 with GitHub Pro. A core hour takes the machine into account: 120 core hours last 60 hours on a 2-core machine, but only 30 hours on a 4-core machine.

Once the allowance is used up, an account without a payment method can no longer create or resume a codespace, but it can still export its changes to a branch. Plans for organizations include no free allowance. An organization on GitHub Team or GitHub Enterprise can choose to pay for its members; otherwise the person who creates the codespace pays. The creation screen says who will be billed.

> **Exam tip.** "Reduce the compute bill tonight, continue tomorrow" means stop. "Pay nothing more for finished work" means push, then delete.

<!-- section: dev-containers | objectives: 4.1.8 -->
## Dev containers: the same environment for everyone

A **dev container** is the container in which you work, described by files stored in the repository. Everyone who opens a codespace there receives the same tools and versions, so a newcomer is ready in minutes.

| File | Role |
| --- | --- |
| `.devcontainer/devcontainer.json` | The main file: image, tools to add, editor extensions, forwarded ports, commands to run after creation |
| `Dockerfile` (optional) | Builds a custom image when an existing one isn't enough |
| `.devcontainer/<name>/devcontainer.json` | An alternative configuration, offered as a choice at creation |

```json
{
  "image": "mcr.microsoft.com/devcontainers/python:0-3.11-bullseye",
  "postCreateCommand": "pip3 install --user -r requirements.txt"
}
```

Without any configuration, GitHub uses a default Linux image that already contains many common languages and tools.

A change to the configuration applies to codespaces created **afterwards**. To apply it to an existing codespace, **rebuild the container**.

<!-- section: personalize-codespaces | objectives: 4.1.8 -->
## Personal preferences: dotfiles and Settings Sync

The dev container belongs to the project. Your own tastes belong to your account, and follow you into every codespace.

| Need | Answer |
| --- | --- |
| Every contributor needs the same linter and runtime version | `devcontainer.json` in the repository |
| You want your shell aliases and command-line tools everywhere | A **dotfiles** repository, selected in your Codespaces settings |
| You want your theme, shortcuts, snippets and extensions in the editor | **Settings Sync** of Visual Studio Code |

A dotfiles repository can contain an installation script, which runs when the codespace is created. A later change to your dotfiles reaches new codespaces only. For codespaces opened in the browser, Settings Sync is off until you enable it.

> **Exam trap.** A theme in `devcontainer.json` would be imposed on the whole team. Shared requirement: dev container. Personal taste: dotfiles or Settings Sync.

<!-- section: githubdev-or-codespace | objectives: 4.1.9 -->
## Choosing between github.dev and a codespace

The **github.dev** editor opens a repository or a pull request in VS Code for the Web, entirely in your browser. Press `.` on a repository page, or replace `github.com` with `github.dev` in the address. You must be signed in.

| Criterion | github.dev | Codespace |
| --- | --- | --- |
| Cost | Free | Allowance, then billed |
| Start | Immediate | Up to a few minutes, while a machine is prepared |
| Terminal, build, run, debug | **No** | **Yes** |
| Extensions | Only those that can run in a browser | Most of them |
| Uncommitted work | In the browser's local storage | On the virtual machine |

| Task | Choose |
| --- | --- |
| Correct several documentation files and commit | github.dev |
| Read a pull request with a real editor | github.dev |
| Run the tests before you commit | Codespace |
| Start the web application and look at it | Codespace |

> **Exam trap.** Both show the same kind of editor, so the interface isn't a clue. Look for a verb such as run, build, test, install or debug: github.dev has no compute behind it.

<!-- section: key-points -->
## Key points

- A codespace is a container on a cloud virtual machine, reached from a browser, Visual Studio Code or GitHub CLI.
- Closing the tab doesn't stop it. Defaults: stopped after 30 idle minutes, deleted after 30 days stopped; 12 hours of running time at most.
- Stopping ends compute charges; only deletion ends storage charges. Push before you delete.
- `devcontainer.json` standardizes the project; dotfiles and Settings Sync carry your own preferences.
- Rebuild the container to apply a new configuration to an existing codespace.
- github.dev: instant, free, editing and committing only. Codespace: terminal, build, run and debug.
