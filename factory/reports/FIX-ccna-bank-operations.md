# FIX-ccna-bank-operations — correction pass, `content/ccna/questions/operations/` (2026-12-08)

Scope: 116 files (`ccna-5a-*` 58, `ccna-5b-*` 58). Reports Q-ccna-5a and Q-ccna-5b read, with the review / FIX notes in `factory/cisco-pipeline.md`. Ids, objectives, types, difficulty and `status: draft` kept. No file created or deleted.

## Changed files
- `ccna-5b-syslog-admin-down-vty.yaml`: `%SYS-5-CONFIG_I` line changed to the documented form `Configured from console by vty0 (10.0.50.5)` (the "by <user> on vtyN" form is not on a Cisco page). Correct option and explanation no longer depend on a user name. `%LINK-5-CHANGED ... administratively down` is now confirmed. Sources: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sys_mgmt/b_1712_sys_mgmt_9300_cg/configuring_system_message_logs.html and https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9300-series-switches/221062-troubleshoot-precision-time-protocol-pt.html
- `ccna-5b-syslog-trap-warnings.yaml`: option c uses the same documented `%SYS-5-CONFIG_I` form. Source: the 9300 17.12 System Message Logs page above.
- `ccna-5b-syslog-notif-multi.yaml`: the unconfirmed `%DHCPD-6-ADDRESS_ASSIGN` distractor is replaced with `%BUFCAP-6-ENABLE: Capture Point CAP1 enabled.` (documented level-6 message). Explanation adapted. Source: the Catalyst 9000 PTP tech note above.
- `ccna-5b-syslog-facility-local5.yaml`: `logging facility facility-type` (local0–local7, default local7, global configuration) is now confirmed. The reference was switched to the command reference. Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/esm/command/esm-cr-book/esm-cr-a1.html
- `ccna-5b-ans-wait-for.yaml`: option b now follows the module documentation ("default number of retries (9)", interval 1 s), so the answer no longer depends on whether 9 means attempts or retries. Source: https://docs.ansible.com/ansible/latest/collections/cisco/ios/ios_command_module.html
- `ccna-5b-ans-ai-show-config.yaml`: the explanation now lists the return values of `ios_config` as "include `commands`, `updates` and backup details" (the list is not exhaustive). Source: https://docs.ansible.com/ansible/latest/collections/cisco/ios/ios_config_module.html
- `ccna-5b-ans-backup.yaml`: the option-b explanation now describes `defaults` with the documentation's wording ("collect all defaults"). The unconfirmed `show running-config all` detail is removed. Source: the ios_config page above.
- `ccna-5a-prompt-ai-eval-feature.yaml`: `feature ospf` as NX-OS syntax (OSPFv2 disabled by default, enabled with `feature ospf`) is now confirmed. The NX-OS guide replaces the Deep Reasoning Mode reference. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m_configuring_ospfv2.html
- `ccna-5a-prompt-sanitize-placeholder.yaml`: the claim that type 7 is weak and reversible is now confirmed, and the reference was added. Source: https://www.cisco.com/c/en/us/support/docs/ios-feature-sets/ios-security-feature-sets/220127-understand-cisco-ios-password-encryption.html
- `ccna-5a-mgmt-ansible-agentless.yaml`: rewritten because it duplicated `ccna-5b-ans-agentless` (same decision "nothing to install on the devices", same answer). It now tests the impact of an offline Ansible control node on the managed routers: forwarding continues, only automation is unavailable. Same id, objective 5.3.1, single, difficulty 1. Source: https://docs.ansible.com/ansible/latest/network/getting_started/basic_concepts.html

## Confirmed, left as is
- SNMP (9300 17.12 SNMP page): UDP 161 polling / 162 notifications; SNMPv1 does not support informs; `snmp-server host` defaults to version 1; v3 users are not in `show running-config` (use `show snmp user`); engine ID of 24 characters; only the tty trap enabled by default; authPriv with DES/3DES/AES 128/192/256 and HMAC-MD5/SHA.
- Syslog (9300 17.12 page): console debugging, server informational, facility local7, history table warnings, no sequence numbers by default, stack hostname appended, `terminal monitor` per session, `logging monitor`; `%LINK-3-UPDOWN` and `%LINEPROTO-5-UPDOWN` texts.
- `ios_config`: `match` (none/line), `replace` block, `save_when` (default never, modified/changed), `backup`, `diff_against`, abbreviations not idempotent; `ios_command`: no configuration mode, `stdout`/`stdout_lines`/`failed_conditions`.
- Reference titles checked on fetched pages. The bank convention drops the " - Cisco" and "[platform]" suffixes; AgenticOps, SNMP, syslog and ios_* titles match.
- Item 3 (exhibits): no subnet or wildcard arithmetic in this domain apart from `network 10.5.0.0 0.0.255.255` (correct for /16), and in `ai-eval-ospf-timers` R1 is area 0 while R2 is area 1 on 10.1.12.0/30, consistent with the answer. Syslog PRI 189 = 23 x 8 + 5 rechecked; 173 and 187/191 rechecked.

## Not confirmed / left as is
- `%PORT_SECURITY-2-PSECURE_VIOLATION` text and severity 2 (`syslog-psecure-level`, `syslog-notif-multi`), `%SYS-6-LOGGINGHOST_STARTSTOP` (distractor), `%OSPF-5-ADJCHG ... Interface down or detached` / `LOADING to FULL, Loading Done` (`syslog-root-cause`, `syslog-match-fields`): no Cisco page found within the fetch budget. The answers rely only on the severity digit shown in the stem, so I kept them. A reviewer should check them against a system message guide.
- `show running-config` displaying `access-list 10 permit 10.0.50.10` without `host` (`snmp-traps-required`): not on a fetched page; no answer depends on it.
- OIDs `1.3.6.1.2.1.1.3.0` (sysUpTime) and `.1.4.0` (sysContact): RFC 3418 not fetched. No answer depends on the object names (`view-no-write` relies only on the OID prefix shown).
- `logging origin-id hostname`, `show history`, `show archive`, `show snmp host`, `show snmp engineID`: used only as distractors, not checked on a command reference.
- "Persona" as a prompt component: no Cisco page names it; kept as the exam-topic term (5.2.1).
- `show ip ospf interface` line "Attached via Network Statement" (`ai-eval-ospf-timers`): not on a fetched page; the deciding Area value is in the same line.
- Catalyst Center and Meraki reference titles were not refetched in this pass; they come from the Q-ccna-5a fetches.
- Checks: `npm run -s content:validate -- --cert ccna` → 1156 files, 0 problem(s), 0 warning(s); `npx tsx factory/check-quiz.ts ccna` → 17 quiz files, 0 problem(s), 0 warning(s) (no similarity problem with quizzes 51–53).
- Fetch budget used: 10 WebFetch, 5 WebSearch.
