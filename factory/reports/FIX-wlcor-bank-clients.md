# FIX-wlcor-bank-clients — correction pass, question bank, WLCOR (350-101 v1.0), domain `clients` (2026-12-23)

221 questions reread (5a 44, 5b 53, 5c 36, 5d 44, 5e 44). 88 files changed: 10 in their content or sources, 78 in the titles of references only. No file created or deleted; ids, objectives, types and difficulty unchanged.

Checks: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-5a-` to `wlcor-5e-` → 0 problem(s). `npm run -s content:validate -- --cert wlcor` → 0 problem(s), 0 warning(s).

## Changed files: content

- `wlcor-5a-coa-behind-balancer`: Rewritten: same question and same facts as `wlcor-4f-ise-coa-behind-load-balancer` (domain operation). It now tests the port by type of server: UDP 1700 for ISE, UDP 3799 for PacketFence. https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/Change_of_Authorization_with_RADIUS_(CoA)_on_MR_Access_Points
- `wlcor-5b-ipsk-tablet-gets-no-group-key`: The stem now gives the rule: ISE accepts a device that isn't registered and returns no key, so the general key applies. The note says both that these devices use the general key and that this key is a placeholder that nobody can use. https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/216130-configure-catalyst-9800-wlc-ipsk-with-ci.html
- `wlcor-5b-lwa-page-name-warning`: Explanation of option a: 'more certificate warnings' isn't on a page read. Replaced by the documented processor load. https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/224922-configure-local-web-with-local.html
- `wlcor-5c-laptop-in-another-country`: Rewritten: the Red Hat page is no longer accepted by `lib/vendors.ts` (OpenShift path only), and no accepted page describes `/etc/sysconfig/regdomain`. It now tests the `band` and `channel` properties of a profile used in three offices. https://networkmanager.dev/docs/api/latest/nm-settings-nmcli.html
- `wlcor-5c-linux-psk-to-peap`: Red Hat reference replaced. The NetworkManager reference doesn't list MS-CHAP v2 inside PEAP, so the question uses EAP-TTLS with PAP, which it lists. The id is unchanged. https://networkmanager.dev/docs/api/latest/nm-settings-nmcli.html
- `wlcor-5c-linux-tls-missing-property`: Red Hat reference removed. The NetworkManager reference is enough. https://networkmanager.dev/docs/api/latest/nm-settings-nmcli.html
- `wlcor-5d-cached-key-expired`: The page gives 60 minutes for PMKSA caching, not for OKC: the phone now returns to the same access point with PMKSA caching. Same times, same answer (10:10). https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Roaming_Technologies
- `wlcor-5d-fewer-channels-scanned`: Rewritten: same decision as `wlcor-2a-ieee-dd-amendment-need` and `wlcor-5d-help-to-choose`. It now asks which device gives the 802.11k list. https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/802.11k_and_802.11r_Overview
- `wlcor-5d-mixed-clients-settings`: Rewritten: same decision (FT and non-FT key types together) as `wlcor-5d-scanners-lost-after-ft`. It now tests the other recommendations: 802.11k and 802.11v enabled, FT over the DS disabled. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5d-read-mobility-history`: Explanation of option a: no page read gives '802.11r' as a value of the roam type. It now uses only the role and the meaning of `802.11i Fast`. https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/cat9800-ser-primer-enterprise-wlan-guide.html

## Changed files: title of a reference only

The titles of the 17.18 chapters were compared with the table of contents of the guide (https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg.html), which gives the 27 chapter names used here. The table of contents doesn't list `m_vewlc_802_11w.html` under this file name: its title was read on the page itself, with the complete form "… 17.18.x - 802.11w [Cisco Catalyst 9800 Series Wireless Controllers] - Cisco". This form was applied to all the chapters. "- Cisco" and "- Cisco Meraki Documentation" were added where they were missing, and "Access Control" is now "Wireless Access Control". The two endings were read on some of the pages and applied to the others by analogy.

