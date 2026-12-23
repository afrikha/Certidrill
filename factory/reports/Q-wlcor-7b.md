# Q-wlcor-7b — QUESTIONS, WLCOR (350-101 v1.0), domain automation, 2026-12-23

## Result

- 49 questions in `content/wlcor/questions/automation/`, prefix `wlcor-7b-`: 7.4.1 = 15, 7.5.1 = 15, 7.6.1 = 19.
- Types: 36 single, 8 multi, 3 dragdrop, 2 ordering. Difficulty: 12 easy, 26 medium, 11 hard. 19 questions have an exhibit.
- `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-7b-` → 0 problem(s); `content:validate` → 0 problem(s), 0 warning(s).
- Singles: right answer a 10, b 9, c 9, d 8. It is the longest option in 11 of 36 (ties included).
- No question asks which function is called AI Analytics or AI Operations. The split between 7.4.1 and 7.5.1 follows the sections of chapter 74.

## Sources (read 2026-12-23)

`www.cisco.com` was read with WebFetch, which returns extracts and paraphrases, not the full text.

- Catalyst Assurance 3.3.x: baselines, AP performance advisories, network heatmaps, peer comparison, network comparison, trends, AI-enhanced RRM dashboard, About Cisco AI Network Analytics, View open issues, list of issues.
- Catalyst Assurance 3.1.x, AI Network Analytics overview (HTTPS, proxy). Catalyst Assurance 2.3.7, View and Manage Issues (P1 to P4, custom issue settings, ISE syslog for the AAA issues).
- Catalyst Center 3.3.x, AI Endpoint Analytics. AI Assistant article. AI-Enhanced RRM deployment guide. Catalyst 9800 17.18, RRM (first 100,000 characters). Meraki AI-RRM (complete page).

## Doubts and choices

- **2.3.7 guide**: `iss-which-one-first`, `iss-other-threshold-for-lab` and `mre-radius-rejects-prerequisites` rest on it. The same details weren't read in the 3.3.x guide.
- **`cat-redundant-24ghz-radios`**: the guide gives the thresholds by sensitivity (100, 95, 90 %) and the definition of the coverage overlap factor. The rule "redundant when the threshold is reached" is in the stem.
- **`cat-busy-hour-in-tokyo`**: UTC as the default is documented; the hours are arithmetic. The stem says that the busy hour uses the time zone of the site.
- **`cat-controller-remote-member`**: the exhibit is a summary of the three values, not a `show` output, because the 17.18 extract doesn't print one.
- **`iss-planned-work-eight-hours`**: the page says that Ignore stops the report for the chosen number of hours. That the issue is reported afterwards follows from this.
- **`ea-rule-misses-capitals`**: the case sensitivity of the four operators is documented; the values of the pumps are invented.
- **`iss-failures-in-all-buildings`** and **`ana-slow-phase-of-onboarding`** are reasoning on the exhibit, not a documented procedure.
- All measured values and device names in the exhibits are invented.
- Not tested, on purpose: loss of the cloud or of Catalyst Center with AI-Enhanced RRM, the length of the history used by AI-Enhanced RRM, the screens of the Machine Reasoning Engine for wireless clients, "a slow site has a slow baseline", the status of AI Assistant, licenses, the improvement figures of the Meraki page, and the delay of five hours (already in ENCOR and ENARSI).
- Near subjects in other banks, with another decision: `encor-4b-cc-ai-*`, `encor-4b-dd-cc-ai-features`, `enauto-5a-cc-rrm-*`, `enauto-5a-meraki-busy-hour-three-cities`. `cat-change-during-low` is the closest one (rogue instead of radar).

## Chapter to complete / correct

Chapter `74-ai-analytics-operations-rrm`. `AS/` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_`.

To check:

- "For wireless clients, it covers two issues, which need the ISE syslog messages": the table of MRE issues in the 2.3.7 guide also lists *Client DHCP reachability issue*. Reread the table before keeping "two". https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/2-3-7/b_cisco_catalyst_assurance_2_3_7_ug/b_cisco_catalyst_assurance_2_3_6_ug_chapter_01001.html

Facts that a question tests and that the chapter doesn't teach:

| Sentence or place | Add | Source |
|---|---|---|
| "In the **Baselines** view, green is the predicted range" | The chart with one circle for each building: size = clients, red = issues | `AS/01101/t_view-and-monitor-network-performance-using-baselines.html` |
| Row "**Trend deviations**" | Intra-site (radios, circles) and inter-site (buildings, polygons); a filter without insight is hidden | `AS/01101/t_view_network_trends_and_obtain_insights.html` |
| Row "**AP performance advisories**" | Comparison with reference radios that have no detected problem | `AS/01101/t_view-wireless-access-points-performance-advisories.html` |
| "the darker the block, the more significant the value" | For RSSI, the significant value is the low one | `AS/01101/t_view_ap_comaprison_in_network_heatmaps.html` |
| Rows "**Peer comparison**" and "**Network comparison**" | Examples of KPIs: packet failure rate, radio resets; DHCP time for device types | `AS/01101/t_compare_kpi_values_with_peers_in_your_network.html`, `AS/01101/t_compare-buildings-ap-end-points-in-your-network.html` |
| Section `endpoint-analytics` | Priority of the rules (registered endpoint, custom, system, smart grouping), label by label; case-sensitive operators; reset of the trust score, which also clears the ANC policy | https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-3-x/user-guide/cisco-catalyst-center-user-guide-3-3-x/endpoint-analytics-1-0.html |
| Section `issues-reasoning` | Yellow bar = similar past event; Ignore for a number of hours; network profile for Assurance for one site | `AS/01001/t_view_open_issues.html` and the 2.3.7 page above |
| "which need the ISE syslog messages" | ISE integrated, and Catalyst Center as a remote logging target in ISE | the 2.3.7 page above |
| "**AI Assistant** takes questions in natural language" | Default and deep reasoning modes; context of the sites on the page | https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/articles/cisco-catalyst-center-ai-assistant.html |
| "The **simulator** shows the effect of a change" | It ignores the busy hour, data rates, client limit, RX SOP and coverage hole detection | `AS/01101/t_view_enhanced_rrm_dashboard.html` |
| Section `ai-rrm-catalyst` | Coverage overlap factor of FRA; group role Remote-Member with the address of Catalyst Center as leader | https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/ai-enhanced-rrm-dg.html |
| "**Flexible Radio Assignment** turns off 2.4 GHz radios" | Shown as target power Off; they return within 30 minutes when it is disabled | https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/Radio_Settings/AI_-_RRM |
| "**Busy hour**, automatic … or manual" (dashboard) | Exceptions: radar, jammed channel, new access point, persistent interference from rogues | same Meraki page |

## Access

- **Two slips.** The second read of the 3.3.x trends chapter (`www.cisco.com`) went out in the same message as a WebSearch, and the fetches of the heatmap and peer comparison pages went out together in one message. Every other `www.cisco.com` WebFetch was alone. There was no `curl` on that site.
- The 3.1.x trends chapter, read by C-wlcor-9, returned only its title and menu today. The 3.3.x topic pages replaced it.
- No page refused access or addressed an instruction to an AI. No git, no sub-agent, no page saved in the repository.
