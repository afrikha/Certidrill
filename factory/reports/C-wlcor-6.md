# C-wlcor-6 — course chapters 48, 51, 52 and 53 (2026-12-23)

## Files

| Chapter | Objectives | Words (`wc -w`) |
|---|---|---|
| `48-policies-catalyst-center-spaces.en.md` | 4.5.3, 4.5.5 | 2146 |
| `51-external-authentication.en.md` | 5.1.1 | 2034 |
| `52-psk-sae-owe.en.md` | 5.2.1 | 2007 |
| `53-local-eap-web-authentication.en.md` | 5.2.1 | 2040 |

Check: `npx tsx factory/check-cert.ts wlcor 48-… 51-… 52-… 53-…` → referential OK, 0 problem for the four chapters.

## Sources

`www.cisco.com` pages were read with WebFetch, which returns summaries and extracts: the wording of the chapters is mine, and a quote must be checked on the page. `CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `CC/` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-1-x/user_guide/b_cisco_catalyst_center_user_guide_3_1_x/`; `MW/` = `https://documentation.meraki.com/Wireless/`.

| Chapter | Pages |
|---|---|
| 48 | `CC/m_configure-network-settings.html`, `CC/m_configure-ip-based-access-control-policies.html`, `CC/m_configure-group-based-access-control-policies-and-analytics.html`, `CC/m_provision-wireless-devices.html` (first 200,000 characters); Spaces: `https://www.cisco.com/c/en/us/td/docs/wireless/spaces/captive-portal/b_cisco-spaces-captive-portal-app-guide/m-captive-portal-rule.html`, `https://www.cisco.com/c/en/us/td/docs/wireless/spaces/config-guide/ciscospaces-configuration-guide/m_proximity-engine.html`, `…/m_tags.html`, `https://www.cisco.com/c/en/us/support/docs/wireless/dna-spaces/215423-dna-spaces-captive-portal-with-9800-cont.html`; `MW/Operate_and_Maintain/How_Tos/Features_and_Integrations/Seamless_Meraki_Integration_with_Cisco_Spaces` |
| 51 | `SD/213919-configure-802-1x-authentication-on-catal.html`, `SD/222721-configure-eap-tls-on-9800-wlc-with-ise-i.html`, `SD/216744-configuring-catalyst-9800-wlc-with-ldap.html`, `SD/222537-configure-radius-dtls-on-ise-and-9800-wl.html`, `CG/m_secure_ldap.html`, `CG/m_wlan_security_9800.html`, `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html` (characters 0 to 296,000); RFC 3579, 5216, 5281, 9930; Meraki: RADIUS with WPA2-Enterprise, EAP-TLS, RADIUS proxy, RadSec, cloud-hosted authentication, access control |
| 52 | `CG/m_wpa3.html`, `CG/m_vewlc_802_11w.html`, `CG/m_multi-preshared_key_or_multi-psk.html`, `CG/m_pvt_psk_ewlc.html`, `CG/m_wlan_security_9800.html`, `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wpa3-dg.html`, `SD/220712-configure-and-verify-wi-fi-6e-wlan-layer.html`; RFC 8110, 7664; Meraki: WPA3 guide, 802.11w, IPSK with and without RADIUS, access control |
| 53 | `CG/local-extensible-auth-protocol.html`, `CG/m_mab_auth_bypass.html`, `CG/m_vewlc_sec_webauth_cg.html`, `SD/215026-local-eap-authentication-on-catalyst-980.html`, `SD/224922-configure-local-web-with-local.html`, `SD/213922-configure-mac-authentication-ssid-on-cis.html`, `SD/222209-configure-verify-and-troubleshoot-web-au.html`; Meraki: Local Authentication, MAC-based access control |

Standard knowledge, without a page opened for it: a WPA2 PMK is derived from the passphrase and the SSID, a recorded WPA2 handshake can be attacked offline, a wrong PSK shows in the 4-way handshake, the server sends the EAP key to the authenticator, PEAP needs a certificate on the server only. All cases and names are invented.

## Doubts

No question should depend on these points.

