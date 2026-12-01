Drive trust rules replace the legacy "Sharing outside of your organization" settings with explicit allow and block rules between scopes: who owns the file, and who may receive it. Classification labels attach metadata such as "Confidential" to Drive files and Gmail messages, applied by users, by default policies, by DLP rules or by AI, and then drive search, DLP and retention. This chapter covers both, because both answer the governance question "who may get this content?".

<!-- section: trust-rules-model | objectives: 3.3.1 -->
## How trust rules work

**Editions**: Frontline Plus, Enterprise Standard and Plus, Education Standard and Plus, Enterprise Essentials Plus. Other editions keep the legacy Drive sharing settings (chapter 23).

**Turning them on**: Admin console > **Rules**, card "Collaborate securely" > **Turn on for Drive** (privileges Manage Trust Rules and Drive and Docs Settings). Before that, you can preview the rules converted from your current settings (Rules, filter type Trust); they are not enforced until you turn the feature on.

What happens when you turn them on:

- The legacy "Sharing outside of your organization" Drive settings are **converted into trust rules** and deactivated.
- Two default rules are created: "Users in my organization can share and receive within the organization" (Allow) and "Users in my organization can share with anyone who has a Google Account" (Allow, including visitors and guests). You cannot edit them, only deactivate or reactivate them; deactivate them when you build a more specific model, or they will conflict with it.
- Syncing recent legacy changes can take up to 48 hours.

**Turning them off** (Apps > Google Workspace > Drive and Docs > Sharing settings > Turn off trust rules) restores the legacy settings as they were and **permanently deletes every trust rule you created**.

**Anatomy of a rule**

| Part | Meaning |
| --- | --- |
| Scope | Users the rule applies to: entire organization, or included/excluded OUs and groups. For a sharing rule, the file **owners**; for a receiving rule, the **recipients** |
| Trigger | Sharing files, Receiving files, or both |
| Conditions | The counterparties: specific users, OUs, groups, the whole organization; external domains, allowlisted domains, anyone with a Google Account (one match is enough) |
| Action | Allow, Allow with warning (warning shown when sharing, not when receiving), Block |

**Limiting sharing to specific OUs, groups, domains or users** (allow model):

1. Default rules can't be edited or scoped: deactivate them (for everyone) and recreate the broad allow you still need as a **custom** rule whose scope **excludes** the population you restrict.
2. Create Allow rules that list exactly the permitted counterparties for that population.

Two-way internal collaboration needs both directions: a rule with the **Sharing** trigger for team A toward team B and a **Receiving** trigger for team B (or one rule with both triggers for each side).

| Requirement | Rule design |
| --- | --- |
| Research may share only with Research and Legal | Deactivate the default internal rule and recreate it as a custom internal Allow that excludes Research from its scope; Allow, scope Research OU, trigger sharing, conditions Research OU + Legal OU |
| Sales may share externally only with the partner domain example-partner.com | Allow, scope Sales, trigger sharing, condition external domain example-partner.com (and no broad external allow for Sales) |
| A board advisor with a personal account must receive board files | Put the account in a group, Allow rule with that group as condition |
| Interns may share only inside their own OU | Allow, scope Interns OU, trigger sharing, condition Interns OU; the broad internal and external allows are custom rules that exclude Interns (defaults deactivated) |

> **Exam trap.** Allowing a domain does not allow unmanaged personal Google accounts that use an address at that domain. To allow a specific unmanaged account, put it in a group and allow the group.

<!-- section: trust-rules-block | objectives: 3.3.2 -->
## Blocking sharing between OUs, groups, domains or users

Use a **Block** rule when most sharing stays allowed but one boundary must never be crossed.

**Precedence**: when several rules match a share, **Block wins, then Allow, then Allow with warning**. A narrower scope can still win through exclusions: exclude a department from a broad rule and only the rules that target that department apply to it.

| Requirement | Rule design |
| --- | --- |
| The M&A team and the rest of the company must not share with each other, but M&A members keep sharing among themselves (ethical wall) | Block, scope **everyone except** the M&A group, triggers sharing and receiving, condition the M&A group. A Block scoped to M&A with condition "organization" would also match M&A members, and Block wins over any Allow |
| No one may share files with competitor.example | Block, scope entire organization, trigger sharing, condition external domain competitor.example |
| Contractors may receive files only from their project team | Allow model, not Block: Allow, scope Contractors group, trigger receiving, condition Project group, and exclude Contractors from the custom broad internal Allow (default deactivated). A Block receiving from the organization would also block the Project team |
| Warn (not block) when Marketing shares with agencies | Allow with warning, scope Marketing, condition agency domains |

