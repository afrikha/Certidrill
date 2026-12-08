# FIX-ccst-net-bank-security — correction pass, `content/ccst-net/questions/security/` (en + fr)

Scope: 66 files (Q-ccst-net-6a: 44 files on 6.1.1 and 6.2.1; Q-ccst-net-6b: 22 files on 6.3.1). I read every file in full, in both languages. Ids, objectives, types, difficulty and `status: draft` are unchanged. No file was created or deleted. Every content fix is made in both languages.

Checks:
- `npm run -s content:validate -- --cert ccst-net` → 526 files, 0 problem(s), 0 warning(s).
- `CERT=ccst-net npx tsx factory/validate.ts --prefix ccstnet-6` → 66 files, 0 problem(s).
- `npx tsx factory/check-quiz.ts ccst-net 61-security-concepts 62-wireless-security` → 0/0.

Pages were read with WebFetch on 2026-12-08. Direct curl to the documentation hosts was not used.

## Changed files (content)

- `ccstnet-6a-cert-self-signed` (6a doubt 2). The explanation now says that self-signed certificates are untrusted by web browsers and generate a warning even when they have not expired, and that a certificate signed by a CA the PCs trust removes the warning. The unrelated AD CS reference is replaced. The answer is unchanged. Source: https://www.cisco.com/c/en/us/support/docs/field-notices/704/fn70489.html ("self-signed certificates are already untrusted by web browsers and generate a warning even when they are not expired"; "Use of a CA to sign certificates is considered to be a security best-practice").
- `ccstnet-6a-cia-integrity-hash` (6a doubt 3). The explanation no longer says "a single bit". It now uses FIPS 180-4's wording: digests are used to detect whether data has changed since the digest was generated. A second reference was added. The answer is unchanged. Source: https://csrc.nist.gov/pubs/fips/180-4/upd1/final (abstract).
- `ccstnet-6a-aaa-accounting-changes` (6a doubt 4). The explanation now follows the IOS XE guide: accounting records include user identities, start and stop times and the commands executed, stored on the security server. Reference added. The answer is unchanged. Sources:
  - https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_tacacs_.html
  - the Compare TACACS+ and RADIUS page, which also names "command accounting".
- `ccstnet-6a-aaa-order-admin-session` (6a doubt 4). The same IOS XE TACACS+ page was added as a second reference for the "records the commands … and its duration" step (executed commands, start and stop times). No text change.
- `ccstnet-6a-fw-dns-tcp-only`. The Windows Firewall reference supported nothing in this network-firewall question. It is replaced by "Configure IP Access Lists - Cisco" (entries match a protocol and ports and are checked in order). RFC 1035 remains for UDP/TCP 53. Source: https://www.cisco.com/c/en/us/support/docs/security/ios-firewall/23602-confaccesslists.html
- `ccstnet-6b-forward-secrecy-capture` (6b doubt). It is now sourced, and the answer is unchanged (NET-A only). The explanation says that Wireshark decrypts WPA/WPA2-Personal captures from the passphrase and the SSID when all four handshake packets were captured. With WPA3-Personal (SAE), it uses a different PMK for each connection to achieve forward secrecy: capturing the 4-way handshake and knowing the password is not enough. The Meraki reference is replaced by the Wireshark User's Guide page, and the Cisco WPA3 guide is kept for forward secrecy. Source: https://www.wireshark.org/docs/wsug_html_chunked/Ch80211Keys.html (host accepted in `lib/vendors.ts`).
- `ccstnet-6b-m-wpa3-statements` (6 GHz reading). Option c's old wording, "join an SSID on the 6 GHz band", could be read as true under Meraki's reading: a WPA2/WPA3 transition SSID on a 6 GHz-capable AP takes WPA2 clients on 2.4/5 GHz. The option now says "connect over the 6 GHz band", which is false under both readings. The explanation now states both facts: WPA2 is not permitted in 6 GHz operation, and a transition SSID uses WPA2 only on 2.4/5 GHz and WPA3 on 6 GHz. It no longer says that 6 GHz "uses WPA3 only", because Enhanced Open is also allowed there. Sources:
  - https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9100ax-access-points/wpa3-dep-guide-og.html ("WPA2 is not permitted in 6 GHz operation"; from 17.12.1, transition mode "with pure WPA3 for the 6-GHz band");
  - https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/WPA3_Encryption_and_Configuration_Guide ("using WPA2 for 2.4 GHz and 5 GHz, while using WPA3 for 6 GHz radio").
