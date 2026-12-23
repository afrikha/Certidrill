# FIX-cbrcor-course-2: course correction pass, CBRCOR chapters 22 to 27 (2026-12-22)

Changed: the six chapters and quiz 26 (references only). Checks: `check-cert` 0 problem for the six chapters; `check-quiz` 0 problem, 0 warning for quizzes 22, 26 and 27; `content:validate` 0 problem, 0 warning. No answer changed. No question of the bank becomes wrong.
Length: 120 to 300 words added per chapter (chapter 26 has the largest increase, chapter 24 the smallest).

"Text file" means that the statement was read in the PDF text saved by an earlier task of this wave. "Not reopened" means that the source comes from the Q, QZ or FIX report named, and this pass did not open it again.

## The known points

- 22, XCCDF score: corrected. In the default and flat scoring models, `notchecked`, `notapplicable`, `informational` and `notselected` are left out of the count. Every other result is counted, and only `pass` (and `fixed`) gives a point, so `error` lowers the score. The sentence "the 91% hides both" is gone. https://csrc.nist.gov/pubs/ir/7275/r4/upd1/final (7.3.2, text file). The three bank questions on XCCDF agree.
- 27, `detection_filter`: corrected to "more than 30 matches". The count is the maximum allowed, and the rate "must be exceeded". https://docs.snort.org/rules/options/post/detection_filter , https://www.snort.org/faq/readme-filters . Quiz 27 question 7 and `cbrcor-2f-dr-threshold-unreachable` already said this.
- Quiz 26, question 5: reference added, "browser-only access with no ability to download, print, or sync files". https://learn.microsoft.com/en-us/sharepoint/control-access-from-unmanaged-devices
- Quiz 26, question 7: the reference "Secure data with Zero Trust" is replaced by the page that gives the order (simulation without tips and tuning, then tips, then enforcement). https://learn.microsoft.com/en-us/purview/dlp-overview-plan-for-dlp

## Chapter 22

- Image not applied by a restart; replacement in batches: https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-overview.html (the restart is a deduction)
- Differences compared with the approved changes: https://csrc.nist.gov/pubs/sp/800/128/upd1/final (not reopened in detail, QZ-22)
- Sysprep before the capture, no repair afterward: https://learn.microsoft.com/en-us/troubleshoot/windows-server/setup-upgrade-and-drivers/windows-installations-disk-duplication
- SSH host keys: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/building-shared-amis.html
- `exit 0`: https://developer.hashicorp.com/packer/docs/provisioners/shell (not reopened, Q-2a)
- Deprecated image still launched by a template: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-deprecate.html
- Level given by the scanner, passive discovery: https://csrc.nist.gov/pubs/sp/800/115/final (4.1, 4.3, text file). "Tested" controls, the backported fix and the separate test of a custom application: deductions (Q-2a, QZ-22)
- Change at a point shared by several paths: deduction, tested by quiz 22 question 10
- Legacy mail protocol without a second factor: https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-legacy-authentication

## Chapter 23

- SCuBA row: https://www.cisa.gov/resources-tools/services/secure-cloud-business-applications-scuba-project
- SP 800-190 and SP 800-82 row: scope only (not reopened, Q-2a)
- Military checklist to tailor, comparison of checklist versions: https://csrc.nist.gov/pubs/sp/800/70/r5/final (text file)
- Patch lost after a restore: https://csrc.nist.gov/pubs/sp/800/40/r4/final (2.3.4, text file). Scan without credentials: https://csrc.nist.gov/pubs/sp/800/115/final (4.3)
- Smart Install disabled after a zero-touch installation: https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html
- SSH on all the vty lines: https://www.cisco.com/c/en/us/support/docs/security-vpn/secure-shell-ssh/4145-ssh.html
- SMBv2 and SMBv3 disabled together: https://learn.microsoft.com/en-us/windows-server/storage/file-server/troubleshoot/detect-enable-and-disable-smbv1-v2-v3
- `list-dependencies` limited to loaded units, stopped unit triggered again: https://man7.org/linux/man-pages/man1/systemctl.1.html
- Whole business cycle, connections of the scanner: deduction, tested by quiz 23 question 8
- Network connections collected before processes: https://csrc.nist.gov/pubs/sp/800/86/final (5.2.1.3, text file)

## Chapter 24

- Private VLAN isolates at Layer 2 only: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-14/configuration_guide/vlan/b_1714_vlan_9300_cg/configuring_private_vlans.html
- DHCP snooping bindings after a reload: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/ip/b_1715_ip_9300_cg/configuring_dhcp.html
- SNMPv3 `auth` without encryption: https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html
- Client without an address sends from 0.0.0.0: https://www.cisco.com/c/en/us/support/docs/ip/dynamic-address-allocation-resolution/27470-100.html
- Stateless line and stateful firewall: https://csrc.nist.gov/pubs/sp/800/41/r1/final (2.1.2, text file)
- Indirect path to the CDE: https://listings.pcisecuritystandards.org/documents/Guidance-PCI-DSS-Scoping-and-Segmentation_v1.pdf (3.1, 4, text file)

