# FIX-wlcor-course-5a — course correction pass, WLCOR chapters 51 to 53 and their quizzes

Date: 2026-12-23. Three chapters and one quiz changed. Section markers, ids, objectives, types, difficulty and `status: draft` are unchanged. No bank question becomes wrong, none was changed.

Checks: `npx tsx factory/check-cert.ts wlcor` → 0; `npx tsx factory/check-quiz.ts wlcor` → 0 problem, 0 warning; `npm run -s content:validate -- --cert wlcor` → 0 problem, 0 warning. Lengths (`wc -w`): 2,459, 2,184 and 2,167 words (2,034, 2,007 and 2,040 before). Chapter 51 is over 2,200 words: the additions are facts that bank questions 5a use.

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `BP` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`; `MD/` = `https://documentation.meraki.com/`; `ME/` = `MD/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/`. "via" = not opened in this pass; the fact comes from the report named.

## Changed files

**`51-external-authentication.en.md`**
- Corrected: wrong shared secret. The silence is now attributed to RFC 3579, the Meraki page that lists it under Access-Reject is mentioned, and the reader is sent to the server log (text, table, case, key point). `https://www.rfc-editor.org/rfc/rfc3579.html` (section 3.2); `MD/Wireless/Troubleshooting_and_Support/Troubleshooting/MR_RADIUS_Troubleshooting`
- Corrected: "The EAP timers are global on the controller" (not flagged by a report) now says only what the `wireless security dot1x` commands do. The remote LAN guide has timers per profile, and no page read settles the case of a WLAN. Added: identity request timeout. `BP`
- Added: both dead criteria, retransmissions only, default deadtime 0. `CG/m_aaa_dead_server_detection.html`
- Added: a server whose directory is down stays alive. `BP`
- Added: survivability cache (17.18.1). `CG/m_wireless-aaa-authentication-survivability-cache.html`
- Added: source interface and fragments (`SD/222920-understand-radius-mtu-and-fragmentation.html`), load balancing (`CG/m_radius_server_load_balancing.html`), separate authorization server (`CG/m_authc_and_authz_between_multiple_radius_servers.html`), NAS-Identifier (`CG/m_nas-id.html`), realm (`CG/m_radius_realm.html`), interim accounting (`CG/m_interim-accounting.html`).
- Added: FlexConnect local authentication, with the release of the note. `SD/213921-flexconnect-configuration-with-central-a.html`
- Added: policy tag (quiz question 6). `SD/213919-configure-802-1x-authentication-on-catal.html` (via QZ-wlcor-51)
- Added: cipher suites with 192-bit security. `ME/WPA3_Encryption_and_Configuration_Guide`
- Added: LDAP search with exactly one entry. `CG/m_secure_ldap.html`
- Added: fixed secret and host name of RADIUS over DTLS. `SD/222537-configure-radius-dtls-on-ise-and-9800-wl.html`
- Added: identity `meraki_8021x_test`. `MD/Platform_Management/Dashboard_Administration/Troubleshooting_and_Support/Troubleshooting/Alert_-_Recent_802.1X_Failure`

**`52-psk-sae-owe.en.md`**
- Settled (pipeline note on 6 GHz): WPA2 and WPA3 on one WLAN with 6 GHz from 17.12.1, only the WPA3 settings on that band. `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wpa3-dg.html`
- Added: `no broadcast-ssid` in the OWE transition example; the text said "hidden", but no command did it. `SD/217737-configure-enhanced-open-ssid-with-transi.html`
- Added: `security wpa akm sae anti-clogging-threshold` (quiz question 4). `CG/m_wpa3.html`
- Added: order of an identity PSK connection (quiz question 6), line `AAA override passphrase: Yes`. `CG/m_pvt_psk_ewlc.html`
- Added: `peer-blocking allow-private-group`, randomized address. `SD/216130-configure-catalyst-9800-wlc-ipsk-with-ci.html`
- Added: Multi-PSK on a FlexConnect access point in standalone mode. `CG/m_multi-preshared_key_or_multi-psk.html`
- Added: status code 30. `CG/m_vewlc_802_11w.html`
- Added: one commit and one confirm from each side (quiz question 7). `https://www.rfc-editor.org/rfc/rfc7664.html`
- Added: GCMP256 with SAE and SAE-EXT-KEY on the dashboard. `ME/WPA3_Encryption_and_Configuration_Guide`
- Added: a recorded WPA2 handshake and the passphrase give the session keys (quiz question 3). Standard knowledge, no page opened.

