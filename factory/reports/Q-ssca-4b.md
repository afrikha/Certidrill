# Q-ssca-4b — QUESTIONS, SSCA domain `access` (2026-12-22)

41 questions, prefix `ssca-4b-`, in `content/ssca/questions/access/`: 23 on 4.3.1 (`dlp-*`), 18 on 4.4.1 (`casb-*`). Types: single 30, multi 7, dragdrop 3, ordering 1. Difficulty: 10 easy, 21 medium, 10 hard. 14 questions have exhibits. The correct answer is the longest option in 4 of 30 `single` questions; positions a7 b7 c9 d7.

Check: `CERT=ssca npx tsx factory/validate.ts --prefix ssca-4b-` → 0 problem(s).

## Sources (read 2026-12-22)

`CSA` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`

- DLP: `CSA`data-loss-prevention-intro/ (add_a_real_time_rule..., add-a-saas-api-rule, manage-data-protection-policies, discovery_scan, c_Manage_Global_Configuration_DLP), data-classifications-intro/ (create_a_data_classification, copy_and_customize_a_built-in_data_classification, create_an_exact_data_match_identifier, create_an_indexed_document_match_identifier), built-in-data-identifiers-intro/built-in_data_identifiers.html, dlp-report-intro/data_loss_prevention_report.html, saas-api-data-loss-prevention-intro/manage-saas-api-dlp.html.
- CASB: `CSA`app-reports-intro/ (app-discovery-report, third-party_apps_report), app-risk-profiles-intro/manage_app_risk_profiles.html, internet-access-rules-intro/add_an_internet_access_rule.html, internet-saas-resource-intro/ (manage-application-lists, manage-tenant-controls), cloud-malware-protection-intro/ (manage_cloud_malware_protection, enable_..._for_microsoft_365_tenants, cloud_access_security_broker_protection_for_google_drive_and_microsoft_365), cloud-malware-report-intro/cloud_malware_report.html; Microsoft Learn, tenant-restrictions (v1).

Every `www.cisco.com` page was read with one WebFetch alone in its message. WebFetch returns extracts made by a small model: the pages were not read raw. Reference titles are the article names shown in the help menu or in the extracts; check them against the page titles in the FIX pass.

## Doubts and contradictions between Cisco pages (no question depends on them)

- **Proximity distance:** 10 terms on the policy page, 20 on the identifiers page. `dlp-threshold-and-proximity` gives "close enough" in the exhibit.
- **Length of a custom regular expression:** 150 characters in the limits, 3 to 1,000 in the procedure.
- **Outlook in SaaS API rules:** the rule page says "outgoing" in its notes and "incoming" in the search options.
- **Delete action:** Webex only, or Webex and Slack, according to the page or the section.
- **Restored malware file:** "cannot be quarantined again" and "is quarantined again" are on the same page.
- **Quarantine folder of Cloud Malware:** `Cisco_Quarantine_Malware` or `Cisco_Quarantine/DLP`.
- **Revoke Access:** the general description says that it removes all external and internal users; the table by platform gives only the public link and the organization-wide link for OneDrive and SharePoint. `dlp-onedrive-revoke-limit` follows the table and shows the options in the exhibit: to reread first in the review.

## Points to recheck in the review

- `dlp-custom-regex`: the forbidden constructs (`^`, `$`, `.*`) and the escaped dash were quoted from the page. The page extract doesn't mention `[0-9]` or `{6}`, only "basic Java regex"; all the options use them.
- `casb-tenant-guest-access`: the effect on guests comes from Microsoft Learn, for version 1.

## Chapter to complete / correct

- **43**, section "Configuring a SaaS API rule", callout "'External partners must lose access, but the owner must keep working on the file' is **Revoke Access**": true for Google Drive and Dropbox, but on OneDrive and SharePoint the action removes only the public link and the organization-wide link, and on Box only the public link. Complete the table row "Revoke Access". Source: `CSA`data-loss-prevention-intro/add-a-saas-api-rule.html
- **43**, same table: Monitor is the only action for AWS S3, Azure Storage, Confluence, GitHub, Jira and Outlook. Same source.
- **43**, "Tuning": add threshold (total occurrences) against unique threshold (different values), the rule "threshold reached and at least one occurrence near a keyword", the limits of custom patterns, and "machine learning identifiers do not work on form data". Source: `CSA`built-in-data-identifiers-intro/built-in_data_identifiers.html
- **43**, "Configuring a Real Time rule": add that a size used alone applies whatever the content, that other criteria are not scanned with a minimum above 50 MB, that a password-protected file can still match on its name, and that no email can be sent for network or tunnel identities. Source: `CSA`data-loss-prevention-intro/add_a_real_time_rule_to_the_data_loss_prevention_policy.html
- **43**, "IDM": add the monitor mode of the indexer (check every ten minutes). Source: `CSA`data-classifications-intro/create_an_indexed_document_match_identifier.html
- **43**, "Endpoint channels": fail-open and fail-close can be set per channel; without an internet connection, the module blocks by default. Source: `CSA`data-loss-prevention-intro/c_Manage_Global_Configuration_DLP.html
- **44**, "Cloud Malware protection": the Microsoft 365 quarantine doesn't apply to Outlook (monitor only); an application can't be added to an authorized tenant (revoke, then authorize again); prerequisites (licensed Global Admin service account, audit logging). Source: `CSA`cloud-malware-protection-intro/enable_cloud_access_security_broker_protection_for_microsoft_365_tenants.html
- **44**, "Controlling applications in a rule": 3 to 10 packets are inspected before an application is identified, so a few packets pass even with Block. Source: `CSA`internet-access-rules-intro/add_an_internet_access_rule.html
- **44**, "Tenant controls": Microsoft 365 Compatibility works with tenant controls, because the login domains are still decrypted. Source: `CSA`internet-saas-resource-intro/manage-tenant-controls.html

## Other notes

- Batch 4a had no file in `content/ssca/questions/access/` when this one was finished: compare them in the bank pass (decryption, Do Not Decrypt lists, first packets). 4c, 4d and 4e have no common subject.
- Close to 3b, with other decisions: `casb-m365-compatibility` (tenant control kept) and `ssca-3b-m365-compatibility` (file inspection lost); `casb-label-restart-review` and `ssca-3b-discovery-label`; `dlp-ml-form-data` and `ssca-3b-source-code-rule`.
- Near subjects in SCOR, with other decisions: password-protected files, executables, revoke access, Cloud Malware, OAuth.
- No access was refused, and no instruction addressed to an AI was seen in the pages.
