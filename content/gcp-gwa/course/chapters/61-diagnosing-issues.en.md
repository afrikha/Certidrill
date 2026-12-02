Before fixing a problem you must find out what happened, to whom and since when. The exam expects you to know where each audit log lives in the Admin console, how long its data is kept and how quickly it appears, how to read a log entry to spot an error or a suspicious pattern, when the issue is Google's (the Google Workspace Status Dashboard) rather than yours, and which mail policy change resolves a recurring delivery problem.

<!-- section: audit-log-navigation | objectives: 6.1.1 -->
## Finding audit logs in the Admin console

Audit logs are under **Reporting > Audit and investigation**, one page per log type. Viewing them needs the **Audit & Investigation** administrator privilege (super admins have it).

| Log events page | What it records | Lag | Retention |
| --- | --- | --- | --- |
| Admin log events | Changes made in the Admin console (user created, setting changed, service turned on) | A couple of minutes | 6 months |
| User log events | Sign-ins, failed sign-ins, suspicious logins, password changes, 2SV changes, account events | Logins: a couple of minutes; account events: tens of minutes | 6 months |
| Gmail log events | Message flow and user actions on messages | A couple of minutes | 6 months |
| Drive log events | Creates, views, edits, downloads, sharing changes | A couple of minutes | 6 months |
| Calendar log events | Event and calendar changes | Tens of minutes, up to a couple of hours | 6 months |
| Device log events | Mobile and endpoint device activity | A couple of minutes | 6 months |
| OAuth log events | Third-party app token grants and use | Up to a few hours | 6 months |
| SAML log events | SSO sign-ins to SAML apps and their failures | A couple of minutes per the retention table (the SAML log page says entries usually appear within an hour) | 6 months |
| Meet log events | Meeting participation and quality | A couple of minutes | 6 months (Meet quality tool: 30 days) |
| Rule log events | Activity rules, DLP and other rule triggers | Near real time | 6 months |
| Email Log Search (Reporting > Email Log Search) | Delivery path of individual messages | Not a log page | 30 days for full searches |

Reports (usage, storage, security reports) lag one to several days; logs are the near real-time source.

Working with a log page:

1. Open the page; by default it shows the **last 7 days**.
2. **Add a filter** (for example **Event**, **Actor**, **User email**, **Date** before/after), choose an operator and value, **Apply**. Combine filters with AND/OR, or use the **Condition builder** tab.
3. **Manage columns** to show attributes that are hidden by default (for example IP address details).
4. **Export all** to Google Sheets or CSV (up to 100,000 rows; the security investigation tool exports far more).

The **security investigation tool** (**Security > Security center > Investigation tool**) searches the same data sources with conditions, saves investigations and lets you act on results (for example delete malicious messages). It needs the Security center privilege and a supported edition (for example Enterprise Plus).

> **Exam trap.** Logs keep 6 months of data; an investigation about something that happened a year ago can't be done in the Admin console unless the data was exported earlier (for example to BigQuery). Email Log Search is even shorter: full searches cover 30 days.

> **Exam tip.** "Who changed this setting?" is Admin log events. "Did this user sign in from another country?" is User log events. "Who shared this file outside?" is Drive log events. "Why didn't this message arrive?" is Email Log Search first, Gmail log events for actions after delivery.

<!-- section: interpreting-logs | objectives: 6.1.2 -->
## Interpreting log entries

Every log entry has a date, an **event** name, an **actor** (who did it), a target (user, file, setting, message) and attributes such as IP address and the application involved. Read them as a story: what changed, who changed it, from where, and whether the change matches the moment the problem started.

| Symptom reported | Where to look | What to look for |
| --- | --- | --- |
| A department suddenly can't use Chat | Admin log events, filter on the setting or service | A recent change of the service status or a setting on the OU, its time and its actor |
| A user is locked out | User log events, filter on the user | Failed sign-ins, a suspended account, a 2SV challenge failure, a password change |
| Possible account compromise | User log events | Suspicious login, sign-ins from unusual IP addresses or countries, leaked password events, new recovery or 2SV settings |
| Mass download or external sharing | Drive log events | Many download or visibility-change events by one actor in a short time |
| SAML app login fails for everyone | SAML log events | The same failure reason for every user (for example certificate or ACS URL mismatch) |
| A third-party app accesses data | OAuth log events | Which app, which scopes, which users granted it |

Patterns matter more than single lines: many failed sign-ins from different IPs (password spraying), a sudden spike of downloads by one user, the same error for every user after one admin change. Sort or group the results (export to Sheets helps) to see the pattern, and correlate the time of the first error with Admin log events to find the change that caused it.

