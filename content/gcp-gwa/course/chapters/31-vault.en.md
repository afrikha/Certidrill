Google Vault is the information governance and eDiscovery tool of Google Workspace: it keeps data for as long as policy requires (retention rules), preserves it for litigation (holds), finds it (search) and hands it over (export), with an audit trail of everything Vault users do. Vault is not a separate archive: its rules act directly on the data in Gmail, Drive, Chat and the other services, and when a rule expires the data is purged from the service itself. This chapter covers the decisions an administrator makes with Vault, including Archived User licenses for departing employees.

<!-- section: vault-basics | objectives: 3.1.2, 3.1.3 -->
## Vault building blocks

| Element | Purpose |
| --- | --- |
| Retention rule | Keep data for a period (or indefinitely) and purge it afterwards, proactively, for compliance |
| Matter | A container for one investigation or case: its holds, searches, exports and collaborators |
| Hold | Preserve the data of specific custodians indefinitely, for legal or investigative reasons; holds live in a matter |
| Search | Find data by account, OU, date, keywords; preview results |
| Export | Copy search results with metadata, for review outside Vault |
| Audit | Record of every action taken in Vault |

**Services covered**: Gmail, Drive (including Meet recordings and their chat, Q&A and poll logs), Calendar, Chat (messages with history on), Groups, Google Voice (add-on), Sites, and Gemini app conversations.

**Editions**: Vault is included in Business Plus, Enterprise Standard and Plus, Frontline Standard and Plus, all Education editions, and Enterprise Essentials/Essentials Plus (domain-verified); other editions add it with a Vault add-on license. Since 2025-11-01, **admins also need a Vault license** to use Vault, and users need one for Vault to search and retain their data.

**Access**: a super admin turns Vault on for the relevant OUs and builds an admin role with Vault privileges. The main privileges:

| Privilege | Allows |
| --- | --- |
| Manage Matters | Create, share, close, reopen, delete matters (combined with one of the four below) |
| Manage Holds | Create, change, remove holds (needed on every OU in the hold) |
| Manage Searches | Search, count, preview, saved queries |
| Manage Exports | View, download and delete exports; creating an export also needs Manage Searches |
| Manage Retention Policies | Create and change retention rules for the organization |
| Manage Audits | Audit logs for matters the user created or that are shared with them |
| Access All Logs | Audit logs for all matters |

Only a role limited to Manage Matters, Manage Holds, Manage Searches and Manage Exports can be restricted to an OU. Role changes take minutes, up to 24 hours.

<!-- section: retention-policies | objectives: 3.1.2, 3.1.4 -->
## Retention rules for compliance

Without retention rules, data stays until a user or admin deletes it, and deleted data is purged according to each service's own schedule. Retention rules change that in two directions: **keep** data that users delete, and **purge** data that the organization no longer wants to keep.

**Default vs custom rules**

| | Default rule | Custom rule |
| --- | --- | --- |
| Number | One per service | As many as needed |
| Scope | All data of that service not covered by a custom rule or hold | Conditions: OU, and per service date ranges, terms, shared drives, Chat spaces... |
| Precedence | Lowest | Overrides the default rule, **even when the custom rule is shorter** |

**Conditions per service**

| Service | Custom rule conditions | Retention period counted from |
| --- | --- | --- |
| Gmail and Groups | OU, date range, search terms | Send or receive date |
| Drive (Meet data by default, not Sites) | OU (with optional "Include items from shared drives"), all shared drives, specific shared drives; expiration based on created, last-modified, trashed date or a classification label date field | The chosen date |
| Sites | Sites have their own retention rules by default, unless the Sites retention setting is changed | Per the Sites rule |
| Chat | OU, or all Chat spaces | Send date (edits do not reset it) |
| Calendar | OU | Event end |
| Gemini app | OU | Last prompt or response of the conversation |

**Period and action**: a number of days, or indefinitely. When the period ends, data is removed from the users' accounts and purged from Google systems, even if the user never deleted it.

**Precedence rules to memorize**

1. A **hold** beats every retention rule.
2. Custom rules beat the default rule, even when shorter.
3. Among custom rules, the one with the **latest expiration** wins.
4. On a Drive item shared with collaborators, a collaborator's custom rule can only extend retention, never shorten the owner's.
5. Child OUs inherit custom rules from their parents, including OUs created later.
6. An OU rule with **Include items from shared drives** can only **extend** retention of shared drive files, never purge them: only the **All shared drives** and **Specific shared drives** scopes can delete files from shared drives.
7. Drive rules cover Meet data by default; creating Meet-specific rules removes that coverage. Sites follow Sites rules by default.

