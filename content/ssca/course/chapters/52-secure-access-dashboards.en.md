Cisco Secure Access answers the same event in several places: a counter on a dashboard, a line in Activity Search, a correlated record in the Events report, an entry in a connection log. Topic 5.3 asks you to **analyze** these dashboards: read what they really count, choose the report that gives the next detail, and draw the right conclusion. The classic mistake is to take a number for something else, for example "detected" for "blocked".

<!-- section: overview | objectives: 5.3.1 -->
## The Overview dashboard

The Overview gives the state of the service. An administrator with a read-only role can view it.

| Section | Shows | Conclusion to draw |
| --- | --- | --- |
| **Connectivity** | Status of network tunnel groups and connector groups | A problem here explains many others: look at it first |
| **Data Transfer** | Traffic received and sent, by source: branch, roaming client, remote access VPN, client-based and browser-based ZTA | A source that falls to zero has lost its path or its client |
| **Security** | Access requests and blocks, IPS events, top security categories, banner for certificates of **private resource decryption** that expire within 90 days | Trend of threats; without these certificates, IPS cannot read the encrypted sessions |
| **File Retrospective** | Files judged malicious by sandbox analysis: SHA-256, threat score from 0 to 100, malware name, date | The first download may have reached a user: find who has the file |
| **Users and Groups** | Risky users, trust levels, VPN and ZTA activity, banners for SAML and VPN certificates | Users to examine with identity data (chapter 21) |
| **Private Resources** | Requests, active users, allowed and blocked, connection method, most used resources | A resource with many blocks: rule, posture or attack |

> **Exam trap.** Sandbox analysis does not stop the **first** download of an unknown file; only later attempts are blocked. An entry in File Retrospective is therefore not proof of a block: look for the user who downloaded the file and check the endpoint.

**Service analytics** describe the health of remote access VPN and ZTA: active and peak sessions, address pools, client versions, countries, device compliance. They count **successful connections only**, and active sessions are sampled every 15 minutes.

| Observation in service analytics | Conclusion |
| --- | --- |
| An address pool is close to 100% | New VPN connections will fail: enlarge the pool |
| Fewer sessions than usual, nothing else | Failures are not shown here: open the Remote Access Log |
| Many old client versions | Plan the update |

**Security Insights**, a set of analysis pages that support enables on request, highlight **threats allowed**: detected but not blocked, so a gap in enforcement. They also name the rules that allow the most threats, and the rules without a hit.

> **Exam trap.** "Allowed threats" is not a detection failure. The threat was recognized, and the rule or profile let it pass. The correction is the action in the profile, not a new signature.

<!-- section: report-choice | objectives: 5.3.1 -->
## Which report answers the question

| Question | Report |
| --- | --- |
| What happened to this user's request to this destination, and which rule decided? | **Activity Search** |
| Which requests went to destinations with a security risk? | **Security Activity** |
| How do blocks divide between security categories, content categories and destination lists? | **Activity Volume** |
| Is the total number of requests rising? | **Total Requests** |
| Which sites are the most requested? Which categories use the most bandwidth? | **Top Destinations**; **Top Categories** |
| How much traffic goes through each tunnel group? | **Network Tunnel Group Usage** |
| Which SaaS applications are in use? | **App Discovery** |
| Which external applications received access to Microsoft 365 or Google data, and with which scopes? | **Third-Party Apps** |
| Which file or message violated a data rule? | **Data Loss Prevention** |
| Which malicious files are stored in the cloud tenant? | **Cloud Malware** |
| Who changed the rule yesterday? | **Admin Audit Log** |
| Why did the VPN connection or the ZTA **enrollment** fail? | **Remote Access Log** (a separate tab for zero trust access) |
| Why did the site's tunnel go down? | Network tunnel logs |
| Which events belong to one connection, across ZTA, firewall and web gateway? | **Events** report |

> **Exam trap.** **Security Activity** lists requests to destinations flagged as risky, **not necessarily blocked**. Read the action column before you write "contained" in a report.

> **Exam trap.** Audit against activity. "Since yesterday, everyone reaches the blocked site" has its cause in the **Admin Audit Log**, because somebody changed something. Activity Search shows only the effect.

