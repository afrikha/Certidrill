# C-dcaci-5 report (COURSE, DCACI chapters 43, 51, 52, 53)

## Files written

- `content/dcaci/course/chapters/43-service-graph.en.md` (4.3.1)
- `content/dcaci/course/chapters/51-management-access.en.md` (5.1.1)
- `content/dcaci/course/chapters/52-syslog-snmp-nexus-dashboard.en.md` (5.2.1, 5.2.2)
- `content/dcaci/course/chapters/53-configuration-backup.en.md` (5.3.1)

Each chapter ends with a "Sources" line (as in DCCOR), because `course.yaml` has empty references. All pages were read with WebFetch on 2026-12-22, which returns extracts, not the raw page.

## Exhibits

- 43: `show zoning-rule` rows from the tech note "Troubleshoot PBR in ACI" (Priority column and separator lines removed, prompt changed).
- 51: `show inband-mgmt` and `ip route show` from "Configure In-Band Management in ACI" (node names changed).
- 52: `moquery -c syslogRemoteDest` from "Configure and Troubleshoot Syslog in ACI" (group name changed, "Total Objects shown" line removed). WebFetch presented it as "illustrative values, same layout": compare it with the page.
- JSON payloads: conversion of the XML examples of the APIC REST guides (classes and attributes from the 3.x, 4.0(x) and 6.2(x) guides). The course format refuses `xml` blocks. They were not posted to an APIC.

## Doubts for the reviewer

1. **Monitoring policy DNs.** The syslog tech note gives `uni/infra/moninfra-default` for the fabric policy and `uni/fabric/monfab-default` for the access policy, which looks inverted. The chapter gives no DN for them.
2. **Menu paths of the monitoring policies.** Cisco pages alternate between "Monitoring Policies" and "Policies > Monitoring". The chapter uses the second form everywhere; for the access and tenant policies the tech note says "Policies > Monitoring Policies" and "Monitoring Policies".
3. **AES menu path.** The Basic Configuration Guide 6.2(x) still shows Admin > AAA. The Best Practices summary says System > System Settings > Global AES Passphrase Encryption Settings from 4.0(1); the chapter uses the latter.
4. **Function nodes per graph.** The service graph chapter of the 6.2(x) guide says 3 nodes in the GUI step and 5 elsewhere; the PBR chapter says 5 since 4.2(1). The chapter says 5 (2 in Multi-Site). Avoid questions on this number.
5. **APIC connectivity preference.** The Design Guide says in-band is preferred by default once configured. In Cisco's in-band example the in-band default route has metric 32, the value which the troubleshooting note shows with the ooband preference. The metrics are quoted as Cisco's example only.
6. **Atomic import.** The 6.2(x) guides say that the failing shard is rolled back and the others continue; older text says the whole import is cancelled. The chapter follows 6.2(x).
7. **Rollback in the GUI.** The "undo these changes" option is described in the 6.0(x) guide, not in the 6.2(x) page.
8. **Out-of-band telemetry.** The white paper says ACI 6.1(2), the Nexus Dashboard 4.3.1 guide 6.1(2f). The chapter says 6.1(2).
9. **Compliance.** The Nexus Dashboard 4.3.1 page lists APIC 3.2(x) to 6.0(x) as supported for compliance rules, which looks outdated. Not used in the chapter.
10. **Nexus Dashboard MCP server.** The 4.3.1 page says LAN deployments only and does not name ACI, so the chapter does not mention it.
11. **Advisory definitions** come from the 4.1.1 article (no 4.3.1 advisory article found).
12. **Redirect policy relation class** of the device selection policy (`vnsRsLIfCtxToSvcRedirectPol`) was not found on a page that could be read, so it is described in prose only.
13. **TACACS+/vCenter symptom** in chapter 51 (sessions sourced from in-band after deployment) is deduced from the documented preference; Cisco names TACACS as an example of APIC-sourced traffic.
