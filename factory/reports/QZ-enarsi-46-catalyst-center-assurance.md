# QZ-enarsi-46-catalyst-center-assurance — report

Quiz `content/enarsi/quizzes/46-catalyst-center-assurance.yaml`: 10 questions on 4.7.1 (7 single, 2 multi with "Choose three.", 1 dragdrop). Positions 1-2 are difficulty 1, 3-5 are difficulty 2 and 6-10 are difficulty 3; positions 6-10 use single, multi and dragdrop. No exhibit: Assurance has no CLI output and no fetched page gives a text layout of its screens, so every situation is described in prose. `npx tsx factory/check-quiz.ts enarsi 46-catalyst-center-assurance` gives 0 problem(s) and 0 warning(s), both before and after the reread.

## Sources fetched (WebFetch, 2026-12-15), Cisco Catalyst Assurance User Guide 3.3.x
- Understand network health score and KPI metrics (network and category health, router and switch KPI rules, maintenance mode).
- Monitor and troubleshoot the health of your network (time range, colors, threshold, dashlets, WAN tag "must be manually assigned", devices without location).
- Monitor and troubleshoot the health of a device (Device 360).
- Do a path trace; Path trace limitations.
- About issues; View open issues; Resolve or ignore issues; Automatic issue resolution; Manage global issue settings.
- Configure syslog, SNMP traps, NetFlow Collector servers, and wired client data collection using telemetry.

## Not repeated from the mock exam
I read the 24 mock-exam questions on 4.7.1 (`enarsi-4c-cca-*`). The quiz tests decisions they do not cover:
- network health read as a percentage of devices, not an average (Q1);
- reachability detection logic: every minute, three consecutive failed pings (Q2);
- Ignore an issue for some hours versus maintenance mode or global settings (Q3);
- Live Traffic and Refresh Every 30sec being mutually exclusive (Q4);
- the WAN tag for the WAN Link Utilization dashlet (Q5);
- ACL Trace not supporting object groups and VLAN ACLs, even with the full 5-tuple (Q6);
- other Path Trace limitations: ECMP over SVIs, overlapping addresses, VM-based devices (Q7);
- the automatic-resolution rules of interface down, BGP flap, fabric BGP and device reboot (Q8; the mock exam tests only high CPU);
- the site level and device threshold of the "Unreachable network devices" correlated issue (Q9);
- WAN connectivity KPI and category health combined with network health (Q10).

## Chapter remarks (FIX-course)
- **Reachability (chapter right).** Q-enarsi-4c reported that it could not find "checked every minute, three failed pings" or the 15-minute correlation. Both are on the "Manage global issue settings" page: "Reachability is checked every 1 minute", "three consecutive failed pings", "fixed 15-minute window", "This duration is not configurable". The page gives no default Device Threshold, so no question uses one.
- **WAN Link Utilization.** The page says the system-generated WAN tag "must" be manually assigned to the port. The chapter says only "links tagged with the system-generated WAN tag"; adding "assigned manually" would help. Q5 relies on the page.
- **Client health** is still described as an average in the chapter. Q-enarsi-4c found "sum" on the client health page. No quiz question uses it.
- **Category list.** The KPI page lists Access, Core, Distribution, Router and Wireless, as the chapter does. The network health page also has the device categories Wireless Controller and Access Point, and says Core includes third-party devices. Q10 uses only the Router category.
- **Maintenance mode and reports.** The KPI page adds that reports still count devices in maintenance mode in total device counts. The chapter does not say this, and nothing in the quiz depends on it.

## Doubts and points to check
- **Q3, ignore duration.** The page says to "set the number of hours to ignore the issue on the slider" but gives no minimum or maximum. The stem uses a 3-hour test, which I assume fits the slider.
- **Q3, ignore scope.** The page does not say whether ignoring an issue instance also hides the same issue on other devices. The stem therefore does not rely on that. Its constraints, health data kept and global settings unchanged, are enough to exclude the distractors.
- **Q7, VM-based routers.** The page says "VM-based devices such as CSRv and C9800-CL". The quiz names the current Catalyst 8000V and calls it VM-based. Cisco does not name the C8000V explicitly in the limitation.
- **Q8, issue scope.** "Interface is down" and "Device Reboot" are listed as generic issues, not router-specific ones. The quiz applies them to routers.
- **Q10, inter-device link availability.** This KPI has no numeric score (GOOD when all links are up, POOR when all are down). To avoid depending on it, Q10 uses no down infrastructure interface: R1's down WAN connection is scored by the WAN connectivity KPI, and the other degraded devices have only errors or discards.
