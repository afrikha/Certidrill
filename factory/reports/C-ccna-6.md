# C-ccna-6 — report

Chapters written (English only): `46-layer2-security` (4.7.1–4.7.5), `51-ai-operations` (5.1.1, 5.2.1), `52-management-automation` (5.3.1, 5.5.1), `53-snmp-syslog` (5.4.1, 5.6.1). `npx tsx factory/check-cert.ts ccna 46-layer2-security 51-ai-operations 52-management-automation 53-snmp-syslog`: 0 problems (all chapters: 0); `content:validate --course`: 52/52 objectives covered, 0 problems.

## Length

- `wc -w` (code and tables included) / prose only: 46 = 2,714 / 1,688; 51 = 2,395 / 1,337; 52 = 1,793 / 974; 53 = 2,007 / 1,056. 46 covers five features with a configuration each and runs over 2,200 by `wc`; 51 is slightly over by `wc` because of its tables.

## Sources fetched (2026-12-07)

- Catalyst 9300 IOS XE 17.9 IP Addressing guide, Configuring DHCP (snooping defaults, drops on untrusted ports, binding database).
- Tech note "Operate and Troubleshoot DHCP Snooping on Catalyst 9000 Switches" (show outputs, rate-limit messages).
- Catalyst 9300 17.12 Security guide: Dynamic ARP Inspection (defaults 15 pps / 1 s, validate, ARP ACL, prompt `config-arp-nacl`), Port Security (defaults, violation table, compatibility, aging 0–1440 min), IPv6 First Hop Security (RA guard policy, `config-nd-raguard` prompt, device-role default host).
- Catalyst 9300 17.15 Security guide, Port-Based Traffic Control (storm control defaults, 1-s interval, levels, action).
- Catalyst 9300 17.12 Network Management guide, SNMP (operations, versions table, defaults, `show snmp user`); 17.17 System Management guide, System Message Logs (format, defaults, commands).
- docs.ansible.com: `cisco.ios.ios_command`, `cisco.ios.ios_config` (collection 11.7.1), IOS platform options (`network_cli`, `cisco.ios.ios`, become `enable`, `local` deprecated).
- cisco.com "What is agentic operations (AgenticOps)?"; Meraki docs "Cisco Networking Platform AI Features" and "AI Assistant Prompting Guide: Deep Reasoning Mode". `cloud.cisco.com` (AI Canvas doc) returned 403.

## Facts from memory (not confirmed on a fetched page)

- `show port-security interface` output field labels (no sample output on the fetched page); `%PORT_SECURITY-2-PSECURE_VIOLATION`, `%LINK-5-CHANGED`, `%OSPF-5-ADJCHG` message texts; leading `*` in a timestamp = clock not authoritative.
- Port security violation table: the 9300 guide marks `shutdown` mode "No" for syslog/SNMP trap (the port goes err-disabled); the chapter follows the guide.
- Storm control: the chapter states that the excess traffic is dropped whatever the action and that `trap` adds an SNMP trap; the guide is not fully explicit about filtering when `trap` is set.
- Option 82: the chapter says a relay or snooping switch receiving option 82 on an untrusted interface drops it (guide) and recommends `no ip dhcp snooping information option` when the server does not use option 82; the Cisco IOS DHCP server behaviour with giaddr 0.0.0.0 and `ip dhcp relay information trust-all` were not confirmed and are left out. The range of `ip dhcp snooping limit rate` was not found and is not given.
- RFC facts: SNMP UDP 161/162, syslog UDP 514, RFC 5424 severity names and PRI = facility × 8 + severity, local0–7 = 16–23, RA guard RFC 6105, OID `1.3.6.1.2.1.1.3.0` = sysUpTime.
- Ansible agentless over SSH, Ansible Vault, `--limit`; data classification levels (public/internal/confidential/restricted) given as a generic example, not a Cisco scheme.

## Doubts

- AI product names: Cisco AI Assistant (Catalyst Center, Meraki dashboard, Cloud Control) and AI Canvas in Cisco Cloud Control are named without any availability stage (AI Canvas page on cloud.cisco.com not readable); nothing in the chapter depends on GA status.
- Persona is not covered by Cisco's prompting guide; the persona/instructions/context/output-format/data-classification breakdown follows the exam topic wording.
- Default timestamps: the 17.17 guide lists time stamps as disabled by default, while many IOS XE default configurations include `service timestamps log datetime msec`; the chapter avoids stating a default.