## Chapter 25

- Purchased product: "only DAST is possible" corrected, because other tests don't need the source either. https://docs.gitlab.com/user/application_security/dast/ (not reopened, QZ-25)
- DAST and sign-in: https://docs.gitlab.com/user/application_security/dast/browser/ says to set up authentication for the pages behind a sign-in; the sentence on a failed sign-in is a deduction
- Push protection refuses the push, not the commit, and examines the changes of the commits: https://docs.gitlab.com/user/application_security/secret_detection/secret_push_protection/
- Single private registry: https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html
- Response to a compromised package: same page for the secrets and the pinning; the order is a deduction (FIX-bank-techniques-1)
- Component missing from an SBOM: https://cheatsheetseries.owasp.org/cheatsheets/Dependency_Graph_SBOM_Cheat_Sheet.html
- Signature after the compromise of a build server: https://cheatsheetseries.owasp.org/cheatsheets/Software_Supply_Chain_Security_Cheat_Sheet.html supports the isolated builds and the hardened signing system; the revocation and the new build are deductions
- Hash of the session value: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html

## Chapter 26

- Authentication before the start of the system: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-111.pdf (3.2, text file)
- Sanitization of equipment that leaves: https://csrc.nist.gov/pubs/sp/800/88/r2/final (abstract only)
- Threshold on occurrences or on different values: https://www.cisco.com/c/en/us/support/docs/security/secure-email-threat-defense/226070-how-to-configure-an-email-dlp-policy-in.html
- Endpoint DLP, channels, actions and offline protection: https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/edlp-secure-client-intro/c_Manage_EDLP_Using_Cisco_Secure_Client__1.html
- First matching policy, outgoing messages only, context near the number: https://www.cisco.com/c/en/us/td/docs/security/esa/esa15-0/user_guide/b_ESA_Admin_Guide_15-0/b_ESA_Admin_Guide_12_1_chapter_010010.html . This page also confirms the risk factor and the primary actions, which C-cbrcor-3 had read only in a search extract.
- Protected attachment recognized: https://www.cisco.com/c/en/us/td/docs/security/esa/esa15-0/user_guide/b_ESA_Admin_Guide_15-0/b_ESA_Admin_Guide_12_1_chapter_01010.html
- Object-level authorization: https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/
- Output control (SI-15), search criteria (AU-12(4)), tainting (SI-20): https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf (text file). The maximum number of records is an application of SI-15, not its text.
- Service account accepted only from the application server: https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html
- Anonymized data for system tests: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf (4.2.4, text file)
- Real Time rules also cover files sent to external devices: https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/data-loss-prevention-intro/manage-data-protection-policies.html
- List of permitted tenants added by a proxy: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/tenant-restrictions
- Public access blocked at account level: https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html

## Chapter 27

- DMARC as the condition of an email exception: https://www.rfc-editor.org/rfc/rfc9989.html
- Risk score: https://help.splunk.com/en/splunk-enterprise-security-8/user-guide/8.6/mission-control/analyze-risk-with-risk-based-alerting-in-splunk-enterprise-security
- Two event IDs need a correlation: https://sigmahq.io/docs/meta/correlations.html
- `http_uri` and `http_raw_uri`: https://docs.snort.org/rules/options/payload/http/uri
- `flow:to_client`: https://docs.snort.org/rules/options/non_payload/flow
- Cost of index time: https://help.splunk.com/en/splunk-enterprise-security-8/administer/8.6/detections/specify-the-time-to-run-detections-in-splunk-enterprise-security . Length of the window and of the throttle: arithmetic, tested by quiz 27 question 9
- Throttle on a missing field: https://help.splunk.com/en/splunk-enterprise-security-8/administer/8.6/detections/create-event-based-detections-in-splunk-enterprise-security . The fields that remain after `stats`: not reopened (QZ-27)

## Not confirmed / left as is

- "All destinations together" (`track by_src`): literal reading of the Snort documentation (one count for each source address), as in quiz 27 question 7. No rule was run.
- The Snort FAQ says that the filter is evaluated just after the pattern matching; the Snort 3 guide says last. The chapter follows the Snort 3 guide.
- AI Guardrails and Email DLP rules of Secure Access: not added, no question relies on them.
- Quiz 26 question 6: no cited page covers the label on unreadable files (already noted in QZ-26). Answer unchanged.
- Quiz 27 question 2 still cites the Microsoft page of event 4688, as the pipeline note asks.
- Quiz 22 question 2: the cited Cisco page says "only limited access" for a noncompliant station and describes remediation actions, but no separate remediation server. Answer unchanged.
- Gap types, rating rules, order of a gate, DLP rollout order and tuning levers remain judgment, as the C reports say.
- No site refused access.
