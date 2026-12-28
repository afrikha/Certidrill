Once a report is ready, it moves to the Power BI service: you publish it to a workspace, keep its data fresh, and choose how readers receive it. Exam questions give an audience, a license and a constraint, then ask for the distribution method, the refresh setting or the type of gateway. Most answers come down to a few limits and to knowing who is allowed to do what.

<!-- section: workspaces | objectives: 4.1.1 -->
## Create and configure a workspace

A workspace is the place where a team stores and edits its semantic models, reports and dashboards. You create it **in the service, not in Power BI Desktop**, and you need a Pro or Premium Per User (PPU) license. The creator becomes its first Admin, and the administrator of the organization can restrict who creates workspaces.

| Setting | What it does |
| --- | --- |
| Contact list | Who is notified about problems in the workspace; the workspace Admins by default |
| License mode | Pro, PPU, or a Premium or Fabric capacity |
| Workspace OneDrive | Links the document library of a Microsoft 365 group; its permissions **aren't synchronized** with the workspace |
| Secure update | Lets Contributors update the workspace app |

The license mode decides who can read the content:

| Workspace on | Readers need |
| --- | --- |
| Shared capacity (Pro) | Pro or PPU |
| PPU | PPU |
| F64 or higher, or a P capacity | A free license is enough, with the Viewer role or access through an app |
| A Fabric capacity smaller than F64 | Pro |

> **Exam trap.** Moving a workspace to an F2 capacity gives access to Fabric features, but it doesn't let free users read reports. That needs **F64 or higher**, or a P capacity.

<!-- section: publish-update | objectives: 4.1.3 -->
## Publish, import and update content

**Publish** in Power BI Desktop creates two items in the workspace: a semantic model and a report. You need the Contributor role or higher.

- Publishing a file with the same name again **replaces** the semantic model and the report. Power BI warns you when other content depends on the model.
- If the workspace already holds several semantic models with that name, publishing can fail.
- Changes that you make in the service **aren't written back** to your .pbix file. The next publish overwrites them.
- A column that you rename or delete in Desktop can break visuals in other reports built on the same model.
- If you publish with a new data source, enter its credentials in the service before the next refresh.

You can also **import** files directly into a workspace: .pbix files, Excel workbooks and .csv files. The location of the file decides how it is updated:

| File stored in | Update in the service |
| --- | --- |
| OneDrive for work or school, or SharePoint: Excel workbook | Synchronized about **every hour** |
| OneDrive for work or school, or SharePoint: .pbix file | New semantic models use **Restrict updates**: changes to the file arrive only when the owner refreshes the model manually |
| A local folder | None: upload the file again |

To synchronize a .pbix file about every hour, open the semantic model settings, expand **Sync with OneDrive and SharePoint** and select **Automatic updates**. An administrator can block this choice for the whole organization. Models created before this setting existed keep the hourly synchronization (**Default updates**).

> **Exam trap.** A new page saved in a .pbix file on SharePoint doesn't appear in the service by itself: select **Automatic updates**. Synchronization copies only the **file**. The data that the file imports from a database still needs a scheduled refresh.

<!-- section: dashboards | objectives: 4.1.4 -->
## Create dashboards

A dashboard is a **single page of tiles**, created only in the service. It brings together the key figures of several reports.

| | Report | Dashboard |
| --- | --- | --- |
| Pages | One or more | One |
| Sources | One semantic model | Several reports and semantic models |
| Created in | Desktop or the service | The service only |
| Slicers and filters | Yes | No |
| Data alerts on tiles | No | Yes |

You fill a dashboard by **pinning**:

- **Pin a visual**: the tile shows the visual as it was formatted at that moment. If you later change the chart type in the report, the tile doesn't follow. Selecting the tile opens the report.
- **Pin a live page** (More options > Pin to a dashboard): the whole page is pinned, stays interactive with its slicers, and reflects later changes to the report.

You can also add images, text, videos and web content as tiles.

> **Exam trap.** "Readers must filter the data on the dashboard itself" calls for a pinned **live page**. A dashboard has no slicer of its own.

<!-- section: apps | objectives: 4.1.2 -->
## Configure and update an app

A **workspace app** packages the content of a workspace for a large audience. There is **one per workspace**, and it has a published version separate from the workspace:

1. Prepare the content in the workspace, which serves as the staging area.
2. Select **Create app** and fill the three tabs: **Setup** (name, logo, contact), **Content** (items and navigation) and **Audience** (who sees what).
3. Publish, then share the app link.
4. After each change, select **Update app**. Until then, readers keep the previous layout.

**Audiences** show different content to different groups from the same app, with up to **25 audiences** per app. Content is visible or hidden for each one, and content that you add to the app later is **hidden by default**. Two advanced options decide whether app users can share the semantic models and whether they can build their own content on them.

| Action on the workspace app | Role |
| --- | --- |
| Publish, unpublish, change who has access | Admin or Member |
| Update the content | Admin or Member; Contributor if the workspace setting allows it |

Unpublishing removes the app for everybody and leaves the workspace content in place.

**Org apps** are the newer version, created as Fabric items. A workspace can hold several, each with its own access, and changes appear as soon as you **save** them, with no publication step.

> **Exam trap.** A report layout corrected in the workspace isn't visible to app users until somebody selects **Update app**. Refreshed data, on the other hand, appears without an update, because the app reads the same semantic model.

<!-- section: distribution | objectives: 4.1.5 -->
## Choose a distribution method

| Requirement | Method |
| --- | --- |
| Colleagues must edit the content with you | Workspace role |
| Hundreds of readers need several reports with simple navigation | App |
| Two managers need a single report | Share the report |
| A team discusses the report in its channel | Microsoft Teams tab |
| The report must appear on an internal page, with sign-in | Embed in SharePoint Online or in a secure portal |
| Anybody on the internet can see the figures, with no sign-in | Publish to web |
| A partner in another company needs one report | Share with a Microsoft Entra B2B guest, if the administrator allows it |

A share link has three possible audiences: **people in your organization** (guests excluded), **specific people** (guests included), and **people with existing access**, which grants nothing new. The two other links give at least read access.

> **Exam trap.** **Publish to web** has no authentication. It is never right for confidential data, and it doesn't work with row-level security.

<!-- section: subscriptions-alerts | objectives: 4.1.6 -->
## Subscriptions and data alerts

A **subscription** sends an email on a schedule. A **data alert** warns you when a value crosses a threshold.

| | Subscription | Data alert |
| --- | --- | --- |
| Works on | Reports, dashboards, paginated reports | **Card, KPI and gauge** tiles on a dashboard |
| Trigger | Hourly, daily, weekly, monthly or after a data refresh | A numeric value above or below a limit, checked when the data refreshes |
| Sent to | You and other people | **You only** |
| Limit | 24 per report or dashboard, unlimited for a paginated report | At most one notification per hour or per 24 hours |

- A Viewer can create a subscription for themselves. Subscribing **other people** needs a Pro or PPU license and the Contributor role or higher.
- A subscription ends after **one year** by default. The "after data refresh" frequency sends one email a day, after the first refresh.
- The image is generated with the access of the **subscription owner**, so everybody receives the owner's rows, even with row-level security.
- A full report as an attachment needs a workspace on a Premium capacity or PPU.
- Alerts on report visuals, sent by email or in Teams, are created with **Set alert** in the service and rely on Fabric **Activator**. They need a Fabric capacity.

> **Exam trap.** If **Manage alerts** is missing on a tile, look at the visual type. A bar chart or a table has no data alert: pin a card, a KPI or a gauge.

<!-- section: endorsement | objectives: 4.1.7 -->
## Promote or certify content

Endorsement tells readers which content they can trust. It applies to semantic models, dataflows, reports and apps, but **not to dashboards**.

| | Promoted | Certified |
| --- | --- | --- |
| Meaning | The author considers it ready to share | It meets the quality standards of the organization |
| Who can apply it | Anyone with write permission on the content | Only the reviewers **authorized by the administrator** |
| Prerequisite | None | The administrator enables certification |

Both are set in the item settings, under **Endorsement**. An owner who isn't an authorized reviewer can only request certification.

If the tenant settings allow it, a workspace Admin or Member can also make an endorsed semantic model **discoverable**. Users without access then find it in the OneLake catalog and can request access to it.

