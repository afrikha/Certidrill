Topics 3.1 and 3.2 are about where operational data goes: telemetry streams device state to collectors, a logging strategy sends the automation's own events to syslog and webhooks. Items show an architecture, an IOS XE subscription, a collector configuration or Python logging code and ask which component does what, why no data arrives, or which handler meets a requirement. Examples are written for Cisco IOS XE 17.18.x, gNMI as specified by OpenConfig, Telegraf and the Python 3 standard library.

<!-- section: mdt-architecture | objectives: 3.1.1 -->
## Architectural components of model-driven telemetry

**Model-driven telemetry (MDT)** pushes YANG-modeled data from the device to a receiver, at a fixed interval or when a value changes, instead of waiting to be polled.

| Component | Role | IOS XE / common example |
| --- | --- | --- |
| YANG data models | Define what can be streamed | `Cisco-IOS-XE-memory-oper`, `Cisco-IOS-XE-interfaces-oper`, OpenConfig models |
| Publisher | Device process that samples and sends | `pubd` (`show platform software yang-management process`) |
| Subscription | Stream, XPath filter, update policy, encoding, receiver | `telemetry ietf subscription` (configured) or a collector RPC (dynamic) |
| Transport protocol | Carries the updates | NETCONF, gRPC (dial-out), gNMI (dial-in) |
| Encoding | Serializes each update | XML (NETCONF), kvGPB (gRPC), JSON_IETF or PROTO (gNMI) |
| Receiver / collector | Accepts and decodes the stream into metrics | Telegraf (`cisco_telemetry_mdt` or `gnmi` input) |
| Storage | Keeps the time series | A time-series database such as InfluxDB |
| Visualization and alerting | Dashboards, thresholds, alerts | Grafana (Telegraf + InfluxDB + Grafana = TIG stack) |

Compared with SNMP, the data is defined by YANG models (the same ones NETCONF and RESTCONF use) instead of MIBs, and a change is seen at once with `on-change` instead of at the next poll.

Data consumption and storage are design inputs: volume grows with devices × paths × entries × frequency. Subscribe to the narrowest XPath, use `on-change` for state that rarely changes (oper-status, neighbors) and periodic sampling for counters, and plan retention in the database.

> **Exam trap.** The collector does not poll in MDT. Even in dial-in, the collector only opens the session and sends the subscription once; the device then pushes updates for as long as the session lasts.

<!-- section: mdt-dial-in-out | objectives: 3.1.1 -->
## Dial-in and dial-out

The direction of the **session** separates the two; data always flows from device to receiver.

| | Dial-in (dynamic subscription) | Dial-out (configured subscription) |
| --- | --- | --- |
| Who opens the connection | The collector, to the device | The device, to the receiver |
| Where the subscription lives | In the session: created by an RPC, lost when the session closes or either side reboots | In the running configuration: persists, the device reconnects after a failure or a stateful switchover |
| IOS XE protocols | NETCONF (XML; `yang-push` and `yang-notif-native` streams), gNMI (JSON_IETF or PROTO; `yang-push`) | gRPC (kvGPB; `yang-push` and `yang-notif-native`) |
| Firewall and addressing | Collector must reach the device's NETCONF (830) or gNMI port | Device must reach the receiver's port |

On IOS XE, NETCONF-YANG (or gNXI for gNMI) must be enabled for telemetry to work, and the NETCONF `hello` must list `urn:ietf:params:netconf:capability:notification:1.1`. Dynamic subscriptions over NETCONF use the `establish-subscription` RPC; the reply returns a subscription ID.

**gNMI** (gRPC Network Management Interface, OpenConfig specification) defines four RPCs: `Capabilities`, `Get`, `Set` and `Subscribe`. The specification requires TLS, with no fallback to clear text. A `SubscriptionList` has a mode:

| Mode | Behaviour |
| --- | --- |
| `STREAM` (default) | Long-lived; each path is `SAMPLE` (every `sample_interval`, in **nanoseconds**), `ON_CHANGE` (only when the value changes) or `TARGET_DEFINED` (the device chooses per leaf) |
| `ONCE` | One response with the current values, then the subscription ends |
| `POLL` | Long-lived channel; the client asks for a fresh snapshot when it wants one |

