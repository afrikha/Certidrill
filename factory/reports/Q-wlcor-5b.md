# Q-wlcor-5b — 53 questions, domain `clients` (350-101 WLCOR v1.0), English only

Date: 2026-12-23. Files: `content/wlcor/questions/clients/wlcor-5b-*.yaml`. Objective 5.2.1: 53 questions.

- Types: single 38, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 27 medium, 13 hard. 22 questions have an exhibit.
- Correct positions of the `single` questions: a 9, b 10, c 9, d 10. The correct answer is the longest option in 7 of 38.
- Subjects: PSK, Multi-PSK and identity PSK; SAE and WPA3 transition; 802.11w; OWE; local EAP and Meraki Local Auth; MAC filtering; local web authentication, with internal, custom and external pages.
- Check: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-5b-` → 53 files, 0 problem(s).

## Sources read (2026-12-23)

`www.cisco.com`, with WebFetch (extracts and paraphrases, not the raw page: check the wording before quoting):

- 17.18 configuration guide: `m_wpa3.html` (first 100,000 of 109,996 characters), `m_vewlc_802_11w.html`, `m_multi-preshared_key_or_multi-psk.html`, `m_pvt_psk_ewlc.html`, `local-extensible-auth-protocol.html`, `m_mab_auth_bypass.html`, `m_vewlc_sec_webauth_cg.html` (in two parts)
- `wpa3-dg.html` (WPA3 Deployment Guide); web authentication guide, `m-local-web-authentication-configuration.html`
- Notes 213922, 215026, 216130, 216744, 217457, 220712, 221912, 222209, 224922

`documentation.meraki.com`: copies that C-wlcor-6 downloaded today, read in full or for the parts used: WPA3 guide, Local Authentication, identity PSK with and without RADIUS, 802.11w, MAC-based access control, encryption overview, access control.

RFC 8110 and RFC 7664 (sections 3.3, 3.4 and 4).

## Doubts

1. **`sae-authentication-fails-at-confirm`.** The rule "different passwords, invalid confirm, failed authentication" comes from RFC 7664, which describes Dragonfly, not from a Cisco page. The log line of AP1 in the exhibit is a description in plain words, not a real message.
2. **`pmf-association-comeback`.** The guide describes the refusal (status 30), the comeback time and the SA query. The capture is built from this text.
3. **`lwa-pending-steps-done` and `lwa-client-runs-without-page`.** Note 221912 says in one scenario that a client in Webauth Pending gets no IP address, which contradicts its own flow. The first question therefore shows the end of the address learning in the exhibit.
4. **`meraki-wifi7-password-settings`.** The answer follows the procedure of the Meraki guide (GCMP256, SAE and SAE-EXT-KEY). It doesn't depend on whether PMF is required.
5. **`lwa-after-http-server-off`.** `webauth-http-enable` comes from the 17.18 guide and note 224922. The guide also says that HTTPS for web authentication needs `ip http secure-server`: the stem says that it stays enabled.
6. **Titles of references.** The titles of the MAC filtering, WPA3, Multi-PSK and web authentication chapters are built from the chapter heading and the usual title of the guide. "- Cisco" was added to the titles of notes 213922 and 224922 by analogy with the other notes.

Avoided on purpose: whether PMF is applied by itself in the SAE and OWE procedures, the list of frames that 802.11w doesn't protect, WPA2 and WPA3 together in 6 GHz, the SSID names of OWE transition, PMF with Wi-Fi 7, the default session timeouts, the limits of HTTP connections, LDAP with MSCHAPv2, the cache time of Local Auth Fallback.

Overlap: `dd-method-list-types` (role of `credential-download`) is close to `wlcor-5a-ldap-lists-for-dot1x`. A question of this batch on the same lists was replaced.

## Access

- **Rule slip, once.** The WebFetch of note 221912 went out in the same message as a local `ls`. Every other `www.cisco.com` WebFetch was alone, and there was no `curl` on that site.
- No page refused access, and none that I read addressed an instruction to an AI.
- No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

No error found. Facts that a question tests and that chapters 52 and 53 don't teach:

| Chapter, sentence or place | Add | Source |
|---|---|---|
| 52, "With iPSK, the server returns two Cisco attribute pairs" | `peer-blocking allow-private-group`: users with the same key can communicate, the others can't. A randomized MAC address breaks the choice of the key | `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/216130-configure-catalyst-9800-wlc-ipsk-with-ci.html` |
| 52, "`show wireless client mac-address <mac> detail` shows what was really **negotiated**" | The line `AAA override passphrase: Yes` for a key received from RADIUS | `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_pvt_psk_ewlc.html` |
| 52, "The access point refuses the request for a short time (**association comeback**)" | Status code 30 | `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_802_11w.html` |
| 52, "**Wi-Fi 7** asks for more" | On the dashboard: GCMP256, with SAE and SAE-EXT-KEY, in the advanced WPA3 settings | `https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/WPA3_Encryption_and_Configuration_Guide` |
| 53, "The controller takes the MAC address as the identity of the client and checks it **during association**" | A slow RADIUS server makes the client give up before the association response | `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_mab_auth_bypass.html` |
| 53, "`custom-page` replaces the four internal pages" | With fewer than four files, the controller shows its internal pages | `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/config-guide/web-authentication/b-configuring-web-based-authentication-on-cisco-catalyst-9800-series-controllers/m-local-web-authentication-configuration.html` |
| 53, "`redirect for-login` and `redirect portal` send the user to an **external** web server" | The portal address creates access lists by itself: HTTP and HTTPS to this server, DHCP and DNS. Other servers need a URL filter or a list. The form goes to the virtual IP address | `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/217457-configure-and-troubleshoot-external-web.html` |
| 53, table of settings, "Trustpoint" line | The virtual host name must match the common name of the certificate | `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/221912-troubleshoot-common-issues-with-lwa-on-9.html` |
