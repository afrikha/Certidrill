When something looks wrong (a suspicious sign-in, a phishing campaign, a file shared outside the company), the administrator needs three things: logs to see what happened, a place to act on what was found, and rules that raise an alert the next time. In Google Workspace these are the **audit and investigation** pages and the **alert center** (all editions), the **security center** with its dashboard, **security investigation tool** and **security health page** (premium editions), and **activity rules**. The exam asks which tool fits a scenario and which edition provides it.

<!-- section: audit-investigation | objectives: 4.2.1 -->
## Investigating events with audit logs and the investigation tool

**Audit and investigation** (**Reporting** > **Audit and investigation**) is available in every edition. Each data source is a log of events with filters on date, actor, event name and attributes.

| Log events | Answers questions such as |
| --- | --- |
| **Admin log events** | Who changed a setting, created a user, assigned a role; also records actions taken in the investigation tool |
| **User log events** (sign-ins) | Failed sign-ins, suspicious logins, 2SV challenges, sign-in from new IP |
| **Drive log events** | Who shared, downloaded, deleted or changed visibility of a file |
| **Gmail log events** | Message delivery and actions on messages |
| **OAuth log events** (tokens) | Which third-party apps users granted access to, and with which scopes |
| **SAML log events** | Sign-ins to SAML apps through Google |
| **Takeout log events** | Users exporting their data |
| **Rules log events** | Activity and DLP rules that triggered |
| **Context-Aware Access log** | Access blocked by CAA policies |

The **security investigation tool** (**Security** > **Security center** > **Investigation tool**) goes further: it queries the same log sources **and live data**, and lets you **act** on the results.

| Capability | Audit and investigation | Security investigation tool |
| --- | --- | --- |
| Editions | All | Frontline Standard and Plus, Enterprise Standard and Plus, Education Standard and Plus, Enterprise Essentials Plus, Cloud Identity Premium |
| Log events | Yes | Yes |
| Live data: Gmail message content, users (including suspended), devices | No | Yes |
| Bulk actions on Gmail results | No | **Delete** malicious messages, **mark as spam or phishing**, **send to inbox** |
| Create an activity rule from the search | Yes (basic) | Yes (with actions and thresholds) |
| Admin's own queries and actions logged | Admin log events | Admin log events |

Typical investigation of a phishing campaign: in the investigation tool, choose **Gmail messages** or **Gmail log events**, filter on the sender or subject, review the recipients, select the results and **delete** the messages from every mailbox, then create an activity rule so the next message from that sender raises an alert.

> **Exam trap.** "Find and remove a phishing message from all 300 mailboxes" needs the **security investigation tool** (Enterprise-level edition). Email Log Search only traces delivery, and Vault can search and export but doesn't delete messages from mailboxes.

> **Exam tip.** "Who changed the Drive sharing setting last week?" is an **Admin log events** question; "who shared the budget file externally?" is a **Drive log events** question.

<!-- section: security-center | objectives: 4.2.2 -->
## Identifying risks and threats with the security center

The **security center** groups three tools under **Security** > **Security center**:

| Component | What it does |
| --- | --- |
| **Security dashboard** | Overview panels of security reports with trends |
| **Security investigation tool** | Search logs and live data, take action (previous section) |
| **Security health** | How security settings are configured, with recommendations (next section) |

**Security dashboard** facts:

| Fact | Detail |
| --- | --- |
| Editions | Frontline Standard and Plus, Enterprise Standard and Plus, Education Standard and Plus, Enterprise Essentials Plus (File exposure, Authentication, Encryption, Message delivery, Spam filter, User reports, Suspicious attachments, Spoofing and some others are not available in Frontline Standard or Enterprise Standard) |
| Privilege | **Security center** administrator privilege, plus data source privileges for some reports |
| Example panels | File exposure (external sharing), Authentication (inbound and outbound **messages** authenticated with DKIM or SPF vs unauthenticated), DLP incidents, spam filtering, OAuth grant activity, user login attempts, Chrome threat and data protection |
| Default time range | Last month; adjustable up to 180 days back |
| Historical comparison | 10th, 50th and 90th percentiles. Data kept 30 days for the mail panels (Authentication, Spam filter, User reports, Spoofing...) and 180 days for File exposure, User login attempts, OAuth, device and Chrome panels |
| Data lag | About 4 hours for predefined reports |

Each panel has **View Report**, which opens its detailed report.

The **alert center** (**Security** > **Alert center**) is where Google and your rules post alerts: suspicious sign-ins, leaked passwords, government-backed attacks, compromised devices, phishing reclassification, and alerts from your activity rules. Each alert has details, a status and an assignee, and you can open the investigation tool from it.

| Scenario | Tool |
| --- | --- |
| Executive asks how much external file sharing has grown this quarter | Security dashboard (file exposure) |
| You're told a user's account showed a suspicious login | Alert center, then User log events or the investigation tool |
| Measure what share of users use security keys | The **Security** user report (Reporting > User reports > Security), not the dashboard's Authentication panel, which is about email authentication |
| Check whether the DKIM setting is on for every OU | Security health page |

> **Exam trap.** The security dashboard **shows** trends; it doesn't fix anything. Actions come from the investigation tool, alerts from the alert center, and configuration changes from the settings (reachable from the health page).

<!-- section: security-health | objectives: 4.2.3 -->
## Finding configuration gaps with the security health page

**Where:** **Security** > **Security center** > **Security health**. It lists security-related settings, how they're configured, and recommendations.

