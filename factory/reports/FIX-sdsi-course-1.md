# FIX-sdsi-course-1: SDSI course, chapters 11 to 16, and their quizzes (2026-12-23)

7 files changed: 6 chapters, 1 quiz. `check-cert`: 0 problems. `check-quiz`: 0 problems, 0 warnings. `content:validate -- --cert sdsi`: nothing in these files; it still reports 5 quizzes not written yet (36, 41 to 44) and 1 warning on the reference of `sdsi-3b-admin-reads-mail`. No answer key, id, objective, type or difficulty changed; everything stays `status: draft`. No bank question changed: no correction makes one wrong. The option id `pow` in quiz 11 is kept.

## Changed files

- `chapters/11-design-method-endpoints.en.md`: disk encryption protects a computer that isn't started or is in encrypted hibernation (table, exam trap, decision table, key point), https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-111.pdf ; repair segment, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-46r2.pdf ; what follows isolation, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf ; application control against misused remote control tools, https://attack.mitre.org/techniques/T1219/ ; channels of a virtual desktop, https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-remotedesktopservices
- `chapters/12-identity-continuous-trust.en.md`: push with proximity verification is attributed to Duo and dated, with the different position of NIST (text and key point), https://duo.com/docs/authentication-methods-security-guide ; Backup Eligible and Backup State, notification at recovery, independent sessions, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf (3.1.3, 4.6, 5, appendix B) ; emergency access outside the MFA service, https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access
- `chapters/13-email-threats.en.md`: one aligned result is enough and two unaligned passes fail, verification in new reports, separate policy of a subdomain, https://www.rfc-editor.org/rfc/rfc9989.html ; domains that never send mail, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-177r1.pdf ; impersonation protection, partners included, https://learn.microsoft.com/en-us/defender-office-365/anti-phishing-policies-about ; quarantine during the analysis, https://www.cisco.com/c/en/us/td/docs/security/esa/esa15-0/user_guide/b_ESA_Admin_Guide_15-0/b_ESA_Admin_Guide_12_1_chapter_010001.html
- `chapters/14-hybrid-workers-saas.en.md`: **error corrected**, SP 800-215 speaks of misconfigurations in IaaS and cloud servers, not in SaaS, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-215.pdf ; applications excluded by the Zero Trust Access module, https://www.cisco.com/c/en/us/td/docs/security/vpn_client/anyconnect/Cisco-Secure-Client-5/admin/guide/b-cisco-secure-client-admin-guide-5-1/zta-module.html ; place of the VPN gateway and external network for personal devices, SP 800-46r2 (3.2, 2.3) ; order of the migration, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf (7.3) ; five SaaS needs: https://learn.microsoft.com/en-us/entra/identity/app-provisioning/user-provisioning , https://learn.microsoft.com/en-us/defender-cloud-apps/posture-overview (read, not linked: path not accepted by `lib/vendors.ts`), https://learn.microsoft.com/en-us/sharepoint/control-access-from-unmanaged-devices , https://learn.microsoft.com/en-us/purview/audit-log-retention-policies , https://learn.microsoft.com/en-us/purview/double-key-encryption
- `chapters/15-iot-ot.en.md`: one pre-shared key per device, https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/216130-configure-catalyst-9800-wlc-ipsk-with-ci.html ; IPS in line with a device that can't be patched, path of an update, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf (5.2.5.2, 6.2.11)
- `chapters/16-data-center-multicloud.en.md`: temporary credentials for servers of the data center, https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_non-aws.html ; outbound rules by domain name, https://docs.aws.amazon.com/network-firewall/latest/developerguide/stateful-rule-groups-domain-names.html ; shared service in one place only (design reasoning, no page says it in these words)
- `quizzes/14-hybrid-workers-saas.yaml`: `sdsi-qz-14-04`, the stem says that the proxy can add information to the sign-in for the provider, on which the answer rests. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/tenant-restrictions

## Quizzes reread without a change

11, 12, 13, 15 and 16 (50 questions): the deciding facts named in the doubts of the QZ reports are in the stems or exhibits, and the chapters now teach the points that the reports list.

## Not confirmed / left as is

- CISA page on SCuBA: refused with a 403, not requested again. Chapter 14 describes posture management without naming that project; `sdsi-1b-settings-that-drift` still cites the page, read by an earlier agent.
- The three words of topic 1.1.a (on-network, off-network, remote) and "continuous trust" have no Cisco definition: chapter 11 says that its reading is its own.
- Text of IEC 62443 not free: definitions unchanged. Browser access protocols, client-to-client ZTNA and loss of a policy manager: still not stated as facts.
- Order "back up at the stop, install, verify": SP 800-82 asks for a test, a planned stop and a recovery plan; the exact order is design practice.
- Length by `wc -w` (table bars and addresses included): 2,352, 2,248, about 2,240, 2,366, 2,131, 2,029. Chapters 11 and 14 are above 2,200; without bars and addresses, about 2,110 and 2,200.

## Priority for the human review

1. Chapter 12: Duo and NIST classify the push with proximity verification differently.
2. Chapter 13: the two cases where `reject` suits (RFC 9989, 7.4: DKIM signature necessary).
3. Chapter 14: the list of five SaaS needs, and the order of the migration steps.
4. Chapter 15: IPS in line for a device that can't be patched, against the rule of detection only inside the plant.

## Method

Each `www.cisco.com` fetch (three) was alone in its message; WebFetch returns extracts. The other pages were downloaded to the scratch folder and searched for the point, not read in full. No git command. The `learn.microsoft.com` pages carry a pointer to an index for language models (`llms.txt`): ignored.
