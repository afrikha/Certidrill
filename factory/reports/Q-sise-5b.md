# Q-sise-5b — SISE questions, domain byod (5.3.1, 5.4.1)

Date: 2026-12-15. Written for Cisco ISE 3.5, English only, every question `status: draft`.

## Result

- 50 files in `content/sise/questions/byod/`, prefix `sise-5b-`: 5.3.1 = 25, 5.4.1 = 25.
- Types: single 37, multi 8 (one "Choose three"), dragdrop 3, ordering 2. Difficulty: 13 easy, 25 medium, 12 hard.
- Exhibits in 14 questions (GUI settings in the "Field ..... value" style of the existing SISE bank, authorization rules, endpoint attributes, one CLI output).
- Checks: `CERT=sise npx tsx factory/validate.ts --prefix sise-5b-` gives 0 problems; `npm run -s content:validate -- --cert sise --prefix sise-5b-` gives 0 problems and 0 warnings.

## Sources (fetched 2026-12-15)

- ISE 3.5 Administrator Guide chapters: Basic Setup (ISE CA service, templates, CA key backup, revocation, OCSP, renewal), Bring Your Own Device (BYOD) (portals, My Devices, lifecycle attributes, device limit), Segmentation (default authorization rules, smart conditions), Asset Visibility (certificate authentication profiles), Compliance (native supplicant profile settings), Maintain and Monitor (reports).
- Tech notes 217161 (Understand ISE Internal Certificate Authority Services, ISE 3.0), 222721 (EAP-TLS on 9800 with the ISE internal CA), 200534 (Certificate Provisioning portal, ISE 2.0, background only, not cited).
- WebFetch summarizes these large chapters and does not reach the CA section of the Basic Setup chapter (the converted text stops before it, as C-sise-5 found). I therefore downloaded the same www.cisco.com pages with curl through the proxy and read the full text. WebFetch was used for the BYOD chapter, to locate the tech notes and to check titles.

## Overlap with sise-5a (written at the same time)

Six of my first questions tested the same decision as sise-5a questions, so I replaced them: Android EST with a static FQDN, then SCEP (sise-5a-cfg-android-est-fqdn); EST troubleshooting checks (sise-5a-cfg-est-checks); the Pending status (sise-5a-comp-pending-status); the device limit setting (sise-5a-uc-device-limit); the certificate authentication profile with Subject - Common Name (sise-5a-cfg-cap-identity); and the single Blocked List portal (a false statement in sise-5a-uc-portal-access-statements). The My Devices FAQ multi no longer uses "My Devices is down when the PAN is down" (sise-5a-comp-pan-down-mydevices). Partial overlaps remain:
- `sise-5b-ca-hierarchy-match` names the Endpoint Sub CA of the PSN (cf. sise-5a-comp-endpoint-ca).
- `sise-5b-template-name-authz` and sise-5a-cfg-registered-condition both separate certificate populations, but with different answers (Template Name vs BYOD_is_Registered).

The architecture batch already tests that CA keys must be restored on a secondary PAN (sise-1a-internal-ca-secondary-pan). `sise-5b-ca-keys-import-secondary` tests the import step instead: option 8, the file name and the key.

## Doubts and decisions

1. **OCSP responder certificate issuer.** The ISE 3.5 guide says the Node CA (self-signed CA) of the PAN issues it. Tech note 217161 says that since 3.1 patch 2 and 3.2 the Endpoint Sub CA of the same node issues it. No question depends on the issuer: the dragdrop describes the OCSP certificate only by its port, 2560.
2. **Template menu path.** One 3.5 procedure says "Administration > System > CA Service > Internal CA Certificate Template", another "Certificates > Certificate Authority > Certificate Templates". No question uses either path.
3. **Default EAP template name.** The 3.5 list says EAP_Authentication_Certificate_Template; a step in the same guide says "EAP Certificate Template". The questions use the list name.
4. **Blocked List group name.** The BYOD chapter says "Blocked List"; the Segmentation default rule shows "Endpoint Identity Groups:Blocklist". Prose uses Blocked List. The exhibit of `sise-5b-wired-lost-default-rule` copies the Segmentation row.
5. **Lost devices and BYOD_is_Registered.** Marking a device Lost sets BYODRegistration to No. A rule containing BYOD_is_Registered (such as the default Employee_EAP-TLS rule) would therefore stop matching it, yet the guide says a lost device keeps access unless a blocking rule is added. Lifecycle stems use permit rules without BYOD_is_Registered so that both statements hold. The guide's own example for blocking lost devices ends in "THEN BYOD" (it looks like a typo) and is not quoted.
6. **Stolen device onboarded with a profile only.** `sise-5b-stolen-profile-only` uses the guide's example rule (Blocked List AND BYOD_is_Registered → DenyAccess). The guide does not state the BYODRegistration value after Stolen.
7. **Patch-only features avoided.** Root CA regeneration buttons and status page, ACME automatic renewal (3.5 patch 5) and the default purge rules (patch 5) appear in no option. ACME distractors were replaced.
8. **Renewal ordering.** `sise-5b-renewal-config-order` follows the order of Cisco's procedure (allowed protocols, CWA profile, rule, guest portal). The stem says "in the order of Cisco's procedure", because the first and last steps are technically independent.
9. **Exhibit layouts.** The CLI exhibit of `sise-5b-ca-keys-import-secondary` copies the export output shown in the 3.5 guide; only the host names and serial numbers are changed. The other exhibits are GUI excerpts with documented labels (for example Display Certificates Renewal Message, the allowed-protocols check box, the Overview fields). `$UserName$` as the template CN comes from tech note 222721.
10. **iOS SAN wording.** In `sise-5b-admin-cert-blocks-ca`, distractor d (an Admin certificate with the DNS name and the IP address in the SAN) relies on a BYOD-chapter note that uses an odd menu path ("Administration > Administration > Certificates > System Certificates > Default Self-Signed Certificate"). The distractor stays clearly harmless either way.
11. **Certificate Provisioning portal.** The rule on admin access (a network access user in the Super Admin or ERS Admin group, not an internal admin user) and the rule that other users generate certificates only for themselves come from the 3.5 BYOD chapter. The 2.0 tech note says the same.
12. **Windows renewal.** The guide says Windows devices renew only before expiry. Questions rely on that and on nothing else about Windows remediation.
