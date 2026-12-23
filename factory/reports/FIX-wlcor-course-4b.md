# FIX-wlcor-course-4b: correction pass, WLCOR chapters 45 to 48 and their quizzes (2026-12-23)

Checks: `check-cert.ts wlcor`: 0 problem; `check-quiz.ts wlcor`: 0 problem, 0 warning; `content:validate -- --cert wlcor`: 0 problem, 0 warning. Ids, objectives, types, difficulty and answers are unchanged.

Abbreviations: `CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; BP = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`; `CC/` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-1-x/user_guide/b_cisco_catalyst_center_user_guide_3_1_x/`; `MD/` = `https://documentation.meraki.com/`.

## Changed files

- `course/chapters/45-wlan-access.en.md`:
  - settled: WPA2 and WPA3 in one WLAN with 6 GHz. Since 17.12.1, transition mode in 2.4 and 5 GHz, only the WPA3 settings in 6 GHz; two WLANs remain the other design, with a full authentication between them. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wpa3-dg.html
  - local mode needs central switching, authentication and DHCP in the policy profile; channel and channel width of the client: `SD/226260-troubleshoot-ssid-broadcast-issue.html`
  - a policy tag of your own replaces the default one: `SD/213911-understand-catalyst-9800-wireless-contro.html` (page read by the QZ-45 and 4d batches, not reopened)
  - aggressive load balancing: denial count, named site tag only: `CG/m_client_load_balance_ewlc.html`
  - Wi-Fi 7 groups of four SSIDs: `MD/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/WPA3_Encryption_and_Configuration_Guide`
  - VLAN by access point tag, VLAN ID 0: `MD/Wireless/Design_and_Configure/Configuration_Guides/Client_Addressing_and_Bridging/VLAN_Tagging_on_MR_Access_Points`
  - empty name in the beacons of a hidden SSID: `MD/Wireless/Operate_and_Maintain/How_Tos/Features_and_Integrations/Hidden_SSIDs`
