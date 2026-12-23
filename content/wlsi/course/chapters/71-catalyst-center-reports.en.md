On Monday morning, the director asks three questions. How many visitors used the network last month? Which access points work too hard? Did anybody see an unknown access point? The dashboards of Catalyst Center answer for today. A **report** answers for a period, in a file that can be sent, archived and compared. This chapter covers objective 7.1.1: choose the right report, set its scope, format, schedule and delivery, read the result, and avoid the limits that make a report empty or incomplete. The names come from the 3.3.x guides of Catalyst Center.

<!-- section: report-or-dashboard | objectives: 7.1.1 -->
## Report or dashboard?

| Need | Tool |
| --- | --- |
| One user has a problem now | **Client 360** (chapter 75) |
| Which problems are open today? | **Issues** in Assurance (chapter 72) |
| An unknown access point must be found and handled | **Rogue and aWIPS** dashboard (chapter 72) |
| Trend over weeks, capacity planning, proof for an audit | **Report** |
| A list to open in a spreadsheet or another tool | **Report** in CSV, JSON or Tableau Data Extract |

Cisco names four typical uses: capacity planning, changes in usage, operational follow-up (upgrades, failed provisioning), and network health.

A report uses data that Catalyst Center **already collected**. It doesn't start a measurement. The first condition is therefore the same for all reports: a successful **Discovery**, with the devices in the inventory. A controller that was added yesterday can't give the usage of last month.

> **Exam tip.** "Every Monday", "for the last three months", "send it to the managers" and "open it in Excel" point to a report. "Right now" and "this client" point to a dashboard.

<!-- section: choose-template | objectives: 7.1.1 -->
## Choosing the category and the template

A report starts from a **template**, inside a category. These are the ones that a wireless engineer needs:

| Category | Template | What it gives | Formats |
| --- | --- | --- | --- |
| **Executive Summary** | Executive Summary | Devices, clients and issues, for managers | PDF |
| **Access Point** | AP | List of access points with details | CSV, TDE, JSON |
| | AP Radio | List of radios with details | CSV, TDE, JSON |
| | AP - Usage and Client Breakdown | Traffic and clients, by operating system, SSID and VLAN | PDF, CSV, TDE, JSON |
| | Worst Interferers | Interferers by radio, sorted by severity | CSV, TDE, JSON |
| | AP RRM Events | RRM events by access point | CSV, TDE, JSON |
| **Client** | Client Summary | Number and health of clients | PDF |
| | Client Trend | Number of clients and traffic over time | PDF |
| | Top N Summary | Locations with the most clients, and with the most clients in poor health | PDF |
| | Unique Clients and Users Summary | Distinct clients and users, by protocol, vendor, SSID and VLAN | PDF |
| | Client Detail, Client Session | One line per client, or per wireless session | CSV, TDE, JSON |
| | Busiest Client | Clients sorted by traffic | CSV, TDE, JSON |
| | Client Roam Events | Roaming events | CSV, TDE, JSON |
| **Network Devices** | Channel Change Count, Transmit Power Change Count | Number of changes on the radios | CSV, TDE, JSON |
| **Rogue and aWIPS** | Threat Detail, New Threat | All threats, or the newly seen ones | CSV, TDE, JSON |
| | Rogue Additional Detail | Details by BSSID, with the switch port of a rogue on wire | CSV, TDE, JSON |

TDE means Tableau Data Extract. Look at the pattern of the client reports: a **summary or a trend** is a PDF, and a **list** is a CSV, TDE or JSON file. So "a PDF with one line per client session" isn't possible.

Four pairs are easy to confuse:

- **Client Session or Unique Clients.** One phone that connects ten times is ten sessions and one client.
- **AP or AP Radio.** The channel and the load belong to a radio. An access point has several.
- **AP RRM Events or Channel Change Count.** The first lists the events. The second counts the channel changes of the radios.
- **Worst Interferers or Threat Detail.** Microwave ovens are in the first; foreign access points are in the second. The Worst Interferers template works with Catalyst 9800 controllers, and filters out three types: BT Link, BT Discovery and BLE Beacon.

Other categories exist for the whole network: Inventory, SWIM (software images), Compliance, Configuration Archive, Audit Log, License, End of Life, Security Advisories and ROI.

<!-- section: generate | objectives: 7.1.1 -->
## Generating a report, step by step

In the menu, open **Reports**, choose a category and a template. The header of each template opens a **sample**: look at it before you generate anything. **Generate** starts the assistant:

| Step | What you decide | Points to check |
| --- | --- | --- |
| **Template** | Category and template | – |
| **Scope** | Name, filters and **time range** | The filters change with the template |
| **File type** | PDF, CSV, TDE or JSON | With CSV, TDE and JSON, **Fields** selects the columns |
| **Schedule** | One time, or recurring | – |
| **Delivery and notification** | None, email or webhook | The destination must exist first |
| **Summary** | Review, then generate | – |

**Delivery** has the most details:

| Choice | Limit | Prerequisite |
| --- | --- | --- |
| **None** | Download it yourself in the list of generated reports | – |
| **Email, link** | Up to 20 addresses | SMTP server in the system settings |
| **Email, attachment** | For a **PDF** report: up to 20 MB, up to 10 addresses | The same |
| **Webhook** | Sends the **status**: in queue, in progress, success | Webhook destination in the system settings |

With email, Catalyst Center can send three messages for each run: queued, in progress and completed. Clear the check boxes of the messages that nobody needs.

A person who receives a link must still open Catalyst Center. For an auditor without an account, send a PDF as an attachment, or download the file and send it yourself.