These modes come from the specification. **IOS XE supports only `STREAM`**, with `SAMPLE` or `ON_CHANGE` paths, so do not plan `ONCE`, `POLL` or `TARGET_DEFINED` subscriptions to an IOS XE device.

`sync_response` tells the client that every requested path has been sent at least once. On IOS XE, `gnxi` starts the process, `gnxi secure-server` with `gnxi secure-trustpoint` enables the TLS server, whose default port is 9339, and `show gnxi state` checks it.

> **Exam trap.** Units differ by interface: an IOS XE `update-policy periodic` value is in **centiseconds** (1000 = 10 s, minimum 100), a gNMI `sample_interval` is in **nanoseconds** (10000000000 = 10 s), and Telegraf takes a duration string (`"10s"`).

<!-- section: mdt-ios-xe | objectives: 3.1.1 -->
## Configured subscriptions on IOS XE

A configured (dial-out) subscription, as the IOS XE programmability guide builds it:

```text
telemetry ietf subscription 101
 encoding encode-kvgpb
 filter xpath /memory-ios-xe-oper:memory-statistics/memory-statistic
 stream yang-push
 update-policy periodic 6000
 source-vrf Mgmt-intf
 receiver ip address 10.10.20.50 57000 protocol grpc-tcp
```

| Line | Meaning |
| --- | --- |
| `encoding encode-kvgpb` | Key-value Google Protocol Buffers, the gRPC dial-out encoding; `source-vrf` is the VRF that reaches the receiver |
| `stream yang-push` | Datastore updates filtered by XPath; `yang-notif-native` streams YANG notifications and is on-change only |
| `update-policy periodic 6000` | Every 60 seconds (centiseconds; no default, so it must be set); `update-policy on-change` sends a full set first, then only the changed records |
| `receiver ... protocol grpc-tcp` | Receiver address, port, protocol; `grpc-tls` with a TLS profile encrypts, and the receiver host must match its certificate |

Troubleshooting, from the same guide:

| Symptom | Command | Look for |
| --- | --- | --- |
| Subscription not valid | `show telemetry ietf subscription 101 detail` | State, stream, encoding, XPath, update trigger, period |
| Receiver not valid, or stuck in `resolving` | `show telemetry ietf subscription 101 receiver` | Receiver configuration, name resolution, interface state |
| State alternates between `resolving` and `connecting` | Same | Collector reachability (routing, VRF, firewall, port) |
| Connection cycles but is rejected | Same | Collector type, authentication, TLS settings |
| Connected, drop count rising | `show telemetry internal subscription 101 stats` | Collector too slow for the volume |
| Connected, nothing sent | Same | For on-change, no event happened yet; for periodic, check the period |

Receiver states run from `disconnected` through `resolving`, `transport requested` and `connecting` to `connected`.

<!-- section: mdt-collectors | objectives: 3.1.1 -->
## Collectors: Telegraf for dial-out and dial-in

Telegraf's **Cisco Model-Driven Telemetry** input plugin is a dial-out receiver: it listens and decodes self-describing (key-value) GPB from IOS XE, IOS XR and NX-OS. Its **gNMI** input plugin is a dial-in client: it connects to the devices and subscribes.

```text
# Dial-out receiver: IOS XE connects to this listener (grpc-tcp, port 57000)
[[inputs.cisco_telemetry_mdt]]
  transport = "grpc"
  service_address = ":57000"

# Dial-in: Telegraf connects to each device's gNMI server and subscribes
[[inputs.gnmi]]
  addresses = ["10.10.10.1:9339", "10.10.10.2:9339"]
  username = "${GNMI_USER}"
  password = "${GNMI_PASSWORD}"
  encoding = "json_ietf"
  tls_ca = "/etc/telegraf/ca.pem"

  [[inputs.gnmi.subscription]]
    name = "ifcounters"
    origin = "openconfig-interfaces"
    path = "/interfaces/interface/state/counters"
    subscription_mode = "sample"
    sample_interval = "10s"
```

