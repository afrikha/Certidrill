# FIX-wlcor-bank-operation — correction pass, WLCOR question bank, domain `operation`

Date: 2026-12-23. Scope: `content/wlcor/questions/operation/` (221 files, reports Q-wlcor-4a to Q-wlcor-4f). 136 files changed: 18 in their content, 118 in a reference title only. None created or deleted. Ids, objectives, types, difficulty, answers and reference URLs are unchanged, and every question stays `draft`.

Checks: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-4` → 221 files, 0 problem(s). `npm run -s content:validate -- --cert wlcor` → 1102 files, 0 problem(s), 0 warning(s). The right answer is the only longest option in 25 of 162 `single` questions (4a 3/28, 4b 5/28, 4c 4/24, 4d 5/28, 4e 4/24, 4f 4/30). Figures in the exhibits (option 43 strings, client limits, idle threshold, tag counts) were recomputed while reading: no error found.

Abbreviations: `CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; BP = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`; `MD/` = `https://documentation.meraki.com/`.

## Changed files

Content changed (the file name is given without its extension):

- `wlcor-4b-auth-list-command`: two options differed only by the dots in the MAC address, and Cisco pages contradict each other on this format. The options now differ by the command and by the address (Ethernet or radio). `SD/213916-catalyst-9800-wireless-controllers-ap-au.html`
- `wlcor-4c-bridge-mac-format`: same MAC address and same decision as `4b-auth-list-command`, and the answer depended on the dots. Now: the access point that changed to bridge mode has no entry in the list. `CG/m_mesh_ewlc.html`, `SD/215100-join-mesh-aps-to-catalyst-9800-wireless.html`
- `wlcor-4c-bridge-auth-list-name`: option a and its explanation no longer deal with separators (radio MAC address instead). `SD/215100-join-mesh-aps-to-catalyst-9800-wireless.html`
- `wlcor-4c-monitor-mode-clear`: the command `ap name … mode clear` wasn't found on a page read; the stem now uses the documented value **Clear** of the AP mode in the web interface. `CG/m-sniffer-cg.html`
- `wlcor-4c-flex-change-effects`: option b uses the value **Clear** (same reason). `CG/m-sniffer-cg.html`
- `wlcor-4c-flex-profile-not-applied`: option b uses the value **Clear** (same reason). `CG/m-sniffer-cg.html`
- `wlcor-4c-management-mode-command`: option b is now `mode monitor` (same reason). `CG/m-sniffer-cg.html`
- `wlcor-4c-bridge-root-role`: option c is now `mode monitor` (same reason). `CG/m_mesh_ewlc.html`
- `wlcor-4b-stay-until-night`: `no capwap fallback` wasn't found on a page read; the options are now settings of the AP join profile (**AP Fallback to Primary**). BP
- `wlcor-4b-priming-override`: the page prints parameter names inside the commands, so the configuration in the exhibit is now a summary table; the options are full actions. `CG/m_set_ap_priority.html`
- `wlcor-4d-new-wlan-not-announced`: two pages differ on the default of the SSID broadcast. `broadcast-ssid` is now in the exhibit, and option a is `security web-auth`. `CG/m_wlan_9800.html`
- `wlcor-4d-ssid-missing-on-one-ap`: same facts as `4a-wlan-missing-default-tag` (WLAN ID 20, default policy tag). Now: AP4 was moved and still has the policy tag of the offices. `SD/226260-troubleshoot-ssid-broadcast-issue.html`, `SD/213911-understand-catalyst-9800-wireless-contro.html`
- `wlcor-4d-forward-upstream-with-flexconnect`: an older deployment guide lists this action for local switching, the 17.18 guide says that the traffic is dropped. The rule is now in the stem. `CG/m_wlan_9800.html`, BP
- `wlcor-4d-six-ghz-down-wpa2-enterprise`: the explanation no longer makes a general statement on WPA2 and WPA3 in one WLAN; it speaks of a WLAN with only WPA2. `CG/m_wlan_9800.html`
- `wlcor-4d-old-scanners-and-six-ghz`: same correction in the explanation. `CG/m_wlan_9800.html`
- `wlcor-4e-exclusion-trigger-events`: "enabled with its default policies" wasn't confirmed; the stem now says that all the exclusion policies are active. BP
- `wlcor-4e-short-session-timeout-dot1x`: the range is now written as on the page (0 to 300 seconds). BP
- `wlcor-4f-ise-posture-redirect-requirements`: the stem now says that a posture redirection uses the same policy profile settings as central web authentication, because the page cited describes only the latter. `SD/213920-central-web-authentication-cwa-on-cata.html`

