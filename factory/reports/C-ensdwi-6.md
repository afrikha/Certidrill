# C-ensdwi-6 — course report (2026-12-15)

Four English-only chapters for 300-415 ENSDWI v1.2, written for Cisco Catalyst SD-WAN 26.x (17.x / 20.x guides where Cisco has no 26.x edition).

## Files written

| Chapter | Objectives | Sections | Words (`wc -w`, all / prose outside code blocks) |
| --- | --- | --- | --- |
| `content/ensdwi/course/chapters/53-qos.en.md` | 5.4.1–5.4.6 | qos-model, scheduling-queuing, shaping, policing, marking, per-tunnel-qos, adaptive-qos, key-points | 2,311 / 2,163 |
| `content/ensdwi/course/chapters/54-appqoe.en.md` | 5.5.1–5.5.6 | appqoe-architecture, tcp-optimization, dre, packet-duplication, fec, appnav, ngfw, key-points | 2,293 / 2,197 |
| `content/ensdwi/course/chapters/61-authentication-monitoring-troubleshooting.en.md` | 6.1.1, 6.2.1 | authentication-order, aaa-configuration, rbac, monitoring, reports, troubleshooting, key-points | 1,929 / 1,850 |
| `content/ensdwi/course/chapters/62-rest-api-software-images.en.md` | 6.3.1, 6.4.1 | rest-api-basics, rest-api-authentication, rest-api-monitoring, software-repository, software-upgrade, key-points | 1,683 / 1,584 |

53 and 54 go slightly above 2,200 words with code blocks included (tables and exhibits). The prose is within the limit.

## Checks

- `npx tsx factory/check-cert.ts ensdwi 53-qos 54-appqoe 61-authentication-monitoring-troubleshooting 62-rest-api-software-images`: referential OK, 0 course problems in these chapters (0 for all chapters at the time of the run).
- `npm run content:validate -- --cert ensdwi --course --chapters ...`: 0 problems, 60/60 objectives covered.

## Sources (www.cisco.com and DevNet, fetched during the task)

- QoS: Catalyst SD-WAN Forwarding and QoS Configuration Guide 26.x (forwarding QoS, per-tunnel QoS, adaptive QoS, subinterfaces, per-VPN QoS, troubleshooting); Policy Groups guide 26.x (Application Priority & SLA); Qualified Command Reference (QoS, policy and class-map chapters).
- AppQoE: AppQoE Configuration Guide 26.x (architecture, external service nodes, DRE, profiles, SSL proxy, AppNav-XE, policy groups); 17.x AppQoE guide for TCP optimization, because the 26.x TCP optimization page has no static text; Policies guide 26.x (packet duplication, FEC); Security guide 26.x (Secure Router NGFW); Qualified Command Reference (appqoe and appnav commands).
- Operations: User Management Guide 26.x; Monitor and Maintain Configuration Guide (17.x / 20.x, no 26.x edition); Qualified Command Reference, troubleshooting commands; DevNet "Cisco Catalyst SD-WAN Manager API, Release 26.2" (authentication, pagination and rate limits, device inventory, real-time monitoring, alarms and events).

## Exhibits

Every command-output block reproduces a layout from a Cisco page, with the device prompt changed to `Edge1` and sometimes lines left out (never added): `show sdwan running-config` (QoS policy-map, shaping, rewrite rule, service insertion), `show platform software sdwan qos adapt stats`, `show sdwan tunnel statistics pkt-dup` and `fec`, `show sdwan alarms detail`, `request platform software sdwan admin-tech`, `show sdwan software` (Example 2 of the command reference). The `curl` blocks follow the DevNet examples, with shell variables instead of the angle-bracket placeholders and the login body in a separate JSON file; `-k` is left out.

## Deviations and decisions

- **NGFW (5.5.6) under AppQoE**: Cisco's topic list puts NGFW in 5.5. The section teaches what NGFW is in policy groups (formerly Embedded Security), the points where it meets AppQoE (TLS/SSL decryption profile in NGFW Additional Settings, UTD and external service nodes, packet duplication and UTD IPS) and the 26.2.1 Secure Router NGFW engine. It points to chapter 52 for the inspection engines.
- **Service-insertion exhibit (54)**: the Cisco CLI example uses 192.3.3.1 / 192.3.3.2 for the controller and service node. I replaced them with 192.168.2.1 / 192.168.2.2 on VirtualPortGroup2, the subnet SD-WAN Manager uses by default for that interface according to the same guide. The same addresses appear in Cisco's own service-node examples (AppQoE guide, multiple service nodes; appqoe command reference). The layout is unchanged. If the orchestrator wants exact Cisco values, put the 192.3.3.x addresses back.
- **Adaptive QoS CLI**: the QoS guide shows `platform qos sdwan adapt wan-loss-permillage`, but the command reference puts the adapt keywords elsewhere. The chapter describes the thresholds in prose (0.2 % WAN loss and 40 % spoke overlay, both customizable; 0.1 % local loss, fixed) and shows only the `show ... adapt stats` output.
- **JWT (62)**: JWT is taught as available since 20.18.1 (DevNet 26.2). Session-based authentication is kept side by side, because older material and many exam items use JSESSIONID and `/dataservice/client/token`.
- **Account lockout defaults**: the chapter gives no defaults because the 26.x guide contradicts itself (see Doubts). Only the inactivity range (2–90 days) and the mechanism are stated.

## Doubts (to check before questions are written)

- **Account lockout**: the User Management Guide 26.x text says "locks out users for 15 minutes after five consecutive unsuccessful login attempts within 15 minutes". The table in the same page gives failed attempts default 3600, counting window default 60 minutes and lockout interval default 15 minutes. Avoid questions on these defaults.
- **RADIUS timeout**: the AAA feature table gives a default of 5 seconds; the RADIUS CLI page says 3 seconds before retransmitting. The chapter states neither.
- **TACACS+ port**: the Cisco AAA table says "UDP destination port", default 49. TACACS+ uses TCP, so the chapter writes "port 49" without a protocol.
- **Real-time API endpoints**: DevNet 26.2 labels many real-time endpoints "(on vEdge routers only)". They are presented as real-time device endpoints in general (control connections, BFD sessions, OMP peers, interface). Questions should not depend on which platforms each endpoint supports.
- **Per-tunnel QoS**: the 26.x guide still lists vEdge spokes. The chapter teaches IOS XE hub and spoke only.
- **Monitor and Maintain**: this guide exists only in 17.x / 20.x editions. Menu paths (Monitor > Logs > Alarms, Tools > On Demand Troubleshooting, Maintenance > Software Repository) were checked against it, not against a 26.x guide.
- **Cisco sample oddities**: the packet duplication sample has a typo, `pktup-tx-other`; that line is left out of the exhibit. In the QoS guide's rewrite rule example, `class af1 low layer-2-cos 1` has no DSCP; the exhibit uses the DSCP lines only.
- **Upgrade order**: a group upgrade runs Validator, then Controller, then edges, and Manager is upgraded alone. The 20.18.1 Control Components workflow runs Manager, then Validator, then Controller. Both orders are in chapter 62. A question on "the upgrade order" must say which procedure it means.