- `ccstnet-6b-6ghz-wpa2-ssid` (6 GHz reading). The explanation now says "an SSID secured with WPA2 only" and adds that some APs can keep a WPA2/WPA3 transition SSID with WPA3 only on 6 GHz. Here every client supports WPA3, so WPA3-Personal is the change. The option d explanation now reads "WPA2 still cannot be used on 6 GHz". The answer (b) is right, and a, c and d are wrong, under both readings. Sources: the same two pages.
- `ccstnet-6b-order-8021x-join` (6b doubt on traffic before authentication). The explanation now says that, until the client is authenticated, 802.1X access control lets only EAPOL traffic through, and normal traffic, including DHCP, passes after success. Reference added. The answer is unchanged. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html ("Until the client is authenticated, 802.1x access control allows only … EAPOL …"; "After authentication is successful, normal traffic can pass through the port"). This is the switch guide; the principle is the generic 802.1X one.

## Changed files (reference titles only, full page titles)

- "WPA3 Deployment Guide" → "WPA3 Deployment Guide - Cisco" (title fetched). Files: 6b-192bit-eap-tls, 6ghz-wpa2-ssid, dd-wpa-generations, enhanced-open-cafe, forward-secrecy-capture, m-wpa3-statements, sae-offline-guessing, ticket-wpa3-old-laptop. https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9100ax-access-points/wpa3-dep-guide-og.html
- "WPA3 Encryption and Configuration Guide" → "… - Cisco Meraki Documentation" (title fetched). The URL now uses the current `/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/` path, which is the one fetched and the one other banks use. Files: 6b-192bit-eap-tls, 6ghz-wpa2-ssid, m-enterprise-benefits, personal-no-server, sae-offline-guessing, ticket-wpa3-old-laptop. https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/WPA3_Encryption_and_Configuration_Guide
- "Wireless Fundamentals: Encryption and Authentication" → "… - Cisco Meraki Documentation" (title fetched). Files: 6b-dd-wpa-generations, enterprise-needs-radius, m-enterprise-benefits, m-weak-router-settings, personal-no-server, psk-employee-left. https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Wireless_Fundamentals:_Encryption_and_Authentication
- "Configuring RADIUS Authentication with WPA2-Enterprise" → "… - Cisco Meraki Documentation" (title fetched). Files: 6b-dd-8021x-roles, enterprise-needs-radius, m-radius-fields, order-8021x-join, radius-secret-mismatch. https://documentation.meraki.com/MR/Encryption_and_Authentication/Configuring_RADIUS_Authentication_with_WPA2-Enterprise
- "How to Configure Hidden SSIDs" → "… - Cisco Meraki Documentation". Files: 6b-hidden-ssid-open, psk-employee-left. https://documentation.meraki.com/Wireless/Operate_and_Maintain/How_Tos/Features_and_Integrations/Hidden_SSIDs
- "Windows Firewall" → "Windows Firewall | Microsoft Learn". Files: 6a-fw-host-based-travel, fw-win-default-inbound, fw-win-public-profile. https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/
- "Windows Firewall Rules" → "Windows Firewall Rules | Microsoft Learn" (title fetched; it also confirms the block-over-allow precedence, no administrator-assigned rule order, and block rules created when the prompt is cancelled). File: 6a-fw-win-block-wins. https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/rules
- "Active Directory Domain Services overview" → "… | Microsoft Learn" (title fetched; it also confirms the complete copy on every DC and the single username and password). Files: 6a-aaa-authorization-share, ad-dc-full-copy, ad-single-account. https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview
- "Securing Wireless Networks" → "Securing Wireless Networks | CISA". Files: 6b-default-ssid-name, guest-network, m-weak-router-settings. https://www.cisa.gov/news-events/news/securing-wireless-networks
- "Use private Wi-Fi addresses on Apple devices" → "… - Apple Support". File: 6b-private-mac-filter. https://support.apple.com/en-us/102509
- "Fix Wi-Fi connection issues in Windows" → "… | Microsoft Support". File: 6b-ticket-forget-network. https://support.microsoft.com/en-us/windows/fix-wi-fi-connection-issues-in-windows-9424a1f7-6a3b-65a6-4d78-7f07eee84d2c

## Checked, no change needed

- **TACACS+ facts** (`aaa-tacacs-commands`): checked on the Compare TACACS + and RADIUS page, whose title "Compare TACACS + and RADIUS - Cisco" is confirmed:
  - RADIUS encrypts only the password in the access-request;
  - TACACS+ encrypts the entire body and leaves a standard header;
  - router commands are authorized per user or per group.