1. **PMF line in the WPA3 examples (52).** The 17.18 procedures for SAE and OWE don't show `security pmf mandatory`, although the same page says that PMF is mandatory with WPA3; its SAE iPSK procedure shows the line. The chapters write it for WPA3-Enterprise (51), SAE and OWE. No question on whether it is applied by itself.
2. **Frames protected by PMF.** The 802.11w chapter first speaks of spoofed authentication and association frames, then lists disassociation, deauthentication and robust action frames; the Meraki access control page also cites beacons and probes. The chapter teaches the second list only (also given by Meraki's 802.11w page).
3. **PMF in transition mode on the 9800.** "Optional, but you can't disable it" (17.18 guide). Taught as optional.
4. **PMF and Wi-Fi 7**: see the pipeline notes. The chapter doesn't say whether it is required.
5. **Transition mode in 6 GHz.** The Wi-Fi 6E note (17.9.3) says no mixed mode in 6 GHz; the WPA3 deployment guide says that from 17.12.1 the 6 GHz radio uses WPA3 only. The chapter follows the second. Meraki describes WPA2 in 2.4 and 5 GHz and WPA3 in 6 GHz, but also says that access points broadcast both: don't ask which key management a WPA3 client uses in 5 GHz on the dashboard.
6. **OWE transition.** The deployment guide says that the two WLANs have the same SSID; the chapter uses two names and says only that the OWE one is hidden. No question on the SSID names. Cisco up to 17.18 doesn't enforce the ban in 6 GHz: the chapter says that the WPA3 specification doesn't allow it.
7. **WPA3-Enterprise and FlexConnect.** The WLAN security chapter says that `dot1x-sha256` is supported only in local mode; other pages don't say so. Not in the chapters. Support of 192-bit security by access point model or FlexConnect: not in the chapters.
8. **LDAP with PEAP-MSCHAPv2.** The guide says that it doesn't work with "certain" databases that support only clear-text passwords; the tech note says that it generally fails, and that Active Directory must return `userPassword` in clear text. A stem must say what the directory returns, or use a RADIUS server as the answer.
9. **Attribute map and sAMAccountName with LDAP**: a bug (CSCvv11813) and a 17.6.1 note. Not in the chapter.
10. **RADIUS timers.** The 802.1X note uses `timeout 300` in its example; best practices say 5 seconds at least. No default value is taught.
11. **Session timeouts differ**: 1,800 s (default of local web authentication on the controller, and of the SSID in Catalyst Center), 28,800 s (recommended by best practices and Meraki default). A question must name the platform.
12. **Web authentication limits.** 200 HTTP connections per client (guide) and 300 connections on the controller (best practices) are two different values. Not taught.
13. **Meraki Local Auth.** The page names QuoVadis in its requirements and IdenTrust elsewhere (the older CA was replaced in 2021): the chapter says "a public CA". The cache of Local Auth Fallback is "1 hour to 7 days" in one place and "fixed, 7 days" in another. The page also says both that VLAN attributes are cached and that group attributes aren't. Nothing of this is taught.
14. **Catalyst Center release.** The settings come from the 3.1.x guide; 3.3.x is current. Default values are those of 3.1.x. The page says that Cisco ISE isn't required to add IP network groups; the "Needs ISE: No" cell of chapter 48 rests on this.
15. **Primary managed location.** The guide says "One site is managed by only one wireless controller", but it also has secondary managed locations: the chapter says one **primary** controller. No question on it.
16. **Spaces.** Priority between several captive portal rules isn't documented on the page read. The controller note was tested on 16.12 and still uses the name `splash.dnaspaces.io`. The page lists CMX tethering as a third connection method: not taught.

## Suggested references for `course.yaml`

The first two pages of each row of the table "Sources".

## Notes

- **Rule slip, once.** The second WebFetch of `CG/m_wpa3.html` went out in the same message as a WebSearch. Every other `www.cisco.com` page was fetched alone, and there was no `curl` on that site.
- No page refused access, and none that I read addressed an instruction to an AI.
- No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

None known.
