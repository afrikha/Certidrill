# FIX-sise-bank-byod — correction pass, SISE question bank, domain `byod`

Date: 2026-12-15. Scope: `content/sise/questions/byod/` (102 files, 5.1.1–5.4.1). Ids, objectives, types, difficulty and `status: draft` are unchanged. No file was created or deleted.

I read all 102 questions and checked them against the Cisco pages below. I downloaded the full pages from www.cisco.com because WebFetch cuts the long ISE chapters short. The pages:
- ISE 3.5 Administrator Guide: Basic Setup, BYOD, Segmentation, Compliance, Guest and Secure WiFi, Secure Access, Asset Visibility, Deployment, Maintain and Monitor.
- ISE 3.5 PSN port reference.
- Catalyst 9800 17.15 Central Web Authentication chapter.
- Catalyst 9300 IOS XE 17.15: Web-Based Authentication, RADIUS, CoA Support and the Security command reference.
- Tech notes 213919, 213920, 222841 and 217161.

Checks:
- `npm run -s content:validate -- --cert sise --prefix sise-5` gives 102 files, 0 problem(s), 0 warning(s).
- `CERT=sise npx tsx factory/validate.ts --prefix sise-5` gives 0 problem(s).

## Changed files

- `sise-5a-cfg-coa-port-firewall.yaml`: the WLC1 port on which CoA is received is now stated in the stem (UDP 1700). Cisco 9800 and IOS XE pages show `aaa server radius dynamic-author` but give no default listening port. The answer now rests on two things: the CoA direction, and the ISE 3.5 port table ("RADIUS Change of Authorization (CoA) send: UDP port 1700"). Distractor a now has the right port but the wrong direction. I added a reference to the 9800 CWA chapter.
  - https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/install_guide/b_ise_Installation_Guide_35/b_ise_InstallationGuide_chapter_7/r_cisco_ise_policy_service_node_ports.html
  - https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-15/config-guide/b_wl_17_15_cg/m_vewlc_central_web_authentication.html
- `sise-5b-template-name-authz.yaml`: the answer used to depend on the default template name, which the ISE 3.5 guide writes two ways. The BYOD template is now a custom template named `BYOD_EAP_Template`, and the answer is `CERTIFICATE:Template Name EQUALS BYOD_EAP_Template`. The template name extension, OID 1.3.6.1.4.1.9.21.2.5, is confirmed.
  - https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_basic_setup.html
- `sise-5b-default-templates-match.yaml`: the explanation no longer claims that the BYOD flow uses `EAP_Authentication_Certificate_Template` by default, which is not stated. It now says the names are those of the 3.5 list. The matching rests on each template's stated purpose. Source: the Basic Setup URL above.
- `sise-5b-blackhole-acl-missing.yaml`: the exhibit title no longer names the profile `Blackhole_Wireless_Access`. The guide names it that way in Segmentation and `Block_Wireless_Access` in Basic Setup. It is now "the default block-list authorization profile". The BLACKHOLE ACL and the attributes are as in Basic Setup.
- `sise-5b-intermediate-ca-order.yaml`: the distractor item no longer quotes the "Regenerate Root CA For All Nodes" button, one of the contested root CA regeneration labels. It now reads "Regenerate the ISE root CA chain from the Certificate Signing Requests page". Source: Basic Setup.
- Issued-certificates page path: the guide gives two paths, "Endpoint Certificates" and "Certificate Authority > Issued Certificates". The page is now described neutrally (the list of certificates issued by the internal CA) in these files. Source: Basic Setup.
  - `sise-5b-admin-revoke-session.yaml`: stem and explanation b.
  - `sise-5b-issued-certs-retention.yaml`: stem and explanations. The 30-day deletion note is confirmed in the Issued and Revoked Certificates section.
  - `sise-5b-compromised-psn-revoke.yaml`: explanation.
  - `sise-5b-reinstate-stolen.yaml`: option c.
  - `sise-5b-stolen-profile-only.yaml`: option a.
  - `sise-5b-portal-user-filter.yaml`: option b and its explanation.
- `sise-5b-delete-permanent.yaml`: rewritten as a near-duplicate. Three 5.4.1 questions had the same decision: delete the endpoint from the Admin portal Endpoints window. The other two, `sise-5b-device-added-by-other` and `sise-5b-portal-user-filter`, are kept. This file now tests the Registered Endpoints report: endpoints registered through the device portals by a specific user over a period. Only distractors had tested it before. The quizzes already test the global device limit, so I did not use it. Its counterpart `sise-5b-my-devices-audit-report` has a different answer, and each is correct for its own stem.
  - https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_byod.html
  - https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_maintain_monitor.html
