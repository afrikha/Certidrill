The Reporting section of the Admin console answers four recurring questions: are people using the services we pay for, who is about to run out of storage, who did what, and which devices touch company data. Exam questions name the question and expect the right report, its menu path and its limits (lag before data appears, how long it is kept, which privilege opens it). This chapter covers app usage reports, storage monitoring, audit logs and device activity.

<!-- section: reporting-map | objectives: 6.3.1, 6.3.3 -->
## The Reporting section and data freshness

Admin console > Menu > **Reporting** (Reports administrator privilege):

| Area | What it answers | Example |
| --- | --- | --- |
| **Overview** | Summarized key metrics and trends: account status, weekly active users per app, storage used, external and internal file sharing, 30-day unique logins | "Give leadership a one-page view of adoption" |
| **Apps reports** (Gmail, Drive, Meet and other apps) | Aggregated statistics per app over time | "How many meetings were held last month?" |
| **User reports** > Accounts, Apps usage, Security | One line per user: account state, usage per app, security posture (2SV, external apps) | "Which users are not enrolled in 2SV?" |
| **Audit and investigation** | Event-level logs: who did what, when, from where | "Who deleted the Finance folder?" |
| **Alerts and rules** | Activity rules (reporting rules were merged into them in September 2025), system-defined rules, suspicious login and government-backed attack alerts | "Email me when a user is suspended" |
| **BigQuery export** (Reporting > **Data integrations**) | Activity and usage data exported to a BigQuery dataset for long-term analysis (Frontline, Enterprise and Education Standard/Plus, Enterprise Essentials Plus; a billing-enabled project for activity data) | "Keep audit logs longer than 6 months and join them with HR data" |

The Overview panels open the matching detailed reports through **View Details**.

Data is never complete up to today: each section shows the latest available date under its heading, and an asterisk marks a value that may be older than the others (hover to see "Last updated on").

| Data | Typical lag | Retention |
| --- | --- | --- |
| Audit log events: Admin, Drive, Gmail, Meet, SAML, Rules, login events | Near real time (a couple of minutes) | 6 months |
| Audit log events: Calendar, Groups, account events | Tens of minutes (up to a couple of hours) | 6 months |
| OAuth Token events | A couple of hours | 6 months |
| Accounts report | 1–5 days | 6 months |
| Apps usage: adoption metrics | 1–6 days | |
| Apps usage: Drive, Gmail, Photo and Total storage used; files added, edited, viewed | 1–3 days | |
| Security reports (external apps, external and internal shares) | 1–3 days; 2SV enrollment report 1–5 days | 6 months |
| Usage data retrieved through the API (customer and user usage) | | 15 months |
| Email Log Search | | 30 days |
| Meet quality tool | Near real time | 30 days |

> **Exam trap.** A user report or apps usage report will not show what happened this morning: reports lag by days. For an event that happened minutes ago (a sharing change, an admin action, a login), use the **audit log** for that service.

> **Exam tip.** "Keep audit history for 2 years" is not a retention setting in the Admin console: audit logs are kept 6 months. The answer is BigQuery export (on editions that include it) or a regular export.

<!-- section: app-usage | objectives: 6.3.1 -->
## Monitoring app usage