**Deleted data and timing**: Gmail messages deleted shortly before a rule expires remain up to 30 days; Drive items can take up to 15 days to disappear after all rules expire; deleted Chat messages and Calendar events are kept 30 more days. A misconfigured rule can purge data **immediately and irreversibly**, including data users deleted more than 30 days earlier: test a new rule on a small OU first.

| Requirement | Answer |
| --- | --- |
| Keep all mail for 7 years for every user | Default Gmail rule, 2,555 days, purge at the end (or no purge) |
| Finance mail must be kept 10 years, everyone else 7 | Default Gmail rule 7 years + custom Gmail rule on the Finance OU for 10 years |
| Delete Chat messages after 90 days in the whole organization | Default Chat rule, 90 days |
| Keep files labeled "Contract" until 5 years after the label's end date | Drive custom rule with expiration on a classification label date field |
| Mail matching "project Falcon" must be kept 3 years | Gmail custom rule with search terms |

> **Exam trap.** A custom rule of 1 year on the Sales OU overrides a default rule of 7 years for Sales: custom always beats default, regardless of length. To keep longer for a subset, make the custom rule longer.

<!-- section: holds | objectives: 3.1.3 -->
## Holds for legal and investigative purposes

A hold preserves custodian data **indefinitely**, until the hold is removed, the custodian is removed from it, or the custodian loses the Vault license. Users can still delete items from their view: the data stays available to Vault.

- **Prerequisite**: a matter, and the **Manage Holds** privilege on every OU in the hold.
- **Scope**: specific accounts or a whole OU; Groups messages for a group; Drive holds can include the custodians' **shared drives**.
- **Conditions**: Gmail and Chat holds can be narrowed to matching messages (terms, dates). Holds are additive: two holds with different terms preserve both sets.
- **Drive**: files are held, not folders or shortcuts. Users can still edit, but every version of Docs, Sheets, Slides, Sites, Drawings and Vids is preserved.
- **Chat**: only messages with history on are held.

**Holds and account life cycle**

- You **cannot delete** a user who has data on hold, and you cannot transfer held data. Remove the custodian from the hold or archive the account instead.
- A held user must **keep a Vault license**: moving them to an edition without Vault lapses the hold. Assign a Vault add-on license first.
- When a hold is removed, retention rules take effect at once: data users deleted more than 30 days earlier can be purged immediately.
- Google recommends **not** placing a hold on the top-level OU: it blocks every account deletion and inflates eDiscovery costs. Use retention rules broadly, holds narrowly.

| Holds | Retention rules |
| --- | --- |
| Investigations, litigation | Ongoing compliance policy |
| Accounts or OUs (custodians) | OUs and entities (shared drives, Chat spaces, groups) |
| Indefinite until removed | Days or indefinitely |
| Override retention rules | Overridden by holds |
| Visible to users with matter access | Managed with retention privileges |

> **Exam trap.** "Make sure the CFO's mail is preserved for the lawsuit even if a 1-year deletion rule exists": a hold in a matter, not a longer retention rule. Holds override retention.

<!-- section: archived-users | objectives: 3.1.1 -->
## Archived User licenses for departing employees

An **Archived User (AU)** license keeps a former employee's account and data at a lower cost than a full license, while blocking all access.

**What archiving does**

- The user cannot sign in to any Workspace service; the account leaves the Global Address List and shows as archived; new mail and invitations are blocked.
- Data stays in place (same data region), counts toward **pooled storage**, and Drive DLP keeps running.
- With a Vault license (or an AU subscription that includes Vault), **retention rules and holds still apply** and Vault users can search and export the data.
- The active license is released for reuse within 24 hours; add-on licenses (Vault, Voice) stay until removed.

**How**: Directory > Users > More options > **Archive user** (Enterprise Standard/Plus with an AU subscription; Education Fundamentals, Standard and Plus include AU licenses), or, in Business and other eligible editions, through the delete flow (Delete user > Offboard user > Archive user), buying the AU subscription if prompted. Bulk: CSV upload column "New Status [Upload Only]" set to Archived. **Unarchive** needs an available license of the user's edition, which you assign manually after unarchiving.

| Situation | Best choice |
| --- | --- |
| Employee left, data must remain searchable by Legal for years, minimize cost | Archive with an AU license |
| Employee on leave for 3 months, account must return intact, short term | Suspend (a full license is still billed) |
| Employee left, files must go to the manager and nothing must be kept | Transfer data, then delete |
| Employee left and is a custodian on an active hold | Archive (deletion is blocked while data is on hold) |

