This chapter covers **dashboards and reports** (3.2) and the analysis of **events and the network map** (3.4) in the Management Center. Items describe a need ("a weekly PDF for the managers", "which hosts received this file", "why does this connection have no byte count") and ask for the right view, report type, logging option or field. Events exist only if policies are deployed and logging is enabled.

<!-- section: monitoring-views | objectives: 3.2.1, 3.4.1 -->
## Dashboard, Context Explorer, events or report

| Tool | What it gives | Best for |
| --- | --- | --- |
| **Dashboard** | Customizable widgets that update on their own | Continuous monitoring |
| **Context Explorer** | One fixed page of linked graphs; reload it to see new data | Exploring recent activity with filters |
| **Unified events** | One table with connection, intrusion, file and malware events | Investigating one incident across event types |
| **Event workflows** | Pages for one event type, from summary to detail | The packet of an intrusion event, for example |
| **Report** | A document generated on demand or on a schedule | People who do not use the Management Center |

Context Explorer filters are temporary: they disappear when you leave the page. To keep them, bookmark the page: they are part of its URL.

Event pages use a **static** (fixed start and end), **expanding** (fixed start, end now) or **sliding** (always the last hour, for example) time window. In a search, commas separate alternatives, `!` excludes a value, all the fields must match, and text matches exactly unless you add `*`.

<!-- section: dashboards | objectives: 3.2.1 -->
## Configuring dashboards

A dashboard has one or more **tabs**, and each tab holds up to 15 **widgets**, which cannot be moved to another tab. The predefined dashboards (the Summary Dashboard is the default home page) can be used as they are, modified, or copied as the base of a custom dashboard.

- The **Custom Analysis** widget is the flexible one: choose a table (for example intrusion events), a field and an aggregation, apply a saved search as a filter, and display a bar graph (most frequent values) or a line graph (over time, with the field Time). A widget that stays red harms performance: remove it. The system configuration can disable this widget type for all users.
- The **time range**, from the last hour (default) to the last year, applies to the widgets that depend on time.
- **Refresh Page Every** reloads the page to show layout changes made elsewhere; it does not update the data. Widgets update on their own schedule, depending on the time range.

| Requirement | Setting |
| --- | --- |
| Only the author may see and change the dashboard | Save it as **private** (administrators can still open it) |
| Rotate through the tabs on a wall screen | **Change Tabs Every**, in minutes: 0 disables it, and **Refresh Page Every** must be greater |
| The wall screen logs out after an hour | The session timeout, not a dashboard setting: exempt the account from it, or change it |
| One widget is disabled for a colleague | The role: a Maintenance User cannot use Custom Analysis or Intrusion Events widgets, a Security Analyst (Read Only) can. Current Sessions is for administrators only |
| Widgets and tabs stand still, and a new time range has no effect | End the pause of the dashboard |

> **Exam trap.** The Interface Traffic widget shows only the management interface of the appliance. Its figures come from Snort, those of the health monitor from Lina: a difference is not a fault.

<!-- section: reports | objectives: 3.2.1, 3.4.1 -->
## Risk reports and standard reports

| | Risk report | Standard report |
| --- | --- | --- |
| Reader | Managers and other non-specialists | Analysts, auditors |
| Content | A summary of the risks found on your network, with recommendations | What the template asks for: tables, charts, details, text |
| Types | Advanced Malware, Attacks and Network risk reports | Predefined and custom templates |
| Format | HTML (print to PDF from the browser) | PDF, HTML, CSV; headers and footers in PDF only |
| Customization | Only title page values; standard templates do not apply | Sections, searches, fields, time window, parameters |
| Who generates it | Administrator, Security Analyst, Maintenance User | Administrator, Security Analyst |

In an Attacks risk report, only events with the impact Vulnerable are relevant attacks.

A **report template** defines the sections, the search behind each one, the presentation and the time window. Create it in one of four ways:

- from a blank template;
- by copying another template;
- **from an event view**;
- by **importing a dashboard, a workflow or a summary**: each widget or page becomes a section.

Bar and pie charts show the top or bottom values, a **line chart** works only with data over time, and a detail view is slow with many records. Each section inherits the global time window unless you give it its own; sections about assets, such as hosts, always need their own. Statistics tables accept only sliding windows.