**`53-local-eap-web-authentication.en.md`**
- Corrected: "and causes certificate warnings" removed; the processor load is confirmed. `SD/224922-configure-local-web-with-local.html`
- Corrected: "Other parameter maps inherit them" (not flagged by a report). No page read gives this rule. `SD/224922-…` says that the global map determines the trustpoint, and that the other maps set the experience for each WLAN.
- Added: latency of the RADIUS server with MAC filtering. `CG/m_mab_auth_bypass.html`
- Added: four custom pages, otherwise the internal ones. `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/config-guide/web-authentication/b-configuring-web-based-authentication-on-cisco-catalyst-9800-series-controllers/m-local-web-authentication-configuration.html`
- Added: access lists created for the portal address, form sent to the virtual IP address. `SD/217457-configure-and-troubleshoot-external-web.html`
- Added: virtual host name equal to the common name. `SD/221912-troubleshoot-common-issues-with-lwa-on-9.html`
- Added: Local Auth doesn't see a locked account; a revoked certificate needs the OCSP check (quiz question 9). `ME/Meraki_Local_Authentication_-_MR_802.1X`

**`quizzes/53-local-eap-web-authentication.yaml`**
- Question 4: "inherit these values" removed from the explanation. The answer is unchanged. `SD/224922-configure-local-web-with-local.html`

Quizzes 51 and 52: reread, unchanged. The facts that they use are now in the chapters or in the stems.

## Settled without a change

- Quiz 53, question 6 (address typed with colons): note `SD/213922-configure-mac-authentication-ssid-on-cis.html` says all lowercase without a separator, and that since 17.3 the web interface keeps what is typed, so it is essential not to enter any separator.
- Chapter 52, PMF with SAE and OWE: note 217737 says that it must be Required, and that this is the default with WPA3 only. The line `security pmf mandatory` stays in the examples.
- Quiz 52, question 10, W4: note 217737 also says that OWE transition mode isn't allowed in 6 GHz.

## Not confirmed / left as is

- **SSID names in OWE transition: Cisco pages contradict each other.** The WPA3 deployment guide says that the two SSIDs must be the same; note 217737 says that they must be different. The chapter keeps two names, as in the note, and doesn't state a rule. No question on it.
- **Trustpoint for one WLAN**: note 221912 shows `trustpoint` under any parameter map; note 224922, the best practices and the guides use the global one. Quiz 53, question 4 says "should" and follows the second group.
- FlexConnect local authentication without change of authorization: note written with 17.3.4 only.
- EAP request timer of one WLAN: not found (remote LAN only).
- Fragment size with a source interface: the note gives the MTU of the interface in one place and about 1480 bytes in its example. The chapter says "at the MTU of this interface".
- Balancing by Calling-Station-ID: not in the parts of the best practices page read in this pass; kept from C-wlcor-6 (`SD/213919-…` is the reference of the bank question).
- Not added, because no question relies on them: attribute list that limits a MAC address to one SSID, `consent activation-mode merge`, type `authbypass` (only a distractor in `wlcor-5b-lwa-accept-conditions-only`), RFC 5216 details used by three 5a questions, which explain them.

## For other parts

- Chapter 45, "A safe design for a mixed population on the controller is two WLANs": it doesn't contradict chapter 52, but one WLAN is possible from 17.12.1.
- Chapter 64, table line "Request ignored or refused as an unknown device … or its secret is wrong": compatible with the new text of chapter 51.

## Priority for the human review

- Chapter 51, section `server-failure`: wrong shared secret.
- Chapter 51, section `wlc-radius`: the new table of settings.
- Chapter 52, section `owe`: two SSID names.

## Access

- **Four slips on www.cisco.com**: four fetches went out in the same message as another call: `m_pvt_psk_ewlc.html`, the first part of `m_vewlc_sec_webauth_cg.html` and note 213921 with fetches of other sites, `m_aaa_dead_server_detection.html` with a local search. The others were alone. No `curl` on that site; `curl` for one RFC.
- WebFetch returns extracts, not whole pages; long pages were read in part. One guessed address of note 213921 answered 404. No refusal, and no instruction addressed to an AI was seen. No git, no sub-agent, no page saved in the repository.
