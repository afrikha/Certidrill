A webhook reverses the direction of monitoring. Your script no longer asks the controller every minute whether something happened: the controller sends an HTTP request to your receiver when an event occurs. Topic 4.6 asks you to implement this with the enterprise controllers, so you must know four things about each platform: where the destination is declared, what the payload looks like, how the receiver recognizes a genuine sender, and what happens when the receiver doesn't answer. This chapter covers Catalyst Center 3.1.6, Catalyst SD-WAN Manager 26.x, the Meraki dashboard and ThousandEyes, then builds one receiver.

<!-- section: principles | objectives: 4.6.1 -->
## Three objects on every platform

| Object | Catalyst Center | SD-WAN Manager | Meraki | ThousandEyes |
| --- | --- | --- | --- | --- |
| **Destination**: URL and secret | Webhook destination | Inside the notification rule | HTTP server | Connector and custom webhook operation |
| **Selection**: which events | Event subscription (event IDs, sites) | Alarm notification (objects, severity, types) | Alert settings of the network | Alert rules attached to the operation |
| **Format** of the body | Fixed schema per event | Set by the channel: Webex, Slack or custom | Default JSON or a Liquid template | JSON written with Handlebars |
| Method | `POST` or `PUT` | `POST` | `POST` | `POST` |

A destination alone sends nothing. When a test message arrives but real events don't, the selection is missing.

| | Webhook | Polling |
| --- | --- | --- |
| Delay | Seconds to minutes after the event | Up to one interval |
| Cost | One request per event | Requests even when nothing changes |
| Needs | A receiver that the controller can reach | Only outbound access from the script |
| Weak point | A missed delivery can be lost | Short events between two polls |

The two are complementary: use webhooks to react, and a slow poll to reconcile what a failed delivery missed.

> **Exam trap.** A webhook is not telemetry. IOS XE model-driven telemetry streams measurements from devices to a collector (chapter 44); a controller webhook reports an event that the controller has already detected.

<!-- section: catalyst-center | objectives: 4.6.1 -->
## Catalyst Center: destination, subscription, event

In the GUI, create the destination in **System > Settings > External Services > Destinations > Webhook**, then the notification in **Platform > Developer Toolkit > Event Notifications**. The event catalog there lists the event IDs, and **Try-It Now** publishes a simulated event.

With the API, the same work takes four calls. `api` is the `catalystcentersdk` client of chapter 32:

```python
def subscribe(api, name, url, secret, event_ids):
    events = api.event_management
    events.create_webhook_destination(          # POST /event/webhook
        name=name, url=url, method="POST", trustCert=False,
        webhook_headers=[{"name": "X-Auth-Token", "value": secret, "encrypt": True}])
    destination = events.get_rest_webhook_subscription_details(name=name)[0]
    reply = events.create_rest_webhook_event_subscription(payload=[{
        "name": f"{name}-events",               # POST /event/subscription/rest
        "subscriptionEndpoints": [{
            "instanceId": destination.instanceId,
            "subscriptionDetails": {"connectorType": "REST"},
        }],
        "filter": {"eventIds": event_ids},
    }])
    execution_id = reply.statusUri.rsplit("/", 1)[-1]
    return events.get_status_api_for_events(execution_id)
```

| Detail | Why it matters |
| --- | --- |
| `webhook_headers` | Headers that Catalyst Center will send **to your receiver**. In the SDK, `headers` is something else: the headers of this API call |
| `payload=[...]` | The subscription body is a **list** of subscriptions, even for one |
| `instanceId` | Links the subscription to the destination; read it from `/event/subscription-details/rest` |
| `eventIds` | Required in the filter; `severities`, `categories`, `siteIds` and others are optional |
| `statusUri` | The call is asynchronous: read `/event/api-status/{executionId}` before you announce success |

The user needs a role that can write subscriptions, such as `NETWORK-ADMIN-ROLE` or `SUPER-ADMIN-ROLE`. This is a shortened notification:

```json
{
  "instanceId": "ce7e8ade-bca0-4d89-9104-06dcc801c97b",
  "eventId": "NETWORK-NON-FABRIC_WIRED-1-200",
  "type": "NETWORK",
  "category": "ALERT",
  "severity": 1,
  "timestamp": 1573152588740,
  "details": {
    "Device": "10.10.20.2",
    "Assurance Issue Priority": "P1",
    "Assurance Issue Name": "Network Device 10.10.20.2 Is Unreachable From Controller",
    "Assurance Issue Status": "active"
  }
}
```

`eventId` is the **type** of event, the same in every "switch unreachable" message. `instanceId` identifies this occurrence. `severity` goes from 1 (most critical) to 5, and `timestamp` is in milliseconds.

The notification is short on purpose. To get the suggested actions, call back with the instance ID, passed in **headers** and not in the query string:

```python
def suggested_actions(api, event):
    reply = api.issues.get_issue_enrichment_details(headers={
        "entity_type": "issue_id",
        "entity_value": event["instanceId"],
        "__persistbapioutput": True,
    })
    return [a.message for a in reply.issueDetails.issue[0].suggestedActions]
```

After an outage of the receiver, `GET /dna/intent/api/v1/event/event-series` with `startTime` and `endTime` returns the past notifications.

> **Exam trap.** `eventId` does not identify an incident. A receiver that removes duplicates on `eventId` keeps the first unreachable switch and drops all the others. Use `instanceId` with the status.

<!-- section: sdwan-manager | objectives: 4.6.1 -->
## SD-WAN Manager: alarm notifications

SD-WAN Manager sends **alarms**, not every event. In **Administration > Settings**, enable alarm notifications first; the setting includes the email parameters, even if you want webhooks only. Then add a rule in **Monitor > Logs > Alarms > Alarm Notifications**:

| Field | Values |
| --- | --- |
| Object type and list | Sites or devices |
| Severity, types | Critical, major, medium, minor; all alarm types or a selection |
| Delivery method | Email, WebHook, or both |
| Channel | Cisco Webex, Slack or Custom |
| WebHook threshold | Notifications **per minute for this URL** |
| Custom channel (20.16.1 and later) | Username and password, source VPN 0 (transport) or 512 (management) |

Through the API, rules are objects under `/dataservice/notifications/rule`, with fields such as `notificationRuleName`, `severity`, `alarmName`, `webHookEnabled`, `webhookUrl`, `webhookUsername` and `sourceVpn`. A write needs the `X-XSRF-TOKEN` header like any other.

An alarm object contains `uuid`, `severity`, `rule_name_display`, `message`, `devices` (with `system-ip`), `entry_time` in milliseconds, `active` and, when it is over, `cleared_by` and `cleared_time`. Cisco doesn't publish a separate schema for the webhook body, so capture a real message of your release before you write the parser.

If nothing arrives, look in `/var/log/nms/vmanage-server.log`: SD-WAN Manager writes the status code that the receiver returned. With Webex, 204 means delivered and 404 means a wrong URL.

> **Exam trap.** The threshold is not a retry count or a queue. With a threshold of 2, the third notification of the same minute is **not delivered**, now or later. During a large outage, a low threshold hides most of the alarms.

<!-- section: meraki | objectives: 4.6.1 -->
## Meraki: HTTP servers and alert settings

```python
server = dashboard.networks.createNetworkWebhooksHttpServer(
    network_id, "Event receiver", "https://hooks.example.com/meraki",
    sharedSecret=os.environ["MERAKI_SECRET"])
dashboard.networks.updateNetworkAlertsSettings(
    network_id,
    alerts=[{"type": "gatewayDown", "enabled": True,
             "alertDestinations": {"httpServerIds": [server["id"]]}}])
test = dashboard.networks.createNetworkWebhooksWebhookTest(
    network_id, server["url"])
print(test["status"])  # enqueued, processing, retrying, delivered, abandoned
```

- `alertDestinations` applies to one alert; `defaultDestinations` applies to all the alerts of the network.
- The URL of an HTTP server can't be changed once set: create a new server.
- `payloadTemplate` selects the format. `wpt_00001` is the default Meraki JSON; other included templates serve Webex, Slack, Microsoft Teams, ServiceNow or PagerDuty. A custom template is written in **Liquid**, for the body and for the headers, for example `Bearer {{sharedSecret}}` in `Authorization`.

The default body has `alertId`, `alertType`, `alertData` (its content depends on the alert), `networkId`, `organizationId`, `occurredAt`, `sentAt`, `version` and `sharedSecret`. Compare `occurredAt` with `sentAt` before you correlate logs: delivery takes about 90 seconds on average, and some alerts wait for a threshold.

| Receiver requirement | Value |
| --- | --- |
| URL | HTTPS only, public, certificate signed by a **trusted CA** (self-signed refused) |
| Answer | HTTP 2xx in **less than 2 seconds** |
| Retries | Up to 2, so 3 attempts in total |
| Automatic deactivation | More than 100 failed attempts in 24 hours: administrators get an email, then delete and recreate the server |

`GET /organizations/{organizationId}/webhooks/logs` returns the `responseCode` and `responseDuration` of each POST, up to 30 days back. It is the first place to look.

> **Exam trap.** By default, the Meraki shared secret is in the JSON **body**, not in a header, and it isn't a signature. It proves nothing if the message travels in clear text or if you write the whole body to a log.

<!-- section: thousandeyes | objectives: 4.6.1 -->
## ThousandEyes: custom webhooks

