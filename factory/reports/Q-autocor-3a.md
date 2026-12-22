# Q-autocor-3a — report (questions, 350-901 AUTOCOR v2.0, objective 3.1.1)

Date: 2026-12-22. 37 standalone questions, all `status: draft`, English only, in `content/autocor/questions/operations/autocor-3a-*.yaml`.

- Types: single 27, multi 6 (five "Choose two.", one "Choose three."), dragdrop 3, ordering 1.
- Difficulty: 9 easy, 19 medium, 9 hard.
- Exhibits: 12 of 37 (IOS XE running-config sections, `show telemetry ietf subscription` output, `show telemetry internal connection` with a telnet test, Telegraf configuration extracts).
- Single answers: a 6, b 7, c 8, d 6.
- Check: `CERT=autocor npx tsx factory/validate.ts --prefix autocor-3a-` → 37 files, 0 problem(s). `npm run -s content:validate -- --cert autocor --prefix autocor-3a-` → 0 problem(s), 0 warning(s).

## What is tested (and how it differs)

Roles (controller), `pubd`, MDT compared with SNMP, who opens a dial-out session, dynamic subscriptions after an SSO, centisecond periods and the 100 minimum, gNMI nanoseconds, the on-change initial sync and row updates, `yang-notif-native` (on-change only), Telegraf (loopback default `service_address`, `tcp` vs `grpc` transport, TLS on the listener, MDT plugin facts), a dial-in collector facing a dial-out device, an XPath parse error, a refused connection, a rising drop count, `source-vrf`, the first-receiver-only rule, named receivers for an FQDN, no authorization checks (defensive design), removing a configured subscription, listing dynamic subscriptions from `Cisco-IOS-XE-mdt-oper-v2`, gNMI on IOS XE (only STREAM with SAMPLE or ON_CHANGE, PROTO for Subscribe only, port 9339, `gnxi secure-server` and trustpoint), gNMI `sync_response`, `suppress_redundant` with `heartbeat_interval`, gNMI RPCs and modes, encodings by transport, the TIG roles, the dial-out data path.

## Sources fetched

- IOS XE 17.18 Programmability Configuration Guide: Model-driven telemetry (whole page, including HA, FQDN receivers, the feature table) and gNMI Protocol.
- Tech note 217427 (MDT with YANG Suite), for the format of the `Invalid` XPath note and the `show telemetry internal connection` and telnet output.
- Cisco Model Driven Telemetry White Paper (TIG roles, comparison with SNMP, which side is server).
- OpenConfig gNMI specification (github.com/openconfig/reference).
- Telegraf docs: `cisco_telemetry_mdt` and `gnmi` inputs, `influxdb_v2` output.

## Doubts and choices

1. **Show output formats**: the 17.18 guide gives sample output for `show telemetry ietf subscription` (brief and detail) and `show telemetry receiver`, but none for `show telemetry connection` or `show telemetry internal subscription … stats`. The connection exhibit uses the header and row format of tech note 217427 (`show telemetry internal connection`, IOS XE 17). The 17.18 guide names `show telemetry connection`, so that command name may have changed. The drop-count question describes the stats in prose, with no invented output.
2. **XPath parse error exhibit**: the `Notes` text (`XPath parse error 'Invalid expression: offset(21)' 58.`) is copied from the tech note. The detail layout comes from the 17.18 guide. The mix of the two is consistent, but no single Cisco page shows exactly this block.
3. **gNMI on IOS XE**: the MDT chapter says only Subscribe in STREAM mode, with ON_CHANGE and SAMPLE, is supported. The gNMI chapter does not mention ONCE, POLL or TARGET_DEFINED. Question `autocor-3a-gnmi-xe-stream-only` and the three-answer multi follow the MDT chapter. Chapter 31 presents ONCE and POLL from the specification without saying that IOS XE does not support them. A FIX pass could add that sentence.
4. **`yang-notif-native` over gRPC**: the flattened support table on the guide page is hard to read, but its text says gRPC configured subscriptions can use `yang-push` and `yang-notif-native`. Chapter 31 says the same, and `autocor-3a-notif-native` relies on that text.
5. **Process names**: `nginx` as RESTCONF's web server and `ncsshd` as NETCONF over SSH come from a Cisco Catalyst 9800 programmability page found by search (Japanese edition), not from the 17.18 guide. They appear only in wrong options and their explanations.
6. **Named-receiver CLI**: the guide's general syntax puts `receiver-type protocol` before `receiver name`, but its FQDN example omits it. The FQDN question names only `telemetry receiver protocol`, `host name`, `protocol grpc-tcp` and `receiver name`, so no answer depends on `receiver-type`.
7. **`suppress_redundant` / `heartbeat_interval`**: the question is set on "a target that follows the gNMI specification", not on IOS XE, because the IOS XE guides do not document these fields.
8. The Telegraf configuration page did not give a page title, so it is not used as a reference. The `${VAR}` substitution appears in exhibits only, as chapter 31 shows it.