`service_address` defaults to `127.0.0.1:57000`, which accepts nothing from the network: listening on all interfaces needs an explicit value. TLS for the MDT plugin works only with the `grpc` transport (`tls_cert`, `tls_key`, and `tls_allowed_cacerts` for client authentication). The gNMI plugin uses TLS only when `tls_enable` is `true` or another TLS option is set: without `tls_ca` (or `tls_enable = true` when the host already trusts the CA), it cannot open a session to the IOS XE secure server on port 9339. Its default encoding is `proto` and its `redial` default is `10s`. `${VAR}` substitutes environment variables anywhere in the Telegraf configuration, which keeps credentials out of the file.

> **Exam tip.** Match the collector to the subscription: a `receiver ip address ... protocol grpc-tcp` line on the device needs a listening dial-out plugin at that address and port; a gNMI subscription needs `gnxi` on the device and a dial-in client. A device configured for dial-out and a collector configured for dial-in wait for each other forever.

<!-- section: logging-strategy | objectives: 3.2.1 -->
## Designing the logging strategy of an automation solution

Telemetry describes the network; logs describe what the automation did. A strategy decides what is logged, at which level and format, and where each level goes.

| Destination | Use | Watch out for |
| --- | --- | --- |
| Rotating file (`RotatingFileHandler`, `TimedRotatingFileHandler`) | Local history on the automation host | `maxBytes` or `backupCount` at 0 means no rollover |
| Syslog server | Central collection, correlation with device logs, SIEM | UDP by default: no delivery guarantee |
| Webhook (chat, incident or ITSM endpoint) | Alert people on failures and completed changes | Rate limits, latency, the URL is a secret |


- **Levels** with meaning: `DEBUG` (payloads in a lab), `INFO` (change started, device done), `WARNING` (retry, drift found), `ERROR` (device failed), `CRITICAL` (run aborted). Python's numeric levels are 10, 20, 30, 40, 50; the root logger defaults to `WARNING`. A record accepted by the logger that receives the call also goes to the handlers of its parent loggers: the parents' own levels are not checked again, only the level of each handler.
- **Context in every record**: change or ticket ID, device, operation, result, duration. `logger.error("push failed", extra={"device": "SW2"})` adds an attribute that a format string can print as `%(device)s`.
- **Time**: UTC, milliseconds, NTP everywhere, or correlation fails.
- **No secrets**: never log passwords, tokens or full `Authorization` headers. In Ansible, `no_log: true` on a task hides its arguments and results; `display_args_to_stdout` (default `False`) would print task arguments.

Syslog severities (RFC 5424) and Python levels:

| Code | RFC 5424 severity | IOS XE keyword | Python level (`SysLogHandler.mapPriority`) |
| --- | --- | --- | --- |
| 0 | Emergency | `emergencies` | |
| 1 | Alert | `alerts` | |
| 2 | Critical | `critical` | `CRITICAL` |
| 3 | Error | `errors` | `ERROR` |
| 4 | Warning | `warnings` | `WARNING` (and any unknown level) |
| 5 | Notice | `notifications` | |
| 6 | Informational | `informational` | `INFO` |
| 7 | Debug | `debugging` | `DEBUG` |

The PRI at the start of a syslog message is facility × 8 + severity: `local5` (21) and `ERROR` (3) give `<171>`. Local facilities `local0` to `local7` are 16 to 23 and are the usual choice for an application, so the server can route its messages separately.

<!-- section: logging-syslog-webhooks | objectives: 3.2.1 -->
## Sending logs to syslog and webhooks with Python

The standard library provides `SysLogHandler`. Python has no JSON webhook handler: `HTTPHandler` sends `record.__dict__` URL-encoded (`GET` by default), not JSON, and ignores formatters. A small `logging.Handler` subclass does the job:

