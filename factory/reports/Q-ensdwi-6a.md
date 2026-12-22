# Q-ensdwi-6a — questions report (2026-12-22)

34 standalone English-only questions, `status: draft`, in `content/ensdwi/questions/operations/`, prefix `ensdwi-6a-`, written for Cisco Catalyst SD-WAN 26.x. They follow chapter 61 (`61-authentication-monitoring-troubleshooting.en.md`).

## Counts

| Objective | Questions | Easy / medium / hard |
| --- | --- | --- |
| 6.1.1 Describe authentication, monitoring, reporting and troubleshooting | 17 | 4 / 9 / 4 |
| 6.2.1 Configure authentication, monitoring and reporting | 17 | 5 / 8 / 4 |

- Types: single 25, multi 6 (five "Choose two.", one "Choose three."), dragdrop 2, ordering 1.
- Difficulty: 9 easy, 17 medium, 8 hard (26 / 50 / 24 %).
- Correct single answers by position: a 6, b 6, c 7, d 6.
- Exhibits: 8 of 34 (24 %), fewer than a third. Most of the operations topic happens in the GUI, which the profile says to describe in prose. I found no other Cisco-published CLI layout that fit the objectives.

## Checks

- `CERT=ensdwi npx tsx factory/validate.ts --prefix ensdwi-6a-`: 34 files, 0 problem(s).
- `npm run -s content:validate -- --cert ensdwi --prefix ensdwi-6a-`: 34 files, 0 problem(s), 0 warning(s).

## Sources (fetched on www.cisco.com)

- Cisco Catalyst SD-WAN User Management Guide, Release 26.x and Later: the PDF read in full, plus these HTML pages, each fetched to confirm its title. Authentication (order, fallback, group assignment); AAA (configuration-group AAA feature: local users, RADIUS, TACACS+, accounting, authorization); RADIUS authentication; Duo MFA; Users and access (default groups); Account lockout; User sessions; Ciscotac user access; RBAC by scope; Configure RBAC; IdP role assignment.
- Cisco Catalyst SD-WAN Network Monitoring Guide, Release 26.x and Later: the PDF and these HTML pages. Alarms; Alarm notifications; Verify login rate alarms; Events; Viewing events; Audit logging; Reports; Run a report; dashlets; Configuring packet capture; Simulate flows.
- Monitor and Maintain Configuration Guide (17.x / 20.x edition): Troubleshooting (Device Bringup, ping, Speed Test, Tunnel Troubleshooting, On-Demand Troubleshooting), Devices and Controllers (admin-tech), Alarms, Events and Logs.
- IOS XE Catalyst SD-WAN Qualified Command Reference, Troubleshooting Commands: `request platform software sdwan admin-tech` (keywords, one collection at a time, example output) and `show sdwan alarms detail` / `summary`.

## Exhibits

Every exhibit follows a layout from a fetched Cisco page:

- `show sdwan alarms detail`: one alarm block.
- `show sdwan notification stream`: an sla-change event.
- `request platform software sdwan admin-tech`: output.
- RADIUS server group: CLI from the User Management Guide.
- `lockout-policy`: CLI template.
- `show alarms history`: on SD-WAN Manager.
- `monitor capture`: CLI template line.
- `show sdwan running-config`: with `alarms alarm bfd-state-change syslog`.

Changes made to the Cisco samples:

- Prompts and hostnames: `vm5`, `Router`, `Device` became `Edge1`, and `vmanage` became `manager1`.
- Addresses: replaced with documentation or RFC 1918 addresses. System IPs became 10.255.0.x, and the RADIUS server became 10.10.20.5.
- Other values: the notification date became 2026-12-21, and the organization name became "Example Corp".
- Some lines were left out (the other alarm blocks; the other `system` lines of the running configuration). No line was added.

## Decisions

- **26.x monitoring guide.** Report C-ensdwi-6 says the Monitor and Maintain guide has no 26.x edition. It does: the "Cisco Catalyst SD-WAN Network Monitoring Guide, Release 26.x and Later" (updated 2026-10-13). Every alarm, event, audit-log, report, packet-capture and dashlet fact used here was checked against it. It agrees with chapter 61 on menu paths, the 256-event limit, the SMTP ports and the report limits. Device troubleshooting tools and admin-tech are still cited from the 17.x / 20.x guide, because I did not find them in the 26.x monitoring guide.
- **Two kinds of "admin" checks kept separate.** One question covers `admin-auth-order` for Duo MFA (6.2.1). No question tests the device-login rule "admin always authenticated locally", so the same decision is not tested twice.
- **Two kinds of group assignment contrasted.** For device logins through RADIUS or TACACS+, a remote group plus a local group gives both groups. For SD-WAN Manager logins through an IdP, the IdP role takes precedence. Each has its own question and answer.
- **Single-router sites only.** The Site BFD Connectivity and alarm-suppression questions use single-router sites. Cisco notes that sites with two devices can be left out of the dashlet's Site Count when a TLOC is down.

## Doubts (for the FIX pass)

- **Link SLA Report renamed.** The 26.x guide says "From Cisco Catalyst SD-WAN Manager Release 26.2.1 the Link SLA Report is renamed to Link Performance Report". It also adds the CPU, Memory, Energy Report (26.1.x), the Upgrade Pre-check Report and the Link SLA Change Report (26.2.1). Chapter 61's report table still says "Link SLA" and does not list the new reports. No question depends on the Link SLA name.
- **basic group.** The 26.x User Management Guide calls basic and operator "configurable groups". The same guide also says you cannot edit the privileges of any default group, basic included. Chapter 61 says basic "cannot be modified". No question depends on this.
- **RADIUS retransmit default.** The configuration-group table gives Retransmit default 3. The template section of the same AAA page reads differently: when fetched, its retransmit-count field showed "Default: 5 seconds". No question depends on the retransmit count. The timeout question only asks what the timeout means.
- **WAN Edge Health dashlet thresholds.** The bullet list gives "more than 93 %" for Poor, while the table gives CPU ≥ 90 % and memory ≥ 93 %. No question uses these thresholds.
- **Login-rate sample.** In Cisco's sample, `interval 60` sits next to "3 logins were done in 0 hours 1 minutes 8 seconds". The login-rate question asks only which configuration produces a system-login-rate alarm, not timing arithmetic.
- **Account lockout defaults.** These are the C-ensdwi-6 doubt (failed attempts 5 or 3600, window 15 or 60 minutes). They are avoided. One distractor explanation cites the default Lockout Interval of 15 minutes, which the text and the table of the 26.x page agree on.
- **Device lockout.** Two passages of the user management guide disagree. One says device users have five password attempts and are then locked out for 15 minutes. The hardened-passwords section counts lockout after six failed attempts. Not used.
