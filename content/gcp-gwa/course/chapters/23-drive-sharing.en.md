Drive sharing questions on the Associate Google Workspace Administrator exam describe an organization with a policy ("finance must never share outside the company", "partners at one domain need access", "new files should default to the department") and ask which Admin console control enforces it with the least side effects.

<!-- section: sharing-settings | objectives: 2.2.1, 2.2.3 -->
## Drive sharing settings: where and how they apply

All the legacy sharing controls live in one place: **Menu > Apps > Google Workspace > Drive and Docs > Sharing settings**. Changing them requires the **Drive & Docs** administrator privilege. Like most Workspace settings, they are set on the top-level organizational unit (OU) and can be overridden on a child OU or on a **configuration group**:

**Save** sets the top-level value, **Override** sets a child OU value, **Inherit** returns to the parent value, and **Unset** removes a group value.

> **Exam trap.** Group settings **override** OU settings. If a user is in several groups that set the same setting, the setting of the **highest-priority group** wins. A question where "the OU blocks external sharing but one user can still share" is usually explained by a group override.

Changes can take **up to 24 hours** to take effect, and during that window old and new settings may be enforced intermittently. "I changed it ten minutes ago and it doesn't work" is not a misconfiguration.

**Sharing options**

The **Sharing options** section controls sharing outside the organization for files and folders from Docs, Sheets, Slides, Sites, My Maps and shared drives:

| Choice | Effect |
| --- | --- |
| Off | Users can't share items outside the organization. External users can't receive invitations to Docs, Sheets and Slides items, links to Drive files, or Drive attachments, and they **lose access to items previously shared with them** |
| Allowlisted domains | Users can share only with users at the domains on the organization's allowlist. All allowlisted domains are included (you can't pick individual ones per OU). Users can't share with personal accounts |
| On | Users can share outside. Sub-options then restrict how |

When external sharing is on (or allowlisted), the sub-options let you:

- **Warn** users when they share a file they own with people outside the organization.
- Allow or block sharing with people who **don't have a Google Account** (visitor sharing). With an allowlist, visitor sharing is how non-Google users at trusted domains are reached.
- Allow or block users from making files visible to **anyone with the link** (link sharing and publishing to the web).
- Allow or block users in the OU from **receiving** files from outside the organization.
- Allow or block moving content between your shared drives and **external** shared drives or external users' My Drive (and the reverse).

A separate indicator, **Highlight external files**, shows an "External" badge on files owned by or shared with people outside the organization. When it is off, you can still find externally shared files in the **Drive log events**.

> **Exam trap.** Turning external sharing **Off** is retroactive in effect: external collaborators lose access to existing shared files. If the requirement is "stop new external sharing but keep current partners working", Off is the wrong answer: use an allowlist or targeted rules instead.

**Default sharing for new files**

The **General access default** setting decides how a **new** file starts, before the user changes anything: private to the owner (only the people the user adds), or accessible by link to the organization or to a **target audience** (see below). This is the answer to "by default, new documents created by the marketing OU should be visible to everyone in marketing": set the general access default for that OU to the marketing target audience.

| Requirement | Setting |
| --- | --- |
| New files must start private | General access default: private to the owner |
| New files of one department start shared with that department | General access default: the department's target audience (on the department's OU) |
| Users must not share outside at all | Sharing outside of the organization: Off |
| Share only with two partner domains | Allowlisted domains (domains added in **Account > Domains > Allowlisted domains**) |
| Partners don't have Google Accounts | Allow sharing with non-Google accounts (visitor sharing) |
| Remind users before external sharing | Warn when files owned by users are shared outside |
| Block "anyone with the link" | Uncheck link sharing / publishing in the sharing options |
| Block files arriving from outside | Disallow receiving files from users outside the organization |

**Custom sharing by OU or group**

To allow external sharing for one team only, turn external sharing **Off** at the top-level OU, then **Override** it to **On** for the team's OU or a configuration group. For folder-level control (one project folder may be shared, nothing else), the documented pattern is: create an OU with no users, turn external sharing on for that OU, create a **shared drive**, move the shared drive into that OU, and put the content to share in it.

<!-- section: trust-rules | objectives: 2.2.2, 2.2.3 -->
## When to use Drive trust rules

