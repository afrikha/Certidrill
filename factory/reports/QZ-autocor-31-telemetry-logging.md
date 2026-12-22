# QZ-autocor-31-telemetry-logging — report

Date: 2026-12-22. `content/autocor/quizzes/31-telemetry-logging.yaml`: 10 questions, all `status: draft`; 3.1.1: 5 (1, 3, 4, 6, 7), 3.2.1: 5 (2, 5, 8, 9, 10). Types: 5 single, 2 multi, 2 dragdrop, 1 ordering. Check: `npx tsx factory/check-quiz.ts autocor 31-telemetry-logging` → 0 problem(s), 0 warning(s).

| # | Type | Level | Decision tested |
| --- | --- | --- | --- |
| 1 | single | 1 | YANG models define what can be subscribed to |
| 2 | single | 1 | Default root level WARNING hides INFO records |
| 3 | single | 2 | Dynamic NETCONF subscription (XML, no session opened by the router) |
| 4 | single | 2 | `yang-notif-native`, connected, nothing sent: check that the event occurred |
| 5 | single | 2 | Silent loss over UDP, local file as the complete copy |
| 6 | dragdrop | 3 | Observation → faulty stage of the telemetry pipeline |
| 7 | multi (2) | 3 | Telegraf `gnmi` against `gnxi secure-server`: TLS and encoding |
| 8 | ordering | 3 | Path of a record through queue, listener and a failing webhook |
| 9 | dragdrop | 3 | Destinations by logger level, propagation and handler level |
| 10 | multi (3) | 3 | One chat alert per run, `<171>` in syslog for each failure |

## Verification

- Questions 1, 3, 4, 6, 7: telemetry and gNMI chapters of the IOS XE 17.18.x guide, read through WebFetch (quotes and summaries, not the raw page).
- Question 7: Telegraf gNMI plugin page, fetched. When `tls_enable` is not set, TLS is used only if another TLS option is set; `bytes` is a valid plugin encoding. The stem states the TLS rule, because the chapter does not.
- Questions 5 and 10: RFC 5426 (UDP loss without notice) and RFC 5424 (PRI) fetched.
- Questions 8, 9 and 10: equivalent code run with Python 3.13 and requests 2.34.2, with a local HTTP server and UDP socket. Results match the keys (503 reported on stderr, destinations of each record, `<171>`, `<170>`, one POST).

## Doubts and unverified facts

- No IOS XE device, Telegraf, InfluxDB or Grafana was run. In question 7, the stem says that `origin` and `path` are correct, so the answer does not depend on how IOS XE treats `openconfig-interfaces` as an origin (not verified).
- Question 6, targets 2 and 4 (database output, Grafana) follow from the conditions given, not from a sentence of a source.
- The documentation says that a named receiver's host must match the certificate DN. No question uses it.

## Close to mock-exam questions

- Question 9 shares one rule (the ancestor's level is not checked) with `autocor-3b-order-logging-flow`; here the learner works out the destinations of four records.
- Question 10 uses `LOG_LOCAL5`, as `autocor-3b-facility-routing` does, but the value must be computed from the PRI and combined with the levels.
- Question 6 reuses the drop count and `resolving`/`connecting` symptoms of `autocor-3a-drop-count` and `autocor-3a-telegraf-listen-default` for two of its four targets.

## Chapter 31

- New: the Telegraf `[[inputs.gnmi]]` example connects to port 9339 (secure gNxI server) with no TLS option, so the plugin does not use TLS and the session fails. Add `tls_ca = "/etc/telegraf/ca.pem"` (or `tls_enable = true` when the system trusts the CA) and one sentence on the rule. https://docs.influxdata.com/telegraf/v1/input-plugins/gnmi/
- Already logged in FIX-autocor-bank-operations-1: IOS XE accepts only gNMI `STREAM`; `409 data-exists` on a PATCH. No answer depends on them.
- No mock-exam question of 3.1.1 or 3.2.1 was found wrong.
