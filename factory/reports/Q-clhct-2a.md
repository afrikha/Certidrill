# Q-clhct-2a — questions, CLHCT, domain `cloudmgmt` (2.1.1, 2.1.2, 2.1.3)

Date: 2026-12-23. 38 files in `content/clhct/questions/cloudmgmt/`, prefix `clhct-2a-`, English only, all draft.

| Objective | Questions | Single | Multi | Matching | Ordering | Easy / medium / hard |
|---|---|---|---|---|---|---|
| 2.1.1 Directory Connector | 15 | 11 | 2 | 1 | 1 | 3 / 8 / 4 |
| 2.1.2 SCIM | 12 | 9 | 2 | 1 | 0 | 3 / 6 / 3 |
| 2.1.3 RBAC | 11 | 8 | 2 | 1 | 0 | 3 / 5 / 3 |
| Total | 38 | 28 | 6 | 3 | 1 | 9 / 19 / 10 |

Check: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-2a-` → `38 files, 0 problem(s)`; `content:validate` with the same prefix: 0 problem, 0 warning.
Correct answers of the 28 `single`: a 7, b 7, c 7, d 7. The correct answer is the longest option in 7 of them. 21 questions have an exhibit.

## Pages read

`WX/` = `https://help.webex.com/en-us/article/`, `MS/` = `https://learn.microsoft.com/en-us/entra/identity/app-provisioning/`. All fetched with `curl` (200).

| Subject | URL |
|---|---|
| Deployment Guide for Directory Connector | `WX/zqvufbb` |
| Network Requirements for Webex Services (TLS inspection) | `WX/WBX000028782` |
| SCIM 2.0 custom application | `WX/3211gv` |
| Entra ID Wizard App | `WX/heauzeb` |
| Synchronized Entra ID users | `WX/d3p9vfb` |
| Users list and statuses | `WX/nikzbgy` |
| Organization roles | `WX/fs78p5` |
| Custom roles | `WX/x7l1qbb` |
| Location administration | `WX/760wbi` |
| External administrators | `WX/nk1ktdo` |
| Quarantine; users not provisioned; how provisioning works; on demand | `MS/application-provisioning-quarantine-status`, `MS/application-provisioning-config-problem-no-users-provisioned`, `MS/how-provisioning-works`, `MS/provision-on-demand` |

## Doubts

- `dc-pending-after-new-domain`: the connector guide says that the status becomes **Pending** when the new domain isn't verified. The names of statuses differ between pages, so the status is shown in the stem and only its cause is asked.
- `dc-claimed-user-inactive`: the guide says "inactive", the users list page says "pending" for similar cases. The stem gives the status.
- `dc-pictures-never-sent`: the guide gives two ways to send the pictures again, the deletion of the cache file and the utility **Manage Profile Pictures** (re-upload that overrides cached pictures). Only the first is in the options.
- `scim-quarantine-credentials`: the page says that this reason means invalid credentials. The stem also shows the failed connection test, without naming the expiry of the token as the cause.
- `scim-group-type-not-supported`: the page only says that distribution groups can't be synchronized. The two groups that work are security groups in the exhibit.
- `rbac-external-admin-meeting-site`: the page asks for a sign-in after the external full administrator role; the roles page asks for one after the site role. The question is true in both readings.
- Exhibits are simplified and fictitious. They don't reproduce the screens of the products.
- Not asked, as the C- reports say: interval of incremental runs, groups in Directory Connector, NTLM support of the connector, quarantine percentages, read-only administrator and audit log, user and device administrator who assigns the location role.

## Overlap with other batches

`clhct-1a-` (1.2.1) was written at the same time. Seven drafts with the same decision as a `clhct-1a-dir-` question were replaced (threshold override, log level of the reports, user who changes domain, picture that changed alone, editing while Auto-sync is off, room with a user's address, tenant URL). Remaining neighbours, with another decision: `scim-dry-run-add-deactivate` (effect of a wrong `userName`) and `clhct-1a-dir-wizard-report-deactivate` (a user missing from the scope). The CLCOR questions 5.8.1 to 5.8.3 were listed and avoided.

## Chapter to complete / correct

**`22-control-hub-roles`, section `location-administrator`: to correct.** Two passages are wrong for call queues:

- "**"I can't add Carla to the call queue."** Carla belongs to Lyon, and the manager administers only Porto. An administrator of both locations, or of the organization, must do it."
- Table row "Choose agents or members among the users of these locations".

`https://help.webex.com/en-us/article/760wbi/` says: in a **hunt group**, a location administrator adds users only from the assigned locations and can delete any agent; in a **Webex Calling call queue** or a Customer Assist queue, this administrator can add any user, including from other locations, but can allow only the agents of the assigned locations to join or unjoin the queue. Replacing "call queue" with "hunt group" in the first passage, and adding one sentence about queues, is enough. The question `rbac-location-admin-agents` follows the page.

**Same chapter, section `sites-external`: to complete.** "The full administrator has no site role | They have it by default" is true for internal administrators only. An external full administrator must receive the site role explicitly and sign in to Control Hub (`https://help.webex.com/en-us/article/nk1ktdo/`). The roles can be assigned only for sites managed in Control Hub (`https://help.webex.com/en-us/article/fs78p5/`).

**`21-user-synchronization-failures`: facts used by questions and absent from the chapter (optional).**

- Connector (`https://help.webex.com/en-us/article/zqvufbb/`): the standby connector takes over after the failover interval; the local cache of pictures; the status **Pending** when the new domain of an address isn't verified; the incremental run is unavailable before a complete full run or while the synchronization is paused; a filter for users written in the field for groups.
- Wizard (`https://help.webex.com/en-us/article/heauzeb/`): **Sync children groups** brings only the users of the child groups; distribution groups can't be synchronized; the conditions for the manager on the contact card; **Migrate existing app** fails if the application feeds another organization.

## Access and rules

- No www.cisco.com page was opened. No refusal (401, 403, 429). One guessed address on learn.microsoft.com answered 404 and wasn't tried again.
- No git command, no sub-agent. Pages were saved only in the private scratch folder.
- No instruction addressed to an AI noticed on the pages read.
