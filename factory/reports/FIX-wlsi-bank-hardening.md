# FIX-wlsi-bank-hardening — correction pass, WLSI question bank, domain `hardening`

Date: 2026-12-23. 68 questions reread (27 `wlsi-8a-`, 41 `wlsi-8b-`). 51 files changed: 12 in their content (9 of them also in a title), 39 in a reference title only. One matching pair replaced (`dd-refusal-to-filter`); no other answer changed. Ids, objectives, types, difficulty and `status: draft` unchanged; no file created or deleted.

Checks: `factory/validate.ts` → 27 and 41 files, 0 problem(s). `content:validate -- --cert wlsi` → 681 question files, 0 problem(s), 0 warning(s); quizzes 0 problem(s).

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/`; `W/` = `SD/wireless/catalyst-9800-series-wireless-controllers/`; `BP` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`

## Changed files: content

- `wlsi-8a-accounting-list-without-records`: wrong option d, reason corrected: the methods of an accounting list are server groups, `local` isn't one. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sec/b_1712_sec_9300_cg/configuring_accounting.html
- `wlsi-8a-dd-check-the-login`: the explanation no longer gives a 24-hour limit for the ISE live logs (doubt 12 of C-wlsi-8). W/214490-configure-radius-and-tacacs-for-gui-and.html
- `wlsi-8a-ssh-refused-many-browsers`: "to 50" instead of "to about 50", the value of the guide. BP
- `wlsi-8b-access-points-still-accept-ssh`: the stem now says that the entries are read in the order of their numbers, which the page doesn't restate. CG/m-acl-and-traffic-filtering-on-ap.html
- `wlsi-8b-before-moving-to-local-switching`: the exhibit is now the new trunk configuration prepared for the move. Before, the present ports were already trunks without multi-host, which Cisco doesn't support. CG/m_data_dtls.html
- `wlsi-8b-certificates-expired-in-closed-wing`: the explanation no longer describes an undocumented new provisioning after the recovery. CG/m_data_dtls.html
- `wlsi-8b-dd-refusal-to-filter`: the `vrf-also` pair repeated `service-port-refuses-ssh`. It is replaced by an access class that lacks the subnet of the user ("connection refused" at once). SD/ip/telnet/200718-Configure-Telnet-SSH-Access-to-Device-wi.html
- `wlsi-8b-fast-refused-after-restart`: the exhibit gives the ISE setting ("Authenticated in-band only") instead of "Never opened", because no page read states the default. W/217848-configure-802-1x-supplicant-for-access-p.html
- `wlsi-8b-ise-object-for-mac-as-user`: the page says that the user method "is not advised"; it doesn't say that the other one is advised. W/213916-catalyst-9800-wireless-controllers-ap-au.html
- `wlsi-8b-portal-login-without-effect`: the stem says that the change of authorization uses its default port. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/release-notes/rn-17-18-9800.html
- `wlsi-8b-ports-that-need-multi-host`: the stem gives the port type (trunk in installation 4, access elsewhere), because a trunk alone also requires multi-host. CG/m_data_dtls.html
- `wlsi-8b-service-port-refuses-ssh`: the explanation no longer uses the counter as a proof (the sessions that work increase it too). The IOS XE 17.x page on VRF-aware access classes replaces the best practices guide as a reference. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/application-services/b-application-services/m-bba-vrf-aware-access-class-line.html

## Changed files: reference title only