A custom webhook operation uses a connector (target and authentication: Basic, bearer token, other token, OAuth, or **Custom** for a target without authentication) and has its own headers, query parameters and body. You then attach alert rules to it. The body is a **Handlebars** template that must produce valid JSON:

```text
{
  "alertId": "{{alert.id}}",
  "state": {{type.id}},
  "rule": "{{alert.rule.name}}",
  "test": "{{alert.test.name}}",
  "severity": "{{alert.severity.id}}",
  "firstSeen": {{alert.firstSeen.epochSecond}}
}
```

`type.id` is 2 for a triggered alert and 1 for a cleared one. Prefer the identifiers to the display names, which can change.

- Redirects are not followed: give the final URL.
- A failed notification is retried up to 9 times during 2 hours, then dropped.
- The **Test** button sends a dummy *triggered* alert. A template with a condition such as `{{#eq type.id 2}}` around a value can pass the test and produce invalid JSON when the alert clears.

<!-- section: receiver | objectives: 4.6.1 -->
## A receiver that survives an incident

The rule is: authenticate, put the event in a queue, answer. The slow work comes after the answer.

```python
import hmac
import os
import queue
import threading

from flask import Flask, abort, request

app = Flask(__name__)
jobs = queue.Queue(maxsize=1000)
seen = set()


def same(received, expected):
    return hmac.compare_digest(str(received or "").encode(), expected.encode())


def accept(source, key, event):
    try:
        jobs.put_nowait((source, key, event))
    except queue.Full:
        abort(503)
    return "", 200


@app.post("/meraki")
def meraki():
    event = request.get_json()
    if not same(event.pop("sharedSecret", ""), os.environ["MERAKI_SECRET"]):
        abort(401)
    return accept("meraki", event["alertId"], event)


@app.post("/catalyst")
def catalyst():
    if not same(request.headers.get("X-Auth-Token"), os.environ["CATC_SECRET"]):
        abort(401)
    event = request.get_json()
    status = event["details"].get("Assurance Issue Status")
    return accept("catalyst", (event["instanceId"], status), event)


def worker(handle):
    while True:
        source, key, event = jobs.get()
        if (source, key) not in seen:
            try:
                handle(source, event)   # ticket, chat message, enrichment
                seen.add((source, key))
            except Exception:
                app.logger.exception("event %s not handled", key)
        jobs.task_done()


def start(handle):
    threading.Thread(target=worker, args=(handle,), daemon=True).start()
```

| Choice | Reason |
| --- | --- |
| `hmac.compare_digest` | Comparison designed to prevent timing analysis, unlike `==` |
| `event.pop("sharedSecret")` | The secret doesn't reach the ticket or the log |
| Queue before the work | A ticket system that takes 5 seconds would exceed Meraki's 2 seconds, and the retry would create a second ticket |
| `seen` | Retries deliver the same event twice: the handling must be idempotent |
| `try` around `handle` | Without it, one exception ends the thread: the receiver still answers 200, but nothing is handled |
| 503 when the queue is full | Answering 200 for an event that you drop makes the sender believe it was delivered |

This version keeps the queue and `seen` in memory, so a restart loses them. In production, use a message broker or a database, and run the application behind a TLS proxy with a real WSGI server.

A webhook payload is **untrusted input**, even with the right secret. Validate the fields, don't insert them in a command, and read the current state from the controller before any automatic correction: the event may already be over.

| Symptom | Probable cause |
| --- | --- |
| Test delivered, no real event | No subscription, alert rule or destination for this event |
| Works with `curl` from your PC, not from the controller | Firewall, proxy, private URL for a cloud controller, untrusted certificate |
| Duplicate tickets | Slow answer followed by retries, no duplicate check |
| Meraki stopped after a day | Receiver disabled after repeated failures |
| 401 in the receiver's log | Secret changed on one side only, or read from the wrong place (body or header) |

<!-- section: key-points -->
## Key points

- Destination, selection of events, payload format: three settings, and the destination alone sends nothing.
- Catalyst Center: `/event/webhook`, then `/event/subscription/rest` with a list, `instanceId` and `eventIds`; the result is asynchronous. Deduplicate on `instanceId` with the status, enrich with the `entity_type` and `entity_value` headers, recover with `event-series`.
- SD-WAN Manager: alarm notifications with a per-minute, per-URL threshold; what exceeds it is lost. Custom channels add credentials and a source VPN.
- Meraki: HTTPS with a trusted certificate, answer in less than 2 seconds, 3 attempts, `sharedSecret` in the body, Liquid templates, delivery log.
- ThousandEyes: Handlebars body, no redirects, 9 retries in 2 hours, `type.id` 2 triggered and 1 cleared.
- Receiver: check the secret in constant time, queue, answer 200, handle once, and treat the payload as untrusted.
