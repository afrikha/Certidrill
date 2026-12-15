# FIX-sise-course-3: correction pass, SISE chapters 51, 52, 53, 61, 62, 63, 71 and their quizzes (2026-12-15)

Scope: `content/sise/course/chapters/{51,52,53,61,62,63,71}-*.en.md` and `content/sise/quizzes/{51,52,53,61,62,63,71}-*.yaml`. Ids, objectives, types, difficulty, section markers and `status: draft` are unchanged. No file was created or deleted. No bank question had to change, and neither did `course.yaml` or the profile.

Checks: `npm run -s content:validate -- --cert sise` gives 681 files, 0 problem(s), 0 warning(s); course 23 chapters, 36/36 objectives, 0 problem(s); quizzes 22 files, 0/0. `npx tsx factory/check-cert.ts sise` gives course problems 0. `npx tsx factory/check-quiz.ts sise <chapter>` gives 0/0 for each of the seven quizzes.

Sources: the ISE 3.5 pages were downloaded from www.cisco.com and read in full, because WebFetch truncates them: the HTML for BYOD, Basic Setup, Segmentation, Secure Access, Device Administration and Compliance, plus the PDF of Compliance. The release notes, the Catalyst 9300 17.15 web authentication and TACACS+ pages, the Catalyst 9200 17.18 TACACS+ page and tech notes 113362, 213920, 217161, 217818 and 225097 were read the same way.

## Changed files

- `52-byod-onboarding.en.md`:
  - The Web Redirection label now gives both forms used in the 3.5 guide: "(CWA, MDM, NSP, CPP)" and, in the Common Tasks field list, "(CWA, DRW, MDM, NSP, CPP)". https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_segmentation.html
  - The 9800 section adds the HTTP server needed for the redirect: `ip http server`, or `webauth-http-enable` in the parameter map. HTTPS redirection needs `intercept-https-enable`, which Cisco does not recommend. The ACL still redirects TCP 80 only, and the key point was updated. https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213920-central-web-authentication-cwa-on-cata.html
  - The Android random-MAC troubleshooting row now names both conditions to remove from the rule, `BYOD_is_Registered` and `MAC_in_SAN`. https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_byod.html
- `53-byod-certificates-lifecycle.en.md`:
  - **MDM Actions.** The chapter now follows the Secure Access chapter: select the device in Work Centers > Network Access > Identities > Endpoints, then choose Full Wipe, Corporate Wipe or PIN Lock. The enhanced endpoint listing of 3.5 patch 5 drops the option (Basic Setup). https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_secure_wired_access.html and https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_basic_setup.html
  - **ISE 3.5 self-contradictions.** Each is now stated without taking a side:
    - EAP template: `EAP_Authentication_Certificate_Template` in the guide's list, "EAP Certificate Template" in one of its procedures.
    - Blocked List rule and profile: "Wireless Black List Default" with `Blackhole_Wireless_Access` in Segmentation, "Wireless Block List Default" with `Block_Wireless_Access` in Basic Setup.
    - Issued Certificates page: the guide also calls it the Endpoint Certificates page.
    - Root CA regeneration: the button after Generate CSR > ISE Root CA has a different name in the guide and in tech note 217161, and the chapter does not name it.

    Source: Basic Setup URL above, plus https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine-30/217161-ca-service-and-est-service-on-ise.html
  - Trimmed to stay near 2,200 words. The name format of the CA certificates and the "choose RSA" sentence were removed, and the device-limit line was shortened.
- `61-posture-concepts.en.md`:
  - **Default posture rules.** The result is `AnyConnect_Temporal_Onboard` in the Segmentation default policy table, while the continuous reassessment sample shows `Cisco_Temporal_Onboard`. The chapter now gives both. Segmentation URL above, and https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_compliance.html
  - **Temporal Agent limit.** It is now "the disk encryption Encryption check", the guide's "DE—Encryption check", in the agent table, the exam tip and the "may be Unknown" status row. Compliance URL above.
- `62-posture-conditions-policy.en.md`:
  - **Redirect ACL.** The `permit tcp any any eq 443` line was removed. A sentence explains why: the ISE 3.1 tech note permits 443, but the Catalyst 9300 IOS XE 17.15 guide says HTTPS interception for the CWA redirect is not supported. The ACL now matches chapter 52 (TCP 80 only). https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_web_based_authentication.html and https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/217818-configure-cisco-ise-3-1-posture-with-lin.html
  - **Client provisioning rules.** The unconfirmed "Cisco recommends mutually exclusive rules" was replaced by the guide's rule: an endpoint is matched sequentially, top to bottom, with the ARM64 example.
  - **File conditions.** The file-path list is complete (SYSTEM_DRIVE, SYSTEM_ROOT and USER_DESKTOP added), with the agentless exception for USER_DESKTOP and USER_PROFILE.
  - **Script privileges.** Added: agentless posture always runs scripts as Administrator, the temporal agent as the logged-in user.
  - **osquery.** The condition is a base 3.5 feature, and Windows support came in 3.5 patch 5 (release notes). https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/release_notes/cisco-ise-release-notes-35.html
  - **Disk encryption.** "A disk encryption condition needs the ISE posture agent" was removed, because the guide's agentless list contradicts it. Agentless posture is now limited to "no location-based disk encryption check".
  - **Agent Stealth.** The exam trap now cites the stealth workflow: requirement and posture rule with posture type Agent Stealth.

  Source for all but the ACL and osquery items: Compliance URL above.