- Ending "- Cisco" or "[Cisco Catalyst 9800 Series Wireless Controllers] - Cisco" added, as on the pages.
- `wlsi-8a-account-on-second-server-only`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/sec_usr_tacacs/configuration/xe-17/sec-usr-tacacs-xe-17-book/sec-cfg-tacacs.html, https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-authentifcn-0.html
- `wlsi-8a-console-commands-not-checked`, `wlsi-8a-rescue-account-commands-refused`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-authorizatn-0.html
- `wlsi-8a-dd-login-list-behavior`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/215552-9800-wlc-lobby-ambassador-with-radius-an.html, https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-authentifcn-0.html
- `wlsi-8a-server-decides-each-command`: https://www.cisco.com/c/en/us/support/docs/security-vpn/remote-authentication-dial-user-service-radius/13838-10.html, https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-authorizatn-0.html
- `wlsi-8a-some-ssh-sessions-refused`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-authentifcn-0.html, https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlsi-8a-two-logins-that-succeed`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/214490-configure-radius-and-tacacs-for-gui-and.html, https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-authentifcn-0.html
- `wlsi-8b-access-points-lost-after-the-push`, `wlsi-8b-proof-that-the-list-arrived`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m-acl-and-traffic-filtering-on-ap.html
- `wlsi-8b-coming-from-an-aireos-controller`, `wlsi-8b-connection-that-supports-dot1x`, `wlsi-8b-two-addresses-for-one-ap`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_data_dtls.html
- `wlsi-8b-dd-command-for-each-service`: https://sec.cloudapps.cisco.com/security/center/resources/IOS_XE_hardening, https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m-acl-and-traffic-filtering-on-ap.html
- `wlsi-8b-dd-where-to-enter-commands`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_data_dtls.html, https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/217848-configure-802-1x-supplicant-for-access-p.html
- `wlsi-8b-deny-in-a-policing-class`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-plcshp-ctrl-pln-plc-0.html
- `wlsi-8b-door-left-open`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1717/b_1717_programmability_cg/netconf-and-restconf-service-level-acls.html, https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/ios-xe-17/221107-filter-traffic-destined-to-cisco-ios-xe.html
- `wlsi-8b-dropped-arp-packets`, `wlsi-8b-one-client-kept-away`, `wlsi-8b-probes-dropped-at-level-three`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/221965-troubleshoot-wireless-lan-controller-cpu.html
- `wlsi-8b-joined-but-no-wlan`, `wlsi-8b-pilot-for-one-access-point`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_locally_significant_certificates.html
- `wlsi-8b-laptop-in-place-of-the-ap`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html, https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_data_dtls.html
- `wlsi-8b-list-on-controller-isnt-enough`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/217848-configure-802-1x-supplicant-for-access-p.html, https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213916-catalyst-9800-wireless-controllers-ap-au.html
- `wlsi-8b-login-page-on-the-client-vlan`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlsi-8b-lsc-installed-but-port-refused`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_data_dtls.html, https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9100-access-points/221127-configure-locally-significant-certificat.html
- `wlsi-8b-method-without-certificates`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/217848-configure-802-1x-supplicant-for-access-p.html, https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9100-access-points/221127-configure-locally-significant-certificat.html
- `wlsi-8b-never-joined-closed-port`, `wlsi-8b-unknown-device-in-ise`, `wlsi-8b-who-checks-the-laptop`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/217848-configure-802-1x-supplicant-for-access-p.html
- `wlsi-8b-order-certificates-then-ports`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_locally_significant_certificates.html, https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9100-access-points/221127-configure-locally-significant-certificat.html
- `wlsi-8b-peap-with-factory-certificate`, `wlsi-8b-what-certificate-login-needs`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9100-access-points/221127-configure-locally-significant-certificat.html, https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_data_dtls.html
- `wlsi-8b-ports-for-the-access-points`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/release-notes/rn-17-18-9800.html, https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_eff_image_upgrade_ewlc.html
- `wlsi-8b-punt-list-as-a-shield`, `wlsi-8b-where-the-list-sees-everything`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_dns_based_acls.html
- `wlsi-8b-same-page-over-ipv6`: https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/ios-xe-17/221107-filter-traffic-destined-to-cisco-ios-xe.html
- `wlsi-8b-step-that-closes-the-ports`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_data_dtls.html, https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_locally_significant_certificates.html
- `wlsi-8b-subnets-for-the-web-list`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_eff_image_upgrade_ewlc.html, https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/ios-xe-17/221107-filter-traffic-destined-to-cisco-ios-xe.html
- `wlsi-8b-trustpoint-when-lsc-is-for-ports`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9100-access-points/221127-configure-locally-significant-certificat.html, https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_locally_significant_certificates.html

The title "Compare TACACS + and RADIUS - Cisco" (`wlsi-8a-server-decides-each-command`) has a space before `+`, unlike the heading of the page.

## Doubts of the reports, settled without a change