> **Exam trap.** Endorsement is a badge. It grants no access, and a workspace Admin can't certify content if the Power BI administrator didn't add them to the reviewers.

<!-- section: gateways | objectives: 4.1.8 -->
## Know when a gateway is required

A gateway lets the service reach data that isn't available from the internet. It uses outbound connections only, so you don't open any inbound port.

| Data source | Gateway in the service |
| --- | --- |
| SQL Server or a shared folder on the company network | Yes |
| A database on a virtual machine or in a private virtual network | Yes |
| On-premises and cloud data combined in one query | Yes |
| Azure SQL Database with public access, SharePoint Online, OneDrive for work | No |
| Any source, while you work in Power BI Desktop | No |

| | Standard mode | Personal mode | Virtual network (VNet) |
| --- | --- | --- | --- |
| Users | Several | One | Several |
| Connections | Import, DirectQuery, live connection | **Import only** | Sources in an Azure virtual network |
| Installation | On a Windows machine, as a service; several can form a cluster for high availability | On your computer, as an application | None, managed by Microsoft |

A semantic model uses **one gateway connection**, so all its on-premises sources must be defined on the same gateway. The model owner must also be listed as a user of the data source on that gateway.

> **Exam trap.** A DirectQuery report on an on-premises SQL Server needs a gateway too, even without any scheduled refresh: each query goes through it. Personal mode is excluded.

<!-- section: scheduled-refresh | objectives: 4.1.9 -->
## Configure a scheduled refresh

A scheduled refresh concerns models in **Import** mode. In the semantic model settings, work in this order: gateway connection if needed, data source credentials, parameters, then the schedule with its time zone and times. Failure notifications go to the owner and to the contacts that you add.

| Limit | Shared capacity (Pro) | Premium, Fabric or PPU |
| --- | --- | --- |
| Scheduled refreshes per day | **8** | **48** |
| Maximum duration | 2 hours | 5 hours on a Premium capacity |

- Only the **owner** of the semantic model sets the credentials and the schedule. A colleague who has to change them uses **Take over** first.
- A refresh starts within about 15 minutes of its time slot, and up to an hour late when the service is busy.
- The schedule is disabled after **four consecutive failures**, and at once when an error can't be fixed by a retry, such as expired credentials.
- It is paused after **two months** without any visit to a report or dashboard built on the model.
- The interface has no monthly frequency. Use Power Automate or a pipeline.

| Symptom | First thing to check |
| --- | --- |
| The gateway isn't offered in the settings | You aren't listed as a user of its data source, or the gateway is offline |
| Refresh fails after a password change | The data source credentials in the settings |
| Refresh fails after a column was renamed in the source | The query: correct it in Desktop and publish again |

> **Exam tip.** "Data must be refreshed every 30 minutes" is 48 times a day. The answer is a Premium, Fabric or PPU workspace, because Pro stops at 8.

<!-- section: key-points -->
## Key points

- Create workspaces in the service with a Pro or PPU license. Free readers need F64 or higher, or a P capacity.
- Publishing the same file name replaces the model and the report. Changes made in the service don't return to the .pbix file.
- A new model from a .pbix file on OneDrive or SharePoint isn't synchronized every hour until you select **Automatic updates**.
- A dashboard is one page, in the service only, with no slicer unless you pin a live page.
- Workspace app: one per workspace, up to 25 audiences, and layout changes appear only after Update app.
- Workspace role to edit together, app for a large audience, share for one item, Publish to web only for public data.
- Alerts work on card, KPI and gauge tiles and are personal. Subscriptions show the owner's data.
- Promoted needs write permission; certified needs an authorized reviewer.
- A gateway is needed for on-premises and private network sources. Personal mode is for one user and Import only.
- 8 scheduled refreshes a day on Pro, 48 on PPU, Premium and Fabric. Four failures disable the schedule.
- References: [Workspace apps](https://learn.microsoft.com/power-bi/collaborate-share/service-create-distribute-apps), [Ways to share](https://learn.microsoft.com/power-bi/collaborate-share/service-share-dashboards), [On-premises data gateway](https://learn.microsoft.com/power-bi/connect-data/service-gateway-onprem), [Data refresh](https://learn.microsoft.com/power-bi/connect-data/refresh-data).