| Fact | Detail |
| --- | --- |
| Editions | All settings in Enterprise editions; a subset in Frontline Standard, Essentials and Cloud Identity Premium |
| Privileges | Security center privilege plus read access to users and OUs; super admins see every setting |
| **Status** column | How many OUs have the setting on or off; the count opens the OU tree to the risky OUs |
| Green check | Securely configured |
| Gray icon | Opens recommendations and instructions |
| Fixing | Open the flagged OU and change the setting in the Admin console; the change is logged in Admin log events |
| Refresh | Changes can take up to 24 hours to appear |

**Settings it checks:**

| Area | Examples |
| --- | --- |
| Gmail | Automatic forwarding, POP and IMAP access, SPF, DKIM, DMARC, MX and MTA-STS, spam filter bypass, attachment, link and spoofing safety (the safety checks only in Frontline Plus, Enterprise Plus, Education Plus or Enterprise Essentials Plus) |
| Drive | Sharing outside the domain, out-of-domain sharing warnings, Access Checker, offline access, file publishing |
| Device management | Mobile management, password requirements, encryption, blocking compromised devices, auto account wipe, app verification |
| Security | 2SV for users and admins, security key enforcement for admins and users (for users: Frontline Plus, Enterprise Plus and some Education editions only) |
| Other | Groups creation, Marketplace apps, Calendar sharing, Sites sharing |

Settings that apply to the whole account are shown once: the health page can't set different policies per domain.

> **Exam tip.** "Identify which OUs still allow automatic forwarding to external addresses" or "confirm DKIM is turned on" is a security health question: the health page shows the setting per OU and links to the fix.

> **Exam trap.** The health page reports **configuration**, not **enrollment**. To find which users haven't enrolled in 2SV, use the **Security** user report (Reporting > User reports > Security); the health page only tells you which OUs enforce it.

<!-- section: activity-rules | objectives: 4.2.4 -->
## Creating activity rules and alerts

An **activity rule** says "if this logged event happens, notify or act". Because it runs on **log events**, it reacts **after** the event: it doesn't block a share or a message (that's DLP).

**Where to create one:**

- **Rules** page (Admin console home) > **Create activity rule**.
- **Reporting** > **Audit and investigation**, a data source, then **Create activity rule** from the search.
- **Security** > **Security center** > **Investigation tool** > **Create activity rule** (advanced editions).

**Building the rule:** name and description, **conditions** (a data source plus filters or the condition builder; an **Event** condition is required; only log event sources, not live sources such as Users, Devices or Gmail messages), **trigger mode**, **actions**, **notifications and severity**, **status**.

| Element | Options |
| --- | --- |
| Trigger mode | **Every time the event occurs**, or **Threshold**: more than N events in a time window (counted across all users, not per user) |
| Actions (advanced) | For example **suspend the user** or **force a password change** |
| Notifications | **Alert center** (recommended) and/or email to all super admins or selected internal recipients (external recipients through a group) |
| Email frequency | Up to 2, 5 (default) or 10 per hour, or every event where available |
| Status | **Active** (enforced), **Monitor** (collects logs, doesn't enforce), **Inactive** |

**Edition split:**

| Feature | Editions |
| --- | --- |
| Activity rules from the Rules page and audit and investigation, AND/OR filters, up to 7 conditions | All editions |
| Creating from the investigation tool, **actions**, **thresholds**, more than 7 conditions, notification for every event | Frontline Plus, Enterprise Standard and Plus, Education Plus, Enterprise Essentials Plus, Cloud Identity Premium, Chrome Enterprise Premium |

Other limits: no date filters in conditions; Drive log events don't support actions; conditions nest up to 3 levels; threshold alerts and emails carry no event description.

Admins with the **Reports** privilege automatically get Audit and Investigation View and Activity Rules View and Manage. Reporting rules were converted into activity rules in September 2025.

| Requirement | Rule design |
| --- | --- |
| Alert when anyone changes a 2SV setting | Admin log events, event = 2SV setting change, every time, alert center |
| Suspend an account after many failed sign-ins | User log events, failed login, threshold, action suspend user (advanced edition) |
| Email the security team when a file labeled Confidential is shared externally | Drive log events with the visibility change and label filters, email notification to the security group |
| Block a message with card numbers | Not an activity rule: Gmail DLP or content compliance |

> **Exam trap.** A threshold counts events across **all users** combined. "Alert when one user downloads more than 100 files in an hour" can't be expressed as a per-user threshold; filter the condition on that actor or use the alert as an aggregate signal.

<!-- section: key-points -->
## Key points

- **Audit and investigation** (Reporting, all editions): Admin, Login, Drive, Gmail, OAuth, SAML, Takeout, Rules, CAA logs. Who changed a setting = Admin log events.
- **Security investigation tool** (Enterprise Standard/Plus, Education Standard/Plus, Frontline, Enterprise Essentials Plus, Cloud Identity Premium): logs plus live data, bulk delete or reclassify Gmail messages, create rules.
- **Security dashboard**: trends and panels (file exposure, authentication, DLP, OAuth); Security center privilege; up to 180 days.
- **Security health**: setting status per OU with recommendations; config, not user enrollment; up to 24 hours to refresh.
- **Activity rules**: if logged event then alert or act, after the fact; Active, Monitor, Inactive; thresholds and actions (suspend, force password change) only in advanced editions; alerts go to the alert center.
