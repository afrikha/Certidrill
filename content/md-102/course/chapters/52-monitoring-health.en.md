Once devices are enrolled, configured and protected, you have to know how they are doing, repair common problems before users call, and learn quickly when something drifts. This chapter covers Intune reports and data exports, Endpoint analytics and its scores, Remediations, tenant and service health, and alerts. Exam questions usually state a need and ask for the tool.

<!-- section: reports-data | objectives: 5.2.1 -->
## Reports, dashboards and exports

Intune sorts its reports into four types. The type tells you where to look:

| Type | Purpose | Example and location |
| --- | --- | --- |
| Operational | Fresh data to act on now | Noncompliant devices, Enrollment failures: **Devices > Monitor** |
| Organizational | Overall state, for managers | Device compliance: **Reports > Device compliance > Reports** |
| Historical | Trends over time | Device compliance trends, over 30 days |
| Specialist | Raw data for your own reports | Log Analytics and workbooks: **Reports > Azure Monitor** |

Organizational reports show the last generated data. Set the filters (compliance status, OS, ownership), then select **Generate report** or **Generate again**. An export keeps your filters and your search. The least privileged built-in role that reads reports is **Read Only Operator**.

Three compliance reports are often confused:

| Question | Report |
| --- | --- |
| Which setting makes each device noncompliant? | Noncompliant devices and settings (one row per device and per setting) |
| Which devices have no compliance policy? | Devices without compliance policy |
| How many devices pass or fail each policy? | Policy compliance |

**Dashboards.** The **Dashboard** page is made of tiles. Edit the default dashboard, or create private ones from the tile gallery and share them.

**Getting data out of Intune:**

| Requirement | Tool |
| --- | --- |
| One-time file for a colleague | **Export** button of the report (CSV) |
| Scheduled export by a script | Graph `exportJobs` API |
| Custom KQL queries, interactive reports, alerts | Diagnostic settings to **Log Analytics**, then **workbooks** |
| Feed a third-party SIEM such as Splunk | Diagnostic settings to **Event Hubs** |
| Keep logs for years at low cost | Diagnostic settings to a **storage account** |
| Historical Power BI reports on devices, apps and policies | **Intune Data Warehouse** (OData feed, refreshed daily) |

Diagnostic settings (**Reports > Diagnostic settings**) need an Azure subscription and the Intune Administrator role. Four log categories are available:

| Category | Content | Delay |
| --- | --- | --- |
| `AuditLogs` | Who created, changed, deleted or assigned what | Sent immediately |
| `OperationalLogs` | Enrollment successes and failures, noncompliant devices | Sent immediately |
| `DeviceComplianceOrg` | Compliance state of every device | Exported once every 24 hours, up to 48 hours |
| `IntuneDevices` | Device inventory and status | Exported once every 24 hours, up to 48 hours |

In Log Analytics, each category fills a table whose name starts with `Intune`. This query, usable in a workbook, counts devices by their latest known state:

```kusto
IntuneDeviceComplianceOrg
| where TimeGenerated > ago(3d)
| summarize arg_max(TimeGenerated, ComplianceState, OS) by DeviceId
| summarize Devices = count() by OS, ComplianceState
| order by Devices desc
```

An export through Graph is asynchronous: create the job, poll it until its `status` is `completed`, then download the ZIP file from its temporary `url`.

```powershell
$uri  = "https://graph.microsoft.com/v1.0/deviceManagement/reports/exportJobs"
$body = @{
  reportName = "Devices"
  format     = "csv"
  select     = @("DeviceName", "OS", "OSVersion", "LastContact", "UPN")
} | ConvertTo-Json

$job = Invoke-MgGraphRequest -Method POST -Uri $uri -Body $body
do {
  Start-Sleep -Seconds 10
  $job = Invoke-MgGraphRequest -Method GET -Uri "$uri/$($job.id)"
} until ($job.status -in "completed", "failed")
```

Always list the columns in `select`: default columns can change. The API accepts 100 requests per minute for the tenant, of which 48 per application and 8 per user.