```python
import logging
import logging.handlers
import os
import queue

import requests


class WebhookHandler(logging.Handler):
    """Send each record as a JSON POST to a chat or incident webhook."""

    def __init__(self, url, timeout=5):
        super().__init__(level=logging.ERROR)
        self.url = url
        self.timeout = timeout
        self.session = requests.Session()

    def emit(self, record):
        try:
            payload = {
                "text": self.format(record),
                "level": record.levelname,
                "logger": record.name,
            }
            resp = self.session.post(self.url, json=payload, timeout=self.timeout)
            resp.raise_for_status()
        except Exception:
            self.handleError(record)


logger = logging.getLogger("netauto.deploy")
logger.setLevel(logging.INFO)
fmt = logging.Formatter("netauto: %(levelname)s %(name)s %(message)s")

syslog = logging.handlers.SysLogHandler(
    address=("10.10.20.60", 514),
    facility=logging.handlers.SysLogHandler.LOG_LOCAL5,
)
syslog.setFormatter(fmt)

webhook = WebhookHandler(os.environ["ALERT_WEBHOOK_URL"])
webhook.setFormatter(fmt)

log_queue = queue.Queue(-1)
listener = logging.handlers.QueueListener(
    log_queue, syslog, webhook, respect_handler_level=True
)
logger.addHandler(logging.handlers.QueueHandler(log_queue))
listener.start()

logger.info("change CHG0042 started on 14 devices")
logger.error("SW2: RESTCONF PATCH returned 409 in-use")
listener.stop()
```

What the code shows:

- Syslog receives both records (`<174>` and `<171>`); the webhook only the `ERROR`, because `respect_handler_level=True` makes the listener honour each handler's level.
- `QueueHandler` returns at once and `QueueListener` runs the slow network handlers on its own thread, so a slow webhook does not stall the deployment; `listener.stop()` flushes the queue.
- `SysLogHandler` defaults to `('localhost', 514)` over UDP (`socket.SOCK_DGRAM`); `socktype=socket.SOCK_STREAM` opens TCP for servers such as rsyslog; a string address like `/dev/log` uses the local Unix socket. It sends `<PRI>` plus the formatted message (with a trailing NUL unless `append_nul` is `False`), not a full RFC 5424 header, so put the identifiers you need in the format.
- `handleError` reports a failed delivery on stderr instead of raising; the webhook URL comes from the environment because whoever holds it can post.

Ansible: `log_path` (or `ANSIBLE_LOG_PATH`) writes a log on the control node, and logging is off when it is unset; the `community.general.syslog_json` callback, enabled with `callbacks_enabled`, sends run events as JSON to syslog (defaults: `localhost`, port `514`, facility `user`).

> **Exam trap.** Sending automation logs to the same syslog server as the devices (`logging host` on IOS XE, which sends `informational` and more severe messages by default) is what allows correlation: a `%SYS-5-CONFIG_I` message on the switch and the `INFO` record of the job that changed it sit side by side, if both clocks are synchronized.

<!-- section: key-points -->
## Key points

- MDT components: YANG models, publisher (`pubd`), subscription (stream, XPath filter, update policy, encoding, receiver), transport, collector, time-series storage, visualization; push replaces polling.
- Dial-in = dynamic, collector opens the session, lost with it (NETCONF XML, gNMI JSON_IETF/PROTO); dial-out = configured, device connects and reconnects (gRPC kvGPB).
- IOS XE `update-policy periodic` in centiseconds (minimum 100, no default) or `on-change`; gNMI `sample_interval` in nanoseconds; gNMI modes `STREAM` (default: `SAMPLE`, `ON_CHANGE`, `TARGET_DEFINED`), `ONCE`, `POLL`, of which IOS XE supports `STREAM` with `SAMPLE` or `ON_CHANGE`; gNMI requires TLS, IOS XE secure port 9339.
- Troubleshoot with `show telemetry ietf subscription <id> detail` / `receiver` and `show telemetry internal subscription <id> stats`; receiver states `resolving`, `connecting`, `connected`.
- Telegraf: `cisco_telemetry_mdt` listens for dial-out (default `127.0.0.1:57000`), `gnmi` dials in; `${VAR}` for secrets.
- Logging strategy: meaningful levels, context (change ID, device), UTC with NTP, no secrets; file, syslog (UDP 514 by default, TCP optional), webhooks for alerts.
- RFC 5424: severities 0 to 7, PRI = facility × 8 + severity, `local0`–`local7` = 16–23.
- Python: `SysLogHandler`, custom JSON webhook handler (`HTTPHandler` is URL-encoded, not JSON), `QueueHandler` + `QueueListener` for slow destinations; Ansible `log_path` and `community.general.syslog_json`.