Reporting > User reports > **Apps usage** shows usage per user and per app over time (Gmail, Drive, Classroom and others, depending on the edition); Reporting > **Apps reports** shows the per-app statistics. Reporting > User reports > **Accounts** (Reports administrator privilege) shows one line per user: account status, 2SV enrollment, enforcement and protection, password length compliance and strength, external apps, storage used (total, Gmail, Drive, Photos), Gmail last used time per access method (web, IMAP, POP) and Drive last active time. It has **no last sign-in column** and no longer shows admin status (use Account > Admin roles, or the user's Admin roles and privileges).

| Requirement | Report |
| --- | --- |
| Trend of weekly active users of Drive since the rollout | Overview (App activity) or Apps reports > Drive |
| List users who have not signed in for 90 days, to reclaim licenses | **Users** list, **Last sign in** column (approximate, lags a few hours up to 3 days; "Hasn't signed in" for new users) |
| Find users still reading mail over IMAP or POP | User reports > Accounts, Gmail (IMAP) / (POP) last used time columns |
| Count of files shared outside the domain this quarter | Overview (External and internal file sharing) or Apps reports > Drive |
| Which third-party apps users granted access to | Security reports (external apps) and the OAuth Token audit log |
| Usage of Gemini features | Gemini usage reports (see the Gemini chapter) |
| Analyze usage with custom queries across months | BigQuery export of usage data, or the Reports API data (kept 15 months) |

Working with the report tables:

- Add or remove columns, filter (for example, OU or a metric threshold), choose a date range within the retention.
- Download or export to Google Sheets or CSV for sharing with people who have no admin role.
- Reports reflect data that is 1 to several days old; a user created today does not appear yet.

> **Exam trap.** Last sign-in is a column of the **Users** list, not of the Accounts report (the report's Gmail web last used time is not synced with it). Each individual sign-in event (IP, success or failure, 2SV challenge) is in **User log events**: use the Users list for inactivity reviews, the log to investigate a specific suspicious login.

<!-- section: storage | objectives: 6.3.2 -->
## Monitoring storage use and storage limits

**Storage page**: Admin console > Menu > Apps > **Storage** (`admin.google.com/ac/storage`), Storage administrator privilege.

| Element | Shows |
| --- | --- |
| Header | Total storage used by the organization and the **total storage limit** (most editions use storage **pooled** across all licensed users) |
| Per service | Usage of Google Drive, Google Photos and Gmail |
| Users using the most storage / View all users | Users ranked by storage used; click a user for details |
| Shared drives using the most storage / View all shared drives | Shared drives ranked by storage used |

Admins see totals, never file contents. Users under 1 MB show 0 MB but count in the total. Changes take **up to 24 hours** to appear on the Storage page; the organization-wide bar at `drive.google.com/drive/quota` reflects changes within about 4 hours.

**Controlling storage** in a pooled model:

| Requirement | Action |
| --- | --- |
| Stop a few heavy users from consuming the shared pool | Set storage limits for users, applied to an OU or a group (for a group, first make it a filtering group and wait 24–48 hours before setting the limit) |
| Stop one shared drive from growing without bound | Set storage limits for shared drives |
| Organization close to its total limit | Free up storage (large files, shared drives, Gmail attachments) or buy more storage / move to an edition with more pooled storage |
| Report per-user storage for chargeback | Storage columns of the Accounts user report, or View all users on the Storage page, exported |

What users experience when they exceed their storage: they can no longer add files to Drive or create new Docs, Sheets, Slides, Drawings or Forms files, the affected files can't be edited or copied, and their ability to send and receive Gmail is impacted (Education customers are exempt from the Gmail restriction) until they free space or get more. A new limit applies to Gmail and Photos within up to 24 hours, and to Drive the next time the user adds or edits a file.

> **Exam trap.** Storage questions about "which user is consuming the pool" are answered on **Apps > Storage** (or the storage columns of the Accounts report), not in Drive log events: audit logs show actions, not totals.

> **Exam tip.** A limit set for a user does not reserve storage for that user; it only caps how much of the pool that user can consume.

<!-- section: audit-logs | objectives: 6.3.3 -->
## Using audit reports

Reporting > **Audit and investigation** lists one log per service. Each event has the actor, the event name, the date, the IP address and event-specific fields (document, setting, target user...). Filter by any of them, add columns, and export to Google Sheets or CSV.

| Question | Audit log |
| --- | --- |
| Which admin changed the Drive sharing setting for Sales | **Admin log events** (setting name, old and new value, OU) |
| Who signed in from an unusual country, was the 2SV challenge passed | **User log events** (login events; suspicious login flags) |
| Who downloaded or shared a confidential document | **Drive log events** |
| Who changed a group's membership or settings | **Groups log events** |
| Was a SSO assertion rejected by Google | **SAML log events** |
| Which user granted an app access to Gmail data | **OAuth Token log events** |
| Who joined a meeting, from which device and how long | **Meet log events** |
| Which DLP or activity rule triggered | **Rules log events** |
| Did a message reach the user, was it quarantined | **Email Log Search** (or Gmail log events), not the Admin log |
| Device changes and actions on endpoints | **Device log events** |

Turning logs into action:

- **Activity rules** (formerly reporting rules): from a filtered audit search, create a rule that sends an alert to the alert center or by email when the condition recurs, for example an admin privilege granted or a file made public.
- **Investigation tool** (security center, Enterprise editions): the same data with actions such as removing sharing, deleting messages or suspending a user directly from the results.
- **BigQuery export**: long-term retention and joins with other data.

> **Exam trap.** The Admin log records changes made **by administrators** in the Admin console and through admin APIs. A user changing their own file sharing is in Drive log events; a user's mail filter is not an admin event.

> **Exam tip.** When a question says the event happened more than 6 months ago, no audit log in the console shows it unless the logs were exported earlier (BigQuery or a saved export).

<!-- section: devices | objectives: 6.3.4 -->
## Monitoring device activity

Device activity is seen in two places:

| Tool | Path | Shows |
| --- | --- | --- |
| **Devices list** | Devices > Mobile & endpoints > Devices | Inventory: device type, OS, owner, last sync, management type (basic or advanced), status (approved, blocked, pending), with actions such as block, account wipe or device wipe (device wipe needs advanced management); pending devices are approved on the **Device approvals** page (advanced management) |
| **Device log events** | Reporting > Audit and investigation > Device log events | Events over time: device registered, OS updated, compromised status detected, failed screen unlock attempts, suspicious activity, application changes (depending on the management level and the edition) |
| Alerts | Alert center and rules on device events | Notification when a device is compromised or shows suspicious activity |

Device log events arrive in near real time and are kept 6 months; their availability depends on the subscription (and the device events reported depend on basic versus advanced mobile management).

| Requirement | Answer |
| --- | --- |
| Inventory of every phone that syncs company mail, with last sync time | Devices list (export it) |
| Investigate when a lost phone last synced and whether it was wiped | Device log events filtered on the device or user |
| Be alerted when an Android device is detected as compromised | Activity rule (or system-defined alert) on device events; device audits and alerts work with basic or advanced management, in Frontline Standard/Plus, Business Plus, Enterprise Standard/Plus, Education Standard/Plus or Cloud Identity Premium |
| Block a device that is no longer trusted | Devices list > block the device (or wipe the account) |

> **Exam trap.** The Devices **list** is the current state; the Device **log events** are the history. "When did the device last report a compromised state" is the log; "is it currently blocked" is the list.

<!-- section: key-points -->
## Key points

- Reporting: Overview (summary), Apps reports (per app), User reports (Accounts, Apps usage, Security), Audit and investigation (event logs), Alerts and rules, BigQuery export (Data integrations).
- Reports lag 1–6 days; audit logs are near real time (Calendar and Groups tens of minutes, OAuth Token a couple of hours) and kept **6 months**.
- Apps usage for adoption; Accounts report for per-user state (2SV, storage used, Gmail last used time); last sign-in is a column of the Users list; export to Sheets or CSV.
- Storage: Apps > Storage, pooled total and limit, top users and shared drives, up to 24 hours to update; set limits for users (OU or group) and for shared drives.
- Over-quota users cannot add or create Drive files, and their Gmail sending and receiving is impacted (Education exempt).
- Pick the audit log of the service that holds the action: Admin, User (login), Drive, Groups, SAML, OAuth Token, Meet, Rules, Device.
- Devices list = current inventory and actions; Device log events = history; alerts through rules.