**Trust rules** are the finer-grained successor of the sharing options. They are available on **Frontline Plus, Enterprise Standard and Plus, Education Standard and Plus, and Enterprise Essentials Plus**; other editions use the sharing settings above.

| Need | Sharing settings | Trust rules |
| --- | --- | --- |
| Whole organization, OUs or groups as scope | Yes (include only) | Yes, with **exclusions** |
| Share only with specific external organizations, OUs, groups or users | Allowlisted domains only | Yes |
| Different rules for sharing and for receiving | Limited | Yes: trigger = sharing, receiving or both |
| Block sharing between two internal departments | No | Yes |
| Action "allow with a warning" | Global warning only | Per rule |

A trust rule has a **scope** (whose files or which recipients, with included or excluded OUs and groups), a **trigger** (sharing files, receiving files, or both), **conditions** (internal or external counterparts: users, OUs, groups, your organization, allowlisted domains, external organizations, anyone with a Google Account; one matching condition is enough) and an **action** (allow, allow with a warning, block). The warning is shown only when sharing, not when receiving.

Precedence when several rules match: **block** wins over **allow**, which wins over **allow with a warning**. A narrower allow rule can still grant extra access to a subset of users, but a matching block always wins.

Turning trust rules on:

1. The existing "Sharing outside of the organization" settings are **automatically converted** into trust rules. You can preview them (Rules page, filter Trust) before enforcing.
2. When trust rules are on, the equivalent Drive sharing settings are **deactivated**.
3. Turning trust rules off reverts to the Drive sharing settings as they were when trust rules were turned on and **permanently deletes** the trust rules you created.

Trust rules apply only to files owned by users (or shared drives) in the rule's scope. A rule that allows an external domain doesn't cover **unmanaged Google Accounts** at that domain (put them in a group and allow the group), and an external-organization condition needs a **domain-verified Google Workspace** organization (except for visitor or guest sharing).

Propagation: up to 24 hours, or up to 48 hours when the scope or conditions include OUs.

> **Exam trap.** Visitors (non-Google accounts) are blocked by default under trust rules: an allow rule must explicitly **include visitors and guest accounts**, and block rules always apply to visitors. Two-way collaboration between two teams needs rules covering both directions: Google describes a pair of rules (one for sharing, one for receiving), and for two-way sharing each rule's trigger includes **both** sharing and receiving.

> **Exam tip.** Choose trust rules when the requirement mentions excluding a subgroup, blocking between internal departments, or allowing one specific external organization for one team only, and the edition is Enterprise or Education Standard/Plus. Chapter 33 covers trust rules in depth.

<!-- section: target-audiences | objectives: 2.2.4, 2.2.1 -->
## Target audiences

A **target audience** is a group of people (a department, a team) that the admin **recommends** as a sharing destination. It sits between "the whole organization" and individual users: users can share a file with an audience by link, and sharing with an audience sends **no notification** to its members.

| Point | Detail |
| --- | --- |
| Editions (Drive, Docs and Chat) | Frontline Plus, Business Plus, Enterprise Standard and Plus, Education Standard and Plus, Enterprise Essentials and Enterprise Essentials Plus |
| Editions (Drive and Docs only) | Business Standard, Nonprofits, G Suite Business |
| Where used | Drive and the Docs editors (Docs, Sheets, Slides, Vids, Forms, Sites) and Chat spaces |
| Members | Users and groups of any type (security, dynamic, user-created, external) |
| Not possible | Mailing lists, access to services, nesting an audience in a group or another audience, setting owners |

Managing audiences is a two-step task:

1. Create the audience (name and description, both shown to users in the sharing dialog) in **Directory > Target audiences** and add groups or users.
2. In **Drive and Docs > Sharing settings**, on the parent OU, add the audience and set it as the **primary** (default) sharing option. In the "Get link" section, the primary audience then appears first; users can still pick other audiences, users or groups.

> **Exam trap.** A target audience is **not** a permission boundary. It suggests where to share and can be the default link audience, but it doesn't block sharing elsewhere. To prevent sharing, use the sharing options or trust rules.

<!-- section: shared-drives | objectives: 2.2.6 -->
## Creating and managing shared drives

Files in a **shared drive** belong to the organization, not to a person, so they stay when a member leaves. Members have one of five roles: **Manager**, **Content manager**, **Contributor**, **Commenter**, **Viewer**. Only managers can change members and shared drive settings.