Full page title only (118 files; the titles of the 18 files above were completed too, where needed):

- `wlcor-4a-client-vlan-layer3-interface`: BP
- `wlcor-4a-day0-page-remains`: `CG/m_config-wmi.html`
- `wlcor-4a-dd-tag-source`: BP
- `wlcor-4a-policy-profile-without-vlan`: BP
- `wlcor-4a-saved-tags-second-controller`: BP
- `wlcor-4a-site-tags-count`: BP
- `wlcor-4a-slow-roam-between-floors`: BP
- `wlcor-4a-tags-for-replaced-access-points`: BP
- `wlcor-4a-virtual-controller-certificate`: BP
- `wlcor-4b-ap-auth-failure`: `SD/218396-troubleshoot-catalyst-9800-ap-join-or-di.html`, `SD/213916-catalyst-9800-wireless-controllers-ap-au.html`
- `wlcor-4b-auth-list-after-outage`: `SD/213916-catalyst-9800-wireless-controllers-ap-au.html`
- `wlcor-4b-backup-of-join-profile`: BP, `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9120axe-access-point/221056-understand-the-ap-join-process-with-the.html`
- `wlcor-4b-capture-encrypted-join`: `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9120axe-access-point/221056-understand-the-ap-join-process-with-the.html`
- `wlcor-4b-cw916x-ready-for-wlc`: `MD/Wireless/Operate_and_Maintain/How_Tos/Features_and_Integrations/916X_Management_Mode_Checklist_and_Troubleshooting`
- `wlcor-4b-cw917x-broadcast`: `CG/m_single_product_id.html`
- `wlcor-4b-cw917x-country-unresolved`: `CG/m_single_product_id.html`, `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-wireless-controllers-cloud/226085-troubleshoot-cw917x-wifi7-ap-join-issue.html`
- `wlcor-4b-cw917x-fast-migration`: `CG/m_single_product_id.html`, `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-wireless-controllers-cloud/226085-troubleshoot-cw917x-wifi7-ap-join-issue.html`
- `wlcor-4b-dd-commands`: `SD/218396-troubleshoot-catalyst-9800-ap-join-or-di.html`
- `wlcor-4b-dd-discovery-methods`: `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9120axe-access-point/221056-understand-the-ap-join-process-with-the.html`
- `wlcor-4b-dd-evidence-to-check`: `SD/218396-troubleshoot-catalyst-9800-ap-join-or-di.html`, `SD/217734-connect-and-join-a-row-domain-access-po.html`
- `wlcor-4b-dns-lease-without-domain`: `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9120axe-access-point/221056-understand-the-ap-join-process-with-the.html`, `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-wireless-controllers-cloud/226085-troubleshoot-cw917x-wifi7-ap-join-issue.html`
- `wlcor-4b-expired-ap-certificate`: `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/config-guide/trustpoints/b-configuring-trustpoints-on-cisco-catalyst-9800-series-controllers/m-troubleshoot-common-issues-for-certificate-configuration.html`, `CG/m_locally_significant_certificates.html`
- `wlcor-4b-failover-priority`: `CG/m_set_ap_priority.html`
- `wlcor-4b-fallback-behavior`: BP
- `wlcor-4b-fw-data-port`: `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9120axe-access-point/221056-understand-the-ap-join-process-with-the.html`, `MD/Wireless/Operate_and_Maintain/How_Tos/Features_and_Integrations/916X_Management_Mode_Checklist_and_Troubleshooting`
- `wlcor-4b-internal-dhcp-server`: `CG/m_dhcp_wlan_9800.html`, `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9120axe-access-point/221056-understand-the-ap-join-process-with-the.html`
- `wlcor-4b-link-encryption-effects`: `CG/m_data_dtls.html`, `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9120axe-access-point/221056-understand-the-ap-join-process-with-the.html`
- `wlcor-4b-lsc-controller-mic-ap`: `CG/m_locally_significant_certificates.html`
- `wlcor-4b-nat-prerequisites`: `CG/m_config-wmi.html`
- `wlcor-4b-nat-response-ignored`: `CG/m_config-wmi.html`, `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9120axe-access-point/221056-understand-the-ap-join-process-with-the.html`
- `wlcor-4b-nat-two-join-profiles`: `CG/m_config-wmi.html`
- `wlcor-4b-no-discovery-seen`: `SD/218396-troubleshoot-catalyst-9800-ap-join-or-di.html`, `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9120axe-access-point/221056-understand-the-ap-join-process-with-the.html`
- `wlcor-4b-no-preference-capacity`: `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9120axe-access-point/221056-understand-the-ap-join-process-with-the.html`
- `wlcor-4b-opt43-two-controllers`: `https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/97066-dhcp-option-43-00.html`
- `wlcor-4b-option-identifies-ap`: `https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/97066-dhcp-option-43-00.html`
- `wlcor-4b-order-first-join`: `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9120axe-access-point/221056-understand-the-ap-join-process-with-the.html`
- `wlcor-4b-remote-discovery-methods`: `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9120axe-access-point/221056-understand-the-ap-join-process-with-the.html`, `https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/97066-dhcp-option-43-00.html`
- `wlcor-4b-row-country-ignored`: `SD/217734-connect-and-join-a-row-domain-access-po.html`
- `wlcor-4b-same-process-disconnects`: `SD/218396-troubleshoot-catalyst-9800-ap-join-or-di.html`
- `wlcor-4b-secondary-beats-capacity`: `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9120axe-access-point/221056-understand-the-ap-join-process-with-the.html`
- `wlcor-4b-slow-failover-versions`: `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9120axe-access-point/221056-understand-the-ap-join-process-with-the.html`
- `wlcor-4b-ssh-debug-silent`: `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9120axe-access-point/221056-understand-the-ap-join-process-with-the.html`
- `wlcor-4b-trustpoint-changed-appliance`: `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/config-guide/trustpoints/b-configuring-trustpoints-on-cisco-catalyst-9800-series-controllers/m-troubleshoot-common-issues-for-certificate-configuration.html`
- `wlcor-4b-uptime-association`: `SD/218396-troubleshoot-catalyst-9800-ap-join-or-di.html`
- `wlcor-4c-dd-mode-for-need`: `CG/m-sniffer-cg.html`, `CG/m_mesh_ewlc.html`
- `wlcor-4c-dd-where-configured`: `CG/m-sniffer-cg.html`, `CG/m_mesh_ewlc.html`
- `wlcor-4c-flex-outage-8021x-fix`: `CG/m-sniffer-cg.html`
- `wlcor-4c-flex-outage-new-device`: `CG/m-sniffer-cg.html`
- `wlcor-4c-flex-still-central`: `SD/213945-understand-flexconnect-on-9800-wireless.html`, `CG/m-sniffer-cg.html`
- `wlcor-4c-flex-vlans-to-declare`: `SD/213945-understand-flexconnect-on-9800-wireless.html`, `CG/m-sniffer-cg.html`
- `wlcor-4c-flex-which-branches`: `CG/m-sniffer-cg.html`
- `wlcor-4c-flexbridge-config`: `CG/m-sniffer-cg.html`, `SD/215100-join-mesh-aps-to-catalyst-9800-wireless.html`
- `wlcor-4c-flexbridge-traffic-exit`: `CG/m-sniffer-cg.html`
- `wlcor-4c-management-mode-country`: `CG/m-sniffer-cg.html`
- `wlcor-4c-management-mode-mesh-block`: `https://www.cisco.com/c/en/us/td/docs/wireless/access_point/technical-reference/global-use-ap-dg.html`, `MD/Wireless/Operate_and_Maintain/How_Tos/Features_and_Integrations/916X_Management_Mode_Checklist_and_Troubleshooting`
- `wlcor-4c-management-mode-prepare`: `https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9100ax-access-points/migrating-dna-to-meraki-mgmt-mode.html`, `MD/Wireless/Operate_and_Maintain/How_Tos/Features_and_Integrations/916X_Management_Mode_Checklist_and_Troubleshooting`
- `wlcor-4c-modes-from-site-tag`: `CG/m-sniffer-cg.html`, `SD/213945-understand-flexconnect-on-9800-wireless.html`
- `wlcor-4c-monitor-auto-containment`: `CG/m_manage_rogue.html`
- `wlcor-4c-monitor-one-radio`: `CG/m-sniffer-cg.html`
- `wlcor-4c-monitor-which-ap`: `CG/m-sniffer-cg.html`
- `wlcor-4c-order-bridge-conversion`: `SD/215100-join-mesh-aps-to-catalyst-9800-wireless.html`, `CG/m_mesh_ewlc.html`
- `wlcor-4c-site-survey-return`: `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-9/config-guide/b_wl_17_9_cg/m_access_points_survey_mode.html`
- `wlcor-4c-sniffer-decode`: `SD/217057-configure-access-point-in-sniffer-mode-o.html`, `CG/m-sniffer-cg.html`
- `wlcor-4c-sniffer-host-unreachable`: `SD/217057-configure-access-point-in-sniffer-mode-o.html`
- `wlcor-4c-sniffer-mode-only`: `SD/217057-configure-access-point-in-sniffer-mode-o.html`
- `wlcor-4c-sniffer-only-ap`: `CG/m-sniffer-cg.html`, `SD/217057-configure-access-point-in-sniffer-mode-o.html`
- `wlcor-4c-sniffer-placement`: `SD/217057-configure-access-point-in-sniffer-mode-o.html`
- `wlcor-4c-sniffer-public-cloud`: `SD/217057-configure-access-point-in-sniffer-mode-o.html`, `CG/m-sniffer-cg.html`
- `wlcor-4c-verify-mode-command`: `SD/217057-configure-access-point-in-sniffer-mode-o.html`, `CG/m-sniffer-cg.html`
- `wlcor-4d-client-refused-which-limit`: `CG/m_wlan_9800.html`
- `wlcor-4d-client-traffic-to-upstream-firewall`: `CG/m_wlan_9800.html`, BP
- `wlcor-4d-dd-four-identifiers`: `SD/213911-understand-catalyst-9800-wireless-contro.html`, `CG/m_config_model.html`
- `wlcor-4d-dd-wlan-commands`: `CG/m_wlan_9800.html`, `CG/m_6-ghz_band_operations.html`
- `wlcor-4d-denial-count-four`: `CG/m_client_load_balance_ewlc.html`
- `wlcor-4d-load-balancing-without-effect`: `CG/m_client_load_balance_ewlc.html`
- `wlcor-4d-local-mode-ap-local-switching`: `SD/226260-troubleshoot-ssid-broadcast-issue.html`
- `wlcor-4d-minimum-number-of-ssids`: BP
- `wlcor-4d-name-used-in-policy-tag`: `SD/213911-understand-catalyst-9800-wireless-contro.html`, `CG/m_config_model.html`
- `wlcor-4d-no-steering-to-six-ghz-visitors`: `CG/m_6-ghz_band_operations.html`
- `wlcor-4d-order-restrict-live-wlan`: `CG/m_wlan_9800.html`
- `wlcor-4d-passphrase-wlan-default-key-management`: `CG/m_wlan_security_9800.html`
- `wlcor-4d-second-five-ghz-radio-only`: `CG/m_wlan_9800.html`
- `wlcor-4d-ssid-not-typed`: `CG/m_wlan_9800.html`
- `wlcor-4d-tablet-does-not-see-ssid`: `SD/226260-troubleshoot-ssid-broadcast-issue.html`
- `wlcor-4d-three-features-off-for-voice`: BP
- `wlcor-4d-two-wlans-with-one-ssid`: `CG/m_wlan_9800.html`, `CG/m_config_model.html`
- `wlcor-4d-which-ssids-announced-by-ap1`: `CG/m_config_model.html`, `SD/226260-troubleshoot-ssid-broadcast-issue.html`
- `wlcor-4e-acl-entry-after-permit`: `CG/m_conf_ipv4_acl_ewlc.html`
- `wlcor-4e-allow-list-what-remains`: `MD/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Blocking_and_Allowing_Clients`, `MD/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/Global_Bandwidth_Limit_Considerations`
- `wlcor-4e-allow-listed-radius-rate`: `MD/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Blocking_and_Allowing_Clients`
- `wlcor-4e-allow-rule-below-local-lan`: `MD/Wireless/Operate_and_Maintain/How_Tos/Firewall_and_Traffic_Shaping/'Deny_Local_LAN'_settings_in_Cisco_Meraki_MR_firewall`
- `wlcor-4e-block-on-one-ssid-only`: `MD/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Blocking_and_Allowing_Clients`, `MD/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Creating_and_Applying_Group_Policies`
- `wlcor-4e-blocked-client-still-associated`: `MD/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Blocking_and_Allowing_Clients`
- `wlcor-4e-calendar-daily-and-monthly`: `CG/m_deny_wireless_client_session_estbl.html`
- `wlcor-4e-class-map-join-time`: `CG/m_native_profile_ewlc.html`
- `wlcor-4e-clients-in-real-vlan-one`: BP
- `wlcor-4e-custom-allow-skips-layer7`: `MD/Platform_Management/Dashboard_Administration/Design_and_Configure/Configuration_Guides/Routing_and_Firewall/Layer_3_and_7_Firewall_Processing_Order`
- `wlcor-4e-dd-dashboard-client-settings`: `MD/Wireless/Design_and_Configure/Configuration_Guides/Access_Control`, `MD/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Blocking_and_Allowing_Clients`
- `wlcor-4e-dd-local-policy-objects`: `CG/m_native_profile_ewlc.html`
- `wlcor-4e-exclusion-timeout-zero`: `CG/m_ip_theft.html`, BP
- `wlcor-4e-group-policy-vlan-nat-mode`: `MD/Wireless/Design_and_Configure/Configuration_Guides/Access_Control`, `MD/Wireless/Design_and_Configure/Configuration_Guides/Client_Addressing_and_Bridging/VLAN_Tagging_on_MR_Access_Points`
- `wlcor-4e-idle-threshold-sensors`: `SD/213970-catalyst-9800-wireless-controllers-commo.html`
- `wlcor-4e-ip-theft-dhcp-vs-arp`: `CG/m_ip_theft.html`
- `wlcor-4e-ipsk-policy-per-key`: `MD/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/IPSK_Authentication_without_RADIUS`, `MD/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Creating_and_Applying_Group_Policies`
- `wlcor-4e-layer2-isolation-effects`: `MD/Wireless/Operate_and_Maintain/How_Tos/Firewall_and_Traffic_Shaping/Wireless_Client_Isolation`
- `wlcor-4e-local-policy-loses-to-radius`: `CG/m_native_profile_ewlc.html`
- `wlcor-4e-manual-policy-replaces-device-policy`: `MD/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Creating_and_Applying_Group_Policies`
- `wlcor-4e-max-user-login-shared-account`: BP
- `wlcor-4e-order-calendar-profile`: `CG/m_deny_wireless_client_session_estbl.html`
- `wlcor-4e-passive-printer-ip-learn`: BP
- `wlcor-4e-policy-methods-on-access-points`: `MD/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Creating_and_Applying_Group_Policies`
- `wlcor-4e-same-vlan-visitors-separated`: `MD/Wireless/Operate_and_Maintain/How_Tos/Firewall_and_Traffic_Shaping/Wireless_Client_Isolation`, `MD/Wireless/Operate_and_Maintain/How_Tos/Firewall_and_Traffic_Shaping/'Deny_Local_LAN'_settings_in_Cisco_Meraki_MR_firewall`
- `wlcor-4e-scanner-idle-one-building`: `CG/m_config_model.html`, BP
- `wlcor-4e-scheduled-policy-clock-icon`: `MD/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Creating_and_Applying_Group_Policies`
- `wlcor-4e-shaping-rule-localnet`: `MD/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/Global_Bandwidth_Limit_Considerations`, `MD/Wireless/Operate_and_Maintain/How_Tos/Firewall_and_Traffic_Shaping/Configuring_Bandwidth_Limitations_and_Enabling_Speed_Burst_on_Wireless_Networks`
- `wlcor-4e-static-address-vlan-group`: `CG/m_conf_vlan_grp_vewlc.html`
- `wlcor-4e-undo-device-type-policy`: `MD/Wireless/Design_and_Configure/Configuration_Guides/Group_Policies_and_Block_Lists/Applying_Policies_by_Device_Type`, `MD/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/Creating_and_Applying_Group_Policies`
- `wlcor-4e-voice-wlan-setting-to-avoid`: BP, `CG/m_dhcp_wlan_9800.html`