- `web-interface-keeps-old-behavior`: the restart of the two services is recommended word for word. The symptom is in the stem.
- `one-time-password-asked-twice`: the guide names both signs (repeated authentication, move to the backup server while the first one is reachable) and one-time passwords. No value is asked.
- `message-authenticator-for-logins`: the guide asks to check the support "for non-EAP frames" first.
- `account-on-second-server-only`, `two-logins-that-succeed`: servers tried in order, the second one a fail-over backup, next method only without a response. Confirmed in the TACACS+ and authorization chapters.
- `test-aaa-error-result`: PASS, FAIL and ERROR have these meanings in note 200467; the blocked port 49 is one of its causes.
- `deny-in-a-policing-class`: the 17.x page has the same pattern (`deny` for trusted hosts, "without constraint"), and says that `class-default` traffic passes as is.
- `dropped-arp-packets`, `probes-dropped-at-level-three`, `one-client-kept-away`: rates 437 and 1000, levels 80, 85 and 89, no setting, ARP flood and 60 seconds: confirmed in note 221965.
- `joined-but-no-wlan`: `clear-flag` keeps the LSC and reloads the access point; `clear-certificate` removes the LSC. Confirmed.
- `step-that-closes-the-ports`, `two-addresses-for-one-ap`, `lsc-installed-but-port-refused`, `connection-that-supports-dot1x`, `punt-list-as-a-shield`, `where-the-list-sees-everything`, `ports-for-the-access-points`, `subnets-for-the-web-list`, `door-left-open`: confirmed on the pages.
- Subnets and wildcard masks of the ACL exhibits recomputed: no error.
- Close pairs compared, different decisions, kept: `accounting-list-without-records` and `some-ssh-sessions-refused`; `help-desk-commands-not-recorded` and `who-connected-who-typed`; `method-without-certificates` and `peap-with-factory-certificate`; `what-certificate-login-needs`, `lsc-installed-but-port-refused` and `trustpoint-when-lsc-is-for-ports`; `certificates-expired-in-closed-wing` and `coming-from-an-aireos-controller`.

## Not confirmed / left as is

- `vrf-also` on the Catalyst 9800: note 200718 is written for Cisco IOS routers. The IOS XE 17.x page names the keyword without describing it. No 9800 page found.
- `rescue-account-commands-refused`: the symptom is in the stem; the rule (one method, no response, no fallback) is documented.
- `portal-login-without-effect`: scenario built on the port matrix ("Receive CoA packets", UDP 1700).
- `what-certificate-login-needs`: note 221127 enters a `dot1x username` with EAP-TLS without saying why. The question doesn't mention it.
- Title of the Catalyst 9300 17.15 page on 802.1X: the extract gave only the chapter part; the guide name was kept.
- Not reread here: note 215552, note 224925, the authentication chapter, characters 300,000 to the end of the best practices guide.

## Priority for the human review

- `wlsi-8b-service-port-refuses-ssh`: the deciding rule comes from a router note, not from a 9800 page.
- `wlsi-8b-dd-refusal-to-filter`: new pair. The immediate "connection refused" is shown in note 200718 for an access class that refuses a VRF, not a subnet.
- `wlsi-8b-fast-refused-after-restart`: new line in the exhibit; the option names of ISE were seen in search results only.
- `wlsi-8b-portal-login-without-effect`: scenario, see above.

## Chapter to complete / correct

- Chapter `82-ap-authentication-dot1x`, section `lsc`, "the access points delete it" (LSC provisioning disabled globally): to add, the access points also reboot and join without the LSC. CG/m_locally_significant_certificates.html
- Chapter `83-control-plane-protection`, section `vty`, "Use a numbered ACL: this is the form that Cisco documents for IPv4 on VTY lines.": out of date. The IOS XE 17.x page says that the list "can be a numbered access list or a named access list". The key point "VTY: numbered ACL" changes too. The same page gives the form `access-class <list> in vrfname <vrf>`. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/application-services/b-application-services/m-bba-vrf-aware-access-class-line.html

## Access and rules

- Two www.cisco.com fetches were not alone in their message: note 200718 (with the hardening guide on `sec.cloudapps.cisco.com`) and the first read of the LSC chapter (with a web search). The others were alone. No `curl` on that site, no refusal, no instruction addressed to an AI in the extracts. WebFetch returns extracts, not full pages.
- `QZ-wlsi-83-control-plane-protection.md` was read at the end: it questions no bank question.
- No git, no sub-agent, no page saved.
