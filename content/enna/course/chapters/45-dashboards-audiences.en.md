The same test results serve four audiences: IT operations, production support, application teams and executives. Each has a different question, so each needs a different deliverable: a live dashboard, an alert, a link to a test view, or a monthly snapshot. This chapter shows how to choose the metric, the widget, the sharing method and the alert for each reader. The alert conditions themselves are in chapters 41 to 44, and their validation in chapter 46.

<!-- section: audience-question | objectives: 4.3.1 -->
## Start from the question of the reader

The example of this chapter: an insurance company has 40 branches, a claims portal in its data center, a SaaS office suite and 900 remote employees with Endpoint Agents.

| Audience | Question | Decision taken with the answer |
|---|---|---|
| IT operations (network, NOC) | Where is the fault: site, path, provider, device? | Repair, reroute, open a case with the provider |
| Production support (help desk, service desk) | Who is affected now, and is it the user's device, the Wi-Fi or the application? | Answer the user, or escalate to the right team |
| Application and development teams | Which step or component of the application is slow or failing? | Correct the code, the server or a third-party component |
| Executives | Is the service delivered as promised, and is it improving? | Priorities, budget, supplier review |

This is a design method, not a Cisco rule. Match three things: the **question**, the **level of detail** and the **time range**.

| Property | Operations | Support | Application teams | Executives |
|---|---|---|---|---|
| Detail | Per agent, path, interface, prefix | Per user or endpoint | Per test, page or step | Per service |
| Time range | Now, last hours | Now, last day | Before and after a release | Month, quarter |
| Form | Live dashboard and alerts | Live dashboard and alerts | Dashboard, link to the test view, alerts | Scheduled snapshot, few numbers |

> **Exam trap.** More data is not a better deliverable. A path visualization is excellent evidence for a network engineer and a poor answer to an executive who asks whether the portal met its target.

<!-- section: metrics | objectives: 4.3.1 -->
## Choose the metrics

| Audience | Metrics that fit | Metrics that don't answer the question |
|---|---|---|
| IT operations | Loss, latency, jitter, BGP reachability and path changes, interface throughput, discards and errors | Script errors of a page |
| Production support | Experience Score, CPU, memory, Wi-Fi and gateway metrics of the endpoints, application availability | AS path changes |
| Application teams | Response time, page load time, transaction time and errors, API test results | Signal quality of one laptop |
| Executives | Availability and response time per service against the target, number and duration of incidents | Latency at hop 7 |