> **Exam trap.** Workbooks need data in Log Analytics, so an Azure subscription and a diagnostic setting come first. The Data Warehouse needs neither.

<!-- section: endpoint-analytics | objectives: 5.2.2, 5.2.4 -->
## Endpoint analytics: setup and scores

**Endpoint analytics** measures the user experience on Windows devices managed by Intune, co-managed, or attached from Configuration Manager. At the first opening of **Reports > Endpoint analytics**, you choose which devices send data, and Intune assigns them a Windows health monitoring profile named **Intune data collection policy**. Other prerequisites:

- Windows Pro, Pro Education, Enterprise or Education, joined or hybrid joined to Microsoft Entra ID.
- The Connected User Experiences and Telemetry service running, and access to `*.events.data.microsoft.com`.
- At least one restart, then up to 24 hours before data appears.

Every score goes from 0 (poor) to 100 (excellent). The **Endpoint analytics score** is a weighted average of three reports:

| Report | What it measures | Data window |
| --- | --- | --- |
| Startup performance | Boot and sign-in time | Events of the last 29 days |
| Application reliability | Crashes of desktop applications compared with their use | Last 14 days |
| Work from anywhere | Share of devices ready for remote work: Windows version, cloud management, cloud identity, cloud provisioning | Devices active in the last 29 days |

Read a score with its context:

- **Baselines.** Compare with **All organizations (median)** or with your own baseline, a snapshot of your current metrics. A tenant can hold 20 baselines. A score turns red when it falls below the baseline by more than the **regression threshold** (10% by default).
- **Insights and recommendations.** A prioritized list with the number of points each fix would bring.
- **Device scores and Model scores.** Find the bad devices, or the model to replace first.
- **Insufficient data** means fewer than five devices are reporting.

**Advanced Analytics** (additional license) adds Resource performance (CPU and RAM), Battery health, Anomalies, the device timeline, device query, and **device scopes**, which limit reports to the devices that carry one scope tag.

> **Exam trap.** Scope tags limit the device lists an administrator sees, but the overall scores are calculated on all devices in the tenant. To get scores for one subsidiary, use a device scope (Advanced Analytics).

<!-- section: performance-reliability | objectives: 5.2.2, 5.2.4 -->
## Read startup, restart and application metrics

**Startup performance.** The startup score combines two scores:

| Score | Measures | Excluded |
| --- | --- | --- |
| Boot score | From power-on to the sign-in screen | Update phases |
| Sign-in score | From entering credentials to a responsive desktop | First sign-in, and the one right after a feature update |

| Finding | Action |
| --- | --- |
| Slow core boot on devices with a hard disk drive | Replace the drive with an SSD |
| Long Group Policy time | Move the settings to Intune (Group Policy analytics, security baselines) |
| Slow desktop, high impact in **Startup processes** | Remove or delay the application that starts at sign-in |

**Restart frequency** is a tab of the same report. It shows restarts per device over 30 days, in six categories:

| Category | Type | How to read it |
| --- | --- | --- |
| Stop errors | Abnormal | Windows crashed; the most severe. Look at the stop code in the device's restart history |
| Long power button press | Abnormal | The user forced a restart, often after a freeze |
| Unknown | Abnormal | Any other abnormal shutdown |
| Update | Normal | About one a month is expected. Fewer: devices are not patched. More: too many interruptions |
| Shutdown (no update) | Normal | Saves power; not a sign of a problem |
| Restart (no update) | Normal | Should be close to zero |

**Application reliability.** The key metric is the **mean time to failure**: total usage duration divided by the number of crashes over 14 days. It makes applications comparable: 20 crashes in 10,000 hours is better than 5 crashes in 100 hours. The application score also takes total usage into account, so widely used applications weigh more.

The **App versions** tab compares crashes by version, to decide whether to update or roll back; **OS versions** shows whether a Windows version is the cause.

> **Exam trap.** A device that crashes every day may have an excellent startup score: check restart frequency and Stop errors as well.

