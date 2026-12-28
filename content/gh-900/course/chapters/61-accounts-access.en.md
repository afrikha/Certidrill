On GitHub, security starts with the account of each person, then depends on what that account may do. This chapter covers sign-in and recovery, roles, base permissions and teams.

<!-- section: two-factor | objectives: 6.1.1 -->
## Two-factor authentication

With **two-factor authentication** (2FA), a stolen password is no longer enough: signing in also requires something that you have. GitHub requires 2FA from people who contribute code on GitHub.com, and strongly recommends it to everyone.

| Method | Position |
| --- | --- |
| **Authenticator app** (TOTP) | The recommended first method: a six-digit code that changes regularly |
| **Text message** (SMS) | Possible first method, but weaker: messages can be intercepted, may not arrive, and aren't available in every country |
| **Security key** | Added after an app or SMS; a good backup |
| **GitHub Mobile** | Added after an app or SMS; you approve the sign-in on your phone |
| **Passkey** | Added after an app or SMS when you use 2FA; replaces the password and the second factor together |

A code sent by email isn't a second factor: someone who controls your mailbox could also reset your password.

An organization can **require 2FA**. Members and billing managers without 2FA then lose access to its resources until they turn it on; **outside collaborators** without 2FA are removed. It can also accept only secure methods, which excludes SMS.

<!-- section: account-recovery | objectives: 6.1.1 -->
## Preparing recovery

When you turn on 2FA, GitHub gives you **recovery codes**. Each code works once. Save them outside your phone, ideally in a password manager. Generating a new set cancels the previous one.

| Situation | What to use |
| --- | --- |
| Phone lost, codes saved | A recovery code |
| Phone lost, passkey or security key registered | That passkey or key |
| No code left, but you know the password | Account recovery: a one-time password sent by email, plus a device already verified, an SSH key or a personal access token. The request can take several business days |
| No recovery method at all | The account is lost |

> **Exam trap.** GitHub Support can't restore access to an account protected by 2FA when all its methods are lost. Register at least two methods **and** keep the recovery codes.

<!-- section: passkeys | objectives: 6.1.2 -->
## Passkeys

A **passkey** is a pair of cryptographic keys. The private key stays with an authenticator that you control: a phone, a computer, a password manager or a hardware key. You unlock it with a fingerprint, your face or a PIN, and the secret is never sent to GitHub.

| | Password + 2FA | Security key | Passkey |
| --- | --- | --- | --- |
| Replaces the password | No | No, second factor only | **Yes** |
| Satisfies 2FA | Yes | Yes, with the password | **Yes, in one step** |
| Resists a fake sign-in page | Not with SMS or app codes | Yes | Yes, it is tied to the real domain |

A **synced** passkey follows you on the devices of the same provider, and survives the loss of one device. A **device-bound** passkey stays on one authenticator, for example a hardware key: register a second one elsewhere.

> **Exam trap.** A passkey isn't an additional step after the password. It satisfies the password **and** 2FA. It works in the browser; it doesn't replace the SSH keys or tokens that Git uses.

<!-- section: repository-roles | objectives: 6.1.3 -->
## Repository roles

In an organization, each person or team receives a role on a repository. Give the lowest one that allows the task.

| Role | Adds | Typical person |
| --- | --- | --- |
| **Read** | View, clone, open issues, comment, propose changes from a fork | Someone who reads or discusses |
| **Triage** | Apply labels, assign, close and reopen issues and pull requests, request reviews | Someone who sorts requests without writing code |
| **Write** | Push, merge pull requests, give approvals that count, manage releases | A regular developer |
| **Maintain** | Manage topics, the description, GitHub Pages and merge options | A project manager |
| **Admin** | Manage access, visibility, branch protection, deletion | The person responsible for the repository |

The documentation now also lists a Moderate role between Triage and Write, for people who moderate issues and discussions. GitHub Enterprise Cloud adds custom roles.

An **outside collaborator** isn't a member of the organization and receives a role on specific repositories only. It is the answer for a contractor who works on one repository.

A repository owned by a **personal account** is simpler: one owner, and collaborators who can read and write. There is no Triage or Read role to give; move the repository to an organization if you need them.

> **Exam trap.** "Must label and close issues, must not push" means Triage, not Write. "Must manage the repository without being able to delete it" means Maintain, not Admin.

<!-- section: organization-roles | objectives: 6.1.4 -->
## Organization roles and base permissions

| Organization role | Can |
| --- | --- |
| **Owner** | Do everything: members, settings, billing, every repository. Have at least two, but few |
| **Member** | Work according to the permissions received; by default, create repositories and teams |
| **Moderator** | Also block users, limit interactions and hide comments in public repositories |
| **Billing manager** | Manage billing and payment information only |
| **Security manager** | See security alerts, manage security settings, and read all repositories |

**Base permissions** give all **members** a minimum level on **all** the repositories of the organization: none, read, write or admin. They apply to existing and future members alike.

| Case | Result |
| --- | --- |
| Base Read, Write given to a member on one repository | Write there, Read elsewhere |
| Base Write, a team has Read on one repository | Write: the higher level wins |
| Base Read, outside collaborator | Only the repositories they were added to |
| Base none, internal repository | Members can still read it |

> **Exam trap.** You can't use a role to take away what the base permission gives. To restrict one sensitive repository, lower the base permission, then grant more access through teams.

<!-- section: organization-settings-teams | objectives: 6.1.9 -->
## Settings and teams

Owners use the organization's **Settings** to decide, among other things, who can create repositories and of which visibility, who can change a visibility or delete a repository, whether private repositories can be forked, whether members can create teams, and whether 2FA is required.

A **team** groups members. It receives a role on repositories, can be mentioned in one word, can be asked for a review and can be a code owner. Giving access to a team is easier to maintain than giving it person by person: a newcomer gets everything by joining.

Teams can be **nested**:

- A child team **inherits** the access of its parent. Give the parent only what suits everyone, and more to the children.
- A mention of the parent also notifies the children, not the other way round.
- A child has one parent; a parent can have several children.

A **visible** team can be seen and mentioned by all members. A **secret** team is visible only to its members and to the owners, and can't be nested. A **team maintainer** manages the members and settings of one team without being an owner.

> **Exam trap.** Outside collaborators can't join a team. Invite the person as a member, or add them to each repository.

<!-- section: key-points -->
## Key points

- 2FA: start with an authenticator app, add a second method, save the recovery codes. Support can't restore a lost account.
- A passkey replaces the password and the second factor in one step, and resists phishing.
- Read, Triage, Write, Maintain, Admin: choose the lowest role that allows the task.
- Base permissions apply to every member and never to outside collaborators; the higher access wins.
- Billing manager: payments only. Security manager: alerts and read access. Owner: everything, at least two people.
- Child teams inherit the access of the parent; secret teams can't be nested.