What blocking does in practice:

- Users cannot share a file beyond what its **owner** is allowed to share; editors inherit the owner's limits.
- If a file owner moves to another OU or group, the file follows the new scope's rules.
- If a user loses the group that granted external sharing, files they shared externally stop being reachable from outside.
- If a user's Drive license is removed, their files can be shared only internally (an Archived User license restores the external rules).
- Block rules always apply to visitors, even when the rule does not mention them.

**Limits and timing**: 200 active rules (2,000 total) and up to 500 conditions of certain types across all the organization's trust rules. Changes take up to 24 hours, up to **48 hours** when OUs are involved, with intermittent enforcement meanwhile.

**Logs**: admin events record rule creation, change and deletion (who and what type of change); user events record blocked recipients, blocked shares and blocked views.

> **Exam trap.** A Block rule and an Allow rule both match: Block wins, whatever the scope sizes. To exempt one team from a block, **exclude** it from the Block rule's scope instead of adding an Allow rule.

<!-- section: trust-rules-external | objectives: 3.3.3 -->
## Sharing outside the organization: external users, visitors and guests

By default, external sharing under trust rules is limited to people with **managed Google Accounts** (Workspace or Cloud Identity). External domain conditions must be domain-verified Google accounts, unless visitor or guest sharing applies.

| Account type | What it is | How to allow it |
| --- | --- | --- |
| External managed account | User of another Workspace or Cloud Identity organization | External domain, allowlisted domains, or anyone with a Google Account |
| Visitor | Unmanaged identity of someone without a Google Account, limited to Drive files | Select **Include visitors and guest accounts** on an Allow rule |
| Guest | Account managed by your organization for external collaborators, can use Drive, Chat and Meet | Same option on an Allow rule |
| Anyone with the link | No sign-in | Only when rules allow everyone (organization, any Google Account, visitors, guests), no rule blocks, and link sharing outside the domain is allowed in Drive settings |

**Allowlisted domains** (the trusted domains list from Drive settings) can be used as a condition to give a group of departments access to a set of partner domains in one rule.

**Shared drives**: a rule whose scope includes an OU applies to the shared drives placed in that OU, so place shared drives in OUs to control their external sharing; receiving rules also fire when users are added as shared drive members.