<!-- section: activity-search | objectives: 5.3.1 -->
## Analyzing Activity Search

Each line is a request, with its identity, destination, action and rule. Work by elimination: filter the user, then the time, then the destination or the type of traffic.

Most filters combine their options with OR. **Event Type** is the exception: it uses AND, and an event has only one type, so two selected types return nothing.

Illustrative extract:

```text
Time (UTC)  Type  Identity      Destination               Action   Rule
09:02:11    DNS   m.ortiz       files.example.com         Allowed  12 Web - staff
09:02:12    Web   m.ortiz       files.example.com/up      Blocked  12 Web - staff
09:05:40    ZTA   m.ortiz       payroll.corp.example.com  Blocked  Default private
09:06:02    Web   Branch-Lyon   news.example.net          Allowed  Default internet
```

| Line | Analysis |
| --- | --- |
| 1 and 2 | The same rule allows the name and blocks the web request. Rule 12 is an Allow rule: a security control of the rule blocked the content (chapter 34) |
| 3 | No private rule matched: user, resource or posture. Read the block details |
| 4 | The identity is a **site**, not a user: only the tunnel or the network was recognized |

Line 4 explains why a rule for a group does not match: Secure Access does not know who the user is on this traffic. The **Rule Identity** column shows the identity that was used to choose the rule.

| Field or value | Reading |
| --- | --- |
| DNS event whose rule name is a description, without a link | A security setting of the platform decided, not one of your rules |
| **File Name** empty | Filled in only when the matching rule has File Type Control or File Inspection |
| Tenant control shown as **Allowed** | The application's vendor blocks the tenant: the request passed, not necessarily the sign-in |

**What can make a line absent:**

| Cause | Check |
| --- | --- |
| The traffic does not pass through Secure Access | Steering, client, tunnel |
| Logging is disabled on the rule, or set to **Log Only Security Events** | Logging setting of the rule |
| The time window or the retention is exceeded | See below |
| The administrator reads local time, the console shows UTC | Time zone of the dashboard |

For a ZTA block, **Block Reason** gives the reason, **Associated Rule** the closest rule that would have allowed the access, and **Associated Posture** its posture profile (chapter 49).

> **Exam trap.** A **Block** rule for a private application refuses one HTTPS request for a downloadable file, and Activity Search shows **two** lines, one blocked and one allowed. The traffic **was blocked**: the report does not merge the two entries, and the hit counter of the rule rises by 2.

<!-- section: events-report | objectives: 5.3.1 -->
## Correlating with the Events report

One user action can produce a ZTA, a firewall and a web event. The **Events** report connects them with common identifiers.

| Observation | Explanation |
| --- | --- |
| Firewall **Connect** event with little application detail | It is written at the start; the **Disconnect** event has the bytes, the application and the user |
| No link to the DNS event | DNS events have no correlation identifier: use time, user and destination |
| A web block without a firewall event | The firewall event is suppressed, except in two cases: the two engines matched different rules, or the web gateway blocked because of a security feature (malware, IPS signature) |
| No decryption event for a website | Only traffic decrypted and inspected by **IPS** has one, not ordinary web traffic, even with decryption logging |
| Two sessions with the same **Event ID** | The ID depends on addresses, ports and protocol: a client that quickly reuses its source port can repeat it. Compare the times |
| Reason **Pending rule evaluation** on an allowed flow | The flow ended before the evaluation was complete. The firewall permits the traffic during the evaluation; **Rule Name** is the rule under evaluation |
| Browser-based ZTA flow with no volume | Each TCP connection has a Connected and a Disconnected record; only the second has the bytes. Without it, the connection may still be open |

Example:

```text
Event       State        Application  Bytes    Reason
Firewall    Connect      -            -        Pending rule evaluation
Firewall    Disconnect   -            310      Pending rule evaluation
```

The flow was closed after a few hundred bytes, before the application was recognized. Nothing was blocked by an application rule. Look at the client or the server that closed the connection.

> **Exam tip.** For volumes, always read the **end** event. An exhibit that shows only the start of a connection cannot prove how much data was transferred.

<!-- section: connection-logs | objectives: 5.3.1 -->
## Connection problems: VPN and tunnels

