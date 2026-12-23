# FIX-wlsi-bank-clientsec — report (2026-12-23)

137 questions reread (43 `wlsi-6a-`, 44 `wlsi-6b-`, 50 `wlsi-6c-`). 42 files changed: 9 in their text, 1 with a reference added, 32 in a reference title only. One question is rewritten with a new decision (`6a-phones-keep-the-old-address`); no other answer changed. Ids, objectives, types and difficulty are unchanged, every question stays `draft`, no file created or deleted.

Checks: `factory/validate.ts` on `wlsi-6a-`, `wlsi-6b-`, `wlsi-6c-` → 43, 44 and 50 files, 0 problem(s). `content:validate -- --cert wlsi` → 0 problem(s), 0 warning(s).

`CG/` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/ ; `SD/` = https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/ ; `ISE/` = https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/ ; `WA` = https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/221050-understand-wifi-analytics-for-endpoint-c.html ; `CB` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/26-1/configuration-guide/wl-26-1-cg/utilities/info-about-captive-bypassing.html

## Changed files: content

- `wlsi-6a-phones-keep-the-old-address`: rewritten. The old answer said that nothing forces a client to ask for a new address, but the 17.18 guide describes a controller that disassociates the client after a VLAN change, so that it sends a new DHCP request. The question now asks for the design that note 213920 recommends: no VLAN in the final Access-Accept, one VLAN and an ACL per group. Nothing depends on what a phone does after a VLAN change. Sources: `CG/m_wlan_security_9800.html`, `SD/213920-central-web-authentication-cwa-on-cata.html`, `ISE/b_ISE_admin_guest.html`
- `wlsi-6a-guests-reach-ise-administration`: explanation of option c no longer says that the portal would stop working. `SD/213920-central-web-authentication-cwa-on-cata.html`
- `wlsi-6a-coa-lost-on-service-port`: release added to the stem (RADIUS and CoA on the service port need 17.6.1 or later). Same source.
- `wlsi-6b-login-page-in-http-only`: the stem now says that `ip http server` is configured. Without it, the guide asks for `webauth-http-enable` **and** `secure-webauth-disable`, so the old stem had no complete answer. `CG/m_vewlc_sec_webauth_cg.html`
- `wlsi-6b-byod-url-filter-too-long`: "without any wildcard" added, because another limit applies to wildcards (16 for an ACL). `CG/m_dns_based_acls.html`
- `wlsi-6b-byod-second-node-no-coa`: the stem says that each node sends the CoA for the devices that it registers; this was a deduction. `SD/213920-central-web-authentication-cwa-on-cata.html`
- `wlsi-6b-byod-back-to-portal-peap`: the field is called "allowed protocol", with the choices PEAP or EAP-TLS; second reference replaced by the page that contains it. `ISE/b_ISE_admin_compliance.html` (see "Access")
- `wlsi-6c-two-secrets-one-branch`: the stem says that the access points use the keys defined on the controller; note 213921 doesn't write it. `SD/213921-flexconnect-configuration-with-central-a.html`
- `wlsi-6c-dd-requirement-to-architecture`: the two FlexConnect items now name local switching, because note 221941 accepts downloadable ACLs with central switching. `SD/221941-configure-troubleshoot-downloadable-ac.html`
- `wlsi-6c-read-who-sent-the-request`: reference added, which shows the FlexConnect lines of the client details; note 213921 doesn't. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/config-guide/newconfigmodel/b_catalyst-9800-configuration-model/m_validating_configuration.html

## Changed files: full page title only

