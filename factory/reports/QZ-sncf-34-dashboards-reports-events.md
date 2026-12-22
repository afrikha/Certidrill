# QZ-sncf-34-dashboards-reports-events — end-of-chapter quiz, SNCF, chapter `34-dashboards-reports-events`

Date: 2026-12-22. 10 questions in `content/sncf/quizzes/34-dashboards-reports-events.yaml`, all `status: draft`. Types: 4 single, 4 multi, 1 dragdrop, 1 ordering. Objectives: 3.2.1 (positions 1, 4, 7), 3.4.1 (the seven others).

| Position | Objective | Type | Difficulty | What is tested |
| --- | --- | --- | --- | --- |
| 1 | 3.2.1 | single | 1 | PDF copy of a risk report (HTML only) |
| 2 | 3.4.1 | single | 1 | Same rule and priority, different impact |
| 3 | 3.4.1 | single | 2 | Empty bytes and last packet: moment of logging |
| 4 | 3.2.1 | multi | 2 | Trend in a Custom Analysis widget: line graph and time range |
| 5 | 3.4.1 | single | 2 | Application Protocols view of the network map |
| 6 | 3.4.1 | dragdrop | 3 | Event type recognized from the fields of a record |
| 7 | 3.2.1 | multi | 3 | Wall screen: role, tab rotation, session timeout |
| 8 | 3.4.1 | ordering | 3 | From a retrospective event to the resolved indications |
| 9 | 3.4.1 | multi | 3 | What impact and inline result prove, and what they do not |
| 10 | 3.4.1 | multi | 3 | Logging changes needed for a complete report of bytes |

Check: `npx tsx factory/check-quiz.ts sncf 34-dashboards-reports-events`: 0 problem(s), 0 warning(s).

## Sources (WebFetch, 2026-12-22, one www.cisco.com call per message, no refusal)

Administration Guide 10.x: Dashboards, Reports, Connection Logging, Connection and Security-Related Connection Events (last 700 characters not read), Intrusion Events (last 26,000 characters not read), File/Malware Events and Network File Trajectory, Network Map, Unified Events, Discovery Events (last 63,000 characters not read). WebFetch returns the answer of a small model with short quotes, not the raw page. For three pages it gave a shortened title; the full title used by the mock-exam questions was kept.

One read-only `git status` / `git log` was run in the same command that first displayed the extra rules, before "Do not run git" was read. No other git command.

## Doubts

1. **Q10**: the logging page says that the end of monitored connections is always logged; that this holds when the Allow rule that handles them has no logging is the direct consequence, not a sentence of Cisco. The page names the fields Initiator Bytes and Responder Bytes, and says that the total amount of data is known only at the end.
2. **Q9**: "the interfaces are not the cause" is deduced from events 2 and 4, dropped on the same interfaces. That a newly discovered SSH service can raise the impact is deduced from the definitions of the levels. The page does not say whether the impact of an existing event is recalculated, so the option speaks of a new attack.
3. **Q7**: the page suggests exempting some users from the session timeout; the user account page was not read. That a private dashboard would close the access of `wallboard` follows from the definition of a private dashboard.
4. **Q8**: the order "clean, then resolve" is imposed by the stem. Cisco gives no such procedure; it says that marking an indication as resolved removes it from the map.
5. Exhibits are tables in our own layout, not copies of screens.
6. **Closest mock-exam questions**: `sncf-3c-mal-retrospective-hosts` and `sncf-3c-ev-download-sender` (Q8), `sncf-3c-log-kept-without-rule-logging` (Q10), `sncf-3c-ips-impact-match` (Q9). Some facts are shared; the decision and the wording differ.

## Mock-exam questions

No factual error found in the 55 questions of objectives 3.2.1 and 3.4.1.

## Chapter to complete / correct

Chapter `34-dashboards-reports-events` (`content/sncf/course/chapters/34-dashboards-reports-events.en.md`). Nothing false was found; the points below are to complete or to check.

1. **To complete**, section `dashboards`, table row "| The wall screen logs out after an hour | The session timeout, not a dashboard setting |": give the solution, exempt the account from the session timeout or change the timeout (tested in Q7). Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/health-dashboards.html
2. **To complete**, section `dashboards`, table row "| Rotate through the tabs on a wall screen | **Change Tabs Every** |": in minutes, 0 disables it, and Refresh Page Every must be greater (tested in Q7). Same source.
3. **To complete**, section `dashboards`, table row "| One widget is disabled for a colleague | The role: a Maintenance User cannot use Custom Analysis or Intrusion Events widgets |": a Security Analyst (Read Only) can use both (tested in Q7), but not Appliance Status. Same source.
4. **To complete**, section `dashboards`, sentence "…display a bar graph (most frequent values) or a line graph (over time).": a line graph uses the field Time. Same source.
5. **To check**, section `dashboards`, sentence "The Interface Traffic widget and the health monitor can show different rates for the same interface.": the page confirms Snort and Lina as the two sources, but says that the widget shows the rate of the management interface of the appliance. Not tested. Same source.
6. **To complete**, section `connection-events`, sentence "…except intrusion events found by the **default action**: enable logging on the default action for those;": logging at the beginning is enough there, because the end is then also logged when the intrusion policy triggers. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/events-connect-logging.html
7. **To complete**, section `intrusion-events`, table row "| Vulnerable (level 1) | Red | …": the host can be the source or the destination of the event. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/events-intrusion.html
8. **To complete**, section `file-malware-events`, sentence "Malware events from **Secure Endpoint** describe the endpoint (file path, application, user) without connection data; they have no file event.": the field Receiving IP contains the address of the endpoint. Sentence "A **retrospective malware event** appears when the cloud changes the disposition of a file already seen.": the page limits it to files detected in the last week. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/events-file-malware.html
9. **To complete**, section `discovery-network-map`, sentence "A resolved indication of compromise returns if the trigger is seen again.": say also that marking it as resolved removes it from the view (tested in Q8). Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/analysis-network-map.html
10. **To complete**, section `unified-events`, sentence "An event can be opened in **Packet Tracer** to test the same addresses against the current policy.": not supported with versions 7.3.x and 7.4.0. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/analysis-unified-events.html