A Security Analyst can edit only the templates that they created. A template of an ancestor domain is read-only: copy it into your domain.

**Input parameters** make one template serve many requests. Predefined parameters, such as the time window, fill themselves in. A user-defined parameter (a network, a device, a username) asks for a value when the report is generated; entering `*` removes the restriction.

> **Exam tip.** A monthly report for each of 12 branches does not need 12 templates: use one template with a network or device parameter.

Distribution: generate a report on demand or with a **scheduled task**, and send it by email. Email needs a **mail relay host** in the system configuration, and the recipient is set in the generation settings of the template: the email option of the scheduled task sends only the task status. Administrators see all the generated reports, other users only their own. After a change of remote storage, the reports of the old location are no longer listed. If the PDF option is unavailable and a warning triangle marks a section, that section requests too many records: reduce the count, or generate HTML or CSV.

<!-- section: connection-events | objectives: 3.4.1 -->
## Connection events and logging

A connection event describes a session: addresses, ports, application, URL, user, rule, action, reason, bytes. The content depends on **when the connection is logged**.

| Logged at | Contains | Typical for |
| --- | --- | --- |
| **Beginning** | What the first packet or packets reveal; no total bytes, no last packet time | Blocked connections, which have no real end |
| **End** | Everything from the beginning event plus session data | Allowed connections, detailed analysis, correlation and traffic profiles |

Log one, not both. Some connections are logged whatever the rule says:

- a **Monitor** rule always logs the end of the connection;
- connections with an intrusion, file or malware event are logged automatically, except intrusion events found by the **default action**: enable logging on the default action for those;
- traffic blocked by a decryption rule is logged at the end, because the first packet does not show whether traffic is encrypted.

A TCP connection that a **Trust** rule matches on its first packet gives only an end event, generated **one hour after the last packet**.

Read **Action** with **Reason**:

| Action and reason | What happened |
| --- | --- |
| Block, `IP Block`, `URL Block` or `DNS Block` | Security Intelligence blocked it before access control rules |
| Block, `Intrusion Block` | The intrusion policy blocked an exploit in a flow that the rule had sent to inspection |
| Block, `File Block` | The file policy blocked a file or malware |
| Allow, `User Bypass` | The user continued past an Interactive Block page |
| Fastpath | The prefilter policy bypassed inspection: little detail |
| Allow, `Pending Rule Match` | The connection ended before rule evaluation finished |

**Security-related connection events** are generated when Security Intelligence blocks or monitors a connection. Each one has an identical connection event, but the two are stored and pruned separately: when the ordinary events of an old incident are gone, look for the security-related ones.

**Original Client IP** shows the client behind a proxy, read from a header such as X-Forwarded-For, if the rule handles proxied traffic by its original client. Connection graphs use five-minute summaries: hosts outside the monitored network appear as `external`, and a drill-down from this value is empty.

> **Exam trap.** An empty user or URL field is often normal. Security Intelligence blocks before the user is identified, and an event logged at the beginning cannot contain what the first packets do not show.

<!-- section: intrusion-events | objectives: 3.4.1 -->
## Intrusion events: impact and result

An intrusion event records the triggered rule and, if packet transfer is enabled on the device, the packet, which you can download. Two ratings order the work:

- **Priority** comes from the rule, as set by Cisco Talos.
- **Impact** compares the event with **your** network map and vulnerability data. Use it to choose which event to open first.

| Impact | Color | Meaning |
| --- | --- | --- |
| Vulnerable (level 1) | Red | The host (source or destination) is in the network map and a vulnerability is mapped to it, or it may be compromised |
| Potentially vulnerable | Orange | The host is known and uses the targeted port or protocol, but no vulnerability is mapped |
| Currently not vulnerable | Yellow | The host is known, but the port is closed or the protocol is not used |
| Unknown target | Blue | The network is monitored, but the host is not in the network map |
| Unknown | Gray | Neither host is on a network monitored by network discovery |

Hosts known only from **NetFlow** have no operating system, so they never reach Vulnerable until you set it by host input.

> **Exam trap.** Gray everywhere for an internal server network is a **network discovery** problem, not an intrusion rule problem: the discovery policy does not include that network.

