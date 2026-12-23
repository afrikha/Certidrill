# FIX-wlcor-course-6 — correction pass, chapters 61 to 65 and their quizzes (350-101 WLCOR v1.0), 2026-12-23

9 files changed: the five chapters and the quizzes 61, 63, 64 and 65. Quiz 62 was read again and is unchanged. No bank question and no profile line changed. `status: draft` kept.
`content:validate -- --cert wlcor`, `check-cert.ts wlcor` and `check-quiz.ts wlcor`: 0 problems, 0 warnings.
Words (`wc -w`): 61 2,001 → 2,326; 62 2,070 → about 2,285; 63 2,014 → 2,098; 64 2,154 → 2,333; 65 1,953 → 2,193. Three chapters are above the 2,200 words of the guide: the additions are facts that a bank or quiz question uses.

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/`; `BP` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`; `INST/` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-1-x/install_guide/3rdgen/b_cisco_catalyst_center_31x_3rdgen_install_guide/`; `MM/` = `https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/Monitoring_and_Reporting/`; `MH/` = `https://documentation.meraki.com/Wireless/Cloud-Managed_Hybrid_Operating_Mode_for_Catalyst_Wireless_LAN_Controllers/`; `MT/` = `https://documentation.meraki.com/Wireless/Troubleshooting_and_Support/Troubleshooting/`.

## Changed files

- `course/chapters/61-maintenance-upgrades.en.md`: additions only.
  - site filter (`clear`, deactivation on all sites, primary controller), commit after `install deactivate` — `CG/m_smu_ewlc.html`
  - no patches in bundle mode, `verify /sha512`, both controllers reload without `issu` — `SD/catalyst-9800-series-wireless-controllers/222431-upgrade-the-catalyst-9800-wlc-quick-st.html`
  - `install abort` alone not usable during the rolling restart — `CG/m_issu.html`
  - wrong backup image — `CG/m_predwnld_image_ap_ewlc.html`
  - standby with another release — `CG/m_vewlc_high_availability.html`
  - `fallback`, `reset`, `no ap upgrade staggered client-deauth`, accounting percentage — `CG/m_hitless_upgrade.html`; mesh — `SD/catalyst-9800-series-wireless-controllers/215550-hitless-software-upgrade-on-catalyst-980.html`
  - password encryption before an import — `BP`
  - release stages, firmware status — https://documentation.meraki.com/Platform_Management/Product_Information/Compatibility_and_Firmware/Firmware_Upgrades/Managing_Firmware_Upgrades; templates, automatic return to the old firmware — https://documentation.meraki.com/General_Administration/Compatibility_and_Firmware/Firmware_Upgrades/Cisco_Meraki_Firmware_FAQ
- `course/chapters/62-client-monitoring.en.md`: additions only.
  - client syslog — `CG/m_syslog_server.html`; client traps — `CG/m_snmp_wireless_traps.html`; time zone of the access points — `BP`
  - old events — `MM/Viewing_Old_Event_Logs`; roam classes — https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/Monitoring_and_Reporting/Client_Roaming_Analytics; **Disconnect client** — `MM/Meraki_Health_-_Client_Details`; five clients — `MM/Meraki_Health_Alerts_-_Smart_Thresholds`; SNMP traps — `MM/SNMP_Overview_and_Configuration`; recipients — https://documentation.meraki.com/Platform_Management/Product_Information/Network_Alerts_and_Notifications
  - "disabling a policy profile disconnects its clients": now confirmed, unchanged (note 213970, `BSSID_DOWN`)
- `course/chapters/63-troubleshooting-method.en.md`: client debug bundle, packet trace on the outer header — `CG/m_debug_ra_ewlc.html`; five addresses on a line — `CG/m_embedded_packet_capture.html`; DNS proxy in NAT mode — `MT/Troubleshoot_Wireless_Client_Connection_and_Performance_Issues`
- `course/chapters/64-connection-failures.en.md`:
  - **pipeline note settled**: note 213970 prints both `Conflict` and `Activate Failure` for a VLAN from RADIUS that is missing on the controller, then `reason: VLAN failure`. Exhibit and table follow it — `SD/catalyst-9800-series-wireless-controllers/213970-catalyst-9800-wireless-controllers-commo.html`
  - **corrected**: the exclusion for a missing VLAN is no longer without exception. `aaa-override vlan fallback` (since 17.6.1) gives the VLAN of the policy profile; chapter 47 already teaches it — `CG/m_wlan_security_9800.html`
  - **corrected**: "VLAN names must match exactly, including upper and lower case" is limited to the name in the policy profile, the only case that note 213970 describes. The final exercise (client B) uses two different names
  - `BSSID_DOWN` also after a radio reset — note 213970
  - relay (two helper addresses, source interface, link selection), old entry to clear — `SD/catalyst-9800-80-wireless-controller/221973-troubleshoot-dhcp-client-connectivity-is.html`
  - empty scope — `MT/DHCP_Option_issue`; SSID tagged with the native VLAN — `MT/Wireless_Issue_Resolution_Guide`