- `wlsi-6a-accounting-without-client-data`: `SD/215661-in-depth-look-into-client-profiling-on-9.html`, `WA`
- `wlsi-6a-address-without-oui-lookup`: `SD/215661-in-depth-look-into-client-profiling-on-9.html`
- `wlsi-6a-alert-in-the-capture`: `SD/220852-troubleshoot-central-web-authentication.html`
- `wlsi-6a-analytics-arrive-but-not-stored`: `WA`
- `wlsi-6a-before-the-issu-upgrade`: `CG/m_native_profile_ewlc.html`
- `wlsi-6a-custom-rules-never-read`: `CG/m_device_classifier_dynamic_xml_support.html`
- `wlsi-6a-dd-anchored-guest-roles`: `SD/216500-catalyst-9800-central-web-authenticati.html`
- `wlsi-6a-dd-native-policy-objects`: `CG/m_native_profile_ewlc.html`
- `wlsi-6a-first-guest-wlan-three-settings`: `CG/m_vewlc_central_web_authentication.html`
- `wlsi-6a-guests-in-the-management-subnet`: `CG/m_vewlc_central_web_authentication.html`
- `wlsi-6a-laptops-in-the-tablet-vlan`: `CG/m_native_profile_ewlc.html`, `SD/215661-in-depth-look-into-client-profiling-on-9.html`
- `wlsi-6a-macbooks-never-match`: `SD/215661-in-depth-look-into-client-profiling-on-9.html`
- `wlsi-6a-object-group-in-redirect-acl`: `CG/m_vewlc_central_web_authentication.html`
- `wlsi-6a-one-clinic-without-portal`: `CG/m_vewlc_central_web_authentication.html`
- `wlsi-6a-one-controller-no-ise`: `CG/m_native_profile_ewlc.html`, `SD/215661-in-depth-look-into-client-profiling-on-9.html`
- `wlsi-6a-order-replace-device-rules`: `CG/m_device_classifier_dynamic_xml_support.html`
- `wlsi-6a-policy-profile-of-the-anchor`: `SD/216500-catalyst-9800-central-web-authenticati.html`
- `wlsi-6a-portal-name-not-found`: `SD/220852-troubleshoot-central-web-authentication.html`
- `wlsi-6a-protocol-map-without-http`: `SD/215661-in-depth-look-into-client-profiling-on-9.html`
- `wlsi-6a-second-accounting-packet`: `SD/215661-in-depth-look-into-client-profiling-on-9.html`
- `wlsi-6a-second-file-first-rules-lost`: `CG/m_device_classifier_dynamic_xml_support.html`
- `wlsi-6a-students-get-teacher-access`: `CG/m_native_profile_ewlc.html`
- `wlsi-6a-tablet-joined-before-window`: `CG/m_native_profile_ewlc.html`
- `wlsi-6a-three-corrections-native-policy`: `CG/m_native_profile_ewlc.html`
- `wlsi-6a-time-for-the-sponsor`: `CG/m_vewlc_central_web_authentication.html`
- `wlsi-6a-two-acls-that-look-opposite`: `CG/m_vewlc_central_web_authentication.html`
- `wlsi-6a-two-sources-one-vlan`: `CG/m_native_profile_ewlc.html`
- `wlsi-6a-type-visible-policy-ignored`: `CG/m_native_profile_ewlc.html`, `SD/215661-in-depth-look-into-client-profiling-on-9.html`
- `wlsi-6a-wan-down-profiling`: `SD/215661-in-depth-look-into-client-profiling-on-9.html`
- `wlsi-6a-what-a-template-can-carry`: `CG/m_native_profile_ewlc.html`
- `wlsi-6a-which-client-sends-its-model`: `WA`
- `wlsi-6b-byod-iphone-small-window`: `CB`

## Doubts of the reports, settled without a change

- **6a-1, CoA per profiling policy**: the ISE guide has a table with this case (global Port Bounce, policy Reauth → Re-Auth), and another one for wireless endpoints (Port Bounce → Terminate Session, Reauth → Reauthentication). `ISE/b_ISE_admin_asset_visibility.html`
- **6a-3, Endpoint Attribute Filter**: the guide says that the profiler then keeps only allowed attributes and discards the others; note 221050 leaves it unchecked. The symptom itself isn't described (see "Priority").
- **6a-4, 6a-6**: the `client … vrf Mgmt-intf server-key` line is in notes 213920 and 220852. The roles of the two controllers, **Export Anchor** and the accounting are in note 216500.
- **6a-5, order of the device rules**: file name, version, erased profiles, no restart, cache command and new join confirmed. `CG/m_device_classifier_dynamic_xml_support.html`
- **`6a-guests-in-the-management-subnet`**: the guide gives both "native vlan one" and "Management VLAN". The stem gives the addresses that the guests receive, so the answer doesn't depend on it.
- **6b-5**: "enable and then disable the WLAN" is the wording of the guide; the question keeps the order that leaves the WLAN enabled.
- **6b-6, one certificate for all the login pages**: note 217457 lists the trustpoint among the settings of the global map.
- **6b-7, 6b-8, 6b-4**: one portal address, ports 80 and 443, name in the SAN for Chrome: confirmed (217457, 17.18 guide, 213917).
- **6c-1, 6c-2**: broadcasts between VLANs and the 100 ms limit confirmed (`CG/m_wlan_security_9800.html`, `CG/m_multiple_authc_for_a_client.html`).
- **6c-4**: note 220427 says that the default method list applies when the WLAN has none.
- **6c-6**: the commands in the flex profile, DHCP in an allow-list model and the self-assigned address are in note 224722.
- **6c-7**: the QoS chapter gives the limit per flow for a fabric; the stem also gives the rate that is reached.
- **6c-8**: the order (authentication and SGT, registration of the MAC address, DHCP, registration of the IP address) is the one of note 220427.
- VLAN fallback cases (`6c-fallback-with-vlan-on-controller`, `6c-dd-vlan-group-and-fallback`), same VLAN for MAC authentication and 802.1X, `shut` and `unshut` after a new mapping: confirmed on the page.
- Recomputed: /27, /26 and /28 of 10.8.20.0; 3 × 200 + 5 = 605 seconds; 0x0020 = 32; 4 × 10 Mbps; 0 as the only value for 90 logins; three trustpoints for two intermediate authorities.
- **Close pairs compared, kept**: the pairs named in Q-wlsi-6c with `1a-`, `1b-` and `2b-` (different decision or facts); `6b-byod-back-to-portal-peap` and `6b-byod-tls-accepted-portal-again` (the live log or the stem gives the method); `6b-key-stays-on-controller` and `6b-wildcard-already-in-use` (opposite results, reason in the stem); `6a-type-visible-policy-ignored` and `6a-before-the-issu-upgrade` (the second requires local authentication); `6a-coa-lost-on-service-port` and `6b-byod-second-node-no-coa`; `6c-contractor-lands-with-nurses` and `6c-no-network-without-returned-vlan`. `6c-fabric-wired-works-wifi-unknown` and `6c-second-controller-refuses-logins` both add a controller in ISE, in two architectures: the closest pair that stays.

