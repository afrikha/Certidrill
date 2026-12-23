# Q-wlcor-6b — QUESTIONS, WLCOR domain `monitoring` (2026-12-23)

38 questions in `content/wlcor/questions/monitoring/`, prefix `wlcor-6b-`, all for 6.2.1 (client monitoring).
`CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-6b-`: 38 files, 0 problem(s). `content:validate`: 0 problem, 0 warning.

| Item | Result |
|---|---|
| Types | single 28, multi 6, dragdrop 3, ordering 1 |
| Difficulty | easy 10, medium 19, hard 9 |
| Platforms | Catalyst 9800: 16, Meraki dashboard: 15, Catalyst Center: 7 |
| Exhibits | 21 questions |
| Right answers of the singles | a 5, b 7, c 10, d 6 |
| Correct option strictly the longest | 1 of 28 singles |

## Checks

- Correct option strictly the longest: 1 of 28 singles, counted by script.
- Calculations: clients per step 200 → 190 → 152 → 114; healthy clients 150 / 250 = 60 %, average score 8.14; normalized rates 20, 80, 40 and 90 %; onboarding time 11.1 s; subscription period 300 s = 30000 hundredths.
- Compared with batches 4a to 4f and 6a, and with the webhook and health questions of ENCOR, ENNA, ENAUTO and CCNA Automation. Batches 6c and 6d had no file yet when this one was finished: compare them in the correction pass.

## Pages read

`www.cisco.com` pages were read with WebFetch, one per message, which returns extracts and summaries. One address guessed for note 218395 answered 404; the right one was then found with a search.

- 17.18 guide: SNMP Traps, Enabling Syslog Messages (twice), IP Theft, Native Profiling, Streaming Telemetry. 17.18 programmability guide: Model-driven telemetry (first 100,000 characters). 17.13 guide: Client Roaming Across Policy Profile (fields of the client detail).
- `c9800-best-practices.html` (three parts out of four), notes 218395 and 215661.
- Catalyst Center: Assurance 2.3.7 (client health), Assurance 3.3.x (health score), user guide 3.2.x (telemetry).
- documentation.meraki.com, with `curl`: client details, Meraki Health overview, Client360, event log, old event logs, smart threshold alerts, alerts, SNMP, webhooks, syslog, roaming analytics, Network Service Health, client exclusion, client list, common event messages.
- No refusal, no instruction addressed to an AI, no git, no sub-agent, no page saved in the repository.

## Doubts

1. **Trap type and trap flag** (`wlc-client-traps-absent`): the guide lists both commands in one procedure and says that a host needs the matching `snmp-server enable traps wireless` command. It doesn't say in one sentence that a flag alone sends nothing.
2. **Severity of the client messages** (`wlc-client-events-not-exported`): the 17.18 guide shows `%CLIENT_ORCH_LOG-7-…`; another Cisco note shows `CLIENT_ADDED_TO_RUN_STATE` with severity 6. The exhibit gives the message, so the answer rests on it. The guide doesn't link this function to `logging trap` itself: it only says that a level includes the more severe ones.
3. **Exhibits written by me**: names, addresses, levels and counters. The layout of `show wireless exclusionlist` and of the client detail is shortened; the field names come from the pages. `Webauth Pending` as a policy manager state comes from chapter 62, not from a page read today.
4. **Assurance 2.3.7** is the source of the filters, of the RCM filter and of the Client 360 functions. The 3.3.x page was read only for the score, and the two agree on it.
5. **Smart threshold alert** (`db-weak-signal-alert-triggers`): the minimum of five clients is on the smart threshold page only. The general alerts page says "a client". The threshold and the duration are in the stem.
6. **Dashboard onboarding score**: one page says that the time range selected also counts, another says only the last two hours. `db-onboarding-not-available` uses the sentence on N/A, which is clear.
7. **Hourly renewal** (`db-authentication-every-hour`): the page is old and gives no firmware version.
8. **Client exclusion on the dashboard**: thresholds (6 and 4 failures) differ from the controller. Not tested here.

## Chapter to complete / correct

Chapter `62-client-monitoring`:

- Section *controller-config*, paragraph "**Syslog.** Messages of the controller go to the server that you name.": add `wireless client syslog-detailed` (messages when a client enters Run, gets a new address or is deleted, severity 7) and `logging trap`. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_syslog_server.html
- Same section: add the client traps, absent from the chapter: `snmp-server enable traps wireless bsnMobileStation`, `trapflags client dot11 …`, `trapflags client excluded`. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_snmp_wireless_traps.html
- Same section, "Configure NTP on the controller": add the time zone of the access points in the AP join profile (`timezone use-controller`). Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- Section *dashboard-view*, "The **event log** keeps the raw events.": add the retention (devices 3 months, clients 12 months if the client is named). Source: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/Monitoring_and_Reporting/Viewing_Old_Event_Logs
- Same section: add the roaming analysis (good, suboptimal, bad) and the **Disconnect client** button, which doesn't choose the next access point. Sources: https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/Monitoring_and_Reporting/Client_Roaming_Analytics and https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/Monitoring_and_Reporting/Meraki_Health_-_Client_Details
- Section *dashboard-config*, "**Clients have poor signal strength**: SSID, signal quality level and duration.": add the minimum of five clients. Source: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/Monitoring_and_Reporting/Meraki_Health_Alerts_-_Smart_Thresholds
- Same section, "Then choose who receives them.": add that **All network admins** doesn't include organization administrators. Source: https://documentation.meraki.com/Platform_Management/Product_Information/Network_Alerts_and_Notifications
- Same section, table line "**SNMP** or the dashboard API": SNMP traps also exist. They are sent by the cloud, need a public address, and `snmp` as a recipient of the alert. Source: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/Monitoring_and_Reporting/SNMP_Overview_and_Configuration

No wrong sentence found.
