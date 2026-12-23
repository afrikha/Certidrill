# FIX-wlcor-bank-automation — correction pass, domain `automation` (350-101 WLCOR v1.0), 2026-12-23

All 110 questions (61 `wlcor-7a-`, 49 `wlcor-7b-`) were read. 28 files changed: 7 for content (four of them also for a reference), 21 for references only. Ids, objectives, types, difficulty, answers and `status: draft` are unchanged.

Checks: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-7` → 110 files, 0 problem(s). `npm run -s content:validate -- --cert wlcor` → nothing for this domain; its 4 warnings (`clients`, `standards`) and 1 problem (quiz of chapter 65 missing) belong to other tasks. Longest option = right answer: 1 of 45 `single` in 7a (12 ties), 9 of 36 in 7b (2 ties).

Short forms: `PG/` = `https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/`; `AS/` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_`.

## Changed files: content

- `7a-nc-replace-loses-security`: **the explanation was wrong for the real model.** In the 17.18.1 module, WPA2, AES and 802.1X are the default values of a WLAN profile, so a `replace` that leaves them out gives WPA2 with 802.1X again. The question now rests on `authentication-list`, which is empty by default; the stem says so — RFC 6241, https://www.rfc-editor.org/rfc/rfc6241.txt, and the module `Cisco-IOS-XE-wireless-wlan-cfg` (see "Access")
- `7a-nc-commit-in-use-zero`: question confirmed; the explanation names `configure terminal lock` — `PG/m_1718_prog_yang_netconf.html`
- `7a-nc-second-collector`: the explanation now says that the first receiver is used and the others are ignored — `PG/model-driven-telemetry.html`
- `7a-api-cc-health-score-value`: the category name `CLIENT_TYPE`, absent from the reference, removed from the exhibit — https://developer.cisco.com/docs/catalyst-center/get-overall-client-health/
- `7b-ea-rule-misses-capitals`: Matches compares with a regular expression; option c and the explanation say it — https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-3-x/user-guide/cisco-catalyst-center-user-guide-3-3-x/endpoint-analytics-1-0.html
- `7b-iss-planned-work-eight-hours`: no page says what happens when the Ignore period ends, so nothing depends on it now; the stem excludes changes in the settings of the issue type — `AS/01001/t_resolve_or_ignore_issues.html`
- `7b-cat-simulate-which-change`: the explanation says that the width isn't in the list of ignored attributes — `AS/01101/t_view_enhanced_rrm_dashboard.html`

## Changed files: references

2.3.7 or 3.1.x guide replaced by the 3.3.x page, which confirms the answer:

- `7b-iss-which-one-first`: P1 to P4 — `AS/01001/t_manage_issue_settings.html`
- `7b-iss-other-threshold-for-lab`: network profiles for Assurance — `AS/01001/t_manage-custom-issue-settings.html`
- `7b-mre-radius-rejects-prerequisites`: ISE integration, remote logging target, logging categories — `AS/01001/g_assurance_issues.html`
- `7b-ana-proxy-already-set`: HTTPS, proxy settings inherited from the global settings — `AS/010/c_cisco_ai_analytics_licensing_and_deployment.html`
- `7b-ana-order-measure-to-insight`: second reference — same page

Title completed:

- `7b-asst-answer-for-other-site`, `7b-asst-several-domains`: "Cisco Catalyst Center - Cisco Catalyst Center AI Assistant - Cisco" — https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/articles/cisco-catalyst-center-ai-assistant.html
- `7a-nc-candidate-enabled-effects`, `7a-nc-candidate-lock-refused`, `7a-nc-confirm-timer-restarted`, `7a-nc-free-running-lock`, `7a-nc-hello-capabilities`, `7a-nc-order-session-read`, `7a-nc-nginx-not-running`: "[Cisco IOS XE 17] - Cisco" added — `PG/m_1718_prog_yang_netconf.html`
- `7a-api-rc-204-success`, `7a-api-rc-fields-two-leaves`, `7a-api-rc-two-commands` (and `7a-nc-nginx-not-running`): same — `PG/m_1718_prog_restconf.html`
- `7a-nc-dial-out-traits`, `7a-nc-on-change-first-burst`, `7a-nc-telemetry-period-30s` (and `7a-nc-second-collector`): same — `PG/model-driven-telemetry.html`
- `7a-nc-dd-wireless-modules` (and `7a-nc-dial-out-traits`, `7a-nc-replace-loses-security`): "- Cisco" added — https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/catalyst-9800-programmability-telemetry-deployment-guide.html

## Doubts of the Q reports settled, no change needed

