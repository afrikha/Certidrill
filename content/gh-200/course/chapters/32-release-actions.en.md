Once an action works, three decisions remain: where it lives, how others find it, and which version they run. The last one matters most for security, because a tag that moves changes the code of every workflow that uses it.

<!-- section: where-it-lives | objectives: 3.3.1 -->
## Where an action lives

| Location | Who can use it | Referenced as | Choose it when |
| --- | --- | --- | --- |
| Folder of the same repository, by convention `.github/actions/<name>` | The workflows of that repository | `./.github/actions/build` after a checkout | The action makes sense for one code base and changes with it |
| Private repository | That repository; others only if its **Access** setting allows them | `org/actions-deploy@v2` | Internal logic shared by private repositories |
| Internal repository (enterprise accounts) | Internal and private repositories of the organization or the enterprise, according to the **Access** setting | `org/actions-deploy@v2` | Internal logic shared across organizations |
| Public repository | Everyone, without any Marketplace listing | `org/setup-tool@v2` | Open source action, or callers in public repositories |
| Public repository plus Marketplace | Same access, easier to discover | `org/setup-tool@v2` | You want a wide audience |

A dedicated repository is the recommended home of an action that others use. It has its own tags and releases, a smaller code base and its own issues. An action in a subfolder of another repository also works, with `org/repo/path/to/action@ref`, but its versions are then those of the whole repository.

A tag applies to the whole repository, so several actions in one repository share their versions. If two actions have different release rhythms, give them two repositories.

> **Exam trap.** GitHub Marketplace isn't an access control. A public action can be used without being listed, and a private action can't be listed. "Share it with the company without making it public" always means a private or internal repository and its Access setting.

For an action that others may run on another GitHub platform, such as GitHub Enterprise Server or GHE.com, don't write `https://api.github.com` in the code: read `GITHUB_API_URL` and `GITHUB_GRAPHQL_URL`, or use `@actions/github`, which does it for you.

When you rename the repository of an action, plan a migration: GitHub Actions doesn't follow a redirect from the old name, for security reasons, so workflows that still use it fail.

<!-- section: marketplace | objectives: 3.3.2 -->
## Publishing in GitHub Marketplace

GitHub doesn't review an action before it is published. It is listed at once if these conditions are met:

- The repository is **public**.
- One metadata file, `action.yml` or `action.yaml`, is at the **root** of the repository. Actions in subfolders are allowed but aren't listed automatically.
- The `name` in the metadata is unique in the Marketplace. It can't be the name of a user or organization (unless that account publishes the action), of a Marketplace category or of a GitHub feature.
- The owner of the repository has accepted the **GitHub Marketplace Developer Agreement**. In an organization, an owner must do it.
- The person who publishes uses two-factor authentication.

It is good practice to keep in the repository only what the action needs, and to write a `README.md`: purpose, inputs, outputs, secrets, environment variables and an example.

The listing is created **from a release**:

1. Open `action.yml` on GitHub and choose **Draft a release** in the banner.
2. Select **Publish this Action to the GitHub Marketplace**. The check box is disabled while the agreement isn't accepted.
3. Correct in the metadata file what the page reports as an error, for example a name already taken.
4. Choose a primary category and, if useful, a second one.
5. Type the version tag and the title, then publish the release.

`branding` in the metadata sets the icon and the color of the badge.

| Situation | Effect |
| --- | --- |
| You want to remove the action from the Marketplace | Edit **each** published release and clear the check box. The repository and its tags still work |
| You rename `action.yml` to `action.yaml` between two releases | Earlier releases disappear from the Marketplace; they remain usable from the repository |
| The repository is deleted | The listing goes too, and the name becomes free |
| The action shows a verified creator badge | GitHub has verified the creator as a partner organization. This isn't a review of the code, nor the "Verified" badge of an organization's profile |

> **Exam trap.** Pushing a tag doesn't publish anything in the Marketplace. A release with the Marketplace box selected does.

<!-- section: versioning | objectives: 3.3.3 -->
## Versioning with tags

Callers write a reference after `@`. The maintainer's job is to make each kind of reference mean something predictable:

| Reference | Who moves it | What the caller gets |
| --- | --- | --- |
| `@v2.3.1` | Nobody should | One exact release |
| `@v2` | The maintainer, at each compatible release | Fixes and new features without breaking changes |
| `@main` | Every merge | Unreleased code, possibly broken |
| `@<40-character SHA>` | Nobody can | One exact commit, no updates |

Semantic versioning tells you which number to change:

| Change | New version |
| --- | --- |
| Bug fix, same inputs and outputs | Patch: `v2.3.2` |
| New optional input with a default | Minor: `v2.4.0` |
| Input removed or renamed, output changed, default that changes the result | Major: `v3.0.0`, with a new `v3` tag |

At each compatible release, publish the full version and move the major tag to the same commit:

```bash
git tag v2.4.0
git push origin v2.4.0

git tag -f v2
git push -f origin v2
```

A workflow can automate this. A common design builds the bundled file, runs the tests, commits the result on the release commit only, then moves the tags when a release is published. The caller's reference has the last word: with `@v2.3.1`, moving `v2` changes nothing.

> **Exam trap.** A breaking change published as `v2.4.0` with `v2` moved to it breaks every caller at once, without any commit in their repositories. The correct action is a new major version, with `v2` left on the last compatible release.

