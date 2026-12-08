# Q-ccna-5b — questions 5.4.1 (SNMP), 5.5.1 (Ansible), 5.6.1 (syslog) — 2026-12-07

## Output
- 58 files `content/ccna/questions/operations/ccna-5b-*.yaml`, English only, `status: draft`.
- Per objective: 5.4.1 = 18, 5.5.1 = 21, 5.6.1 = 19.
- Types: single 42, multi 10 (all "Choose two.", 5 options), dragdrop 4, ordering 2. No scoring NOTE.
- Difficulty: 17 easy, 29 medium, 12 hard (per objective 5/9/4, 7/10/4, 5/10/4).
- Correct single answers by position: a 10, b 11, c 10, d 11. 19 questions have an exhibit (configuration, log messages, playbook or inventory, AI assistant answer). Three stems ask the candidate to evaluate an AI assistant's answer (SNMP RW community, `logging trap` without `logging host`, `ios_config` used for `show` output).
- `CERT=ccna npx tsx factory/validate.ts --prefix ccna-5b-`: 58 files, 0 problem(s).
- Before writing, there were no operations questions in `content/ccna/questions/`. Grep of the other domains: only incidental SNMP/syslog mentions (CDP, PoE log action, helper-address UDP list), so no overlap. The `ccna-5a-` batch, written at the same time, covers 5.1–5.3.

## Sources fetched (all cited pages were fetched)
- Catalyst 9300 IOS XE 17.12 Network Management guide, "Configuring Simple Network Management Protocol": operations table, versions and security levels, traps and informs, RO/RW, defaults (agent disabled, host defaults to v1, only the tty trap enabled, v3 noauth), `snmp-server group`/`user` syntax, v3 users not in `show running-config`, `show snmp user`.
- SNMP Configuration Guide, IOS XE 17, "Configuring SNMP Support": community syntax with ACL, view syntax (OID form required in 17.12.x and 17.15.x), `snmp-server host ... informs version 2c` example, `enable traps` without a type enables all types, `snmp-server manager`.
- Catalyst 9300 IOS XE 17.12 System Management guide, "Configuring System Message Logs": format, fields, defaults (console debugging, servers informational, facility local7, history warnings, no sequence numbers, buffer 102400), `terminal monitor`, `service sequence-numbers`, `logging history size`.
- RFC 5424 (facility codes, severities, PRI = facility x 8 + severity).
- docs.ansible.com: `cisco.ios.ios_command` (no configuration mode, `wait_for`, retries 9, interval 1, `stdout`/`stdout_lines`/`failed_conditions`), `cisco.ios.ios_config` (parameters and defaults, abbreviations not idempotent, return values, `backup`), "IOS Platform Options" (`network_cli`, `cisco.ios.ios`, become `enable`, `local` deprecated, Vault), `ansible-playbook` CLI options.

## Facts from memory (not on a fetched page)
- UDP 161 for the agent (only UDP 162 for notifications is on the fetched page); syslog UDP 514; OID `1.3.6.1.2.1.1.3.0` = sysUpTime, `1.3.6.1.2.1.1.4.0` = sysContact.
- `logging facility` command syntax (the 9300 page gives the local7 default, not the command).
- Message texts: `%LINK-5-CHANGED ... administratively down`, `%SYS-5-CONFIG_I: Configured from console by netadmin on vty0 (10.0.50.5)`, `%OSPF-5-ADJCHG ... Interface down or detached`, `%PORT_SECURITY-2-PSECURE_VIOLATION`, `%SYS-6-LOGGINGHOST_STARTSTOP`, `%DHCPD-6-ADDRESS_ASSIGN` (the last two only as level-6 distractors in `ccna-5b-syslog-notif-multi`). Only `%LINK-3-UPDOWN` is quoted on a fetched page.
- `show running-config | include` output `access-list 10 permit 10.0.50.10` (IOS displays the `host` keyword without it) in `ccna-5b-snmp-traps-required`.
- `ios_config` `match: none` (no comparison, every line sent) and `save_when: modified` wording, from earlier knowledge of the module page; the fetched extract lists the choices but not the full descriptions.
- `show history`, `show archive`, `show snmp host`, `show snmp engineID`, `logging origin-id hostname` used only as distractors.

## Doubts
- Main: syslog message texts other than `%LINK-3-UPDOWN` are from memory (see above); a reviewer should check them against an IOS XE device or the system message guide.
- Course chapter 53 uses `snmp-server view NOC-VIEW iso included`. The IOS XE 17 SNMP guide says that in 17.12.x and 17.15.x the OID form (for example `1.3.6.1.2.1`) must be used instead of a MIB name, so `iso` may be rejected. The questions use the OID form. The chapter belongs to another task and was not edited.
- `ccna-5b-snmp-informs-ack` option b (`informs version 1`): the guide says SNMPv1 does not support informs; whether the CLI rejects the keyword combination or accepts it and sends nothing was not checked. The explanation only states that v1 does not support informs.
- The 9300 SNMP page still names Cisco Prime Infrastructure as an example NMS. No question names an NMS product.