For an HTTP server test, [**Availability**](https://docs.thousandeyes.com/product-documentation/tests/thousandeyes-metrics-what-do-your-results-mean) is 100 % for an agent when the status code is 2xx or 3xx, and 0 % otherwise.

**The measure matters as much as the metric.** A [widget](https://docs.thousandeyes.com/product-documentation/dashboards/dashboard-widgets) applies a statistic to the raw results:

| Measure | What it says | Good for |
|---|---|---|
| Mean | Average of all measurements | General trend |
| Median | Middle value | Typical experience |
| nth percentile | Value under which n % of the measurements fall (98 by default) | Targets, slow experiences hidden by the mean |
| Maximum | Worst value | Finding one incident |
| Total, Active Time (alert metrics) | Number of alerts, time during which they were active | Service review |

Claims portal, one Enterprise Agent per branch, HTTP server test every 5 minutes, last 7 days (2,016 rounds per agent):

| Branch | Failed rounds | Availability | Response time, mean | Response time, 98th percentile |
|---|---|---|---|---|
| North | 2 | 99.9 % | 210 ms | 380 ms |
| South | 4 | 99.8 % | 240 ms | 2,900 ms |

**Reading.** With the mean, both branches look alike. The 98th percentile shows that some requests from South take about 3 seconds. A widget grouped by agent, with the percentile, reveals South. One mean for all branches hides it. To show progress, **Show Comparison to Previous Timespan** adds the difference from the period before.

> **Exam trap.** "The average is good, but users of one site complain" calls for a breakdown by agent or location and a percentile, not for a longer time range.

<!-- section: widgets | objectives: 4.3.1 -->
## Choose the widget

A [dashboard](https://docs.thousandeyes.com/product-documentation/dashboards) is made of widgets. Each one has a data source, a metric, a measure and filters.

| Requirement | Widget |
|---|---|
| Which alerts are active, or were active recently? | **Alert List** |
| Are the Enterprise or Endpoint Agents online? | **Agent Status** (not Cloud Agents, which ThousandEyes manages) |
| State of the Cloud and Enterprise Agent tests, with a 12-hour trend | **Tests** |
| One value to read at a glance, such as the availability of the month | **Number** |
| Many sites or tests, colored from good to bad | **Color Grid** |
| Compare two dimensions, such as branches and applications | **Heatmap** |
| Evolution over time | **Line** |
| Spread of values over time: median, quartiles, minimum, maximum | **Box and Whiskers** |
| Components of a total, such as the phases of the HTTP time | **Stacked Bar**, **Stacked Area** or **Pie** |
| Exact values, one or several metrics | **Table** or **Multi-Metric Table** |
| Values by country, continent or agent location | **Map** |

In the **Tests** widget, red means that an alert is running and green that the test is healthy. **No color** means that no alert rule is assigned or that alerts are disabled on the test. A gray row is a disabled test.

In a **Heatmap** with automatic scaling, the colors only compare the cells with each other: 27 ms can be red because it is the highest value. Set the bounds of the scale to give red a meaning.

**From the widget to the cause.** A click on a data point opens the [drill-down](https://docs.thousandeyes.com/product-documentation/dashboards/troubleshooting-with-drill-down) panel, which lists the tests behind the value and opens the test view with the right context. Operations and support need this link, which a picture of the dashboard doesn't give.

> **Exam trap.** A test without color in the **Tests** widget isn't a healthy test. Nobody would be alerted if it failed.

<!-- section: templates-filters | objectives: 4.3.1 -->
## Templates and filters

[Templates](https://docs.thousandeyes.com/product-documentation/dashboards/dashboard-templates) create a dashboard with ready-made widgets. Their descriptions already point to an audience:

| Need | Template |
|---|---|
| Help desk: users or applications in difficulty, with alerts, CPU, memory, Experience Score, gateway and Wi-Fi | **End User Helpdesk Dashboard** |
| Office users compared with remote users | **End User Office vs Remote** (create the tags of the two groups first) |
| Network tests | **Network Health Dashboard** |
| SD-WAN overlay and underlay | **SD-WAN Health Dashboard** |
| Traffic by device and application | **Traffic Insights Flows Dashboard** |
| Page load tests | **Web Application Health Dashboard** |
| HTTP server tests of a SaaS application | **SaaS Application Health Dashboard** |

If no template fits, start with a blank dashboard, or duplicate a built-in one: the built-in dashboards can't be changed.

**One dashboard, several regions.** Don't build 40 copies for 40 branches. [Dashboard filters](https://docs.thousandeyes.com/product-documentation/dashboards/dashboard-filters) apply one selection of tests, agents or tags to the whole dashboard. A saved filter set can be reused, or become the default of a dashboard. Four details decide questions:

- A filter applies to widgets of its own data source. A filter on Cloud and Enterprise Agents doesn't change a BGP widget: use **Add Data Source** to filter both.
- A filter by **Key** follows a whole category, such as `Location`, with its future tags. A filter by **Tag** follows one exact tag.
- **Lock Widget Filters** protects one widget, for example a global value shown beside the regional ones.
- "No Data" after filtering isn't an error: the selected test doesn't suit the widget.

> **Exam trap.** Snapshots, CSV and PDF files don't keep the dashboard filter values that were selected. For a report on one region, put the filter in the widgets themselves.

<!-- section: sharing | objectives: 4.3.1 -->
## Choose how to share

| Requirement | Deliverable |
|---|---|
| Colleagues with a ThousandEyes account follow the current state | **Live dashboard**, shared through its account group visibility |
| A record of a period, or a regular report by e-mail | [**Snapshot**](https://docs.thousandeyes.com/product-documentation/dashboards/dashboard-shares-snapshots), on demand or scheduled |
| A provider without an account must see the evidence | Snapshot with a public link |
| Current values on an intranet or a status page, without login | [**Embedded widget**](https://docs.thousandeyes.com/product-documentation/dashboards/embedding-dashboard-widgets-in-external-web-sites) |
| Data to process in a spreadsheet | CSV download |

**Live dashboard.** It can be private, visible to the current account group, to specific account groups or to all of them. It can't be shared directly outside the organization.

**Snapshot.** It holds the data of a fixed period and has an expiration date. It can't be edited, except to change its link sharing or its expiration. A schedule creates it every day, week, month or quarter, and sends it to internal or external addresses. Two choices are separate:

- **Who receives the e-mail**: the list of addresses.
- **Who can open the link**: **A ThousandEyes account is required to view**, or **Anyone with the link can view**.

An external recipient can therefore receive the message and be unable to open the link. **Include a PDF attachment** and the option that anonymizes data identifying users complete the settings.

**Embedded widget.** It updates every five minutes. Anyone who has the code can see it, without login and without restriction by IP address. By default, a new embed is anonymized: the location of Endpoint Agents is removed, so a **Map** that depends on it shows no data. Check the exposed data before you clear this option.

> **Exam trap.** A snapshot doesn't change after its creation. For an operations screen, use the live dashboard, which refreshes every two minutes while its browser tab is in focus.

<!-- section: alerts-by-audience | objectives: 4.3.1 -->
## Alerts for each audience

A dashboard waits for a reader. An alert goes to the person who must act. Use both: the alert starts the work, the dashboard gives the context.

| Audience | Alert that is useful | Channel |
|---|---|---|
| IT operations | Loss from several agents, BGP reachability, interface errors | On-call or ITSM integration, chat |
| Production support | Endpoint alerts that affect several users | Help desk queue |
| Application teams | Transaction or page load errors on their application | Team channel or webhook |
| Executives | None in general: a summary after a major incident | Snapshot or report |

Three practical rules:

- **Separate rules for separate recipients.** The notifications belong to the alert rule. If two teams need different thresholds or severities, create two rules: a test can have several.
- **Severity** is Info, Minor, Major or Critical. It is [fixed when the alert triggers](https://docs.thousandeyes.com/product-documentation/alerts/creating-and-editing-alert-rules/alert-severity): it doesn't rise if more sites are affected. If a wider failure must be Critical, write a second rule with a larger number of agents.
- **External recipients** can receive e-mail notifications. They don't need a ThousandEyes account.

> **Exam trap.** An alert that nobody must act on is noise. "Management wants to follow the trend" calls for a scheduled report, not a lower threshold.

<!-- section: service-level-report | objectives: 4.3.1 -->
## Worked case: the monthly report

**Requirement.** The director wants the availability of the claims portal each month, by e-mail, without an account. Planned maintenance must not count.

**Data.** For one week, one agent, a test every 5 minutes: 2,016 rounds. The only failures are the 24 rounds of a planned two-hour maintenance.

| Calculation | Result |
|---|---|
| Maintenance included | 1,992 / 2,016 = 98.8 % |
| Maintenance excluded | 1,992 / 1,992 = 100 % |

**Solution.**

1. Create a **scheduled alert suppression window** on the test **before** the maintenance.
2. In the widget, enable [**Exclude Alert Suppression Window data**](https://docs.thousandeyes.com/product-documentation/dashboards/excluding-periods-of-data-from-a-dashboard-sharelink).
3. Use a **Number** widget for the availability, and a **Line** widget for the trend.
4. Schedule a monthly snapshot with a PDF attachment, or a link that anyone can open.

The exclusion can't be made afterwards with a window created too late. Say in the report that maintenance is excluded.

The operations team keeps its own dashboard for the same service: **Alert List**, **Color Grid** by branch, loss and latency by agent, **Agent Status**. The help desk uses its template, filtered by tag.

<!-- section: key-points -->
## Key points

- Choose from the question: operations locate, support helps users, application teams correct a component, executives judge a service.
- Mean for the trend, percentile for slow experiences, breakdown by agent to find a site.
- Live dashboard: inside the organization. Snapshot: fixed period, schedulable, can be public. Embedded widget: current data, without login.
- The recipients of a snapshot and the right to open its link are two settings.
- Snapshots and downloads don't keep the selected dashboard filters.
- Severity never changes during an alert. Use separate rules for separate teams or severities.
- To exclude maintenance, create the suppression window before it, then enable the exclusion in the widget.