<!-- section: remediations | objectives: 5.2.2, 5.2.3 -->
## Detect and fix problems with Remediations

**Remediations** (formerly Proactive Remediations) are script packages: a detection script and, optionally, a remediation script. They are under **Devices > Manage devices > Scripts and remediations**.

| Detection script result | What happens |
| --- | --- |
| `exit 1` | Issue found: the remediation script runs |
| `exit 0` or any other code (even with no output) | Issue not found: nothing runs |

```powershell
# Detection: is the Print Spooler service stopped?
$svc = Get-Service -Name "Spooler" -ErrorAction SilentlyContinue
if ($svc -and $svc.Status -ne "Running") {
  Write-Output "Spooler is $($svc.Status)"
  exit 1
}
Write-Output "OK"
exit 0
```

```powershell
# Remediation: start the service
try {
  Start-Service -Name "Spooler" -ErrorAction Stop
  Write-Output "Spooler started"
  exit 0
}
catch {
  Write-Output $_.Exception.Message
  exit 1
}
```

Prerequisites and limits:

- Windows Enterprise E3 or E5, Education A3 or A5, or VDA license for the users (Microsoft 365 F3, E3 and E5 include it). An Intune Administrator confirms the licensing before the first use.
- Devices joined or hybrid joined to Microsoft Entra ID, enrolled in Intune or co-managed.
- 200 script packages, 2,048 characters of output, UTF-8 files (without BOM if the signature check is on). No restart command and no secret in the scripts.

Each assignment has a schedule:

| Schedule | Use |
| --- | --- |
| Once | One run at a given date and time |
| Hourly | Every n hours, fewer than 24 |
| Daily | At a given time, with an interval in days for heavy scripts |

Times are the device's local time unless you select **Use UTC**. A missed run happens as soon as possible once the device is online. Devices fetch new packages every eight hours, after a restart and at sign-in.

For one device right now, use the **Run remediation** device action. The package does not have to be assigned, but the device must be online and reachable through Windows Push Notification Services; Help Desk Operator has the permission.

**Monitoring.** The package overview shows detection and remediation results; **Device status** gives the details and the output, which you can export to CSV. For recurring scripts, a device reports changes, and otherwise only every seven days.

> **Exam trap.** A platform script runs once. If the stem says "every day" or "only if the problem exists", the answer is Remediations. If it says "block access", the answer is custom compliance with Conditional Access.

<!-- section: tenant-health | objectives: 5.2.5 -->
## Monitor tenant health and service communications

**Tenant administration > Tenant status** has three tabs:

| Tab | Content |
| --- | --- |
| Tenant details | Name, location, MDM authority, service release, licensed users |
| Connector status | Health of Apple VPP, the Apple push certificate, Windows Autopilot and other connections |
| Service health and message center | Incidents and advisories, issues that need your action, announced changes |

| Connector state | Certificate or token | Last synchronization |
| --- | --- | --- |
| Healthy | Does not expire in the next 7 days | Less than 1 day ago |
| Warning | Expires within 7 days | More than 1 day ago |
| Unhealthy | Expired | 3 days ago or more |

Two sources of service information answer different questions:

| | Service health | Message center |
| --- | --- | --- |
| Question | Is something broken now? | What is going to change? |
| Content | **Incident** (service or major function unavailable), **advisory** (limited impact, service available) | New features, planned maintenance, retirements, required actions |
| Email | **Customize > Email**: up to two addresses, by service and by type | **Preferences > Email**: weekly digest, major updates, data privacy |

Email preferences are set in the **Microsoft 365 admin center** (**Health**), not in Intune. In Intune, Service Support Administrator is enough to read both; Message Center Reader reads only the messages.

**Audit logs** (**Tenant administration > Audit logs**) record who changed what. Auditing is always on and cannot be disabled. The date filter of the admin center goes back one year at most; Graph can return two years of events.

**Operational baselines.** To recognize an abnormal value, you need a normal one. Record a reference after a stable period: an Endpoint analytics baseline with the date in its name, the usual compliance rate (Device compliance trends), the usual number of enrollment failures. Create a new one before a major rollout, then compare.

