The Associate Google Workspace Administrator exam checks that you can run a Google Workspace organization from the Admin console: create and remove users, structure them in organizational units and groups, configure Gmail, Drive, Calendar, Meet and Chat, protect data and accounts, manage endpoints and troubleshoot. Questions are hands-on: which setting, at which organizational unit, which DNS record, which tool, in which order. This chapter explains the format, a reading method for scenarios, the current product names and the pairs of answers the exam sets against each other.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Duration | 2 hours |
| Questions | 50 to 60, multiple choice (Certidrill adds a small share of "Choose two." multiple select) |
| Case studies | None |
| Result | Pass or fail; Google publishes no score and no passing score |
| Price and delivery | 125 USD plus tax; online proctored or at a test center |
| Languages | English and Japanese (Certidrill: English only) |
| Validity | 3 years |
| Prerequisites | None; 6 months of Super Admin experience recommended, hands-on with Business Plus and aware of Enterprise features |

The six sections of the exam guide don't weigh the same:

| Section | Weight | Course chapters |
| --- | --- | --- |
| 1. Managing user accounts, domains, and Directory | about 20 % | 11 to 15 |
| 2. Managing core Workspace services | about 23 % | 21 to 27 |
| 3. Managing data governance and compliance | about 15 % | 31 to 34 |
| 4. Managing security policies and access controls | about 20 % | 41 to 43 |
| 5. Managing browsers and endpoints | about 10 % | 51 and 52 |
| 6. Monitoring and troubleshooting common issues | about 13 % | 61 to 65 |

The certification page describes the questions as multiple choice: four options, one correct answer. Certidrill also includes a few multiple select questions that end with "Choose two.", as in Google's other associate exams, and scores them all or nothing. There are no labs, drag-and-drop or Yes/No series.

> **Exam tip.** Two hours for up to 60 questions gives 2 minutes each. Answer every question on the first pass, mark the ones you doubt and come back to them: an unanswered question can't earn credit.

<!-- section: reading-questions -->
## Reading a question

A stem describes an organization in two to four sentences (its edition, its organizational units, a user complaint or a policy requirement), then asks "What should you do?". Read it in this order:

1. Read the last sentence and its qualifier: least administrative effort, without affecting other users, keep the data, reduce license cost, Google-recommended practice.
2. Note the hard facts: the edition, who is affected (one user, one department, everyone), whether the identity source is Google or an external directory, and any deadline.
3. Eliminate options that break a fact: a setting that doesn't exist in that edition, an action that deletes data that must be kept, a change at the wrong level.
4. Between the survivors, apply the qualifier.

| Words in the stem | What they usually select |
| --- | --- |
| "only the Sales department", "a subset of users" | A setting overridden on a child organizational unit, or a configuration group when the users span several OUs |
| "a few people in that department need an exception" | A configuration group: group settings override the OU setting |
| "keep the data, stop paying the full license" | An Archived User license |
| "block access immediately, the employee may come back" | Suspend the user |
| "the employee left, keep their documents" | Transfer Drive ownership (and other data) before or during deletion |
| "users are managed in Active Directory" | GCDS or Directory Sync, never manual creation |
| "users must sign in with the company IdP" | A SAML (or OIDC) SSO profile assigned to OUs or groups |
| "everyone also receives mail at a second brand name" | A user alias domain |
| "a separate company with its own users" | A secondary domain |
| "changes don't appear yet" | Propagation: most settings take up to 24 hours |

> **Exam trap.** "Google-recommended practice" is the option that follows the admin help: settings applied to organizational units or groups rather than to individuals, data transferred before an account is deleted, least-privileged admin roles, a sync tool rather than manual edits when an external directory is the source of truth.

<!-- section: renamed-products -->
## Product names in November 2026

Google renamed several Workspace and Chrome products, and older study material uses the old names. Certidrill uses the current ones:

| Older name | Current name |
| --- | --- |
| Google Workspace Admin Help on support.google.com/a | Google Workspace Help on knowledge.workspace.google.com (old links redirect) |
| Chrome Browser Cloud Management | Chrome Enterprise Core |
| BeyondCorp Enterprise | Chrome Enterprise Premium |
| Data migration service (new) | Data import, plus Advanced data import for large Microsoft 365 migrations |
| Drive labels | Classification labels (the exam guide still writes "Drive Labels") |
| Gemini app "extensions" (exam guide wording) | The Gemini app "Workspace apps" setting |
| NotebookLM Enterprise | Gemini Notebook for business |

A feature in **Preview** or beta is never the correct answer in Certidrill questions unless the exam guide names it. **Directory Sync** is in public beta in November 2026 but objective 1.1.6 names it: questions test when to choose it rather than GCDS. Google Workspace Migrate stops supporting Exchange Online, SharePoint Online and OneDrive at the end of 2026.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

| Don't confuse | With | Difference |
| --- | --- | --- |
| Suspend | Delete | Suspension blocks access and keeps all data, and the license is still billed; deletion removes data that wasn't transferred, after a 20-day restore window |
| Archive | Suspend | An Archived User license keeps data for Vault and frees the full license; suspension keeps the full license |
| Organizational unit | Group | A user is in exactly one OU, which carries service settings; a group can span OUs and its configuration settings override the OU's |
| User alias domain | Secondary domain | Same users with an extra address at no cost, versus separate users who each need a license |
| Email alias | Group | An alias delivers to one user; a group address delivers to several members |
| GCDS | Directory Sync | Software you install and schedule on your own server; versus a cloud service configured in the Admin console (public beta) |
| GCDS | Automated user provisioning | AD or LDAP to Google; versus Google pushing users to third-party SaaS apps such as Slack or Salesforce |
| SSO profile | Legacy SSO profile | Several profiles (SAML or OIDC) assigned to OUs or groups; versus one IdP, network masks, and the only option for super admin SSO |
| Vault retention rule | Vault hold | A hold preserves data indefinitely and overrides retention rules |
| Content compliance rule | DLP rule | Gmail routing and filtering on message content; versus classification of sensitive data across Drive, Chat and Gmail |
| Trust rules | Legacy sharing settings | Trust rules control who can share with whom by OU, group or domain; legacy settings are the OU-level external sharing options |
| Basic mobile management | Advanced mobile management | A few security controls and account wipe; versus detailed device policies, full device wipe and app management |

<!-- section: study-plan -->
## A study plan that works

1. Read the chapters in order: module 1 builds the users, organizational units, groups and domains that every other setting depends on.
2. Open a Google Workspace trial on a domain you own (Business Plus if possible). Do each chapter's tasks in the Admin console: add users one by one and by CSV, build an OU tree and override a setting on a child OU, create a configuration group, verify a secondary domain with a TXT record, suspend, archive, delete and restore a test user, transfer Drive ownership.
3. Learn where the main settings live: Directory (users, groups, OUs), Apps > Google Workspace (Gmail, Drive and Docs, Calendar, Meet, Chat), Security, Data, Devices, Reporting. The exam rewards knowing which page holds a control.
4. After each module, take a mock exam. For every question, including the ones you got right, say why each wrong option fails.
5. Book the exam when three full mock exams in a row reach 80 % or more within 2 hours on questions you haven't seen before.
