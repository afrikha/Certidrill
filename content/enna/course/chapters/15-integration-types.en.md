A monitoring platform rarely works alone. The same ThousandEyes data can feed a monthly report, wake up an engineer, fill an observability dashboard or open a ticket. Each need has its own integration type. Topic 1.7 asks you to select it **for the requested data**, so the first question is always: does the other system need results, or does it need to know that something happened? Chapter 14 covers the integrations with Cisco products, chapters 41 to 44 the alert rules, and chapter 46 their validation.

<!-- section: four-types | objectives: 1.7.1 -->
## Four types, four questions

| Type | Who starts the exchange | What is sent | When | Typical request |
|---|---|---|---|---|
| **API** (REST, version 7) | The other system | Whatever it asks for: results, tests, agents, alerts; it can also create and change objects | On demand | "Give me last month's results", "create 80 tests" |
| **Alert notification** (e-mail, built-in integration, webhook) | ThousandEyes | One alert, when its rule is met, and optionally when it clears | At the event | "Tell the on-call team when loss exceeds 5 %" |
| **OpenTelemetry** stream | ThousandEyes | Metrics, traces or logs, as they are produced | Continuously | "Show test metrics next to our application metrics" |
| **ITSM** (such as ServiceNow) | ThousandEyes | An alert that becomes an incident with a state | At the event, then at each change | "Open a ticket and close it when the service recovers" |

Four questions lead to the answer:

1. **Results or events?** Measurements for analysis: API or OpenTelemetry. Something to act on: alert notification or ITSM.
2. **On demand or continuous?** A script that runs once a day: API. A platform that keeps its own history: OpenTelemetry.
3. **Does it only read?** Only the API creates tests, assigns agents or changes alert rules.
4. **Does a person own the problem until it is solved?** Then you need a ticket, not only a message.

> **Exam trap.** An alert threshold isn't a data export. With a rule "loss above 5 %", the receiving system learns nothing about the hours when loss was 3 %. If the request is a trend, a baseline or capacity planning, choose the API or a stream.

<!-- section: api | objectives: 1.7.1 -->
## API: ask when you need it

The ThousandEyes API is a REST API over HTTPS, with JSON responses. Every request carries a credential in the `Authorization: Bearer` header.

```bash
curl https://api.thousandeyes.com/v7/tests \
  --header "Authorization: Bearer $TE_TOKEN"
```

| Credential | Belongs to | Use |
|---|---|---|
| **API key** | The organization, with its own permissions | Production integrations and automation |
| **OAuth bearer token** | One user, with this user's permissions | Tests, exploration, occasional requests |

An integration built on the personal token of an administrator depends on that person's account. For permanent scripts, create one API key for each integration, with only the permissions it needs, and plan the renewal, because keys expire.

