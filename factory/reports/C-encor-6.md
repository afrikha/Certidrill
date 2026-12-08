# C-encor-6 — report

Chapters written (English only, `status` unchanged in `course.yaml`, not edited):

| Chapter | Objectives | Words (with code) | Sections |
| --- | --- | --- | --- |
| `44-catalyst-center` | 4.5.1 | 1,908 | controller-model, traditional-configuration, assurance-monitoring, ai-powered-workflows, key-points |
| `45-netconf-restconf` | 4.6.1 | about 1,930 | model-driven-protocols, configure-netconf, netconf-operations, configure-restconf, troubleshooting-netconf-restconf, key-points |
| `51-device-access-aaa` | 5.1.1, 5.1.2 | about 2,130 | privilege-passwords, lines-local-users, aaa-servers, aaa-method-lists, aaa-troubleshooting, key-points |
| `52-acls-copp` | 5.2.1, 5.2.2 | about 2,200 | acl-types, acl-application, acl-verification, copp-concepts, copp-catalyst, key-points |

Checks: `npx tsx factory/check-cert.ts encor 44-catalyst-center 45-netconf-restconf 51-device-access-aaa 52-acls-copp` → 0 problems for these chapters; `npm run content:validate -- --cert encor --course --chapters ...` → 0 problem(s) in these chapters (46 in other agents' chapters, not mine).

## Sources fetched (2026-12-08)

- IOS XE 17.15 Programmability Configuration Guide: NETCONF and RESTCONF chapters (`www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1715/b_1715_programmability_cg/m_1715_prog_yang_netconf.html`, `.../m_1715_prog_restconf.html`).
- RFC 6241, 6242, 8040, 8907, 2865 (rfc-editor.org).
- Catalyst 9300 IOS XE 17.15 Security Configuration Guide: passwords and privilege levels, SSH, SSHv2, authentication, authorization, accounting, TACACS+, RADIUS, IPv4 ACLs, IPv6 ACLs, object groups, control plane policing; Catalyst 9300 17.15 command reference (security, system management, QoS, network management).
- IOS XE 16 Security (user services) guide, Login Enhancements chapter (`sec-login-enhance.html`); IOS Configuration Fundamentals command reference D–E (`exec-timeout`); IOS IPv6 command reference `ipv6-i1.html` (implicit ND entries).
- QoS: Policing and Shaping Configuration Guide, IOS XE 16, Control Plane Policing (`qos-plcshp-ctrl-pln-plc.html`).
- Catalyst Center 3.3.x User Guide (Get Started, Discover, SWIM, templates, telemetry, network hierarchy, network settings, network profiles, PnP, compliance, Network Reasoner, proactive remediation, policies, LAN underlay, AI Endpoint Analytics), Catalyst Assurance 3.3.x User Guide (overview, architecture, AI Network Analytics, health scores, issues, automatic resolution, MRE, trends, baselines, path trace) and the article "Cisco Catalyst Center AI Assistant" (`.../catalyst-center/articles/cisco-catalyst-center-ai-assistant.html`).

## Choices and doubts

1. **RADIUS default ports**: the 9300 17.15 RADIUS chapter gives both 1645/1646 and 1812/1813 as the default of `address ipv4 ... auth-port ... acct-port`. I did not state an IOS XE default; the chapter gives the IANA ports (RFC 2865) and configures them explicitly.
2. **Port ACL direction**: the same 9300 IPv4 ACL chapter says port ACLs apply "in inbound and outbound direction" and, a few lines later, "only ... in the inbound direction". The chapter does not state a direction restriction for PACLs.
3. **Router CoPP source**: only the IOS XE 16 edition of the QoS Policing guide was found (the XE 17 URL returns 404); it is written around the ASR 1000. I kept only generic MQC CoPP rules from it (ACL match, `police rate ... pps` with `conform-action`/`exceed-action`, input/output, supported match criteria). No router `show policy-map control-plane` exhibit with a pps policer: the only router layout seen uses bps, so the exhibit shown is the Catalyst 9000 layout copied from the 9300 guide (class `system-cpp-police-protocol-snooping`, 2000 pps, burst 488 packets).
4. **`show login` exhibit**: no fetched page shows the output once `login quiet-mode access-class` is configured, so the exhibit shows the output before the quiet-mode ACL is added (layout and wording of the Login Enhancements guide).
5. **Line privilege command**: the 9300 guide's text names "the `privilege level` line configuration command", while its procedure example shows `privilege exec level 15` under `line vty`. The chapter uses `privilege level 15` in a table only.
6. **Type 8 = `algorithm-type sha256`**: the command reference says sha256 "encodes the password using the PBKDF2 hashing algorithm" and lists types 0, 5, 8, 9 for `enable secret`, but no fetched page states the 8 ↔ sha256 mapping in one sentence (type 9 ↔ scrypt is shown by `$9$`).
7. **`exec-timeout` default (10 minutes)** comes from the IOS Configuration Fundamentals command reference (not an IOS XE 17 page); **IPv6 implicit ND permits** from the IOS IPv6 command reference (`ipv6-i1`), also not IOS XE 17-specific. Both are long-standing behaviour.
8. **ACL placement guideline** (extended near the source, standard near the destination) is general Cisco design guidance stated without a fetched page; worded as a guideline, not as device behaviour.
9. **Catalyst Center image naming**: SWIM pages say a **standard** image, the PnP page still says "marked as golden in the Image Repository". The chapter says standard and notes "some pages still say golden".
10. **AI Assistant access path**: Cisco's article still writes "Help > Cisco DNA Sense"; the chapter gives only the registration (System > Settings > External Services > Cisco Catalyst Cloud) and the use cases, not the legacy menu name.
11. `course.yaml` `references` for chapters 44, 45, 51 and 52 are empty (not my file). Suggested references: the NETCONF and RESTCONF guide pages above (45), the 9300 17.15 "Controlling Switch Access with Passwords and Privilege Levels" and "Configuring Authentication" pages (51), "Configuring IPv4 ACLs" and "Configuring Control Plane Policing" (52), the Catalyst Assurance 3.3.x "About AI Network Analytics" page and the AI Assistant article (44).