**Remote Access Log.** VPN events are **Connected**, **Disconnected**, **Failed** or **Warning**, with a reason, and with details of the posture check if it failed.

```text
User      Event      Detail
k.adler   Connected  profile Staff
j.moreau  Failed     posture: firewall not running
p.silva   Failed     authentication
```

`j.moreau` needs a repair of the device, `p.silva` a check at the identity provider. In service analytics, neither would appear, because only successful connections are counted.

**Network tunnel logs** give a severity, the hub (primary or secondary) and the service concerned:

| Service | Look at |
| --- | --- |
| `IKE` | Negotiation: identity, passphrase, proposals |
| `BGP` | Routing session: the tunnel is up, but the routes may be missing |

If only the secondary hub has events, traffic continues but redundancy is lost (chapter 45). Connector groups have their own log, with the history of the connectors.

| Pattern | Conclusion |
| --- | --- |
| Data transfer of one branch falls to zero, other sources normal | Tunnel of this site: Connectivity, then tunnel logs |
| ZTA requests allowed, private resource unreachable for all users | Connector group or server |
| VPN sessions stop at the same maximum every morning | Address pool |
| Blocks on one resource rise for all users since a given hour | Admin Audit Log: rule or posture profile changed |
| Blocks on one resource rise for **one** user | This user's device, group or behavior |

<!-- section: time-retention | objectives: 5.3.1 -->
## Time, retention and export

| Data | Limit |
| --- | --- |
| Most reports | 90 days of retention |
| Activity Search, Security Activity, Top Destinations | One search covers up to 30 days |
| App Discovery | 30 days; processed once a day, so up to 24 hours late |
| Private Resource Discovery, Alert Rules | 30 days |
| Cloud Malware | One year |
| Admin Audit Log | Kept without limit; one search covers up to three months |
| Third-Party Apps | Kept without limit |
| Export to CSV | 100,000 rows |
| Scheduled report by email | 10,000 rows |

- Dashboards use **UTC** by default. Each user can choose another time zone. A report exported to **CSV** uses the time zone of the account, but the log files in the **S3 bucket** are always in UTC: convert one of them before you compare.
- To keep events longer than the console, export the logs (chapter 53).
- **De-identification** replaces the names of sources with hashes for the chosen administrator account. This account also loses the export and scheduling of reports, App Discovery, API keys and S3 log management. Another administrator turns it on or off.

> **Exam trap.** A new SaaS application used this morning is absent from **App Discovery**. The report is not in real time: wait for the daily processing, or use Activity Search. The rule must also log its traffic.

> **Exam trap.** A counter compared over two different periods proves nothing. Before you conclude that an attack is growing, check the period, the time zone and whether a rule was changed or its logging was enabled.

<!-- section: workflow | objectives: 5.3.1 -->
## From the number to the decision

1. **Overview**: is it a problem of connectivity, of security or of one resource?
2. **Trend**: since when, and for whom (one user, one site, everybody)?
3. **Activity Search**: which action, by which rule?
4. **Events** or the connection log: what happened around it?
5. **Admin Audit Log**: what changed just before?
6. Decide: correct the rule, repair the device, open an incident, or do nothing.

| Finding | Decision |
| --- | --- |
| Many blocks in a malware category, one laptop | The control works, but the laptop is probably infected: investigate it |
| Allowed visits to a risky category | Block the category in the profile |
| A rule without hits | A higher rule matches first, or the rule is useless (chapter 34) |
| Many blocks caused by a posture profile the day after its creation | Requirement too strict, or devices not ready |

<!-- section: key-points -->
## Key points

- Overview gives state; Activity Search gives the request and the rule; Events connects ZTA, firewall and web; Admin Audit Log gives the change.
- Security Activity and allowed threats: detected is not blocked.
- File Retrospective: the first download may have passed; check the endpoint.
- Service analytics count successful connections only: failures are in the Remote Access Log.
- An identity that is a site means that no user was recognized.
- Missing line: path, logging of the rule, time window, time zone.
- Firewall volumes are in the Disconnect event; DNS events are not correlated.
- 90 days for most reports, 30 days per search, App Discovery once a day. S3 log files are in UTC, CSV exports in the time zone of the account.