- `course/chapters/46-policies-wlc-dashboard.en.md`:
  - effect of a disabled policy profile rewritten with the documented mechanism (the pair isn't sent to the access points): `CG/m_config_model.html`
  - VLAN ID 1 and name `default`, 86,400-second rule, `passive-client`, VLAN group and static addresses: BP
  - `idle-threshold`: `SD/213970-catalyst-9800-wireless-controllers-commo.html`; `no` form of the exclusion command: `CG/m_ip_theft.html`
  - `wireless client max-user-login`: BP, and count per WNCD: `CG/m_wlan_9800.html`
  - Deny Local LAN also blocks neighbors in the same subnet, Layer 2 isolation leaves other VLANs reachable (text, table and key point): `MD/Wireless/Operate_and_Maintain/How_Tos/Firewall_and_Traffic_Shaping/'Deny_Local_LAN'_settings_in_Cisco_Meraki_MR_firewall`, `MD/Wireless/Operate_and_Maintain/How_Tos/Firewall_and_Traffic_Shaping/Wireless_Client_Isolation`
  - RADIUS limits remain with the allow list: `MD/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Blocking_and_Allowing_Clients`
  - a custom Layer 3 allow rule skips the Layer 7 rules: `MD/Platform_Management/Dashboard_Administration/Design_and_Configure/Configuration_Guides/Routing_and_Firewall/Layer_3_and_7_Firewall_Processing_Order`
  - a device type policy comes back at the next association: `MD/Wireless/Design_and_Configure/Configuration_Guides/Group_Policies_and_Block_Lists/Applying_Policies_by_Device_Type`
  - SpeedBurst; `localnet` and `net`: `MD/Wireless/Operate_and_Maintain/How_Tos/Firewall_and_Traffic_Shaping/Configuring_Bandwidth_Limitations_and_Enabling_Speed_Burst_on_Wireless_Networks`, `MD/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/Global_Bandwidth_Limit_Considerations`
- `course/chapters/47-policies-ise-mdm.en.md`:
  - role of `nac` corrected (table and key point): it makes the policy profile accept the change of authorization. `SD/213920-central-web-authentication-cwa-on-cata.html`
  - VLAN missing from the flex profile with the fallback, VLAN name mapped in each flex profile: `CG/m_wlan_security_9800.html`
  - Called-Station-ID and NAS-ID: `CG/m_radius-call-station-identifier.html`, `CG/m_nas-id.html`
  - CoA behind a load balancer: `MD/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/Change_of_Authorization_with_RADIUS_(CoA)_on_MR_Access_Points`
  - Intune **Retire** and **Wipe**: https://learn.microsoft.com/en-us/intune/device-management/actions/retire ; error 503: https://learn.microsoft.com/en-us/intune/device-security/integrate-network-access-control
- `course/chapters/48-policies-catalyst-center-spaces.en.md`:
  - SSID scheduler, preauthentication list without the automatic rules, one WLAN profile per overridden floor: `CC/m_configure-network-settings.html`
  - error 503 during the redirection: https://www.cisco.com/c/en/us/support/docs/wireless/dna-spaces/215423-dna-spaces-captive-portal-with-9800-cont.html
  - frequency of an engagement rule: https://www.cisco.com/c/en/us/td/docs/wireless/spaces/config-guide/ciscospaces-configuration-guide/m_proximity-engine.html
- `quizzes/45-wlan-access.yaml`, 09: the stem says that the controller applies peer blocking to all the traffic of the centrally switched building. `CG/m_wlan_9800.html`
- `quizzes/46-policies-wlc-dashboard.yaml`, 08: the stem says what happens to a client that matches no class; 09: `match-all` explained, second reference added. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-9/configuration_guide/nmgmt/b_179_nmgmt_9300_cg/configuring_identity_control_policies.html
- `quizzes/47-policies-ise-mdm.yaml`, 06: the stem says that ISE learns a change only from its periodic request; 09: the stem says that the fallback applies only to VLANs. ISE 3.5 guide, "Secure Access"; `CG/m_wlan_security_9800.html`
- `quizzes/48-policies-catalyst-center-spaces.yaml`, 03: the stem says that a controller receives only the SSIDs of its sites; 04: the session expiry is named as the session timeout of the policy profile; 09: the stem says that a floor without an override uses the settings of its building. `CC/m_configure-network-settings.html`, `CC/m-wireless-network-configuration-use-cases.html`, https://www.cisco.com/c/en/us/td/docs/wireless/spaces/captive-portal/b_cisco-spaces-captive-portal-app-guide/m-captive-portal-rule.html
- Bank: `questions/operation/wlcor-4e-max-user-login-shared-account.yaml`, explanation only: "only two of them can connect" became "only a few of them", because the 17.18 guide counts the sessions per WNCD. The answer doesn't change.

To make room, a few sentences that repeated another one were shortened or removed.

## Not confirmed / left as is

- Client rate limit in Catalyst Center (chapter 48): line kept. The page has a note on AireOS, but it also gives a valid range for each Catalyst 9800 model and lists the setting among the site overrides.
- Chapter 45, `show wlan` output: the 17.18 guide still prints "Disable WPA2 and Enable WPA3", although the deployment guide accepts both together since 17.12.1. The output is kept as printed, for a WLAN with only WPA2.
- Peer blocking: the 17.18 page says that the feature is "VLAN-based", without a clear explanation; not in the chapter.
- Session timeout from 0 to 300 seconds replaced by 86,400: best practices guide only (other pages give the range 20 to 86,400). The restriction to 802.1X comes from the 4e batch; the extract that I read doesn't repeat it.
- Default of the SSID broadcast on the 9800: pages still disagree; not in the chapter.
- No page read says in one sentence that an SSID reaches a controller only through a profile assigned to its site: the stem of 48-03 gives the rule.
- 48-07 (addresses don't matter for a URL policy) and 48-10 (CHAP refused, because only PAP is supported) follow directly from the documented sentence; unchanged.
- 45-06, 46-06, 46-10, 47-08 and 47-10: the deciding rule is already in the stem, the exhibit or the page; unchanged.
- Chapters 45 and 46 are slightly over 2,200 words (2,285 and 2,301).

## Priority for the human review

- Chapter 45, paragraph "Old and new clients on the controller" (to compare with chapter 52).
- Chapter 46, table of the policy profile (VLAN ID 1, 86,400 seconds) and the `max-user-login` paragraph.
- Chapter 47, line `nac`.

## Access

- **Two slips on www.cisco.com**: the second part of `CG/m_wlan_9800.html` went out with a local shell command, and `CG/m_ip_theft.html` and `CG/m_native_profile_ewlc.html` went out in one message. The other fetches were alone. No `curl` on that site; `curl` for the Meraki and Intune pages. WebFetch returns extracts, and long pages were read in part.
- One 404 on a Meraki address (unescaped quotes), read with the escaped form. No refusal, and no instruction addressed to an AI seen. No git, no sub-agent, no page saved in the repository.