- `course/chapters/65-platform-integrations.en.md`:
  - **corrected**: Direct Connect also accepts a proxy — `CG/m_cmx_cloud.html`
  - **corrected**: client locations returning from Cisco Spaces to Catalyst Center removed (text and table); token valid for five minutes, connector required — https://www.cisco.com/c/en/us/td/docs/wireless/spaces/config-guide/ciscospaces-configuration-guide/m_dnac.html
  - TCP 25103: port list of Catalyst Center linked, contradiction with the release notes stated — `INST/g_plan_deployment_2_x_x_3rdgen/r_communication_ports.html`, https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/release-notes/rn-17-18-5-9800.html
  - ISE: device not created before it is provisioned, no CSRF check — `INST/g_complete_first_time_setup_2_x_x_3rdgen/t_ise_dnac_integration.html`; same group values — https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Configuration_Guides/Adaptive_Policy/Adaptive_Policy_and_Cisco_ISE and `Adaptive_Policy_MR_Configuration_Guide` in the same folder
  - Global Overview: same user name — https://documentation.meraki.com/Platform_Management/Product_Information/Overviews_and_Datasheets/Meraki_and_Catalyst_Center_Global_Overview
  - Cloud Monitoring: `network-assurance enable`, SSO pair — `MH/Cloud_Monitoring_for_Wireless_Requirements` and the pages on adding a controller and on the design
  - new table: webhooks, scanning API, device analytics — https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Webhooks, https://documentation.meraki.com/Wireless/Operate_and_Maintain/FAQs/Scanning_API_for_Location_Analytics_Solutions, `CG/m_device_ecosystem.html`, https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/Catalyst-Center-Platform-Documentation/3-3-x/user-guide/cisco-catalyst-center-platform-ug-3-3-x/b-dnac-platform-ug-3-3-x-chapter-01/c_about_events_notifications_services.html
  - "puts them back if you delete them": confirmed, unchanged ("If required configurations are missing […] the Cloud Monitoring service will apply the appropriate configurations") — `MH/Cloud-Managed_Hybrid_Operating_Mode_for_Catalyst_Wireless_LAN_Controllers_Dashboard_Provisioned_Configurations`
- `quizzes/61-maintenance-upgrades.yaml`, 08: explanation a no longer says that the first roles don't matter (no page says it).
- `quizzes/63-troubleshooting-method.yaml`, 06: the rule that decides the matches is in the stem.
- `quizzes/64-connection-failures.yaml`: 05, the stem says that the devices validate the server certificate; 06, two different VLAN names instead of upper and lower case, fallback excluded in the stem, 17.18 page added — `CG/m_wlan_security_9800.html`
- `quizzes/65-platform-integrations.yaml`: 01, the stem says what doesn't pass through Catalyst Center; 05 and 10, the stem or the exhibit shows `WLC-1` as the source of the connection on TCP 25103; port list added to 10.

## Not confirmed / left as is

- **TCP 25103**: the Catalyst Center port list says device to Catalyst Center, the 17.18.5 release notes say Catalyst Center to controller. No answer depends on a table any more.
- **Case of a VLAN name sent by RADIUS**: no page read says how the 9800 compares it. No quiz question uses it now.
- **Client locations from Cisco Spaces on the maps of Catalyst Center**: a search extract of a Catalyst Center guide says that it exists, the Spaces guide limits the integration to maps and hierarchy. Left out.
- **Default of `aaa-override vlan fallback`**: the page doesn't state it; its feature history describes the exclusion as the behavior without the feature. Quiz 64, 06 states the setting.
- Quiz 65, 06: the symptoms follow from the role of each link; no page gives this table.
- Quiz 64, 09: general DHCP reasoning, with all the values in the exhibit.
- Local Firmware Fetch, and the choice between one network and one network per site tag in Cloud Monitoring, aren't in the chapters: one bank question each, which gives its context.
- Meraki pages were read in the text copies that the earlier tasks downloaded the same day. WebFetch returns extracts of the Cisco pages, and `m_hitless_upgrade`, `m_vewlc_high_availability` and `BP` were read in part.

## Priority for the human review

1. Chapter 64, section on authorization (both log words, fallback, case of names), with quiz 64, question 06.
2. Chapter 65, point 2 of the telemetry checks (contradiction between two Cisco pages), with quiz 65, questions 05 and 10.
3. Chapter 65, Cisco Spaces with Catalyst Center.

## Access

- **One slip**: the WebFetch of the Cisco Spaces page `m_dnac.html` (www.cisco.com) went out with a local read in the same message. Every other one was alone. No `curl` on that site.
- No refusal, no instruction addressed to an AI seen. No git, no sub-agent, no page saved in the repository.