**The limit is the number of requests.** The [documentation](https://developer.cisco.com/docs/thousandeyes/rate-limits/) gives a limit of 240 requests per minute for the organization, and says that the value can change. It isn't a limit per script: all the integrations that use API keys or bearer tokens share it. Above the limit, the API answers **HTTP 429**. The response headers `X-Organization-Rate-Limit-Remaining` and `X-Organization-Rate-Limit-Reset` tell a client how many requests are left and when to resume.

Do the arithmetic before you choose polling. A script reads the results of 300 tests, with one request per test:

| Design | Requests | Against 240 per minute |
|---|---|---|
| All 300 tests, every minute | 300 per minute | Exceeds the limit: 429 |
| All 300 tests every 5 minutes, in one burst | 300 in the first minute | Exceeds the limit in that minute |
| All 300 tests every 5 minutes, spread evenly | 60 per minute | Fits, with 180 left for the others |

Polling also has a delay: with a 5-minute cycle, an event can wait up to 5 minutes before the script sees it. For an urgent event, a notification is better.

> **Exam tip.** "The dashboard works, but a new script gets 429 at certain hours" points to shared consumption, not to a wrong token. In HTTP, a problem of credential is 401 and a refused permission is 403.

<!-- section: alert-notifications | objectives: 1.7.1 -->
## Alert notifications and webhooks: be told when it happens

An alert rule compares results with a threshold or a baseline. When its conditions are met, the alert becomes active, and ThousandEyes sends a notification at the **start** of the active period. A notification when the alert clears is an option. While the alert stays active, no message repeats the news.

| Channel | Choose it when |
|---|---|
| E-mail | People only need to be informed |
| Built-in integration: Slack, PagerDuty, ServiceNow, AppDynamics | The target is on the list; the format is ready |
| **Custom webhook** | The target isn't on the list, or it needs its own JSON format |

A **webhook** is an HTTP `POST` from the ThousandEyes cloud to your URL. The body is a template with variables:

```json
{
  "alertId": "{{alert.id}}",
  "rule": "{{alert.rule.name}}",
  "test": "{{alert.test.name}}",
  "severity": "{{alert.severity.display}}"
}
```

Facts that decide a design:

- **The direction is inbound for you.** The receiver must be reachable from the ThousandEyes cloud, and your firewall must allow its source addresses. A server that is reachable only from the internal network never gets the message. With the API, the connection is outbound.
- **Redirects aren't followed.** Enter the final URL.
- **Delivery is retried, not guaranteed.** After a failure, ThousandEyes retries up to nine times, for up to two hours, then drops the notification.
- **Each message stands alone.** Every custom webhook notification is a new `POST`. If the same alert triggers and then clears, the receiver must match the two messages itself, with the alert identifier.
- **The Test button uses a sample alert.** It checks the URL, the authentication and the format, not your real alert.

A PagerDuty notification opens an incident there, and the PagerDuty escalation policy decides who is called and when. An AppDynamics notification appears as a custom event of an application; that integration covers only Cloud and Enterprise Agent alerts and BGP alerts, not Endpoint Agent alerts. Event Detection (chapter 16) also has its own limit: in December 2026, its alert rules notify only by [e-mail and custom webhook](https://docs.thousandeyes.com/product-documentation/event-detection).

<!-- section: opentelemetry | objectives: 1.7.1 -->
## OpenTelemetry: a continuous stream to an observability platform

**OpenTelemetry** is an open, vendor-neutral standard for telemetry. ThousandEyes pushes its data in this format to a collector or a platform that accepts it, such as Splunk or Grafana. Nothing has to be polled, and changing the platform doesn't change the data format.

| Signal | What ThousandEyes sends |
|---|---|
| **Metrics** | Test results: response time, loss, latency, jitter and others |
| **Traces** | The waterfall of page load, transaction and API tests, and the network path as linked spans |
| **Logs** | User activity in the platform, for audit |

> **Exam trap.** The *logs* signal is the activity of ThousandEyes **users**. It isn't the syslog of your routers, and it isn't an alert feed.

The configuration has two objects. The **connector** holds the destination: protocol, URL and authentication. The **operation** holds the content: signal, tests and tags, filters. When you select tests by **tag**, a test that receives the tag later joins the stream by itself.

The destination has [conditions](https://docs.thousandeyes.com/product-documentation/integration-guides/opentelemetry/url-target-requirements), and they explain most failures:

| Condition | Wrong example |
|---|---|
| HTTPS on TCP 443, with a certificate from a **public** CA | A collector with a self-signed certificate |
| Reachable from the ThousandEyes source addresses | A collector with a private address only |
| **HTTP** target: the URL has the full path | `https://otel.example.com` |
| **gRPC** target: the URL has **no** path | `https://otel.example.com/v1/metrics` |

Delivery is **best effort**. For an error that can be retried, ThousandEyes tries for up to 30 seconds, then drops the measurements. If a stream fails for 12 hours in a row, a warning appears in the platform. After 12 more hours of failure, the integration is **disabled**, and somebody must enable it again. Any successful export resets this count to zero, so short failures never add up. A stream still doesn't fill the hole left by a long outage of your collector. If a report must be complete, read the results through the API.

<!-- section: itsm | objectives: 1.7.1 -->
## ITSM: an incident with an owner and a state

IT service management (ITSM) tools record who handles a problem, with which priority, until the end. The built-in [ServiceNow integration](https://docs.thousandeyes.com/product-documentation/integration-guides/custom-built-integrations/servicenow-for-alert-notifs/incident-management) follows the life of the alert:

| ThousandEyes alert | Request to ServiceNow | Incident state |
|---|---|---|
| Triggers for the first time | `POST` | **New** |
| Triggers again before it clears | `PUT`, same record | **In Progress** |
| Clears | `PUT`, same record | **Resolved** |

The severity of the alert sets the **impact** of the incident: Critical gives High, Major gives Medium, and the others give Low.

This is the difference with a custom webhook. With a webhook to the same ServiceNow, each message is a separate `POST`, and you must write the logic that finds and updates the right incident.

> **Exam trap.** The updates go one way. When a technician resolves the incident in ServiceNow, the ThousandEyes alert stays active as long as its conditions are met. Close the cause, not the ticket.

Because every alert can open a ticket, tune the rule first. A rule without a minimum number of agents or rounds fills the queue with tickets for a single lost packet (chapter 41).

Other platforms offer the same choice. Catalyst Center exposes its data through REST APIs, publishes its events through webhooks, and can connect Assurance data to an ITSM tool. The method is the same: name the data, then select the type.

<!-- section: selection-cases | objectives: 1.7.1 -->
## Select the type: cases

| Request | Answer | The detail that decides |
|---|---|---|
| Create the same 12 tests for each new branch from the deployment pipeline | API | It writes objects |
| Loss and latency of all tests on the Grafana dashboards of the application team, near real time | OpenTelemetry metrics | Continuous measurements in a third-party platform |
| Call the engineer on duty when three agents lose a site | Alert rule with PagerDuty | An event, with escalation |
| One incident per problem, resolved automatically at recovery | ServiceNow integration | A record that follows the alert |
| Send alerts to an in-house tool with its own JSON format | Custom webhook | No built-in integration |
| Read the availability of 20 tests once a month for a contract report | API | On demand, small volume |
| Compare the page waterfall with application traces | OpenTelemetry traces | The signal is a trace |

Several types often work together. An online shop streams metrics with OpenTelemetry to its observability platform, opens ServiceNow incidents for Critical alerts, and uses the API once a night to add new shops to its tests. No type replaces another here, because the data, the moment and the receiver differ.

If an integration is chosen for its *tool* ("we have Splunk, so we need the Splunk integration"), go back to the data. Splunk can receive an alert as a webhook, a metrics stream, or data collected through the API. The request decides which one.

<!-- section: key-points -->
## Key points

- API: the other system asks, on demand; the only type that creates and changes objects. Count the requests against the organization's limit; above it, HTTP 429.
- One API key for each permanent integration, bearer token of a user for exploration.
- Alert notification: ThousandEyes tells you about an event at its start, and at its end if you ask. It never carries the values below the threshold.
- Webhooks and OpenTelemetry streams come **from the ThousandEyes cloud** to your receiver, which must be reachable.
- OpenTelemetry: metrics, traces, logs of user activity; best-effort delivery; public certificate; full path for HTTP, no path for gRPC.
- ServiceNow: one incident per alert (New, In Progress, Resolved), updated in one direction only.