> **Exam tip.** When a problem hits many devices at the same moment and nothing changed on your side, check Service health first, then the audit logs, and only then the policies.

<!-- section: alerts-notifications | objectives: 5.2.6 -->
## Alerts and notifications

Intune has no single alert engine. Choose according to who must be told, and about what:

| Requirement | Solution |
| --- | --- |
| Tell the **user** that the device is noncompliant | Compliance policy, action for noncompliance: email or push notification |
| Tell the **administrators** as well | The same email action, with one or more Entra groups as additional recipients |
| Alert on compliance drift, enrollment failures or policy changes across the fleet | Logs to Log Analytics, then an **Azure Monitor log search alert rule** with an action group |
| Alert on Cloud PC provisioning or connection failures | Windows 365 alert rules: **Tenant administration > Cloud PC Alerts** (console and email) |
| Be told about a Microsoft outage | Service health email |
| Find crash regressions without setting thresholds | **Anomalies** report (Advanced Analytics) |

**Actions for noncompliance.** Every compliance policy contains **Mark device noncompliant** at day 0; a later day gives a grace period. You can add:

- **Send email to end user**: create the notification message template first. The email goes to the address in the user's profile, not to the UPN, normally within 6 hours.
- **Send push notification**: Android and iOS/iPadOS only, fixed text, no delivery guarantee.
- **Remotely lock** the device (not on Windows), or **add it to the retire list**, where an administrator must still confirm the retirement.

The schedule is in days, in steps of 0.25 (6 hours). Repeat an action with several schedules to send reminders.

**Azure Monitor alert rule.** The steps, in order:

1. Create a diagnostic setting that sends the right category to a Log Analytics workspace.
2. Write and test the KQL query.
3. Create the log search alert rule: query, threshold, frequency (1 minute to 24 hours), severity.
4. Attach an **action group**: email, SMS, webhook, Azure function or logic app. It can also email everyone who has a given role on the subscription.

**Split by dimensions** fires one alert per value, for example per platform. During planned maintenance, an **alert processing rule** suppresses the notifications while the alerts are still recorded.

| To detect | Table to query |
| --- | --- |
| Compliance drift | `IntuneDeviceComplianceOrg` |
| Enrollment failures | `IntuneOperationalLogs` |
| A policy changed or deleted | `IntuneAuditLogs` |

Look at the values in your own tenant before you set a filter and a threshold:

```kusto
IntuneOperationalLogs
| where TimeGenerated > ago(1d)
| summarize Events = count() by OperationName, Result
| order by Events desc
```

**Configuration conflicts.** A conflict appears when two policies give different values to the same setting and Intune cannot choose. Use the **Configuration policy assignment failures** report (**Devices > Monitor**), then open the device, **Device configuration**, and the row in **Conflict** state: Intune lists every policy that contains the setting. Fix the values or the assignments. To be warned early, create an alert on policy changes in the audit logs.

> **Exam trap.** A rule on `IntuneDeviceComplianceOrg` cannot be real time: this data is exported once a day and can take 48 hours. For a quick message about one device, use the action for noncompliance; for enrollment failures and changes, the logs are sent immediately.

<!-- section: key-points -->
## Key points

- Operational reports are under **Devices > Monitor**, organizational and historical ones under **Reports**. Log Analytics, workbooks and alerts need a diagnostic setting and an Azure subscription.
- Endpoint analytics score = Startup performance + Application reliability + Work from anywhere, compared with a baseline (regression threshold 10%).
- Mean time to failure = usage duration divided by crashes. Stop errors are the most severe restarts; about one update restart a month is normal.
- Remediations: `exit 1` triggers the fix; schedule once, hourly or daily; **Run remediation** for one online device.
- Service health = current incidents; Message center = coming changes; emails are configured in the Microsoft 365 admin center.
- User notification = action for noncompliance. Administrator alert across the fleet = Azure Monitor alert rule on Intune logs.