## Doubts settled without a change

- `4a-policy-profile-without-vlan`, `4e-clients-in-real-vlan-one`: BP confirms that VLAN ID 1 stands for the wireless management VLAN with central switching, and that the name `default` gives VLAN 1.
- `4b-ap-auth-failure`: status, failure phase and reason exist in the sample output of the 17.3 guide.
- `4b-expired-ap-certificate`: the trustpool commands exist in the IOS security command reference.
- `4c-flex-outage-new-device`: local authentication in the flex profile and the standalone behavior are confirmed (`CG/m-sniffer-cg.html`). This settles the pipeline note.
- `4c-flex-still-central`: field names of `show ap name … tag detail` confirmed (`SD/213945-understand-flexconnect-on-9800-wireless.html`).
- Sniffer questions: UDP ports, PEEKREMOTE, public cloud limit and reachability confirmed (`SD/217057-configure-access-point-in-sniffer-mode-o.html`).
- `4e-exclusion-timeout-zero`, `4e-ip-theft-dhcp-vs-arp`: 0 means no end, and the order DHCP, ARP, data is confirmed (`CG/m_ip_theft.html`).
- `4e-static-address-vlan-group`: conditions confirmed (`CG/m_conf_vlan_grp_vewlc.html`).
- `4e-scheduled-policy-clock-icon`, `4e-manual-policy-replaces-device-policy`: confirmed (`MD/`, How to Create and Apply Group Policies).
- `4f-mdm-server-unreachable-result`: the ISE 3.5 Secure Access page gives the default values UnRegistered and NonCompliant when the server supplies no value, and the range and default of the polling interval.