The **Inline Result** says what happened to the packet: *Dropped*, *Would have dropped* or *Partially dropped* (the packet may have been delivered, but its connection is now blocked). "Would have dropped" is explained by a passive or tap interface, an intrusion policy in **Detection** mode, or a connection that timed out. An empty value means that the rule was not set to drop.

After analysis, mark events as **reviewed**. They leave the default pages but stay in the database and in the statistics, with the name of the reviewer.

<!-- section: file-malware-events | objectives: 3.4.1 -->
## File and malware events, network file trajectory

- A **file event** records a file that a file rule detected or blocked, even a clean one.
- A **malware event** is added when Malware Defense identifies malware. The same file then has both events.
- A **retrospective malware event** appears when the cloud changes the disposition of a file detected in the last week. It contains the time, the new disposition, the SHA-256 hash and the threat name, but **no IP addresses**.
- Malware events from **Secure Endpoint** describe the endpoint (file path, application, user) without connection data such as ports. **Receiving IP** is the address of the endpoint. They have no file event.

When malware is inside an archive, the event of the archive may have no threat name: look at the events of the files inside it.

To answer "which hosts received this file?", open the **network file trajectory** of its hash (you can also search by file name or host IP address). Each row is a host, columns follow time, and vertical lines show transfers with their direction.

| Disposition | Meaning |
| --- | --- |
| Malware | Classified by the cloud or local analysis, or threat score above the policy threshold |
| Unknown | The cloud was asked but has not classified the file |
| Unavailable | The cloud could not be queried |

A few Unavailable results are normal; many suggest a connection problem with the cloud.

<!-- section: discovery-network-map | objectives: 3.4.1 -->
## Discovery events and the network map

A **discovery event** reports a change that the system saw on the monitored network: New Host, New TCP Port, New OS, Host Timeout. A **host input event** reports a change made by a person, such as setting the criticality of a host. The **network map** is the resulting picture, built from passive traffic and completed with Nmap scans or manual data if you wish.

Do not confuse **DHCP: IP Address Reassigned** (another host now has the address) with **DHCP: IP Address Changed** (the host has another address). **Identity Conflict**: a new operating system or server identity contradicts the current one.

| View of the network map | Use |
| --- | --- |
| Hosts | Hosts by subnet, with access to each host profile |
| Network Devices | Routers, bridges, NAT devices and load balancers; they cannot be deleted |
| Indications of Compromise | Hosts by compromise category; mark one as resolved after cleaning |
| Application Protocols | Applications with vendor, version and hosts |
| Vulnerabilities | Hosts exposed to a vulnerability; **deactivate** it for one host or for all, for example after a patch |
| Host Attributes | Hosts by user attribute or compliance allow list result |

A resolved indication of compromise leaves this view, but returns if the trigger is seen again. A deleted host also returns if the system sees its activity. A **custom topology** groups the hosts under names from your organization, such as departments; one topology is active at a time.

<!-- section: unified-events | objectives: 3.4.1 -->
## Investigating with unified events

Unified events show connection, security-related connection, intrusion, file, malware and troubleshooting events in one table, newest first. Start here when you know a host or a time, but not which component acted.

- Selecting a row **highlights the related events**.
- **Filters** accept operators, for example `!Allow` in the Action field, and can be saved as favorites.
- **Live view** adds new events in real time, useful while a user repeats a test. It covers only the last 30 seconds, and UDP connections need 120 seconds to appear: log them at the beginning for this use. The default range is the last hour.
- An event can be opened in **Packet Tracer** to test the same addresses against the current policy.
- The Troubleshooting tab needs device syslog messages, sent to the Management Center by the platform settings.

> **Exam trap.** The sender of a malware file is not always the connection initiator: in a download, the server responds and sends the file. Filter by the affected host as source **or** destination.

<!-- section: key-points -->
## Key points

- Dashboard: customizable, self-updating. Context Explorer: fixed page, temporary filters, manual reload. Reports: scheduled, emailed through a mail relay host.
- Risk reports: HTML summaries for non-specialists. Standard reports: templates, in PDF, HTML or CSV. Input parameters replace duplicate templates.
- Log blocked connections at the beginning and allowed ones at the end. Monitor always logs the end; default action intrusion events need default action logging.
- Impact depends on the network map, priority on the rule. Gray: the network is not in the discovery policy.
- Retrospective malware events have no IP addresses: use the network file trajectory to find the hosts.