## QZ-wlsi-64

Read. It names no bank question as wrong. The limit on wildcards is used above. Its remark on names answered by a CNAME alias doesn't affect a question.

## Not confirmed / left as is

- `6a-second-ise-node-breaks-guests`: note 213920 gives a bug number (CSCvh03827) and no corrected release.
- `6b-gui-stops-at-the-request` (PKI chapter), `6b-one-account-ninety-scanners` (note 224922), `6c-clinic-with-incomplete-flex-profile` (branch guide), `6c-five-ssids-become-one` and `6c-rules-written-for-aireos` (best practices): sources not opened again; they rest on the readings of Q-wlsi-6b and 6c.
- `6c-policy-set-tied-to-controller`: the address of the access point in `NAS-IP-Address` isn't on a Cisco page read; the exhibit gives it.
- Titles not opened again: 222841, 222721, 220405, 224922, 217043, 213919, PKI Management, Downloadable ACL, the two trustpoint pages, the 2021 web authentication guide, the best practices and branch guides. The bank already gives them in the full form.
- The title of `CB` was put together by the reading tool from the parts shown on the page.

## Priority for the human review

- `wlsi-6a-phones-keep-the-old-address`: new content.
- `wlsi-6a-second-ise-node-breaks-guests`: one sentence with a bug number, without a corrected release; it may no longer be true in 17.18.
- `wlsi-6a-analytics-arrive-but-not-stored`: the mechanism is documented, the symptom isn't, and the guide says that the list of allowed attributes changes with the profiling policies.
- `wlsi-6b-byod-back-to-portal-peap`: the symptom follows from the fields of the profile; no page describes it.

## Chapter to complete / correct

- Chapter 62, section "What ISE needs", sentences "The client already has an IP address, and nothing on the network can force it to ask for another one.": to correct. The advice stays (note 213920), but the 17.18 guide says that the controller disassociates the client after a VLAN change that follows a web login, and the client then sends a new DHCP request (`Vlan Override after L3 Auth`). Say that the result still depends on the device. Sources: `CG/m_wlan_security_9800.html`, `SD/213920-central-web-authentication-cwa-on-cata.html`
- Chapter 61, sentences "The order of priority is OUI, then DHCP, then HTTP. A client that was classified with a richer combination, for example DHCP and HTTP, keeps its result.": QZ-wlsi-61 found no source. It is in the device classifier chapter: keep them, and cite `CG/m_device_classifier_dynamic_xml_support.html`
- Chapter 61, section "What ISE must do with it": to add, when the global type is Reauth or Port Bounce, the guide asks for **No CoA** in the profiling policies of mobile devices that use the BYOD flow. `ISE/b_ISE_admin_asset_visibility.html`
- Chapter 64, "Hidden SSID": to add, Android 10 uses a new random MAC address for each connection profile, so the guide asks to remove the conditions `BYOD_is_Registered` and `MAC_in_SAN` from the rule. `ISE/b_ISE_admin_byod.html`

## Access and rules

- **Rule slip, once**: the fetch of the second part of `CG/m_vewlc_sec_webauth_cg.html` went in the same message as a shell command without effect (`echo`). Every other www.cisco.com fetch was alone in its message. No `curl` on that site.
- WebFetch returns extracts and paraphrases, not full pages: compare a quote with the page before copying it.
- For the ISE 3.5 guide, the Asset Visibility, Guest, BYOD, Compliance and Secure Access chapters were read in the texts that earlier tasks saved in the scratch folder. The section "Native Supplicant Profile Settings" of the Compliance chapter was searched on the live page too; the tool cuts this page before the section.
- No refusal, no instruction addressed to an AI. No git, no sub-agent, no page saved in the repository.
