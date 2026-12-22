# C-ssca-5 — chapters 36, 41, 42, 43 (2026-12-22)

Files: `content/ssca/course/chapters/` `36-secure-workload-policy-lifecycle.en.md` (3.7.4, 3.7.5), `41-dns-security.en.md` (4.1.1), `42-secure-web-gateway.en.md` (4.2.1), `43-data-loss-prevention.en.md` (4.3.1). Each at most 2,200 words (`wc -w`). `check-cert.ts` on the four chapters: 0 problems.

## Pages read (WebFetch, answers are extracts made by a small model, not raw pages)

`CSA` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`

- 36: Secure Workload 4.0 user guide, `.../secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/manage-policy-lifecycle-in-secure-workload.html`; SaaS 4.0 guide, `m-policy-enforcement-with-agents.html`, `m-flows.html`; `get-started-with-cisco-secure-workload.html`.
- 41: `CSA`network-requirements-intro/dns-network-requirements.html, basic-network-setup-intro/manage-registered-networks.html and manage_internal_networks.html, virtual-appliances-intro.html and virtual-appliances-intro/local_dns_forwarding.html, internet-security-secure-client-intro/manage-cisco-secure-client-internet-security.html and dns_protection_status.html, internet-security-intro/manage_internet_security.html, threat-categories-intro/manage_threat_categories.html, internet-saas-resource-intro/manage-content-categories.html and manage_destination_lists.html, notification-pages-intro/manage_notification_pages.html; Umbrella notes 224912 (DNS over HTTPS) and 224765 (Windows DNS forwarding).
- 42: `CSA`internet-access-rules-intro/get_started_with_internet_access_rules.html, security-profiles-intro/security_profiles_for_internet_access.html, traffic-decryption-intro/manage_traffic_decryption.html, certificates-intro/certificates_for_internet_decryption.html, access-policies-intro/manage_global_settings_for_access_rules.html, pac-files-intro/manage_pac_files.html, file-inspection-analysis-intro/manage_file_inspection_and_file_analysis.html, file-type-controls-intro/manage-file-type-control.html, internet-security-secure-client-intro/swg_protection_status.html.
- 43: `CSA`data-loss-prevention-intro/ (manage-data-protection-policies, add_a_real_time_rule_to_the_data_loss_prevention_policy, add-a-saas-api-rule, discovery_scan, c_Manage_Global_Configuration_DLP), data-classifications-intro/ (create_a_data_classification, create_an_exact_data_match_identifier, create_an_indexed_document_match_identifier), saas-api-data-loss-prevention-intro/manage-saas-api-dlp.html.

`securitydocs.cisco.com` returned only its menu, at every offset tried: use the `CSA` pages.

## Doubts (no question may depend on them)

- **36, enforcement:** the enforcement section of the lifecycle page is beyond the text WebFetch returns. The wizard stages, the return to an earlier version, the meaning of `v*` and `p*`, the readiness checks, the enforcement status and concrete policies come from search extracts of the 4.0, 3.10 and 3.7 guides, not from an opened page. "Primary only" for live analysis comes from a 3.9 extract; the 4.0 page confirms it for enforcement and quick analysis, and tells you to switch to primary before starting the analysis.
- **36, live analysis:** the page extract gives no result for a flow dropped by the network but allowed by the policies; the chapter does not mention the case.
- **41, Encrypted DNS category:** Secure Access lists the content category "Encrypted DNS", but its page does not say "DNS over HTTPS". The effect (the browser returns to the system DNS) is stated for Umbrella, whose category is Proxy/Anonymizer. The chapter attributes it to the Umbrella notes. A question must give the category's role in the stem.
- **41, virtual appliance behind a DNS server:** stated in an Umbrella note, not in the Secure Access help.
- **41, blocking other resolvers on the firewall:** general practice. The Secure Access help only says to use no other DNS server and which ports the module needs.
- **42, notifications with a certificate signed by the corporate CA:** Cisco's pages contradict each other (already noted for SCOR 42). The chapter quotes the certificate page as such.
- **42, SSO and decryption:** the profile page says both that SAML on networks needs decryption and, elsewhere, that SSO needs it in general. The chapter keeps the first statement.
- **42, file types and SafeSearch:** decryption as a requirement comes from the decryption page ("security profile features"), not from the page of each function.
- **43, Delete action:** Cisco's list of platforms varies (Slack and Webex in the extract read). The chapter says "some messaging platforms only".
- **43, several Real Time rules matching the same transfer:** no page read gives the order or the winning action. Not in the chapter.
- **43, threshold and proximity terms:** taken from the reviewed SCOR chapter 43, not read again.
- Intelligent Proxy (DNS Defense): pages unreadable; not taught.

No instruction addressed to an AI was seen in the pages. No access was refused (three wrong addresses returned 404, one PDF was too large).
