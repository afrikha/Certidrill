# Q-wlsi-6b — QUESTIONS, WLSI (300-120 v1.2), domain `clientsec`, English only (2026-12-23)

44 files in `content/wlsi/questions/clientsec/`, prefix `wlsi-6b-`.

| Objective | Questions |
|---|---|
| 6.2.2 | 16 |
| 6.2.3 | 16 |
| 6.2.4 | 12 |

Types: single 32, multi 7, dragdrop 3, ordering 2. Difficulty: 11 easy, 22 medium, 11 hard. 15 questions with an exhibit. Positions of the right answer (single): a 7, b 9, c 9, d 7. The right answer is the longest option in 10 of the 32 singles. Check: `CERT=wlsi npx tsx factory/validate.ts --prefix wlsi-6b-` → 44 files, 0 problem.

## Rule slips and access

- **www.cisco.com, once**: the fetch of the trustpoint guide, page "Recommendations and Limitations", went in the same message as a local file read. Every other www.cisco.com fetch was alone in its message. No `curl` on that site.
- No page refused access, and no instruction addressed to an AI was seen in the extracts. No page saved, no git, no sub-agent.

## Sources (read 2026-12-23)

WebFetch returns extracts and paraphrases, not full pages. `CG/` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/ ; `SD/` = https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/

- `CG/`: `m_vewlc_sec_webauth_cg.html` (both parts), `m_dns_based_acls.html`, `m-pki-management.html`
- `SD/`: 213917, 213920, 217457, 221047, 221912, 222721, 222841, 224922; and 220405 (under `catalyst-9800-l-wireless-controller`)
- Web authentication guide (2021); trustpoint guide (2021), third-party certificate and recommendations pages
- Captive bypassing, IOS XE 26.x guide
- ISE 3.5 guide, `b_ISE_admin_byod.html`. The compliance chapter was read twice (first 200,000 characters), and the section on native supplicant profiles didn't come out: it isn't cited.

## Points to check in the correction pass

1. **`byod-back-to-portal-peap`**: note 222841 says that ISE installs a profile that selects the EAP method. That a profile set to PEAP makes the laptop come back with PEAP follows from this; no page read describes the symptom. The exhibit shows the PEAP value and the live log.
2. **`byod-second-node-no-coa`**: the CoA client is in note 213920. No page read describes a CoA from an address that isn't in the list; the stem gives the symptom, and the wrong options are excluded by what works. Close to the case of chapter 62.
3. **`byod-access-from-open-ssid`** and **`byod-tls-accepted-portal-again`**: they rest on the first-match logic of the ISE rules, visible in the exhibit.
4. **`byod-vlan-from-ise-ignored`**: `aaa-override` applies the attributes of ISE (213920, 222721). The symptom is built on this.
5. **`old-portal-still-shown`**: the guide says "To update the redirect login URL, enable and then disable the WLAN". The question gives the usual order, disable then enable.
6. **`services-with-own-certificate`**: that the pages of a named parameter map use the certificate of the global map comes from chapter 63 and from the trustpoint guide, which sets it in the global map only.
7. **`two-portals-port-8443`**: one portal address per map comes from note 217457 ("added individually", URL filter for several); the ACL for several servers or another port comes from the 17.18 guide. The question doesn't say what `permit` and `deny` mean in it.
8. **`name-missing-in-san`**: note 213917 says that Chrome requires the name in the SAN. The question names Chrome only.
9. **`one-account-ninety-scanners`**: the range 0 to 64 and "0 = unlimited" come from note 224922 (17.12.5).
10. **`gui-stops-at-the-request`**: the guide also gives a workaround with `event manager session cli username`. It isn't among the options.
11. **`byod-store-filter-in-branch`**: `play.google.com` is only an example name. The answer depends on the type of filter, not on the name.
12. **Exhibits**: the RADIUS events, live logs, rule tables and certificate summaries are simplified layouts with invented values, not command outputs. `show wlan summary` is shortened.
13. **Close to other banks, different decision**: `login-page-in-http-only` (WLCOR has `webauth-http-enable`), `byod-profile-name-not-ssid` (SISE has a wrong SSID in the profile; here the error is the WLAN profile name).
14. **Reference titles**: WebFetch doesn't always give the full page title. To compare with the pages: 213917, 221047, the two pages of the trustpoint guide, PKI Management, Captive bypassing.

Not used, following the doubts of C-wlsi-6: meaning of `permit` in a pre-authentication ACL, exact restart command, chain sent to the browser, port 8905, list of store names, place of `captive-bypass-portal`, missing DNS line in a redirect ACL. The DNS record of the virtual host is used in `name-for-the-login-page`, where the stem says that the name must lead to the virtual IP address.

## Chapter to complete / correct

`63-lwa-controller-certificates`, facts tested here and not in the chapter:

- Section `lwa-ise`, sentence "A named map is for what changes between WLANs: the type, the external URL, the custom pages, the sleeping client timer.": add the sleeping client rules (10 to 43,200 minutes, 720 by default; the timer starts when the client leaves; not for central web authentication; a copied MAC address can be accepted), `consent activation-mode merge` after 802.1X or MAB (default: replace), and the protocol prefix of `redirect on-success`. Source: `CG/m_vewlc_sec_webauth_cg.html`.
- Section `lwa-ise`, row "Local accounts": add the maximum number of simultaneous logins of a guest user (0 to 64, 0 = no limit). Source: `SD/224922-configure-local-web-with-local.html`.
- Section `external`: add that a new redirect URL needs the WLAN disabled and enabled. Source: `CG/m_vewlc_sec_webauth_cg.html`.
- Section `enroll`: add that Chrome needs the name in the SAN, that wildcard names are supported, and that a CSR generated in the GUI can hang with TACACS+ command authorization (not in the CLI). Sources: `SD/213917-generate-csr-for-third-party-certificate.html`, `CG/m-pki-management.html`.
- Section `bind`, sentence "On a high availability pair, the certificates are copied to the standby controller.": add "even if the key isn't exportable". Source: 213917.
- Section `diagnose`: `show parameter-map type webauth global` shows the trustpoint of the login page. Source: trustpoint guide, third-party certificate page.

`64-byod-supplicant-provisioning`, section `before-registration`, sentence "A filter holds up to 20 names.": the 17.18 guide says that more names can be added, but only the first 20 are considered. Source: `CG/m_dns_based_acls.html`.
