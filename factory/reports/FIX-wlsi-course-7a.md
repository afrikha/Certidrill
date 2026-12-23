# FIX-wlsi-course-7a — correction pass, WLSI chapters 71, 72, 73 and their quizzes

Date: 2026-12-23. 6 files changed (3 chapters, 3 quizzes), none created or deleted. Ids, objectives, types, difficulty, answers, section markers and `status: draft` are unchanged. No bank question changed: none became wrong.

Checks: `check-cert.ts wlsi` → 0 problem. `check-quiz.ts wlsi` → 33 files, 0 problem, 0 warning. `content:validate -- --cert wlsi` → 0 problem, 0 warning. Words (`wc -w`): 71: 2,225; 72: 2,312; 73: 2,334. Above the 2,200 of the brief, because of gaps that bank questions rely on.

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `PR/` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/Catalyst-Center-Platform-Documentation/3-3-x/user-guide/cisco-catalyst-center-platform-ug-3-3-x/b-dnac-platform-ug-3-3-x-chapter-0110/`; `AS/` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/`; `QSG` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-rogue-management-application/3-3-x/quick-start-guide/rogue-management-qsg-3-3-x.pdf`; `CR` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/command-reference/b_wireless_cr/configuration-commands-a-to-f.html`; `IC237` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/2-3-7/b_cisco_catalyst_assurance_2_3_7_ug/b_cisco_catalyst_assurance_2_3_6_ug_chapter_01110.html`

## Changed files

- `chapters/71-catalyst-center-reports.en.md`
  - **corrected**, "only a PDF can be attached" (table, exam trap, key points): the guide gives the limits of an attachment (20 MB, 10 addresses) for PDF reports and doesn't say that another format is refused. PR/t_run_client_report.html, PR/t-generate-a-flexible-report.html
  - **made exact**: the copies are deleted on **Save** after **Edit**, even without a change; View Config is read-only. PR/t_view_generated_reports.html
  - added: Top N Summary, the three types filtered out of Worst Interferers, https://developer.cisco.com/docs/catalyst-center/reports/; the three emails and their check boxes, PR/t_run_client_report.html
- `chapters/72-alarms-rogues.en.md`
  - **corrected**: destinations of the rogue events (webhook, PagerDuty, Webex, syslog; email isn't named), and the exact list of triggers ("a Neighbor never sends one" was too strong: a change from High sends one). QSG
  - **corrected**, PMF: optional containment since 17.12.1 (`pmf-denial`, local mode, centrally switched WLANs). CG/m_manage_rogue.html
  - **corrected**, table of states: Alert for Friendly, Contained Pending, states of Custom. CG/m_classify_rogue_aps_ewlc.html
  - **made consistent**: the case shows a rogue at -83 dBm, while the chapter sets a minimum of -75 dBm; a note now says that this controller has a lower minimum
  - added: new classification of the rogues in Alert after a rule change, priority changed on a disabled rule only, clients of a Friendly rogue not tracked, CG/m_classify_rogue_aps_ewlc.html; fixed values of low, high and critical, entries that never expire, client threshold, AAA check of rogue clients, CG/m_manage_rogue.html; seven days of Rogue on wire, vendor rule before rule profile, QSG
- `chapters/73-rf-interferers.en.md`
  - **corrected**, SI: a video bridge or a baby monitor is an example of continuous wave, so SI can report such a source without its exact type. CG/m_si_vewlc.html
  - **corrected**, defaults: persistent device avoidance is disabled by default, and the default ED-RRM sensitivity is low. The `5ghz` form of both commands is confirmed (doubts 2 and 3 of C-wlsi-8 are settled). CR
  - removed: "your own period" for the RF tab, not found on the page (3 hours, 24 hours, 7 days). AS/b_cisco_catalyst_assurance_3_2_x_ug_chapter_0110/t_monitor_and_troubleshoot_the_health_of_a_device.html
  - added: persistent classes, `inv` and `nonstd`, CG/m-clean-air.html; option of the web interface and `Device Aware`, CG/m_persistent_device_avoidance.html; Event Viewer, comparison of five radios, same page as the RF tab; sub-scores 10 or 1 and average between radios, AS/b_cisco_catalyst_assurance_3_2_x_ug_chapter_0110/c_understand_network_health_score_and_kpi_metrics.html; colors of the persistence chart, two weeks, AS/b_cisco_catalyst_assurance_3_2_x_ug_chapter_01110/g-how-to-configure-and-use-intelligent-capture.html; TCP 443 with 32626, port on the controller, gRPC message, `IC237`
  - release named: the Interferers switch of the floor map is in the 3.1 guide
- `quizzes/71-catalyst-center-reports.yaml`: question 6, the stem defines Top N and Trend, which the page only names. Same answer. Full reference titles.
- `quizzes/72-alarms-rogues.yaml`: question 4, the stem no longer asks what happens after the period of **Ignore**, which the page doesn't say. Same answer. AS/b_cisco_catalyst_assurance_3_2_x_ug_chapter_01001/t_view_open_issues.html. Full reference titles.
- `quizzes/73-rf-interferers.yaml`: reference titles only. Question 4 is now confirmed word for word: firewalls between the access points and Catalyst Center must open TCP 443 and TCP 32626. `IC237`

## Not confirmed / left as is

- Attachment of a CSV: the flexible report page (CSV only) offers link or attachment, without limits. The chapter only advises the link for a list.
- Malicious rogues: the 17.18 page says that they aren't classified again on later reports, and also that rogues in Alert are classified again after a rule change. The chapter gives the second rule only; no quiz question depends on the difference.
- `client-threshold` command: taken from the bank question checked by FIX-wlsi-bank-monitoring; my extract of CG/m_manage_rogue.html shows the threshold and its range (0 to 256), not the full command.
- `QSG`: read in the text extracted the same day by C-wlsi-7, not downloaded again.
- P1 to P4: not defined on the 3.3.x Assurance page. The words of the chapter agree with search extracts of the 3.3.x (P1, P2), 3.1.x and 2.3.7 guides; pages not opened.
- Row limit of the reports, 90 days of the access point reports and of the Executive Summary: confirmed by FIX-wlsi-bank-monitoring, not read again.
- Interferers on the floor map: 3.1.x guide only (C-wlsi-8), not read again. No question.
- CleanAir feature template: not added, as decided by FIX-wlsi-bank-monitoring.
- Titles of *View open issues* and *Manage global issue settings*: completed on the pattern of the neighboring page, browser title not seen.
- `CR` isn't tied to one release: the 17.18 guide doesn't state the two defaults.
- Profile `factory/profiles/wlsi.md`: nothing to change.

## Priority for the human review

1. Chapter 71, delivery table and exam trap (attachment).
2. Chapter 73, defaults of ED-RRM and persistent device avoidance.
3. Quiz 72, question 4 (stem changed).

## Access and rules

- **Rule slip, once**: the fetch of CG/m_classify_rogue_aps_ewlc.html went in the same message as an empty shell command. Every other www.cisco.com fetch was alone. No `curl`.
- WebFetch returns extracts, not full pages. No refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved in the repository.