- **WPA3 facts** (Cisco WPA3 guide and Meraki WPA3 guide):
  - 192-bit mode is exclusive to EAP-TLS, with certificates on the supplicant and the RADIUS server;
  - SAE limits offline dictionary guessing and creates a different secret for each authentication;
  - transition mode "should be used only when necessary";
  - PMF is mandatory in 6 GHz.
- **Meraki Wireless Fundamentals** (TKIP and WPA, WPA2 with AES/CCMP, WPA3 PMF, PSK open to social engineering) and **Meraki RADIUS** (host, auth port 1812 by default, matching shared secret, AP as RADIUS client/authenticator, client as supplicant). Both are consistent with `dd-wpa-generations`, `m-weak-router-settings`, `personal-no-server`, `m-radius-fields`, `radius-secret-mismatch` and `dd-8021x-roles`.
- **6 GHz rule, all other questions.** `m-enterprise-benefits` (b), `enterprise-needs-radius` (c) and `ticket-wpa3-old-laptop` hold under both readings: WPA3 mandatory on 6 GHz, or a transition SSID with WPA3 only on 6 GHz.
- **Password length.** Settled rule: no answer depends on 8 vs 15. In `pwd-nist-policy`, the stem names SP 800-63B-4, and each distractor also fails on a version-independent point: composition rules, periodic change or a visible hint. The answer (c) is also right under the older revision. `pwd-m-practices` does not use a length.
- **Exhibits.** I recomputed every rule table:
  - fw-deny-any-top, implicit-deny-ssh, m-flows-permitted (203.0.113.9 ∉ 198.51.100.0/24; 198.51.100.7 ∈), move-deny-above, rdp-rule-decides (10.1.20.33 ∈ 10.1.0.0/16, but rule 2 matches first), ping-blocked-host-up, stateless-replies, wrong-direction and dns-tcp-only all agree with their answers;
  - admin-subnet-ssh and m-change-request agree too.

  None is a vendor command output.
- **Retired or renamed names.** Microsoft Entra ID appears only as a correct-name distractor (`ad-dc-full-copy`). WEP, WPA and TKIP appear only as history or wrong choices. Neither DNA Center nor Azure AD appears.
- **Near-duplicates across batches.** 6a (6.1.1/6.2.1) and 6b (6.3.1) test different objectives. The shared "default administrator password" option tests three different decisions: password practice (`pwd-m-practices`), vulnerability vs threat (`vuln-m-audit`) and router hardening (`m-weak-router-settings`). Within 6a, these pairs are close but use different formats or angles, so I left them as they are:
  - `fw-stateful-replies` (single: why replies get in) and `fw-order-stateful-flow` (ordering: the sequence);
  - `fw-deny-any-top` (diagnosis) and `fw-rdp-rule-decides` (rule lookup with a port mismatch first).

  `fw-stateless-replies` reaches the opposite outcome, and it is right for its stateless stem.
- **Other reference titles kept.** NIST PDFs keep their document titles (as in the other banks). These forms match those confirmed elsewhere in the repository:
  - Cisco "What Is …" pages;
  - "Configure IP Access Lists - Cisco";
  - "Compare TACACS + and RADIUS - Cisco" (fetched);
  - "Security | Wi-Fi Alliance";
  - the CISA "… | CISA" pages;
  - "RFC 1035: Domain names - implementation and specification".

## Not confirmed / left as is

- **6a doubt 5** (`mfa-phishing-resistant`, option b explanation): the claim that a user on a fake page can still approve a push. It is reasoning, not quoted, and the answer rests on CISA's FIDO/WebAuthn statement. Left as is.
- **6a doubt 6**: NIST SP 800-41 Rev. 1 (2009). I did not check for a newer revision. The facts used from it are basic and are not contradicted by the other fetched pages.
- **6a doubt 7 and the 6b French terms** (« traçabilité », « harponnage », « table d'états », « confidentialité persistante », « demandeur (supplicant) »): no fr-fr page was fetched. They follow chapters 61/62.
- **Titles not fetched by me** (CISA, Apple, Microsoft Support, Hidden SSIDs, "Windows Firewall"): they were set to the forms other agents confirmed for the same URLs. The Wireshark title "11.12. IEEE 802.11 WLAN Decryption Keys" is the page heading seen through WebFetch. The section number may change with Wireshark releases.
- **6b points kept as the batch agent left them** (from course or standard knowledge, with no answer depending on them):
  - `dd-wpa-generations`: WPA also allowed AES as an option;
  - the "WPA/WPA2 mixed mode adds WPA (TKIP)" distractor explanation. It follows from the name and from Meraki's WPA = TKIP.