<!-- section: immutable-releases | objectives: 3.3.3 -->
## Immutable releases

Tags can be moved or deleted, by the maintainer or by an attacker who has gained access. **Immutable releases**, generally available since October 2025, remove that possibility for the releases you choose to protect.

You enable them for a repository (**Settings**, section "Releases", **Enable release immutability**) or for an organization, for all or selected repositories. From then on, for each **new** release:

- its Git tag is locked to one commit; it can't be moved, nor deleted while the release exists;
- its assets can't be changed, added or deleted;
- a release attestation is generated, which records the tag, the commit SHA and the assets, so that a consumer can verify them;
- even if the release is deleted, or the repository is deleted and created again under the same name, the tag name can't be reused.

The title and the notes remain editable. Releases published before the setting stay mutable, and turning the setting off doesn't unlock the releases already published. Because assets are locked at publication, create a **draft**, attach the files, then publish.

How do you keep a moving `v2`? Only tags that are tied to a GitHub release are locked:

| Tag | Create it as | Result |
| --- | --- | --- |
| `v2.4.0` | A GitHub release | Locked for good |
| `v2`, `v2.4` | A plain Git tag, **without** a release | Can still be moved with `git tag -f` and a forced push |

> **Exam trap.** If you create a GitHub release named `v2` in a repository with immutable releases, that tag is locked and callers of `@v2` never receive the next fix. An automation that force-pushes the tags of releases also fails.

<!-- section: resolution-runners | objectives: 3.1.2 -->
## How a version reaches the runner

At the start of a job, in the "Set up job" step, the runner resolves every `uses:` reference and downloads the actions before the first step runs. Three mechanisms can sit behind the reference:

| Mechanism | What is resolved | Can the code change under the same reference? |
| --- | --- | --- |
| Branch or ordinary tag | The commit that the reference points to **now** | Yes |
| Tag of an immutable release | The commit locked at publication | No |
| Full commit SHA | That commit | No |

An immutable release protects you when you reference the **full version tag**. It doesn't when you reference `v2`, which is an ordinary tag.

GitHub also announced, in February 2025, **immutable actions**: versions stored as packages that the runner downloads instead of an archive of the repository, with a fallback to the ordinary resolution when no such package exists. The change doesn't require a new syntax in workflows. Its practical consequence is on the network of runners.

| Traffic | Domain to allow (HTTPS, port 443) |
| --- | --- |
| Essential operations | `github.com`, `api.github.com`, `*.actions.githubusercontent.com` |
| Archives of actions | `codeload.github.com` |
| Packages of immutable actions | `pkg.actions.githubusercontent.com`, already covered by `*.actions.githubusercontent.com` |
| Images of Docker actions in GitHub Packages | `ghcr.io`, `pkg-containers.githubusercontent.com` |

> **Exam trap.** A self-hosted runner behind a strict firewall takes the job, then fails in "Set up job" while it downloads an action. The runner is connected and the workflow is correct: a download domain is missing from the allow list.

<!-- section: pinning-choice | objectives: 3.1.2, 3.3.3 -->
## What this means for pinning

Pinning to a full SHA is still the strictest choice for a third-party action, because it doesn't depend on what the maintainer enabled. Use the full 40 characters: an abbreviated SHA isn't accepted. Check that the commit belongs to the repository of the action and not to a fork.

The full SHA is the strictest way to write one reference. For a whole repository, GitHub now recommends a **lockfile** of the workflow dependencies: it records the exact commit of every action, including the actions called by other actions. It is more recent than the exam outline.

```yaml
steps:
  - uses: actions/checkout@v6
  - uses: my-org/deploy-action@v2.4.0
  - uses: other-org/scan-action@a824008085750b8e136effc585c3cd6082bd575f # v1.0.1
```

| Requirement | Reference to recommend |
| --- | --- |
| Third-party action, highest assurance | Full SHA, with the version in a comment and Dependabot version updates to propose new pins |
| Action whose releases are immutable | Full version tag; a SHA is still acceptable |
| Internal action, you want fixes without editing callers | Major tag, moved by your own team |
| Policy "Require actions to be pinned to a full-length commit SHA" | Full SHA for every action, including those of your organization and of GitHub |

What a pin doesn't do: it doesn't review the code, it doesn't bring security fixes, and it doesn't pin the actions that a composite action itself calls with a tag. The maintainer should therefore pin them inside the composite action too.

> **Exam tip.** Decide with two questions. Must the code be impossible to change? Then a SHA or an immutable version. Must fixes arrive without a commit in the callers? Then a moving major tag. No reference gives both.

<!-- section: key-points -->
## Key points

- One code base: a folder of the repository. Company: a private or internal repository with an Access setting. World: a public repository, listed or not.
- Marketplace: public repository, one metadata file at the root, unique name, agreement accepted, published from a release, no review by GitHub.
- Release `vX.Y.Z`, move `vX`, and create a new major version for any breaking change.
- Immutable releases lock the tag and the assets of new releases only; keep `v2` as a tag without a release.
- Runners need `*.actions.githubusercontent.com` and `codeload.github.com` to obtain actions.
- A full SHA can't move, but brings no fixes: combine it with Dependabot.