- `sise-5a-cfg-switch-redirect-acl.yaml`: explanation c no longer relies on "HTTPS interception for the CWA redirect is not supported", a point on which Cisco pages disagree. It now uses the documented redirect-ACL permit/deny behaviour and the fact that web-based authentication uses the HTTP server.
  - https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_web_based_authentication.html
- `sise-5a-cfg-no-resource-allow.yaml`: explanations a and c no longer say that native supplicants are supported "only" on four operating systems. The 3.5 Compliance chapter also documents Chromebook onboarding. They now say Cisco documents native supplicant provisioning for macOS, Windows, iOS and Android. The "Allow Network Access" and "Apply Defined Authorization Policy" labels are confirmed in Compliance.
  - https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_compliance.html
- `sise-5b-lost-block-conditions.yaml`: the explanation adds that a BYODRegistration No condition also matches devices deleted from My Devices (QZ-sise-53 report). Option d stays correct: the BYOD chapter suggests "the Blocked List identity group or the endpoint:BYODRegistration attribute". Source: the BYOD URL above.

## Checked, no change needed

- Ports in the 3.5 PSN table:
  - 8084 for Android EST, which must be in the redirect ACL;
  - Google Play on 443;
  - 8443 for the wizard;
  - 8905 for supplicant provisioning;
  - the admin certificate presented on 8905;
  - 8444 as the Blocked List portal default.
- OCSP responder on 2560: no answer depends on which CA signs its certificate.
- Certificate rules in Basic Setup:
  - ECC curves, P-384 default, Android 6.0 and P-192, ECC only with the internal CA, EST for ECC;
  - validity 1 to 730 days;
  - UTF-8 in template fields, and `+`/`*` in the CN;
  - ECDSA and RSASSA-PSS Admin certificates;
  - Days to Expiry 0–15 and Is Expired;
  - Windows renewal only before expiry;
  - the CRL reason for the CWA redirect;
  - UCC or wildcard certificate for iOS renewal;
  - SCEP failover after three unanswered requests;
  - application configure ise options 7 and 8;
  - deregistering a PSN for a host name change;
  - importing the chain of another deployment.
- BYOD chapter:
  - lifecycle attribute values (Lost, Stolen, Reinstate, Delete);
  - the device portal task table;
  - My Devices with no authorization needed;
  - the Retry URL and its default;
  - Android 11 or Broadcast SSID;
  - NAM not supported;
  - the GPO alternative when users have no admin rights;
  - macOS 10.15;
  - the three-certificate chain limit;
  - iOS manual connection in dual SSID.
- Segmentation default rules and smart conditions (Employee_Onboarding and Employee_EAP-TLS disabled, MAC_in_SAN, BYOD_is_Registered).
- Guest chapter: Originating URL and guest device compliance with BYOD.
- 9800 CLI lines, from tech notes 213920 and 213919.
- Retired names: none found (Cisco Secure Client and 9800 names are used).
- Reference titles: all 15 distinct titles match the page titles.

## Not confirmed / left as is

- **9800 default CoA listening port**: not stated on any fetched 9800 or IOS XE page; the 9300 guide documents only the `port` command under `aaa server radius dynamic-author`. The question no longer depends on it.
- **OCSP responder certificate signer**: Cisco pages disagree.
  - The 3.5 guide says the Node CA of the PAN signs the PSN certificates.
  - The 3.5 export example shows the OCSP certificate issued by the Self-Signed CA.
  - Tech note 217161 differs again.
  `sise-5b-ca-keys-import-secondary` keeps the guide's export output layout, Issuer lines included, because the answer (option 8) does not depend on the signer. No other question names the signer.
- **Default policy rule and group names**: Segmentation shows "Wireless Black List Default", "Blocklist" and "Blackhole_Wireless_Access"; Basic Setup says "Wireless Block List Default" and "Block_Wireless_Access". The exhibit of `sise-5b-wired-lost-default-rule` keeps the Segmentation row as written there. Its answer, a rule for wired requests from the Blocked List group, does not depend on these names.
- **Default template names in `sise-5b-default-templates-match`**: the items keep the three names of the 3.5 list. The decision rests on each template's purpose, not on the spelling.
- **MDM Actions location** (enhanced endpoint listing vs Work Centers): no byod question refers to admin-side MDM Actions. `sise-5b-mdm-remove-settings` uses the employee actions in My Devices, which are confirmed in the BYOD chapter. Nothing to change.
- **Exhibit layout**: the only command-output exhibit is in `sise-5b-ca-keys-import-secondary`, and it copies the guide's layout. The other exhibits are ISE GUI field lists and rule tables, or configuration lines confirmed on Cisco pages.