Admin settings are in **Drive and Docs > Sharing settings > Shared drive creation**:

| Setting | Use |
| --- | --- |
| Prevent users in the OU from creating new shared drives | Stop creation for an OU (existing shared drives keep working) |
| Organizational unit for new shared drives | The OU in which new shared drives are created |
| Allow members with manager access to override the settings below | Unchecked = managers can't loosen the defaults |
| Allow users outside the organization to access files in shared drives | External members and external sharing of shared drive files |
| Allow people who aren't shared drive members to be added to files | File-level sharing to non-members |
| Allow content managers to share folders | Folder sharing by content managers |
| Allow viewers and commenters to download, print, and copy files | Download/print/copy for low roles |

These defaults apply to **new** shared drives only; an existing shared drive is changed individually.

The admin page **Drive and Docs > Manage shared drives** lets an admin with the Drive & Docs privilege:

- Add or remove members and change their access on **any** shared drive, without being a member. Filter for drives with **no members** or **no managers** (orphaned drives) and add a manager.
- Change the sharing settings of an existing shared drive.
- **Change organizational unit** of one or several shared drives. A shared drive in a child OU follows that OU's policies: Drive sharing settings, data protection (DLP) rules, data region policies and shared drive storage limits.

Membership limits: up to 600 members (users and groups combined), up to 100 groups, and no more than 50,000 individual members counting group members.

> **Exam trap.** In **Business Starter**, admins can't set default shared drive sharing settings: all shared drive sharing settings are set to allow. "Restrict external access for shared drives" in Business Starter is not possible.

<!-- section: ownership-transfer | objectives: 2.2.9 -->
## Transferring ownership of files and folders

Every My Drive item has exactly one owner. Ownership moves in three ways:

| Who | How | Notes |
| --- | --- | --- |
| The owner | Share dialog: make another user the owner (a **transfer request** that the recipient accepts) | Only to a user in the **same organization** |
| The admin, for all of a user's files | **Drive and Docs > Transfer ownership**: From user, To user, Transfer Files | Typical offboarding step |
| The admin, at deletion | Delete user dialog: transfer Drive data to another user | Must be done at deletion time |

What the admin transfer does:

- The files go into a new **transfer folder** in the new owner's My Drive.
- The previous owner keeps **edit access** until the account is deleted or permissions change.
- Items in the **Trash** aren't transferred: restore them first. Maps files can't be transferred.
- The new owner must be **active** (not suspended or deleted); the current owner must not be on a **litigation hold**. Google recommends **suspending** the current owner during the transfer.
- A transfer running longer than **36 hours** fails and must be started again.
- To transfer a **single file**, use the security investigation tool (where the edition includes it).
- To find orphaned files (files whose parent folder was unshared), search `is:unorganized owner:user_email_address` as the user and move them back into My Drive before the transfer.

Shared drive files have no personal owner, so they never need a transfer.

> **Exam trap.** Suspending a user doesn't transfer anything; deleting a user without transferring makes their files unrecoverable after the restore window. For a leaver whose documents must be kept, transfer ownership (or move the files to a shared drive) **before** deletion. If the license must be freed but the data kept without transfer, the Archived User license is the alternative (chapter 12).

<!-- section: key-points -->
## Key points

- Drive sharing settings: Apps > Google Workspace > Drive and Docs > Sharing settings, per OU or configuration group; groups override OUs; up to 24 hours to apply.
- External sharing Off removes existing external access; Allowlisted domains limits sharing to trusted domains; sub-options control warnings, visitor sharing, link sharing, receiving and moving content to external shared drives.
- General access default decides how new files start (private or a target audience).
- Trust rules (Enterprise / Education Standard and Plus, Frontline Plus, Enterprise Essentials Plus) replace the sharing settings, add exclusions and per-direction rules; block beats allow; turning them off deletes custom rules.
- Target audiences recommend a sharing destination; they don't restrict sharing.
- Shared drives: creation and default settings per OU, admin management in Manage shared drives, OU placement drives which policies apply; Business Starter can't restrict shared drive sharing.
- Ownership transfer: user request within the organization, or admin Transfer ownership into a transfer folder; trashed items are skipped; new owner must be active.
