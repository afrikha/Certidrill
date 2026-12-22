# C-autocor-4 — report (course, 350-901 AUTOCOR v2.0)

Date: 2026-12-22. Chapters written (English only, no `.fr.md`):

- `content/autocor/course/chapters/26-source-of-truth.en.md` (2.6.1), 2,221 words by `wc -w`
- `content/autocor/course/chapters/27-yang-data-representation.en.md` (2.7.1), 2,143 words
- `content/autocor/course/chapters/31-telemetry-logging.en.md` (3.1.1, 3.2.1), 2,239 words
- `content/autocor/course/chapters/32-diagnosing-automation.en.md` (3.3.1), 2,151 words

`wc -w` counts table pipes and code; English prose is below 2,200 in each chapter.

## Checks

- `npx tsx factory/check-cert.ts autocor 26-source-of-truth 27-yang-data-representation 31-telemetry-logging 32-diagnosing-automation`: referential OK, 0 course problems in these chapters (0 in all chapters at the end of the run).
- `npm run -s content:validate -- --cert autocor --course --chapters …`: 0 problem(s); 24 chapters, 28/28 objectives covered.
- Scratch checks (throw-away folder, never in the repository): every `json` block parses, every `yaml` block loads with PyYAML, every `python` block parses; the Telegraf TOML block parses with `tomllib`. The NetBox pagination code was run against a mock paginated API (180 objects, 4 pages, all read); the HMAC check was run; the logging code (SysLogHandler + JSON webhook handler + QueueListener) was run against local UDP and HTTP receivers: syslog got `<174>` and `<171>`, the webhook only the ERROR record, as the chapter says. The YAML pitfalls (`on`/`yes` to booleans, `010` to 8, `22:30` to 1350, `1.50` to 1.5) were observed with PyYAML 6.0.3. The `requests` exception texts (Connection refused, SSLError with `CERTIFICATE_VERIFY_FAILED`, `HTTPError: 401 Client Error: Unauthorized for url`) and the traceback frames in chapter 32 come from real runs of requests 2.34.2 on Python 3.13 against local servers (host, port and script path changed to documentation values).

## Sources fetched (main ones)

- IOS XE 17.18 Programmability Configuration Guide: Model-driven telemetry, gNMI, RESTCONF chapters (www.cisco.com).
- Catalyst 9300 17.15 System Management guide, system message logs (message format, default trap level, `%SYS-5-CONFIG_I` example).
- Catalyst Center asynchronous API pages (API 3.1.6 page and 2.3.7.9 page for the JSON nesting of the 202 and task responses).
- OpenConfig gNMI specification (github.com/openconfig/reference), openconfig-interfaces YANG (github.com/openconfig/public), OpenConfig schema docs.
- Telegraf docs: cisco_telemetry_mdt and gnmi input plugins, influxdb_v2 output, configuration (env var substitution).
- RFC 7951, RFC 8344, RFC 8519, RFC 8040, RFC 5424 (www.rfc-editor.org).
- docs.python.org logging.handlers; requests quickstart; ncclient operations and transport pages; pyyaml.org documentation.
- docs.ansible.com: netbox.netbox nb_inventory and netbox_ip_address, cisco.ios.ios_vlans, community.general.syslog_json, config reference (callbacks_enabled, log_path, no_log, display_args_to_stdout), network debug and troubleshooting guide, ansible.netcommon restconf_config/restconf_get/restconf httpapi.
- netboxlabs.com/docs: REST API overview, GraphQL API, webhooks, webhook model, context data, configuration rendering. docs.nautobot.com: GraphQL, Git repositories.

## Decisions and doubts

1. **NetBox tokens**: the current NetBox documentation (features "introduced in v4.7") makes v2 tokens (`Authorization: Bearer nbt_<key>.<token>`) the norm and says v1 `Token` is deprecated since 4.6 and will be removed in 5.0. The chapter teaches Bearer and names `Token` as legacy. Questions should not hinge on a NetBox version number.
2. **pynetbox not used**: its documentation host is not in the cisco entry of `lib/vendors.ts`; NetBox access is shown with `requests` and the `netbox.netbox` collection only.
3. **nb_inventory**: the documented default `plurals: true` puts host variables in single-element lists; the example sets `plurals: false` and `flatten_config_context: true` so that `{{ vlans }}` is a plain list. The play uses `hosts: all` (the inventory filters restrict the run) because the exact group-name format built from slugs (hyphens) was not verified.
4. **Ansible RESTCONF modules not used in chapter 27**: the `ansible.netcommon.restconf_config` / `restconf_get` examples still show paths such as `/config/ietf-l3vpn-svc:...` (pre-RFC draft style) while the httpapi plugin's `root_path` defaults to `/restconf`; the correct `path` form for IOS XE could not be confirmed from the documentation, so chapter 27 sends the payload with `requests`. Chapter 13's author may want to check this point too.
5. **ACL model on IOS XE**: chapter 27 uses RFC 8519 (`ietf-access-control-list`) as the standard model to construct from, without claiming IOS XE support for it (not verified). The identities' module (accept, drop, reject, log-syslog, log-none, ipv4-acl-type in `ietf-access-control-list`) was confirmed only through a summary of the RFC; the chapter says the prefix is optional for them, which holds if they are defined in the leaf's module, as RFC 8519 does.
6. **OpenConfig list key**: that `interface/name` is a leafref to `config/name` is the OpenConfig convention; the fetched YANG extract showed `config/name` as a string but not the `list interface` statement itself. Low risk; noted.
7. **Native IOS XE JSON**: only facts shown in the IOS XE RESTCONF chapter are used (list `GigabitEthernet` keyed by `"name": "1"`, URI `GigabitEthernet=0%2F0%2F2`, `hostname` under `native`). No native VLAN or ACL payload is given (no Cisco example found).
8. **IOS XE MDT**: the guide's TLS receiver example writes `protocol grpc_tls profile …` in one place and `grpc-tls` in the syntax; the chapter writes `grpc-tls` in prose only, no CLI line. The NETCONF `establish-subscription` RPC is described in prose (the 17.18 guide gives no example). The CLI is shown as configuration lines without mode prompts, because the `config-mdt-subs` prompt was not verified.
9. **Telegraf gNMI port**: the chapter's dial-in example targets port 9339, the IOS XE default secure gNxI port; it does not set the plugin's TLS options (`tls_enable` and certificates), which a real secure-server connection needs. Questions should not depend on that omission.
10. **IOS XE syslog lines**: the only message quoted verbatim is the Cisco guide's own `%SYS-5-CONFIG_I` example; `%LINEPROTO-5-UPDOWN` is named, not quoted. No DMI (NETCONF/RESTCONF) syslog message is used: none found in Cisco documentation.
11. **requests name-resolution text**: the exact DNS-failure message could not be captured (sandbox proxy); the chapter only says "name resolution failure" for `requests` and quotes Ansible's documented `[Errno -2] Name or service not known`.
12. **Catalyst Center task status**: the chapter uses `endTime`, `isError`, `progress`, `failureReason` as on the asynchronous API page; newer task APIs also have a `status` enum that differs between releases, so the chapter does not use it.