To be warned next time, create an **activity rule** (reporting rules were merged into activity rules in September 2025) from a log search (the **Rules** page of the Admin console), or turn on the predefined **alerts** in the alert center.

> **Exam trap.** Logs appear with a lag (minutes for most, hours for OAuth and sometimes Calendar). An empty result a few minutes after the event isn't proof that nothing happened; widen the time range or wait before concluding.

<!-- section: status-dashboard | objectives: 6.1.3 -->
## Checking the Google Workspace Status Dashboard

When many users report the same problem at once, check whether Google has an incident before changing your settings. The **Google Workspace Status Dashboard** (`www.google.com/appsstatus`) shows the status of each service (Gmail, Calendar, Drive, Meet, Chat, Admin Console, Google Sign In, Endpoint Management, Chrome Browser, Gemini, Vault and others) for recent days, times in UTC, with these indicators:

| Indicator | Meaning |
| --- | --- |
| Available | No known issue |
| Service information | Informational notice, minor or localized issue |
| Service disruption | Degraded service for some users |
| Service outage | The service is unavailable |

Each incident has a description and updates until it's resolved. You can follow the dashboard with an **RSS (Atom) feed** (Google's fastest outage notification) or read incident history as JSON; for outage alerts in the alert center or by email, edit the system-defined **Apps outage alert** rule on the Rules page. An issue not listed on the dashboard is presumed specific to your organization: investigate with logs, then contact Google Workspace support if needed.

Decision flow when users report a problem:

1. One user: check that user (license, OU settings, logs, device).
2. Many users in one OU: check recent Admin log events for that OU.
3. Many users everywhere, nothing changed: check the Status Dashboard.
4. Listed incident: communicate the incident to users and wait for resolution; don't change settings.

> **Exam trap.** During a listed Google outage, changing DNS records, routing or OU settings adds a second problem. The correct action is to monitor the dashboard and inform users.

<!-- section: mail-delivery-solutions | objectives: 6.1.4 -->
## Recommending mail delivery fixes

Many delivery issues are solved by a Gmail policy change in **Apps > Google Workspace > Gmail** (spam, routing, compliance, authentication). Match the cause to the setting:

| Situation | Recommended change |
| --- | --- |
| Mail passes through a third-party filtering service before Gmail, and legitimate mail lands in spam or fails SPF | Configure an **inbound gateway** (Spam, Phishing and Malware) with the service's IP addresses so Gmail evaluates the original sender, not the gateway |
| A trusted partner's newsletters keep landing in spam | Add the partner's domain to an approved senders list used by a spam setting (bypass spam filters for that list), or add its sending IPs to the email allowlist; never allowlist your own domain |
| External recipients reject or spam-flag your outbound mail | Publish SPF, turn on DKIM signing (generate the key, publish the TXT record, start authentication), publish a DMARC record |
| Outbound mail must leave through an on-premises archive or DLP appliance | **Outbound gateway** or an outbound routing rule to the host |
| Some mailboxes still on a legacy server during a migration | Split delivery: a routing setting that sends unknown or specific recipients to the legacy host |
| Messages wrongly held in quarantine | Review and release them in the **Admin quarantine**, then adjust the rule that sends them there |
| A user's outgoing mail bounces with limit errors | The account hit Gmail sending limits; investigate compromise (logs) before restoring sending |

Before recommending a change, confirm the cause in Email Log Search or the message headers (next chapter): which hop rejected or reclassified the message, with which reason.

> **Exam trap.** Turning off spam filtering for everyone or allowlisting your own domain "so internal mail always arrives" lets spoofed mail claiming to come from your domain bypass the filters. Use a narrowly scoped approved senders list, or fix authentication.

> **Exam tip.** Gmail setting changes can take up to 24 hours to propagate (usually much less). Test with a new message after the change; messages already classified are not reclassified.

<!-- section: key-points -->
## Key points

- Audit logs: **Reporting > Audit and investigation**, one page per source, Audit & Investigation privilege, last 7 days by default, filters, Manage columns, Export all.
- Retention 6 months for log events; Email Log Search 30 days; Meet quality tool 30 days. Lag: minutes for most logs, up to a few hours for OAuth.
- Security investigation tool: Security center, condition-based searches, actions, larger exports, supported editions only.
- Read entries as event + actor + target + time; correlate the first error with Admin log events; look for patterns.
- Status Dashboard: Available, Service information, Service disruption, Service outage; RSS feed; not listed means investigate locally.
- Mail fixes: inbound gateway for third-party filters, scoped approved senders, SPF/DKIM/DMARC for outbound reputation, outbound gateway or routing, quarantine review.
