A company wants to decide which accounts exist, who uses Copilot, who sees the code and how it reaches the main branch. This chapter matches each of these needs to the right control.

<!-- section: managed-users | objectives: 6.1.5 -->
## Enterprise Managed Users

With **Enterprise Managed Users** (EMU), the accounts belong to the company. Its identity provider, such as Microsoft Entra ID or Okta, creates them, supplies the username, name and email address, and authenticates people. EMU is a feature of GitHub Enterprise Cloud.

| Need | Personal accounts in an organization | Enterprise Managed Users |
| --- | --- | --- |
| Who creates and controls the account | The person | The company, through its identity provider |
| An employee leaves | Remove them from the organization; the account remains theirs | The identity provider withdraws the account's access |
| Password and 2FA | Managed on GitHub | Managed by the identity provider |
| Contribute to open source | Yes | **No**, not with this account |

A managed account can view public repositories, but it can't:

- create public repositories, gists or other public content;
- star, watch or fork a repository outside the enterprise, or open an issue or a pull request there;
- follow or be invited by people outside the enterprise;
- subscribe to an individual Copilot plan;
- change its own name or email address on GitHub.

> **Exam trap.** Single sign-on alone isn't EMU. An organization can require SSO while people keep their own personal accounts. The clue for EMU is that the company must **own and control the accounts**. If developers must also contribute to public projects, they need a separate personal account.

<!-- section: copilot-policies | objectives: 6.1.6 -->
## Deciding who uses Copilot, and how

With Copilot Business or Copilot Enterprise, two decisions are separate:

| Decision | Tool | Example |
| --- | --- | --- |
| **Who** has Copilot | Seats, granted to all members, or to selected people and teams | Only the "Mobile" team |
| **What** they can do with it | **Policies**, per feature and per model | Block a feature, or a model that costs more |

Policies work from the top down. An enterprise owner enables a feature, disables it, or **lets organizations decide**. An organization owner chooses only when the enterprise has left the choice open. The repositories in which Copilot can work in the cloud can also be selected.

| Situation | Result |
| --- | --- |
| The enterprise disables a feature | No organization can enable it for its members |
| A person has seats from two organizations of the same enterprise, with different settings | The **least restrictive** setting usually applies |
| A person has no seat from the organization | Most of its Copilot policies don't apply to them |

> **Exam tip.** "Developers don't see a model that a colleague in another organization uses" points to a model policy, not to a broken installation. The plan and the editor also influence the list of models.

<!-- section: repository-visibility | objectives: 6.1.7 -->
## Public, private or internal

| Visibility | Who can see the repository | Available to |
| --- | --- | --- |
| **Public** | Everyone on the internet | All accounts except managed users |
| **Private** | The owner, the people and teams given access, and organization members according to base permissions | All accounts |
| **Internal** | All members of the **enterprise**, read-only by default | Organizations of an **enterprise account** on GitHub Enterprise |

Internal is the usual choice for sharing code between the departments of a company. Outside collaborators don't see internal repositories unless they are added to them.

Changing the visibility requires the Admin role, unless the organization reserves it for owners. Think before you confirm:

| Change | Consequences |
| --- | --- |
| Private to public | Everyone sees the code, its **whole history** and the Actions logs, and can fork it. Existing private forks stay private, but are disconnected |
| Public to private | Existing **public forks stay public**, in a separate network. Some features may stop, depending on the plan |

In both directions, the repository loses its stars and watchers.

> **Exam trap.** Making a repository private doesn't take back what was public: forks and clones remain. If a secret was published, revoke it. In the same way, deleting a password in the latest commit doesn't make a repository safe to publish, because the history still contains it.

<!-- section: branch-protection | objectives: 6.1.8 -->
## Protecting important branches

A **branch protection rule** targets a branch or a name pattern, such as `release*`. As soon as it exists, it blocks **force pushes** and **deletion** of the branch. The other requirements are options:

| Need | Setting |
| --- | --- |
| Nobody changes `main` without a second opinion | Require a pull request and approvals |
| The owners of a file must agree | Require review from code owners |
| Tests must pass before the merge | Require status checks |
| No comment is forgotten | Require conversation resolution |
| Authors must be proven | Require signed commits |
| The rule must bind administrators too | Do not allow bypassing the settings |

By default, people with the Admin role on the repository can bypass a branch protection rule.

**Rulesets** pursue the same goal with more flexibility:

| | Branch protection rule | Ruleset |
| --- | --- | --- |
| Targets | Branches | Branches, tags or pushes |
| Several on one branch | Only one applies | All apply together; the strictest version of each rule wins |
| Switch off without deleting | No | Yes, with its status |
| Who can read it | Administrators | Anyone who can read the repository |
| Several repositories at once | No | Yes, at organization level on paid plans |

Both can exist side by side: their requirements add up. In private and internal repositories, a push ruleset can also refuse files by path, extension or size.

> **Exam trap.** On GitHub Free, protected branches and rulesets work only in **public** repositories. A private repository needs GitHub Pro, GitHub Team or GitHub Enterprise Cloud.

<!-- section: key-points -->
## Key points

- EMU: the identity provider creates and controls the accounts; no public content and no collaboration outside the enterprise.
- Copilot: seats decide who, policies decide which features and models; the enterprise's decision comes before the organization's.
- Internal means visible to the whole enterprise, and needs an enterprise account.
- Any change of visibility erases stars and watchers. Public to private: public forks remain. Private to public: the history and the Actions logs are exposed too.
- A branch protection rule blocks force pushes and deletion from the start; reviews and status checks are options.
- Rulesets add up, can target tags, can be disabled, and can be read by anyone with read access.