- `63-posture-work-center.en.md`:
  - **PRA failure.** The chapter now uses the base 3.5 wording: the endpoint is deemed noncompliant and "the posture lease is reset". Clearing the RADIUS session is now tied to Remediate with a mandatory requirement, as in the PRA field table.
  - **Patch features.** The patch 5 lease extension after a compliant reassessment was added to the patch-only list.
  - **Posture cache maximum.** Still no number given.

  Sources: Compliance URL and release notes above.
- `71-aaa-tacacs-device-admin.en.md`:
  - **TACACS+ over TLS.** ISE listens on 6049; the IOS XE 17.18 `tls` client defaults to port 2083, so Cisco's example sets `tls port 6049`. TLS 1.3 is tied to RFC 9887. Key point updated. https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_device_admin.html, https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9200/software/release/17-18/configuration_guide/sec/b_1718_sec_9200_cg/configuring_tacacs_.html and https://www.cisco.com/c/en/us/support/docs/security-vpn/terminal-access-controller-access-control-system-tacacs-/225097-configure-tacacs-over-tls-1-3-on-an.html
  - One sentence that repeated the comparison table was removed.
- `quizzes/51-byod-functionality.yaml` Q10: option d no longer relies on the inference "Pending implies BYODRegistration Yes". The Mac has just completed onboarding and reconnects with EAP-TLS after the CoA. The answer is unchanged (b, d) and rests on the guide's definition of BYODRegistration Yes. BYOD URL above.
- `quizzes/62-posture-conditions-policy.yaml`:
  - **Q6.** Option d is now "Move Win_Lab above Win_Corp". The explanation cites the guide's sequential matching. "Mutually exclusive as Cisco recommends" was removed (not found on the 3.5 page).
  - **Q8.** The stem now asks for the change that follows Cisco's Agent Stealth workflow. The explanation cites the workflow (requirement and rule with Posture Type Agent Stealth) and the mode-based policy matching.
  - **Q10.** The ISE 3.4 reference was removed, because the 3.5 page now states the Mandatory and Optional behavior.

  Source: Compliance URL above.
- `quizzes/71-aaa-tacacs-device-admin.yaml`:
  - **Q7.** Rewritten on the same exhibit and decision area. It now asks what hd1 must do to reach level 7, and the answer is `enable 7` with the enable password defined in ISE. Each option rests on a documented fact: login at Default Privilege, Maximum Privilege as the enable ceiling, a separate enable password for internal users, and the next method only when the server does not respond. It no longer depends on how ISE refuses a level above Maximum Privilege. Device Administration URL above and https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/controlling_switch_access_with_passwords_and_privilege_levels.html
  - **Q9.** EXEC accounting is now stop-only and the administrator runs two commands. The order is authentication, EXEC authorization, two command authorizations, then STOP, so the answer no longer needs the unconfirmed order of EXEC authorization and accounting START. A START distractor explains `stop-only`. Command arguments are written in prose rather than as raw `cmd-arg` pairs. The reference was changed from the TACACS+ page to the 9300 Accounting page, which defines stop-only. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_accounting.html

## Not confirmed / left as is

- **Chapter 51 unchanged.**
  - The access key between the BYOD portal and the Network Setup Assistant is in the base 3.5 BYOD chapter and in no 3.5 patch table of the release notes, so it stays (quiz 51 Q3 unchanged).
  - The Windows list (7, 8, Vista, 10) is quoted as the guide's list.
- **Quizzes 52, 53, 61 and 63 unchanged.** Their answers did not depend on the points fixed above:
  - 53 Q8 regenerates the root CA through Generate CSR > ISE Root CA without naming the button.
  - 61 Q7 uses the documented "DE—Encryption check" limit.
  - 63 Q10 does not depend on what "reset" does to the lease.
- **Posture cache maximum** (1–30 days in the 3.5 guide, up to 200 days in tech note 222876): not given in chapter 63, and no quiz uses it.
- **PRA grace time**: the 3.5 table says it "should be greater than the PRA interval" and also gives 5–60 minutes against a 60–1440 minute interval. The chapter keeps 5 to 60 minutes, only with Remediate. Quiz 63 Q10 does not depend on whether the pair is valid.
- **Agentless plug-in removal** (the flow removes it, while General Settings recommend keeping "Remove Agentless Plugin after each run" disabled): the chapter keeps only the General Settings statement.
- **Posture mTLS redirect ACL example** in the 3.5 Compliance chapter (permits PSN ports in a redirect ACL): its patch level is unclear and it is not used.
- **Root CA regeneration status page**: a 3.5 patch 5 feature (release notes). Not taught.
- **9800 default CoA port and the GUI name of `nac`**: not taught, unchanged.
- **Bank**: no question contradicts the corrected chapters. The bank's 443 entries are distractors or are not in redirect ACLs, and the TACACS+ over TLS questions already rest on the documented port mismatch.