- `wlcor-5a-backend-down-no-failover`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_aaa_dead_server_detection.html
- `wlcor-5a-cache-while-radius-unreachable`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_wireless-aaa-authentication-survivability-cache.html
- `wlcor-5a-conditions-for-proxy`: https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/RADIUS_Proxy_for_WPA2-Enterprise_SSIDs
- `wlcor-5a-dd-server-group-tools`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_radius_server_load_balancing.html
- `wlcor-5a-dead-criteria-first-line`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_aaa_dead_server_detection.html
- `wlcor-5a-deadtime-after-repair`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_aaa_dead_server_detection.html
- `wlcor-5a-directory-team-information`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_secure_ldap.html
- `wlcor-5a-fewer-accounting-messages`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_interim-accounting.html
- `wlcor-5a-one-access-point-fails-test`: https://documentation.meraki.com/Wireless/Design_and_Configure/Deployment_Guides/MAC-Based_Access_Control_Using_Microsoft_NPS_-_MR_Access_Points/Configuring_RADIUS_Authentication_with_WPA2-Enterprise , https://documentation.meraki.com/Wireless/Troubleshooting_and_Support/Troubleshooting/MR_RADIUS_Troubleshooting
- `wlcor-5a-order-dead-server-cycle`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_aaa_dead_server_detection.html
- `wlcor-5a-proxy-source-refused`: https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/RADIUS_Proxy_for_WPA2-Enterprise_SSIDs
- `wlcor-5a-radsec-certificate-exchange`: https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/MR_RadSec
- `wlcor-5a-readable-bind-password`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_secure_ldap.html
- `wlcor-5a-realm-without-match`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_radius_realm.html
- `wlcor-5a-repeaters-on-radius-server`: https://documentation.meraki.com/Wireless/Design_and_Configure/Deployment_Guides/MAC-Based_Access_Control_Using_Microsoft_NPS_-_MR_Access_Points/Configuring_RADIUS_Authentication_with_WPA2-Enterprise
- `wlcor-5a-second-server-idle`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_radius_server_load_balancing.html
- `wlcor-5a-shared-group-with-portal`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_radius_server_load_balancing.html
- `wlcor-5a-site-name-not-received`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_nas-id.html
- `wlcor-5a-test-fails-clients-connect`: https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/Encryption_and_Authentication/RADIUS:_WPA2-Enterprise_With_EAP-TLS , https://documentation.meraki.com/Wireless/Troubleshooting_and_Support/Troubleshooting/MR_RADIUS_Troubleshooting
- `wlcor-5a-timeout-new-tablets`: https://documentation.meraki.com/Wireless/Troubleshooting_and_Support/Troubleshooting/TS-flow-radius
- `wlcor-5a-two-entries-for-one-user`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_secure_ldap.html
- `wlcor-5a-two-servers-disagree`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_authc_and_authz_between_multiple_radius_servers.html
- `wlcor-5a-unknown-user-in-server-log`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Troubleshooting_and_Support/Troubleshooting/Alert_-_Recent_802.1X_Failure
- `wlcor-5c-linux-pmf-disabled`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_802_11w.html
- `wlcor-5c-tablet-denied-laa`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_knob_disable_random_mac_clients.html
- `wlcor-5d-accepted-profile-differences`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5d-assistant-site-tag-claim`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5d-beacon-reveals-ft-mode`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5d-branch-fast-roaming-needs`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5d-central-exit-for-ssid`: https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Access_Control
- `wlcor-5d-dashboard-keep-iphone-roaming`: https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Access_Control
- `wlcor-5d-dashboard-no-80211r`: https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Access_Control
- `wlcor-5d-dd-symptom-to-cause`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5d-fast-roam-between-controllers`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213913-building-mobility-tunnels-on-catalyst-98.html
- `wlcor-5d-flex-one-corridor-slow`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5d-flex-two-controllers`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5d-help-to-choose`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/221671-understand-802-11r-11k-11v-fast-roams-on.html , https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5d-management-subnets-differ`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5d-mobility-peers-mismatch`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213913-building-mobility-tunnels-on-catalyst-98.html
- `wlcor-5d-protect-anchored-traffic`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5d-reassociation-status-17`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5d-scanners-lost-after-ft`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5d-single-band-useless-neighbors`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5d-thirty-controllers`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5d-transition-request-ignored`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/221671-understand-802-11r-11k-11v-fast-roams-on.html
- `wlcor-5d-tunnel-lost-after-switchover`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213913-building-mobility-tunnels-on-catalyst-98.html , https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5d-tunnel-state-blocked-port`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/221707-configure-9800-wireless-lan-controller-m.html , https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213913-building-mobility-tunnels-on-catalyst-98.html
- `wlcor-5d-vlan-persistent-result`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5d-where-the-gap-comes-from`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/221671-understand-802-11r-11k-11v-fast-roams-on.html
- `wlcor-5d-who-keeps-far-ap`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5e-anchor-client-associating`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/216500-catalyst-9800-central-web-authenticati.html , https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/226071-understand-traffic-flow-in-foreign.html
- `wlcor-5e-anchor-compare-profiles`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/226071-understand-traffic-flow-in-foreign.html , https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/216500-catalyst-9800-central-web-authenticati.html
- `wlcor-5e-anchor-dmz-firewall`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/226071-understand-traffic-flow-in-foreign.html , https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/216500-catalyst-9800-central-web-authenticati.html
- `wlcor-5e-anchor-fails`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_pol_guest_foreign_vewlc.html
- `wlcor-5e-anchor-ise-network-device`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/216500-catalyst-9800-central-web-authenticati.html , https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/226071-understand-traffic-flow-in-foreign.html
- `wlcor-5e-anchor-own-access-points`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213912-configure-mobility-anchor-on-catalyst-98.html , https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5e-anchor-redirect-acl-content`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/216500-catalyst-9800-central-web-authenticati.html , https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_central_web_authentication.html
- `wlcor-5e-anchor-run-on-foreign`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/226071-understand-traffic-flow-in-foreign.html , https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222243-configure-verify-and-troubleshoot-wired.html
- `wlcor-5e-anchor-share-load`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/226071-understand-traffic-flow-in-foreign.html
- `wlcor-5e-anchor-side-command`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_pol_guest_foreign_vewlc.html , https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213912-configure-mobility-anchor-on-catalyst-98.html
- `wlcor-5e-anchor-some-sites-fail`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/226071-understand-traffic-flow-in-foreign.html
- `wlcor-5e-anchor-which-vlan`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213912-configure-mobility-anchor-on-catalyst-98.html , https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/226071-understand-traffic-flow-in-foreign.html
- `wlcor-5e-coa-from-second-node`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_central_web_authentication.html , https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/220852-troubleshoot-central-web-authentication.html
- `wlcor-5e-cwa-first-accept-content`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_central_web_authentication.html , https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/216500-catalyst-9800-central-web-authenticati.html
- `wlcor-5e-dd-anchor-roles`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/226071-understand-traffic-flow-in-foreign.html , https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/216500-catalyst-9800-central-web-authenticati.html
- `wlcor-5e-dd-web-methods`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_central_web_authentication.html
- `wlcor-5e-foreign-black-hole-vlan`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlcor-5e-inverted-acl-on-ap`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_central_web_authentication.html , https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213920-central-web-authentication-cwa-on-cata.html
- `wlcor-5e-lobby-allowed-tasks`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_lobby_admin.html
- `wlcor-5e-nac-missing-in-profile`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_central_web_authentication.html , https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/220852-troubleshoot-central-web-authentication.html
- `wlcor-5e-order-cwa-flow`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_central_web_authentication.html , https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/220852-troubleshoot-central-web-authentication.html
- `wlcor-5e-passphrase-then-portal`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_pol_guest_foreign_vewlc.html , https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_central_web_authentication.html
- `wlcor-5e-portal-certificate-warning`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213920-central-web-authentication-cwa-on-cata.html , https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/220852-troubleshoot-central-web-authentication.html
- `wlcor-5e-portal-on-open-ssid`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_central_web_authentication.html
- `wlcor-5e-portal-returns-second-accept`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/220852-troubleshoot-central-web-authentication.html , https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_central_web_authentication.html
- `wlcor-5e-reception-account-type`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_lobby_admin.html , https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_guest_user_accounts.html
- `wlcor-5e-redirect-acl-which-packet`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_central_web_authentication.html , https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213920-central-web-authentication-cwa-on-cata.html
- `wlcor-5e-syn-without-answer`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/220852-troubleshoot-central-web-authentication.html , https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213920-central-web-authentication-cwa-on-cata.html

## Doubts of the Q- reports that are now settled, without a change

- 5a-4, FlexConnect local authentication: note 213921 says "Radius CoA is not supported in Flex connect local auth deployment" and asks to add the access point as a network device on the server. The note was written with 17.3.4. `wlcor-5a-flex-local-authentication` is right according to it.
- 5a-5, survivability cache: unit in hours, default of 24, expired entry refused until the server answers again (17.18 page). `wlcor-5a-cache-while-radius-unreachable` is right.
- 5b-6, titles: confirmed for the MAC filtering, WPA3, Multi-PSK and web authentication chapters, by the table of contents.
- 5c-1, PMF required: the 17.18 page says "Require clients to negotiate 802.11w PMF protection on a WLAN". The Meraki page on 802.11w says that Required prevents clients without 802.11w from associating. `wlcor-5c-linux-pmf-disabled`, `wlcor-5b-transition-pmf-setting` and `wlcor-5b-dd-show-lines` are right.
- 5d, `vlan-persistent-result`: the 17.18 text says that the client keeps its address and that all the new attributes except the VLAN apply. In the sample output, the resultant policies also show VLAN 42; only one summary line shows 43. The answer stays.
- 5d, `order-ft-over-ds`, `beacon-reveals-ft-mode`, `dd-key-hierarchy`, `read-mobility-history`: confirmed by the roaming primer.
- 5e-1, change of authorization with an anchor: note 226071 says that the foreign controller receives it. No question depends on it.
- 5e-2, 5e-4, 5e-6 (priorities of the anchors, state `Associating`, size of TCP segments): confirmed by notes 226071 and 216500.
- `wlcor-5a-site-name-not-received`: keyword `ap-site-tag` and default value `sys-name` confirmed (`m_nas-id.html`).
- `wlcor-5b-lwa-local-login-refused`: the message "Authentication Failed" and the missing network authorization list are in note 221912.

## Close pairs compared and kept

- `coa-from-second-node` (5e) and `coa-behind-balancer` (5a): no longer close after the rewrite.
- `fragments-dropped-by-firewall` and `requests-from-wrong-address`: same command, two different problems.
- `deadtime-after-repair` and `order-dead-server-cycle`: server repaired, or server still off. Each stem says which.
- `flex-one-corridor-slow`, `branch-fast-roaming-needs` and `assistant-site-tag-claim`: the last one has the opposite result, because its stem says local mode.
- `lwa-after-http-server-off` (5b) and `syn-without-answer` (5e): choice of a command, or diagnosis from a capture.
- `ldap-lists-for-dot1x` (5a) and `dd-method-list-types` (5b): commands for one design, or role of each type.
- `repeaters-on-radius-server` (5a) and `wlcor-3b-radius-clients-to-declare`: mesh repeaters, or Campus Gateway.
- `order-sae-connection` (5b) and `wlcor-2b-frames-order-sae-connection` (domain standards): same order of the exchange, but the second one asks for the frames sent by the laptop only. Close; both kept.

## Not confirmed / left as is

- `wlcor-5b-sae-authentication-fails-at-confirm`: no Cisco page read says that a wrong passphrase gives an invalid SAE confirm. The rule is in RFC 7664, and the exhibit shows the invalid confirm.
- `wlcor-5e-coa-from-second-node`: no page read says that the controller ignores a change of authorization from an address that isn't configured. The stem gives the rule.
- `wlcor-5c-android-domain-mismatch`, `wlcor-5c-android-private-ca`: the validation of the server rests on the Meraki page (Android 11 QPR1 and later), not on a Google page.
- `wlcor-5c-server-name-expression`: Microsoft gives the rule of the `*`; the matching of each value follows from it.
- `wlcor-5c-linux-ca-without-name`: the exhibit has PEAP with `phase2-auth: mschapv2`. The NetworkManager reference doesn't list this pair, but refers to the wpa_supplicant documentation. The answer doesn't depend on it.
- Wrong RADIUS shared secret (5a-1): RFC 3579 and the Meraki page disagree. No question depends on it.
- The questions whose facts were neither doubted in a report nor contradicted by a page read here were reread for consistency, not checked again line by line on their pages.

## Priority for the human review

- `wlcor-5a-flex-local-authentication`: the note was written with 17.3.4, and no 17.18 page was found that confirms or changes the limit on change of authorization.
- `wlcor-5b-sae-authentication-fails-at-confirm`: supported by the RFC only.

## Chapter to complete / correct

- `53-local-eap-web-authentication`, "It loads the processor and causes certificate warnings.": the processor load is confirmed by note 224922, but the certificate warnings weren't found in the parts read of the 17.18 chapter (first 100,000 of 148,042 characters), in notes 221912 and 224922 or in the web authentication guide. Remove these words. https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/224922-configure-local-web-with-local.html
- `54-client-operating-systems`, sentence on the country code of Red Hat Enterprise Linux: `docs.redhat.com` is accepted only under `/en/documentation/openshift_container_platform/`. Either add the path `/en/documentation/red_hat_enterprise_linux/` to `lib/vendors.ts`, or leave the sentence without a link. No question of this domain tests it any more.
- `45` and `52`, WPA2 and WPA3 together with 6 GHz: the WPA3 deployment guide says "Starting from 17.12.1, we are supporting transition mode with pure WPA3 for 6 GHz band" and that only the WPA3 settings are pushed on the 6 GHz band. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wpa3-dg.html

## Access

- **Rule slip, twice.** Two WebFetches of `www.cisco.com` went out in the same message as a local Bash command: note 220852 (with a `grep` in the repository) and note 216130 (with an `ls` of the scratch folder). The 20 other WebFetches of that site were alone in their message, and there was no `curl` on it.
- One guessed address of `www.cisco.com` (17.18 FlexConnect chapter) answered 404. No refusal. No page gave an instruction to an AI.
- No git, no sub-agent, no page saved in the repository.