- `7a-nc-candidate-lock-refused`, `7a-nc-free-running-lock`: the 17.18 page confirms the refused lock and the discard, the three lines of `show netconf-yang datastores`, and `kill-session`.
- `7a-nc-filter-one-client`: the 17.18.1 module confirms the namespace, the list `traffic-stats`, its key and the two leaves.
- `7a-api-rc-fields-two-leaves`: the same release confirms `ap-tags`, `ap-tag` and the four leaves of the stem; the RESTCONF page uses `fields` with parentheses.
- `7a-api-cc-timestamp-ms`, `-cc-issues-weekend`, `-cc-offset-third-page`, `-cc-task-not-found-yet`, `-cc-ssid-body-review`, `7a-api-mk-guest-not-on-air`: the deciding facts are in the text of the reference pages. 1797931800 is 2026-12-22 09:30 UTC.
- `7b-cat-*`: sensitivities, overlap factors (100, 95, 90 %), UTC default, one algorithm per controller, Remote-Member and automatic selection of the other buildings are in the deployment guide. `7b-mk-*`: compared with the full text of the Meraki page.
- `7b-ana-*`, `7b-ea-*`: compared with the 3.3.x pages on baselines, trends, heatmaps, advisories, comparisons and Endpoint Analytics (both parts).
- Close pairs: `nc-create-every-night` (merge keeps) and `nc-replace-loses-security` (replace loses) give their reasons; `cat-change-during-low` and `mk-changes-in-busy-hour` are about two platforms with their own lists. No pair with the same facts and the same decision.

## Not confirmed / left as is

- Nothing was sent to a controller, a dashboard or Catalyst Center.
- `7a-api-rc-post-conflict`: 409 and the effect of `PUT` on the container are rules of RFC 8040; Cisco's sample sends its `PATCH` to the list `ap-tag/`.
- `7a-api-cc-timestamp-ms`: the exact answer to a value in seconds isn't documented; the stem speaks only of missing data.
- `7b-ana-advisory-not-listed-yet`: "four weeks of data" is documented; that one bad day isn't enough is deduced. The stem asks for the most likely reason.
- `7b-ana-slow-phase-of-onboarding`, `7b-iss-failures-in-all-buildings`: reasoning on the exhibit.
- `7b-cat-controller-remote-member`: the second reference (17.18 RRM chapter) wasn't reopened; the deployment guide confirms the answer alone.
- `developer.cisco.com`, `docs.python.org`, Requests and Meraki titles: compared with the copies that the earlier WLCOR tasks saved today, not with the live pages. The title of the 3.3.x licensing page was given in parts by the reading tool and written on the pattern of the guide.

## Priority for the human review

- `7a-nc-replace-loses-security`: rewritten; the default value comes from the YANG module, not from a guide page.
- `7b-cat-simulate-which-change`: the right answer is found by elimination (three attributes are on the exclusion list); no sentence says that the width is simulated.

## Chapter to complete / correct

- Chapter `74-ai-analytics-operations-rrm`, "For wireless clients, it covers two issues, which need the ISE syslog messages": the 3.3.x page confirms the two AAA issues and their ISE syslog, but its table of issues for the reasoning engine also has *Client DHCP reachability issue*, without saying wired or wireless. Write "for the failures with the AAA server, two issues use the ISE syslog messages" and drop the total. `AS/01001/g_assurance_issues.html`
- Same chapter: the priorities P1 to P4 and the network profiles for Assurance can now cite the 3.3.x guide. `AS/01001/t_manage_issue_settings.html`, `AS/01001/t_manage-custom-issue-settings.html`
- Same chapter, "The **simulator** shows the effect of a change": the excluded attributes also include Zero Wait DFS (5 GHz), 802.11ax and 802.11be (6 GHz). `AS/01101/t_view_enhanced_rrm_dashboard.html`
- Chapter `72-netconf-yang`, table line "`replace` | Puts the new data in place of the old": add that a leaf left out goes back to its default value. https://www.rfc-editor.org/rfc/rfc7950.txt

## Access

- **One slip**: the WebFetch of `t_manage-custom-issue-settings.html` and the one of `c_about_issues.html` (`www.cisco.com`) went out in the same message. Every other `www.cisco.com` WebFetch was alone. No `curl` on that site.
- `www.cisco.com` answers are extracts. The 17.18 NETCONF, RESTCONF and telemetry pages were also read as full text in copies saved by earlier tasks.
- The YANG modules were read in a local copy of the YangModels repository (`vendor/cisco/xe/17181`), made by an earlier task. The site itself wasn't opened, so it isn't cited in a question.
- No page refused access or addressed an instruction to an AI. No git, no sub-agent, no page saved in the repository.
