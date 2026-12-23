# FIX-wlsi-course-6b — correction pass, WLSI chapters 64, 65, 66 and their quizzes

Date: 2026-12-23. 6 files changed (3 chapters, 3 quizzes), none created or deleted. Ids, objectives, types, difficulty, answers, section markers and `status: draft` are unchanged. No bank question changed: none became wrong.

Checks: `check-cert.ts wlsi` → 0 problem. `check-quiz.ts wlsi` → 33 files, 0 problem, 0 warning. `content:validate -- --cert wlsi` → 0 problem, 0 warning. Words (`wc -w`): 64: 2170; 65: 2326; 66: 2358. Chapters 65 and 66 are above the 2,200 of the brief, because of the gaps that bank questions rely on.

`CG/` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/ ; `SD/` = https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/ ; `ISE/` = https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/ ; `BG` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/cat-9800-flexconnect-branch-deployment-guide-og.html ; `L2` = https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/catalyst-center/222562-understand-dynamic-sgt-l2vnid-assignment.html ; `MK` = https://documentation.meraki.com/Wireless/Design_and_Configure/Deployment_Guides/MAC-Based_Access_Control_Using_Microsoft_NPS_-_MR_Access_Points/Configuring_RADIUS_Authentication_with_WPA2-Enterprise

## Changed files

- `chapters/64-byod-supplicant-provisioning.en.md`
  - **corrected**, "A filter holds up to 20 names": more can be written, only the first 20 are used; added: 16 names with a wildcard per ACL, no learning through a CNAME alias. `CG/m_dns_based_acls.html`
  - **corrected**, "the assistant doesn't use only the portal port": the guide ties ports 8905 and 8909 to posture only, so the sentence gives no such reason any more. `ISE/b_ISE_admin_byod.html`
  - **corrected**, diagnosis table, "Rule 1 below the redirect rule": true only if the redirect rule matches every 802.1X login; the redirect rule of the chapter tests PEAP. The cell now says so
  - added: the final ACL in the flex profile is without `central-webauth`; a missing ACL excludes the client. `BG`, `SD/213920-central-web-authentication-cwa-on-cata.html` (inversion: read by earlier tasks and taught in chapter 62, not opened again)
- `chapters/65-client-security-architectures.en.md`
  - added: a WLAN without a list uses `default`, `SD/220427-implement-software-defined-access-for-wi.html`; no VLAN change by CoA with local switching (DHCP isn't forwarded, the client must reconnect), `CG/m-sniffer-cg.html`; what a return to central authentication needs, `SD/213921-flexconnect-configuration-with-central-a.html`; `sgt-tag`, `CG/m_software_defined_access_wireless.html`, and the static values, `L2`; Meraki repeaters and concentrator, `MK`; default network device, `ISE/b_ISE_admin_secure_wired_access.html`; 100 ms with MAC filtering in local mode, identity PSK with central web authentication only, `CG/m_multiple_authc_for_a_client.html`
- `chapters/66-identity-based-networking.en.md`
  - **corrected**, Airespace interface name: "outside a fabric" added, because the pages disagree for a fabric (see below)
  - added: fallback in FlexConnect, field `AAA Vlan Fallback`, disable and enable after a new VLAN name, broadcasts of the other VLANs, `CG/m_wlan_security_9800.html`; RLAN and IPv6 for dACLs, `CG/m_dACL.html`; `show access-lists`, the command of the note, `SD/221941-configure-troubleshoot-downloadable-ac.html`; exclusion for a missing ACL with central authentication, `BG`; `client-l2-vnid` and `sgt-tag` as static values; security groups without a fabric, and DHCP in an allow-list matrix, `SD/224722-configure-and-verify-sgacl-on-catalyst.html`
  - key point on the missing VLAN: the fallback also needs the VLAN of the policy profile
- `quizzes/64-byod-supplicant-provisioning.yaml`: question 8, the stem gives the effect of `central-webauth`. Same source as above
- `quizzes/65-client-security-architectures.yaml`: question 7, the exhibit says that ISE returns no pool at site 4, and the stem says "the same ISE deployment" and no longer "the same ISE rules"; question 9, the stem says that the device that switches the data applies the ACL and must have it. `L2`, `BG`
- `quizzes/66-identity-based-networking.yaml`: question 6, the stem says that the controller knows the pool and its L2 VNID. `L2`

## Settled, no change needed

- FIX-wlsi-bank-clientsec, chapter 64, Android 10 and the conditions on the MAC address and the registration: already in the exam trap of the section on ISE.
- QZ-wlsi-64, place of the CoA (questions 6 and 7): the ISE guide says that ISE starts it when the onboarding is complete, and that the devices then connect again to the secure network. `ISE/b_ISE_admin_byod.html`
- QZ-wlsi-66, `aaa-override` and native profiling: already in chapter 61, and confirmed. `CG/m_native_profile_ewlc.html`
- Order of the sources in chapter 66 (AAA, native profiling, configured policy, default): confirmed. `SD/215441-configure-qos-rate-limiting-on-catalyst.html`
- Local authentication: VLAN and ACL only; fabric: limits per flow. Confirmed. `CG/m_wireless_qos_cg_vewlc1_from_17_3_1_onwards.html`
- Steps of the fabric in chapter 65: the controller updates the access point, then registers the client. Same order in note 220427.
- `factory/profiles/wlsi.md`: nothing to change for these chapters.

## Not confirmed / left as is

- Attribute of the fabric pool name: note 222562 shows `Tunnel-Private-Group-ID`; the best practices guide allows only `Airespace-Interface-Name` (reading of Q-wlsi-6c, not opened again). Chapter 66 gives the name of the pool, without the attribute.
- dACL with FlexConnect central switching: note 221941 says supported, the 17.18 guide local mode only. The chapters speak of local mode and local switching only.
- Key used by the access points with local authentication: note 213921 doesn't write that it is the key of the controller's server definition. The line stays in chapter 65; the bank question gives it in its stem.
- Missing ACL with **local** authentication: the branch guide says "de-authenticated continuously", not excluded. Chapter 66 now limits the exclusion to central authentication.
- Quiz 65, question 6: no Cisco page lists these events; the order follows RFC 5247 (read by QZ-wlsi-65) and the mode in the stem.
- The secure access chapter and the BYOD chapter of the ISE 3.5 guide were read in the texts saved in the scratch folder by earlier tasks (2026-12-15), not on the live pages.
- Android store names, port of the assistant, place of `captive-bypass-portal`: still not taught or tested.

## Priority for the human review

1. Chapter 66, the new table on the fallback in FlexConnect, and the paragraph on groups without a fabric (note tested with 17.12).
2. Chapter 65, CoA and VLAN change with local switching.
3. Quiz 65, question 7 (exhibit changed), and quiz 64, question 8 (the stem now helps more).

## Access and rules

- Every www.cisco.com fetch was alone in its message. No `curl`. WebFetch returns extracts, not full pages: compare a quote with the page before copying it.
- No refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved.