| Requirement | Answer |
| --- | --- |
| Finance must not share outside the company at all, others may | Deactivate the default external Allow rule (it can't be scoped) and recreate it as a custom rule that excludes Finance; add a Block external for Finance if needed |
| Allow sharing with a customer who has no Google Account | Allow rule with Include visitors and guest accounts for that scope |
| Users cannot see the Anyone with the link option | Some rule blocks, visitors are not allowed, or the Drive setting for link sharing outside the domain is off |
| Only a shared drive of the Projects OU may be shared with partner.example | Place the shared drive in an OU, Allow rule for that OU with partner.example |

> **Exam tip.** When to choose trust rules over legacy settings: the requirement names **specific pairs** (this OU to that domain, this group never to that group) or **blocks between internal teams**. Legacy settings only allow or restrict external sharing per OU and an allowlist of domains; they cannot wall off two internal departments.

<!-- section: labels-use-cases | objectives: 3.5.1 -->
## Use cases for classification labels

Classification labels (formerly Drive labels) are admin-defined metadata on **Drive files** and **Gmail messages**: a label has a name and fields (options list, date, number, person, text), and **badged** labels show a colored badge (Drive) or a badge in the mailbox (Gmail), typically for sensitivity.

| Application method | How it works | Typical use |
| --- | --- | --- |
| User classification | Users with apply permission label a file in Drive (editor access needed) or a message while composing in Gmail | Users know the content: "Contract", "Customer confidential" |
| Default classification | A label (with an options list field) applied automatically when a Drive file is created or changes owner (including moving into a shared drive), set per OU or configuration group | Low-risk baseline: "Internal", owning department |
| DLP | A data protection rule's **Apply classification labels** action on matching content (Drive: new and existing files; Gmail: new outgoing and incoming messages) | Sensitive data detection: label files with card numbers as "Restricted" |
| AI classification | Drive only: a custom model trained on labeled files (at least 100 per option) or Gemini instructions apply a label automatically to new and existing files | Large volumes of unlabeled files; Frontline Plus, Enterprise Plus or AI add-ons |

**Precedence** when several methods set the same label: DLP rule without user overwrite > manual (user) classification > DLP rule with user overwrite > AI classification > default classification.

**What labels are used for**

- **Search**: find Drive files by label and field values (Gmail does not support label search).
- **DLP**: a label is a **condition** (block external sharing of files labeled Restricted) or an **action**, but not both in the same rule. Labels used in a rule are locked.
- **Retention**: Vault Drive rules can expire files based on a label date field (chapter 31).
- **Reports and audits**: labels appear in Drive audit logs (Reports privilege).

| Requirement | Method |
| --- | --- |
| Every new file in HR must be marked "HR internal" | Default classification for the HR OU |
| Files containing passport numbers must be labeled Restricted automatically | DLP rule with Apply classification labels |
| Legal staff decide whether a document is privileged | User classification (restrict who can apply the label) |
| Millions of existing files must be sorted into Public/Internal/Confidential without manual review | AI classification |
| Block external sharing of anything labeled Confidential | DLP rule with the label as a condition, action Block external sharing |

> **Exam trap.** A required label field highlights missing values but does **not** block users from sharing, editing or sending. To enforce, combine the label with a DLP rule.

<!-- section: labels-configure | objectives: 3.5.2 -->
## Configuring classification labels for Drive and Gmail

**Where**: Admin console > Security > Access and data control > **Data classification** (admin.google.com/ac/dc). Click **Turn on labels** if needed, then open the **labels manager** to create labels. Creating labels requires **Manage Labels** (or super admin); default classification and AI classification need View and Manage DLP rule.

**Steps**

1. Turn on labels for Drive and Docs and for Gmail (edition dependent).
2. In the labels manager, create a label: name, badged or standard, fields and options (for example "Sensitivity: Public, Internal, Confidential, Restricted"), required fields if any.
3. Set **who can view and who can apply** the label: everyone by default, or specific users and groups.
4. **Publish** the label; disabled labels and unpublished changes cannot be used in policies.
5. Add automation: default classification (Data classification > Default classification > Drive and Docs > Manage, choose OU or group), DLP rules that apply the label, or AI classification models.

**Drive specifics**

- Labels apply to files owned by your organization, not to folders, shortcuts, shared drives themselves, or files owned by other organizations.
- Applying a label needs label apply permission **and** edit access to the file; viewers see labels but cannot change them.
- Default classification applies at creation or owner change only, not retroactively; group policies override OU policies; users with permission can change the default value.

**Gmail specifics**

- Users label messages **while composing**, before sending; received and already-sent messages cannot be labeled by users.
- Messages sent from non-Gmail clients can be labeled only by **DLP rules**.
- Up to **20 labels per message**; badged labels appear in the mailbox view.

**Limits**: up to **150 labels** per organization; label text is not localized; labels cannot be imported from other systems.

| Requirement | Answer |
| --- | --- |
| Only the Legal group may apply the "Privileged" label, everyone may see it | Label permissions: view for all, apply for the Legal group |
| A label does not appear in the default classification policy list | It has no options list field, is disabled, or has unpublished changes |
| Mail sent from Outlook through Workspace must be labeled | Gmail DLP rule with Apply classification labels (manual labels are Gmail only) |
| Users can see a label but cannot set it on a file they can only view | Edit access to the file is required to apply labels |

<!-- section: key-points -->
## Key points

- Trust rules (Enterprise, Frontline Plus, Education Standard/Plus, Enterprise Essentials Plus) replace the legacy external sharing settings; turning them off deletes all custom rules.
- Rule = scope (owners or recipients) + trigger (sharing, receiving) + conditions (counterparties) + action (Allow, Allow with warning, Block). Block wins.
- Default rules can't be edited or scoped, only deactivated: restrict with custom Allow rules that exclude the restricted population; wall off with Block rules scoped to everyone except the walled team; exempt by excluding scope.
- Visitors and guests need "Include visitors and guest accounts"; unmanaged accounts at an allowed domain need a group.
- Classification labels: user, default (per OU/group, at creation), DLP (condition or action) and AI classification; DLP beats manual beats AI beats default.
- Labels manager under Security > Access and data control > Data classification; Manage Labels; 150 labels; Gmail labels applied while composing or by DLP.
