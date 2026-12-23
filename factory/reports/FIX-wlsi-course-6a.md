# FIX-wlsi-course-6a — correction pass, WLSI chapters 61, 62, 63 and their quizzes

Date: 2026-12-23. 6 files changed (3 chapters, 3 quizzes), none created or deleted. Ids, objectives, types, difficulty, section markers and `status: draft` are unchanged. No quiz answer changed. No bank question changed: none became wrong.

Checks: `content:validate -- --cert wlsi` → 0 problem, 0 warning. `check-cert.ts wlsi` → 0 problem. `check-quiz.ts wlsi` → 33 files, 0 problem, 0 warning. Words (`wc -w`): 61: 2,285; 62: about 2,470; 63: about 2,370. All three are above the 2,200 of the brief, because of the gaps that bank and quiz questions rely on.

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `ISE/` = `https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/`; `WA` = `https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/221050-understand-wifi-analytics-for-endpoint-c.html`; `TP` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/config-guide/trustpoints/b-configuring-trustpoints-on-cisco-catalyst-9800-series-controllers/c-workflow-to-configure-a-trustpoint-for-a-third-party-certificate-on-catalyst-9800.html`.

## Changed files

- `chapters/61-client-profiling.en.md`
  - priority OUI, DHCP, HTTP: **confirmed**, kept; the richer result is kept when the client comes back with DHCP only. Added: a new XML file erases the older user profiles, without a restart. CG/m_device_classifier_dynamic_xml_support.html
  - added: first match with several policies; no new client in standalone mode (central authentication). SD/215661-in-depth-look-into-client-profiling-on-9.html
  - added: ISE 3.3 for the analytics, Endpoint Attribute Filter off. `WA`, ISE/b_ISE_admin_asset_visibility.html
  - added: CoA type of a profiling policy, No CoA for mobile devices in the BYOD flow. ISE/b_ISE_admin_asset_visibility.html
- `chapters/62-cwa-self-registration.en.md`
  - **corrected**, "nothing on the network can force it to ask for another one": the controller disassociates the client after a VLAN change, and the client should send a new DHCP request; the advice against the change stays. CG/m_wlan_security_9800.html, SD/213920-central-web-authentication-cwa-on-cata.html. VLAN DHCP Release for Windows only: ISE/b_ISE_admin_guest.html
  - **corrected**, restrictive ACL before the login: the chapter no longer says that ISE replaces it, and adds that no ACL goes in the policy profile. SD/213920
  - added: missing VLAN (the guide gives two results), CG/m_vewlc_central_web_authentication.html; no RADIUS load balancing, service port with its VRF since 17.6.1, return lines in FlexConnect, SD/213920
  - added: CWA with a guest anchor. SD/216500-catalyst-9800-central-web-authenticati.html
  - added: email domains, recipient of the approval request, validity of the account, direct login, maximum number of devices. ISE/b_ISE_admin_guest.html
- `chapters/63-lwa-controller-certificates.en.md`
  - **corrected**, order of the example: request (`enroll`), then `authenticate` for the root and the intermediate, then import; the table follows. Quiz question 6 already had this order. SD/213917-generate-csr-for-third-party-certificate.html, CG/m-pki-management.html
  - **corrected**, "SCEP or EST": SCEP with `enrollment url` only. `TP`, CG/m_locally_significant_certificates.html
  - **corrected**, login page in HTTP: one line with `ip http server`, one with `no ip http server` (both commands). CG/m_vewlc_sec_webauth_cg.html
  - **corrected**, restart: Cisco's notes don't name the same service; the chapter says so. SD/213917, SD/221047-understand-certificate-and-trustpoint-ty.html
  - added: sleeping client, consent after 802.1X or MAB, prefix of `redirect on-success`, WLAN disabled and enabled after a new URL, CG/m_vewlc_sec_webauth_cg.html; simultaneous logins, SD/224922-configure-local-web-with-local.html; SAN (Chrome, 17.8.1), wildcard names, key copied to the standby controller even if not exportable, SD/213917; request that hangs in the web interface, CG/m-pki-management.html; `show parameter-map type webauth global`, `TP`
- `quizzes/61-client-profiling.yaml`: question 8, the stem says that ISE receives the data only in accounting packets; question 7, explanation c (no new client in standalone mode). SD/215661
- `quizzes/62-cwa-self-registration.yaml`: question 7, second finding: "the trace shows no error" replaced by an ACL name that exists on the controller, SD/220852-troubleshoot-central-web-authentication.html; question 8, the stem gives the rule for packets that match no line, SD/213920; question 10, the stem says that devices are registered by their MAC address, ISE/b_ISE_admin_guest.html
- `quizzes/63-lwa-controller-certificates.yaml`: question 9, the stem gives the standard RADIUS ports. SD/217457-configure-and-troubleshoot-external-web.html

## Not confirmed / left as is

- DNS record of the virtual host: no page read says that it must give the virtual IP address (220405, 213917 and `TP` don't). The sentence stays, because the redirection to the name needs it; quiz 63 shows the records in the exhibits.
- Meaning of `permit` in a pre-authentication ACL for LWA: the guide permits the traffic to the servers, note 217457 says that `permit` is redirected. The chapter still gives no meaning.
- VLAN used when none is configured: "native vlan one" and "Management VLAN" on the same page. The chapter gives both.
- CSCvh03827 (load balancing with CWA): the note gives no corrected release.
- `aaa-override` and native profiling when AAA returns nothing: not described. Quiz 61 question 9 asks only to respect the restriction.
- TLV caching: optional in note 215661, prerequisite in the guide. The chapter keeps "enable both".
- Quiz 63 question 5: the symptom of a 9800-CL without a certificate isn't described word by word; the stem gives the symptom and the missing certificate.
- The guide writes "enable and then disable the WLAN" for a new redirect URL; the chapter gives the order that leaves the WLAN enabled.
- Profile `factory/profiles/wlsi.md`: nothing to change for these chapters.

## Priority for the human review

1. Chapter 62, "No VLAN change at the end" and the guest anchor paragraph (note 216500 was tested on 17.2.1).
2. Chapter 63, order of the certificate commands and the restart of the web service.
3. Quiz 62, questions 7 and 8 (new wording of the stems).

## Access and rules

- **Rule slip, once**: the fetch of `CG/m_device_classifier_dynamic_xml_support.html` went in the same message as a shell command without effect (`sleep 0`). Every other www.cisco.com fetch was alone in its message. No `curl`.
- The ISE 3.5 chapters (Asset Visibility, Guest) were read in the texts that earlier tasks saved in the scratch folder, not opened again.
- WebFetch returns extracts, not full pages. No refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved.
