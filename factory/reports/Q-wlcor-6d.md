# Q-wlcor-6d — 30 questions, objective 6.4.1 (350-101 WLCOR v1.0), English only

Date: 2026-12-23. Files: `content/wlcor/questions/monitoring/wlcor-6d-*.yaml`.

- Types: single 22, multi 5, dragdrop 2, ordering 1. Difficulty: 8 easy, 15 medium, 7 hard. 13 questions have an exhibit (15 lines at most), a little more than a third.
- Subjects: Catalyst Center and the 9800 (`cc-*`), ISE (`ise-*`), Cisco Spaces (`spaces-*`), Cloud Monitoring (`cloud-*`), Global Overview, webhooks, scanning API, device analytics.
- Right answers of the `single` questions: a 5, b 6, c 6, d 5. The right answer is the only longest option in 3 of 22.
- Check: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-6d-` → 30 files, 0 problems.

## Sources read (2026-12-23)

- `www.cisco.com` and `developer.cisco.com` (WebFetch, which returns extracts and paraphrases, not whole pages): 17.18 guide (Cisco Spaces, Device Analytics), notes 217044, 225713 and 221055, Catalyst Center 3.1 (ISE integration, inventory), Catalyst Center Platform 3.3, Assurance 2.3.7 (Intelligent Capture), Cisco Spaces configuration guide (controllers, Catalyst Center), DevNet (ISE API framework, pxGrid session topic).
- `documentation.meraki.com` (`curl`, page text): Cloud Monitoring for Wireless (connect, add, requirements, design guide, troubleshooting), Global Overview, Adaptive Policy (ISE, MR), Cisco Spaces, webhooks, scanning API, and pages read but not used (MQTT, IoT radio, BLE, electronic shelf labels, OpenRoaming).

## Doubts

1. **Expired telemetry certificate** (`cc-telemetry-expired-certificate`): note 225713 covers releases 17.12.1 to 17.12.4, and the stem says 17.18, as the profile requires. The repair (forced push of the telemetry settings) is also in note 217044, which isn't limited to these releases.
2. **Intelligent Capture** (`cc-intelligent-capture-site`): ports and modes come from the 2.3.7 guide. No newer page was read.
3. **ISE to dashboard synchronization** (`ise-policies-to-dashboard`): the Meraki page confirms it. The section of the ISE 3.3 and 3.5 guides is in their table of contents, but its text couldn't be read. Direction, interval and deletion behavior aren't tested.
4. **pxGrid** (`ise-dd-interfaces`): the page read covers the subscription to the session topic only. The words on "publish" come from a search extract and aren't used.
5. **ERS** (same question): the DevNet page describes create, read, update and delete requests, without naming network devices. The question says "objects of ISE".
6. **Security group value** (`ise-security-group-per-client`): the Meraki page gives the format `0fa0-00` for 4000. The value `0014-00` for 20 follows the same rule.
7. **DNS missing in the DHCP scope** (`cloud-access-points-not-registered`): the page requires name resolution and gives option 6. The fault itself is deduced from this requirement.
8. The outputs follow the layout of the documentation, shortened, with invented values.

Not tested, because the pages disagree or give no proof: client locations returning from Cisco Spaces to Catalyst Center, sessions during an ISE outage, ports of the Cisco Spaces Connector, minimum releases.

## Overlaps to check in the correction pass

- `cc-telemetry-firewall-rule` and `cc-telemetry-expired-certificate` both start from missing Assurance data, with two different causes. `wlcor-6b-cc-one-site-without-clients` has a third one (telemetry not enabled for the site).
- `cloud-tunnel-stays-down` and `cloud-monitoring-design-errors` are both about the Meraki tunnel: reading the status, and prerequisites.
- `ise-catalyst-center-requirements` and `ise-blocking-setting` use the same page: the second one's explanations recall the pxGrid and account rules of the first.
- `spaces-order-catalyst-center` and `spaces-token-too-old` use the same procedure.
- The change of authorization appears only as a role in `ise-dd-interfaces` (batches 4f, 5e and 6c have its failures).

## Access

- **Slip**: one `www.cisco.com` WebFetch (open ports of the Spaces Connector) went out in the same message as a local Bash command that did nothing. All the others to this site were alone. No `curl` on it.
- No site refused access. One guessed address of note 217044 gave 404; the right one was found by search. No instruction addressed to an AI was seen.
- No git command, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

Chapter 65, `content/wlcor/course/chapters/65-platform-integrations.en.md`:

- To correct: "| Transport to the cloud | HTTPS | HTTPS, a proxy is possible |". Direct Connect also accepts a proxy (`nmsp cloud-services http-proxy`). Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_cmx_cloud.html
- To check: "Sites and maps go to Spaces, and client locations return to the floor maps of Catalyst Center." The Spaces guide limits this integration to the automatic export of maps and the synchronization of the location hierarchy. It also requires the Connector, and the token is valid for five minutes. Source: https://www.cisco.com/c/en/us/td/docs/wireless/spaces/config-guide/ciscospaces-configuration-guide/m_dnac.html
- To complete, after "From an alert, single sign-on opens the right Catalyst Center.": the same user name must exist on both sides (passwords can differ), and the browser must reach Catalyst Center. Source: https://documentation.meraki.com/Platform_Management/Product_Information/Overviews_and_Datasheets/Meraki_and_Catalyst_Center_Global_Overview
- To complete, after "The dashboard applies them with its **Adaptive Policy** feature.": without the synchronization, each group must have the same value in ISE and in the dashboard; a group from RADIUS replaces the static group of the SSID. Sources: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Configuration_Guides/Adaptive_Policy/Adaptive_Policy_and_Cisco_ISE, https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Configuration_Guides/Adaptive_Policy/Adaptive_Policy_MR_Configuration_Guide
- Missing subjects that the questions use:
  - device analytics and its `export` option: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_device_ecosystem.html
  - webhooks of the dashboard: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Webhooks
  - scanning API: https://documentation.meraki.com/Wireless/Operate_and_Maintain/FAQs/Scanning_API_for_Location_Analytics_Solutions
  - events of Catalyst Center to a ticket tool: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/Catalyst-Center-Platform-Documentation/3-3-x/user-guide/cisco-catalyst-center-platform-ug-3-3-x/b-dnac-platform-ug-3-3-x-chapter-01/c_about_events_notifications_services.html