Close pairs compared and kept, because the decision differs: `4a-ssid-not-on-air-status` / `4d-which-ssids-announced-by-ap1`; `4b-no-preference-capacity` / `4b-secondary-beats-capacity`; `4b-trustpoint-changed-appliance` / `4a-virtual-controller-certificate`; `4b-cw916x-ready-for-wlc` / `4c-management-mode-mesh-block`; `4e-static-address-vlan-group` / `4a-client-vlan-layer3-interface`; `4e-group-policy-vlan-nat-mode` / `4d-needs-that-exclude-nat-mode`; `4a-policy-profile-without-vlan` / `4e-clients-in-real-vlan-one`; `4d-mandatory-dhcp` / one target of `4e-dd-dashboard-client-settings`. `4d-local-mode-ap-local-switching` and `4c-flex-still-central` give opposite results: each stem gives the reason.

## Not confirmed / left as is

- **Page titles.** On www.cisco.com, the full title was seen in a search result for 9 of the HTML pages (221056, 213911, 213920, 213970, 215100, 218396, 226085, BP, FlexConnect branch guide). For the others completed today, the suffix (` - Cisco`, or ` [Cisco Catalyst 9800 Series Wireless Controllers] - Cisco` for guide chapters) follows the pattern of the site and wasn't read on each page. The Meraki and Intune titles were read in the pages.
- MAC format of an access point entry: 213916 announces that any format is accepted in later releases, the mesh chapter says that a delimiter makes the authorization fail. No answer in this domain depends on it.
- Change between local mode and FlexConnect: the 17.18 guide says no reboot, note 213945 says reboot. No question depends on it.
- `4e-short-session-timeout-dot1x`: the replacement by 86,400 seconds is only in BP; other pages give the range 20 to 86,400 without this rule.
- `4f-ise-rule-order-doctors`: "first rule that evaluates to true" was found in the ISE 3.3 and 3.4 guides, not read in 3.5.
- `4f-mdm-server-unreachable-result`: the page gives the default values when the server supplies none; it has no sentence that says "when the server is unreachable".
- `4f-ise-posture-redirect-requirements`: no page on posture with the 9800 was found.