> **Exam trap.** Suspending a user keeps paying a full license; deleting loses the data (and is blocked by holds). The cost-efficient retention answer is the Archived User license. An archived user cannot be suspended.

<!-- section: search-export | objectives: 3.1.5, 3.1.6 -->
## Search and export

**Search** (in a matter, Manage Searches): choose the service, then the scope:

| Service | Search scope options |
| --- | --- |
| Gmail | Accounts, OU, all accounts; date range; search terms with operators |
| Drive | Accounts (optionally including their shared drives), OU, shared drive; date; terms |
| Chat | Accounts, OU, Chat spaces |
| Groups | Group address |
| Calendar, Voice, Gemini | Accounts or OU |

Most services support Boolean operators. For Gmail and Groups, use **Count** to size the result before exporting; use **saved queries** to rerun a search.

**Export** (Manage Exports + Manage Searches):

1. Run the search, click **Export**, name the export.
2. If the organization uses data regions, choose the **region** (see below).
3. Choose PST or MBOX for Gmail, Groups and Chat messages; Gmail can include linked Drive files and confidential mode messages; Drive can include access-level information.
4. Track progress on the **Exports** page and download when ready.

Limits and behavior:

- Exports remain available **15 days**, then are deleted.
- At most **20 simultaneous exports** per organization.
- An export still running after **24 hours** stops with partial results; **Continue export** collects another 24 hours. Split very large exports by date, OU or account.
- With multi-party approval turned on by a super admin, an export started from the Vault interface (not through the API) waits for a second Vault admin's approval in the Admin console; a request not approved within 15 days is removed.
- Exporting never modifies or deletes the source data.

**Export location.** For organizations with a **data regions** policy (Enterprise Standard and Plus, Education Standard and Plus), each export lets you pick **No preference, United States or Europe**. Vault preselects the region assigned to the **owner of the matter**; choosing a specific region may lengthen processing. To make EU exports the norm, put matter owners in the OU that carries the Europe data region policy, and select Europe when exporting.

| Requirement | Answer |
| --- | --- |
| Outside counsel needs the mail of two custodians, Outlook-friendly | Gmail search on the two accounts, export as PST |
| Export failed to complete within a day | Download partial results, then Continue export, or split by date range |
| EU regulator requires the export to be processed in Europe | Choose Europe as export region (data regions edition required) |
| Review team needs an export done last month | Exports expire after 15 days: rerun the search and export again |

<!-- section: vault-audit | objectives: 3.1.7 -->
## Auditing Vault activity

Vault keeps an **audit log that cannot be edited** of the actions taken in Vault: searches, exports and downloads, hold and retention rule changes, matter actions.

| Where | What you get | Who |
| --- | --- | --- |
| Vault > Reports (audit) | Organization-wide audit of Vault users; filter by date, user, action; download CSV | Access All Logs |
| Matter > Audit | Actions in one matter (not retention rule actions) | Manage Audits on matters created by or shared with the user |
| Admin console: Reporting > Audit and investigation > **Vault log events** | Vault events with Actor/Event filters, last 7 days by default; export up to 100,000 rows to Sheets | Audit & Investigation privilege |
| Security > Security center > Investigation tool, data source Vault log events | Advanced queries and saved investigations (supported editions) | Security center privilege |

| Requirement | Answer |
| --- | --- |
| Who changed the Drive retention rule last week? | Vault log events (or Vault audit), filter on retention rule events |
| Did anyone download the export of matter "Falcon"? | Matter audit, or Vault log events filtered on downloads |
| A compliance officer must review all Vault activity but not run searches | Role with Access All Logs only |

> **Exam tip.** Vault activity (who searched, exported, changed a rule) is in the Vault audit and in the Vault log events. User activity in Gmail or Drive is in the other audit logs of the Admin console, not in Vault's audit.

<!-- section: key-points -->
## Key points

- Hold > custom retention rule (latest expiration wins) > default retention rule; custom beats default even when shorter.
- Retention rules act on the services themselves: expiry purges data, possibly at once and irreversibly. Test on a small OU.
- Holds need a matter; held users cannot be deleted and must keep a Vault license; avoid holds on the top-level OU.
- Archived User license: no sign-in, data kept and still covered by Vault, cheaper than suspending, alternative to deleting.
- Exports: 15 days, 20 concurrent, 24-hour runs with Continue export, PST or MBOX for messages, region No preference/US/Europe preselected from the matter owner.
- Vault actions are audited in Vault (Reports, matter Audit) and in Admin console Vault log events; admins also need a Vault license.