> **Exam trap.** "Attach the monthly PDF for 14 managers" can't be done with one report: an attachment stops at 10 addresses. Choose the link. For a list in CSV, plan the link too: the guide describes the attachment of a template report for PDF only. And if no email arrives at all, check the SMTP server before the report: the report may be ready in the list.

<!-- section: limits | objectives: 7.1.1 -->
## Limits: time, rows and copies

**How far back?**

| Report | Period available |
| --- | --- |
| Client Summary, Client Detail, Client Trend, Unique Clients and Users Summary | Up to **180 days** |
| Other client reports, such as Client Session | Up to **90 days** |
| Access point reports | Up to **90 days** |
| Executive Summary | Up to **90 days** |

To compare this December with last December, you can't ask Catalyst Center in December. Schedule a monthly report and keep the files.

**How many rows?** Each report has a maximum. If your scope goes beyond it, the interface tells you, and you must **narrow the scope**: one site instead of all, one SSID, or a shorter period.

**How many copies?** Catalyst Center keeps the last **seven** runs of a report. Older ones are deleted. With a daily report, the file of the second Monday of the month has disappeared at the end of the month. Export what you must keep.

> **Exam trap.** "The daily report has run since January, but only one week is available." This is normal, and a bigger time range doesn't bring the old files back. Archive them outside Catalyst Center.

<!-- section: manage | objectives: 7.1.1 -->
## Managing generated reports

The page of generated reports shows each report with its schedule, last run, format and number of copies. The status tells you what to do:

| Status | Meaning |
| --- | --- |
| **Not Initiated** | Scheduled, not started yet |
| **In Queue**, **In Progress** | Wait |
| **Completed** | Ready to download |
| **Error** | Click it to read the reason |
| **Expired** | The file is no longer in Catalyst Center |

| Action | Effect |
| --- | --- |
| **Run Now** | One more run, outside the schedule. If seven copies exist, the oldest one goes |
| **Edit** | Changes the settings. **Save** then **deletes all the previous copies**, even if you changed nothing |
| **Duplicate** | New report with the same settings; the original doesn't change |
| **View Config** | Shows the settings and the schedule, read-only |

So when a manager asks for one more site in the monthly report, use **Duplicate** if the old files still matter, or download them before you use **Edit**.

<!-- section: flexible | objectives: 7.1.1 -->
## Flexible reports

When no template fits, a **flexible report** lets you build one:

1. Choose an **entity**: AP, Client, Network Device, AP Ethernet Interface, Network Interface, PoE or SWIM.
2. Choose a **type**: **Trend** (over time), **Top N** (the highest), **Summary** or **Distribution** (by value).
3. Choose the attributes, the filters and the sort order.

The format is **CSV only**, and several parts can be downloaded in one ZIP file. AP, client and network device reports go back up to 180 days. PoE reports go back 30 days. A report on AP Ethernet interfaces looks at the last 30 days, and covers 24 hours at most.

Example: "the twenty access points with the most clients, each week". This is a Top N on the AP entity, with a recurring schedule. If the same request says "in PDF", a flexible report isn't the answer.

<!-- section: read-report | objectives: 7.1.1 -->
## Reading a report: a case

A university library complains every afternoon. The engineer generates two reports for the same week and the same building. From **Channel Change Count** and **AP - Usage and Client Breakdown**, they keep these values:

| Access point | Channel changes, 5 GHz | Clients, highest number | Traffic |
| --- | --- | --- | --- |
| LIB-AP1 | 2 | 38 | 210 GB |
| LIB-AP2 | 3 | 41 | 230 GB |
| LIB-AP3 | **56** | 35 | 90 GB |
| LIB-AP4 | 1 | 12 | 70 GB |

Total traffic is 210 + 230 + 90 + 70 = 600 GB. `LIB-AP3` carries 15 % of it, while `LIB-AP2` carries about 38 % with a similar number of clients.

What does this say?

- The load isn't the cause. `LIB-AP2` has more clients and more traffic, and is stable.
- `LIB-AP3` changes channel eight times a day (56 ÷ 7). Each change can interrupt its clients.
- The reports don't say **why**. Continue with **AP RRM Events** for the reason of the changes, and with **Worst Interferers** for this radio.

If an interferer appears at the same hours, chapter 73 takes over. After the correction, generate the same report for the next week: the number of changes is the proof.

A second reading rule concerns **location**. In the rogue and aWIPS report, a location filter set to **Global** keeps only the threats seen by access points that are **assigned** to a site. To include the access points that nobody assigned, leave the location filter **empty**.

<!-- section: problems | objectives: 7.1.1 -->
## When the report is wrong or empty

| Symptom | Check |
| --- | --- |
| Empty report for a new site | Discovery, then the date when the devices were added |
| Rogues seen on the controller are missing in the report | Location filter **Global**, and access points without a site |
| The interface refuses the scope | Too many rows: narrow the site, SSID or period |
| Report ready, no email | SMTP server, address, or delivery set to None |
| CSV without the column that you need | **Fields**, in the file type step |
| All old copies disappeared | Somebody opened the report with **Edit** and saved it |

<!-- section: key-points -->
## Key points

- Report: a period, a file, a schedule. Dashboard: now, one device or one client.
- Client reports: summaries and trends in PDF, lists in CSV, TDE or JSON.
- PDF attachment: 20 MB, 10 addresses. Link: 20 addresses. A webhook sends the status.
- 180 days for four client reports; 90 days for the other client reports and the access point reports.
- Seven copies are kept. Saving after *Edit* deletes them; *Duplicate* doesn't.
- Flexible report: your own entity and type, CSV only.
- Rogue report: an empty location filter includes the access points without a site.