## Priority for the human review

- `wlcor-4f-ise-posture-redirect-requirements`: the rule in the stem (same settings as central web authentication) is an extension that no page read states.
- `wlcor-4e-short-session-timeout-dot1x`: a precise result that rests on one page.
- `wlcor-4f-mdm-server-unreachable-result`: the result is deduced from the default values.
- `wlcor-4d-forward-upstream-with-flexconnect`: Cisco pages of different ages disagree; the stem gives the rule of 17.18.
- `wlcor-4c-bridge-mac-format`, `wlcor-4d-ssid-missing-on-one-ap`: new content, to compare again with quiz 43 (missing entry of BR-AP2) and quiz 45 (policy tag of AP2).
- `wlcor-4b-auth-list-command`: options a and d are new.

## Chapter to complete / correct

- Chapter 44, "Afterward, return the access point to service:" followed by `WLC-1# ap name AP1 mode clear`: the command wasn't found on the 17.18 pages read; the documented form is the value **Clear** of the AP mode in the web interface. Quiz 44 uses the command too (lines 144, 255, 288, 312). Source: `CG/m-sniffer-cg.html`
- Chapter 44, "Enter the Ethernet MAC address on the controller, 12 characters **without separators**.", and chapter 43, "Write the address without separators.": safe advice, but add that later releases may accept other formats. Quiz 43 (option b at line 321 and its explanation) relies on the strict format. Source: `SD/213916-catalyst-9800-wireless-controllers-ap-au.html`
- Quiz 43, line 115, `no capwap fallback`: command not found on a page read; the setting **AP Fallback to Primary** is documented. Source: BP

## Access

Each www.cisco.com WebFetch was alone in its message, and no curl was used on that site. WebFetch returns extracts, not whole pages. Meraki and Intune pages were read with curl. No refusal, and no instruction addressed to an AI was seen in a page. No git, no sub-agent, no page saved in the repository.
