# FIX-wlsi-bank-advlocation — correction pass, WLSI question bank, domain `advlocation`

Date: 2026-12-23. 68 questions reread (37 `wlsi-5a-`, 31 `wlsi-5b-`). 12 files changed: 10 in their content or in a source, 2 in a reference title only. The keyed option is the same everywhere; in `token-then-no-web-login` and `locked-room-on-cmx-map` the text of the right option changed. Ids, objectives, types, difficulty and `status: draft` unchanged; no file created or deleted.

Checks: `factory/validate.ts` → 37 and 31 files, 0 problem(s). `content:validate -- --cert wlsi` → 681 question files, 0 problem(s), 0 warning(s).

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `CMX/` = `https://www.cisco.com/c/en/us/td/docs/wireless/mse/11-1-1/cmx-config/b_cg_cmx11-1-1/`; `SPC/` = `https://www.cisco.com/c/en/us/td/docs/wireless/spaces/config-guide/ciscospaces-configuration-guide/`; `DL/` = `https://www.cisco.com/c/en/us/td/docs/wireless/spaces/detect-and-locate/b-cisco-cle/`; `CN/` = `https://www.cisco.com/c/en/us/td/docs/wireless/spaces/connector/config/b_connector_30/`; `CLI/` = `https://www.cisco.com/c/en/us/td/docs/wireless/cisco-dna-spaces/connector/connector3/b_connector_cli30/`; `RM/` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-rogue-management-application/3-3-x/quick-start-guide/rogue-management-qsg-3-3-x/`.

## Changed files

- `wlsi-5a-token-then-no-web-login`: **wrong keyword in the right answer**: the command reference gives `connectorctl troubleshoot connectivity`, not `troubleshooting`. The stem says that the parameters are left out; reference replaced. CLI/troubleshooting-commands.html
- `wlsi-5a-locked-room-on-cmx-map`: Prime Infrastructure (retired) was in the right answer. The stem and the option now speak of the source of the maps. CMX/the_cisco_cmx_detect_and_locate_service.html
- `wlsi-5a-dd-dashboard-tool-for-need`: the page describes the heatmap as the movement of the clients, not as the strongest presence. DL/dashboard-article.html
- `wlsi-5a-list-on-the-wrong-profile`: explanation of option c: the page documents post-authentication filters for local mode, and only pre-authentication ones for "Flex (Fabric)" mode. CG/m_dns_based_acls.html
- `wlsi-5a-order-first-controller`: second reference replaced by the page that describes the import into the location hierarchy. SPC/m_wlc-config.html
- `wlsi-5b-cmx-failover-no-positions`: the stem now gives the address of the NMSP session before the failover, because note 213664 disagrees with itself. https://www.cisco.com/c/en/us/support/docs/availability/high-availability/213664-configure-cmx-high-availability.html
- `wlsi-5b-corridor-wing-redesign`: explanation of option c contradicted the guide (access points in the center give good data on devices equally distant from the others). https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/m_work-with-wireless-2d-and-3d-maps.html
- `wlsi-5b-fastlocate-ap-clock`: the page shows `AuthFail` without a definition, so the stem now gives its meaning. Second reference: the 17.18 FastLocate chapter, which shows the common switch. CG/m_vewlc_hyperlocation_cg.html, CG/m_fastlocate.html
- `wlsi-5b-lines-that-reduce-accuracy`: removed "CMX itself adds this line", not on the cited page. CG/m_ewlc_nmsp.html
- `wlsi-5b-overlay-aps-lose-hyperlocation`: explanation of option c now gives the documented priority, without a statement on the order of commands. CG/m_awips.html
- `wlsi-5b-rogues-shown-no-awips-threat`: full page title. RM/monitor_the_security_app_dashboard/t_monitor_security_dashboard.html
- `wlsi-5b-what-the-team-gets`: full page title. RM/monitor_the_security_app_dashboard/t_download_forensic_capture_threat_360_view-.html

## Doubts of the reports, settled without a change

- `exec-list-for-connector`, `ping-fails-ssh-succeeds`, `two-blockers-before-adding`: append local to the existing list; ping failed and SSH successful = "Connectivity test is successful"; SHA-256 at least; address outside the docker network. The sentence on "an interface that is NOT the wireless management interface" belongs to the list of causes of a failed test, so it confirms the use of that interface (doubt of QZ-wlsi-54). CN/m_ewlc_9800.html
- `error-503-from-portal`, `internal-page-for-some-phones`: both causes are in note 215423.
- `facebook-redirect-region`: App Domains and redirect URI per region confirmed. SPC/m_captive-portals.html
- `phone-number-asked-again`, `form-returns-for-known-guests`, `greet-by-first-name`: confirmed in the section on repeat users and on the welcome message. Same page.
- `social-domains-too-far`: the sentence on the first 20 URLs is in the general restrictions and names no mode, so it is valid in local mode. CG/m_dns_based_acls.html
- `absence-message-facts`: 15 minutes (DL/m-data.html) and 10 minutes (DL/m_devicetracking.html) are two separate values.
- `dd-need-to-engine-setting`: the two settings called RSSI Cutoff and the two discard times confirmed. DL/m_devicetracking.html
- `order-replace-cmx-primary`: the order disable, convert, replace, configure as secondary, enable is the order of CMX/managing_cisco_cmx_system_settings.html.
- `count-syslog-messages`: one message per signature and access point in an interval. CG/m_awips.html
- `pair-in-two-data-centers`, `after-active-active-failover`, `rules-between-two-connectors`, `vip-with-two-interfaces`: confirmed. CN/m-vip-paired.html
- Titles of `a-global-search.html` and of the CMX Analytics chapter: right.
- Recomputed without error: 90 % distances, convex hull (X = 24 at Y = 26; 26.7 at Y = 30), azimuth, 30-day window and day of the week of June 23, 2026, occupancy (62 % and 96 %), stays (4 and 5), active visitors (3), daily sum (1,200), subnets.
- Close pairs compared, different decisions, kept: `cmx-pair-two-subnets` and `cmx-servers-to-pair`; `second-instance-token` and `pair-in-two-data-centers`; `fastlocate-ap-clock` and `fastlocate-two-engines`; `list-on-the-wrong-profile` and `social-domains-too-far`; `silent-rule-after-ssid-change` and `warn-at-eighty-percent`; `cmx-failover-no-positions` and `wlsi-4a-cmx-firewall-rule-nmsp`.

## Not confirmed / left as is

- `wlsi-5a-hotels-added-every-month`: the page says that a rule can apply to locations with a given metadata. That a hotel created later is included without a change of the rule follows from it, but isn't written.
- `wlsi-5a-fourth-rule-for-one-visitor`: the page of the rule doesn't give the words "At least" and "Between" in the extract read, nor the precedence of several rules. Only one rule matches.
- `wlsi-5a-parameter-that-carries-place`: the page gives the three `redirect append` lines without the use that Cisco Spaces makes of each. The answer rests on the name `ap-mac`.
- `wlsi-5b-threshold-for-lecture-peak`: threshold, range and interval are invented and shown in the exhibit.
- `wlsi-5b-azimuth-of-wall-antenna`, `wlsi-5b-corridor-wing-redesign`: rest on the 2.3.7 guide; the 3.3.x page wasn't read.

## Priority for the human review

- `wlsi-5a-token-then-no-web-login`: two Cisco pages write the command differently (`troubleshoot` in the command reference, `troubleshooting` in the configuration guide). The bank follows the command reference; check on a connector if possible.
- `wlsi-5b-fastlocate-ap-clock`: the meaning of `AuthFail` is given by the stem, not by a Cisco page.
- `wlsi-5a-hotels-added-every-month`: see above.

## Chapter to complete / correct

- Chapter `54-connectors-high-availability`, "Test with `connectorctl troubleshooting connectivity`, which works before and after the token.": write `connectorctl troubleshoot connectivity -r region -e environment`. Source: CLI/troubleshooting-commands.html
- Chapter `52-location-accuracy`, "`AuthFail` (wrong NTP key)": the page shows the value without defining it; write "a problem such as `AuthFail` (authentication with the NTP server)". Source: CG/m_vewlc_hyperlocation_cg.html

## Access and rules

- **Rule slips, twice**: two www.cisco.com fetches (High Availability of the connector guide and of its command reference) went in one message, and the fetch of the Global Search page went with a local search. Every other www.cisco.com fetch was alone. No `curl` on that site.
- No refusal, no instruction addressed to an AI in the extracts. WebFetch returns extracts, not full pages. No git, no sub-agent, no page saved.
