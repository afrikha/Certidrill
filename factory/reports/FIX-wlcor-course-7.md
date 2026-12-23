# FIX-wlcor-course-7 — correction pass, chapters 71 to 74 and their quizzes (350-101 WLCOR v1.0), 2026-12-23

5 files changed: the four chapters and the quiz of chapter 72. Quizzes 71, 73 and 74 were read again and are unchanged. No bank question and no profile line changed. `status: draft` kept.

Checks: `content:validate -- --cert wlcor` → 0 problem(s), 0 warning(s); `check-cert.ts wlcor` → 0; `check-quiz.ts wlcor` → 0.

Short forms: `PG/` = `https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/`; `AS/` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_`; `DG` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/catalyst-9800-programmability-telemetry-deployment-guide.html

## Changed files

- `course/chapters/71-python.en.md`: the sentence on how the scripts were tested is removed; added: sets, order of strings that contain numbers, default value created once, `int("-79.0")` against `float()` — https://docs.python.org/3/tutorial/controlflow.html, https://docs.python.org/3/tutorial/datastructures.html, https://docs.python.org/3/library/functions.html
- `course/chapters/72-netconf-yang.en.md`:
  - **error corrected**: in the script, `discard_changes()` now comes before the lock, which is refused while the candidate has uncommitted changes — https://www.rfc-editor.org/rfc/rfc6241.txt (7.5, 8.3.5.2), `PG/m_1718_prog_yang_netconf.html`
  - **error corrected**: dial-in telemetry uses NETCONF or gNMI, not gRPC; found during this pass — `PG/model-driven-telemetry.html`, table 3
  - telemetry: `netconf-yang` only, because the two guides agree on it (`DG` says `netconf-yang` or `restconf`, `PG/` says NETCONF-YANG or gNXI); first on-change update; one receiver — same page
  - confirmed commit (timer restarted, `persist`, end of the session), `replace` and default values, `in-use` with session ID 0, `writable-running` — RFC 6241, https://www.rfc-editor.org/rfc/rfc7950.txt, `PG/m_1718_prog_yang_netconf.html`
  - tree diagram, `mandatory`, `range` — https://www.rfc-editor.org/rfc/rfc8340.txt, RFC 7950
  - the read-only user of level 1 since 17.5 is confirmed, unchanged — `DG`
- `course/chapters/73-wireless-apis.en.md`:
  - 7 days for each request, `t0` and `t1` — https://developer.cisco.com/meraki/api-v1/get-network-wireless-connection-stats/
  - `airMarshal` and `wireless/status` — https://developer.cisco.com/meraki/api-v1/get-network-wireless-air-marshal/, https://developer.cisco.com/meraki/api-v1/get-device-wireless-status/
  - a 429 has no `next` — https://developer.cisco.com/meraki/api-v1/rate-limit/, https://developer.cisco.com/meraki/api-v1/pagination/
  - milliseconds, 24 hours by default, `offset` from 1, 404 of a new task — https://developer.cisco.com/docs/catalyst-center/issues-get-the-details-of-issues-for-given-set-of-filters/, https://developer.cisco.com/docs/catalyst-center/get-client-detail/, https://developer.cisco.com/docs/catalyst-center/get-tasks-by-id/
  - `fields` and `nginx` — https://www.rfc-editor.org/rfc/rfc8040.txt, `PG/m_1718_prog_yang_netconf.html`
- `course/chapters/74-ai-analytics-operations-rrm.en.md`:
  - **corrected**: "it covers two issues" is gone. The 3.3.x page links the two AAA issues to a workflow of the reasoning engine that uses the ISE syslog messages, and its table of issues also has *Client DHCP reachability issue*. The chapter gives no total — `AS/01001/g_assurance_issues.html`
  - yellow bar, **Ignore**, conditions (sites, AVC) — `AS/01001/t_view_open_issues.html`; custom issue settings — `AS/01001/t_manage-custom-issue-settings.html`; the "five hours" now name release 2.3.7
  - circles of the baselines, two scopes of the trends, reference radios, dark blocks for RSSI, KPIs of the comparisons — `AS/01101/`: `t_view-and-monitor-network-performance-using-baselines.html`, `t_view_network_trends_and_obtain_insights.html`, `t_view-wireless-access-points-performance-advisories.html`, `t_view_ap_comaprison_in_network_heatmaps.html`, `t_compare_kpi_values_with_peers_in_your_network.html`, `t_compare-buildings-ap-end-points-in-your-network.html`
  - limits of the simulator — `AS/01101/t_view_enhanced_rrm_dashboard.html`
  - Endpoint Analytics: rule priority, operators, score ranges and causes, reset — https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-3-x/user-guide/cisco-catalyst-center-user-guide-3-3-x/endpoint-analytics-1-0.html
  - AI Assistant: two modes, context, no change to the network — https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/articles/cisco-catalyst-center-ai-assistant.html
  - jammed channel, remote member, coverage overlap factor — https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/ai-enhanced-rrm-dg.html
  - dashboard: exceptions of the busy hour, target power Off, 30 minutes — https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/Radio_Settings/AI_-_RRM
- `quizzes/72-netconf-yang.yaml`: `72-05`, `discard_changes()` placed before the lock in the exhibit, answer unchanged; title of the 17.18 NETCONF page completed in five references — `PG/m_1718_prog_yang_netconf.html`

## Doubts of the QZ reports settled, no change needed

- `72-04`, `72-10`, `73-06`: rules of the RFCs; `72-10` and `73-06` name the RFC in the stem.
- `72-06`: the stem quotes no error text, and level 15 for configuration is on the page.
- `71-08`, `73-08`: the codes are given in the stem or in the log.
- `74-09`: the deployment guide confirms the role Remote-Member. `74-01`: 6 is a medium score.

## Not confirmed / left as is

- Deletion of a WLAN: the deployment guide puts `operation="delete"` on the container `wlan-cfg-entries`; the exam trap of chapter 72 follows RFC 6241. No question depends on it.
- Saving to startup after a NETCONF change, RESTCONF with SSO, loss of the cloud with AI-Enhanced RRM: still not documented on the pages read, not in the chapters or stated as open.
- "Up to five hours" is only in the 2.3.7 guide.
- Priorities P1 to P4, custom issue settings, AP advisories: not opened again, taken from the reading of FIX-wlcor-bank-automation and QZ-wlcor-74 on the same day.
- The dashboard, Catalyst Center, RFC, Python and telemetry pages were read in copies saved by earlier tasks. The NETCONF copy is the 17.17 page; the 17.18 page was confirmed by FIX-wlcor-bank-automation.
- `74-10` is reasoning on the exhibit; the stem asks for the most likely place.
- Chapter 74 has about 2,500 words, above the usual 2,200: it carries three objectives and 49 bank questions.
- The new `ncclient` script was parsed, not run against a controller.

## Priority for the human review

1. Chapter 72: order `discard_changes()`, then lock, and the transport line of the telemetry table.
2. Chapter 74: paragraph on the Machine Reasoning Engine and the AAA issues.

## Access

- **One slip**: the WebFetch of the AI Assistant article (`www.cisco.com`) went out in the same message as a local shell command. The other WebFetch calls on this site were alone. No `curl` on that site.
- No page refused access or addressed an instruction to an AI. No git, no sub-agent, no page saved in the repository.
