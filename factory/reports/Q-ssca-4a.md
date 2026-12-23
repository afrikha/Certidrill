# Q-ssca-4a — 47 questions, objectives 4.1.1 (20) and 4.2.1 (27), English only

Check: `CERT=ssca npx tsx factory/validate.ts --prefix ssca-4a-` → 47 files, 0 problem(s).

- Types: single 34, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 23 medium, 12 hard. Exhibits: 17.
- Correct option the longest in 8 of the 34 `single`; positions a 8, b 8, c 9, d 9. `shuffle: false` on `appliance-count` (2, 3, 6, 10).

## Sources

`CSA` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`. All the `www.cisco.com` pages were read with WebFetch, one per message, with one breach of the rule: the message that fetched note 225141 also held a local shell command (a grep in the repository). The answers are extracts made by a tool, not raw pages; an `offset` of about 90000 skips the menu.

- 4.1.1: `CSA`basic-network-setup-intro/ (manage-registered-networks, manage_internal_networks), virtual-appliances-intro/ (get_started_with_virtual_appliances, local_dns_forwarding), internet-security-secure-client-intro/ (dns_protection_status, manage-cisco-secure-client-internet-security), internet-security-intro/manage_internet_security, network-requirements-intro/dns-network-requirements, threat-categories-intro/manage_threat_categories, internet-saas-resource-intro/ (manage_destination_lists, manage-content-categories); Umbrella note 224758.
- 4.2.1: `CSA`internet-access-rules-intro/ (get_started_with_internet_access_rules, about_isolated_destinations, troubleshoot_internet_access_rules), security-profiles-intro/security_profiles_for_internet_access, traffic-decryption-intro/manage_traffic_decryption, access-policies-intro/manage_global_settings_for_access_rules, pac-files-intro/manage_pac_files, file-inspection-analysis-intro/manage_file_inspection_and_file_analysis, notification-pages-intro/manage_notification_pages, internet-security-secure-client-intro/swg_protection_status; Secure Access notes 225927, 222351, 222492; Umbrella note 225141.
- No access refused (one wrong address returned 404), no instruction addressed to an AI seen. Page titles come from the menu or the page extract: check them against the pages at the FIX pass.

## Doubts

1. `dns-bypass-match`: the stem says what the Encrypted DNS category contains, because the Secure Access page doesn't name DNS over HTTPS. The firewall controls come from an Umbrella note.
2. `verify-branch-network`: the page also says that, depending on the package, support must verify a network added from another address. The stem says that the email was sent.
3. `client-certificate-502`: note 225927 calls the option "Bypass Secure Proxy", the help page "Bypass web proxy only". The question uses the name of the help page.
4. `sources-setting-scope`: the page describes **Disable Decryption for Specific Sources** as the decryption of "internet traffic", then says that it doesn't affect the secure web gateway. The SCOR question `scor-4a-sia-iot-decryption-sources` gives a consistent answer.
5. `upstream-certificate-revoked`: the detail (OCSP, Chrome) is in an Umbrella note. The Secure Access note confirms the error and its cause.
6. `files-sent-to-sandbox`: says "can be submitted", because Cisco says that not all the files are sent to the sandbox.
7. `suffix-import`: the page says that adapter suffixes are imported "automatically when the client starts or when a new network adapter is initiated"; the stem says that the adapter receives the suffix.
8. `list-entry-format`: the help page mentions wildcards when exact domain match is enabled, without explaining it. The stem excludes this case.
9. Not used, because the pages contradict each other: result of an upload with unsupported entries, size of a custom logo, notifications with a certificate signed by the corporate CA, SSO outside SAML on networks.

## Close pairs to compare at the bank pass

- `list-entry-format`, `domain-entry-scope`, `url-entry-scope`, `url-with-query` (same page, four different decisions).
- `exempt-domain-download` with `ssca-3b-url-path-decryption`; `intune-sync` with `ssca-3b-m365-compatibility`; `geolocation-draft-rule` with `ssca-3b-geolocation-identity-provider`; `files-sent-to-sandbox` with `ssca-3a-spa-file-analysis-order`; `sources-setting-scope` with `scor-4a-sia-iot-decryption-sources`.

## Chapter to complete / correct

- Chapter 42, "Configuring decryption", sentence "**Disable Decryption for Specific Sources** takes IP addresses or CIDR blocks.": add that it acts on the IPS only, not on the secure web gateway; for printers and IoT devices, the gateway needs a rule with a profile that doesn't decrypt. `CSA`access-policies-intro/manage_global_settings_for_access_rules.html
- Chapter 42, same section, sentence "The Do Not Decrypt list of a security profile accepts domains, content categories and applications.": the system-provided list has no applications; custom lists also accept IP addresses and CIDR blocks. A custom list has no effect on the IPS. `CSA`traffic-decryption-intro/manage_traffic_decryption.html
- Chapter 42, "**Microsoft 365 Compatibility** exempts the Microsoft 365 domains": it covers the domains marked Optimize and Allow, not all of them; Intune needs `manage.microsoft.com` in the Do Not Decrypt lists; the IPS isn't concerned. `CSA`access-policies-intro/manage_global_settings_for_access_rules.html
- Chapter 42, "Traffic that must not go through the gateway", sentence "A bypass entry can concern the gateway only, or both the gateway and DNS.": give the names **Bypass web proxy only** and **Bypass Secure Access**, and the case of an application that accepts only given public addresses. `CSA`internet-security-intro/manage_internet_security.html
- Chapter 42, same section: a site that requires a client certificate must bypass the gateway; a Do Not Decrypt entry isn't enough. https://www.cisco.com/c/en/us/support/docs/security/secure-access/225927-troubleshoot-secure-web-gateway-swg.html
- Chapter 42, "Steering web traffic to the gateway", table of statuses: add Configuration Error, the missing status without `OrgInfo.json`, and the fail open behavior behind Cloud Service Unavailable. `CSA`internet-security-secure-client-intro/swg_protection_status.html and https://www.cisco.com/c/en/us/support/docs/security/secure-access/222351-troubleshoot-secure-access-roaming-modul.html
- Chapter 42, same section: add the backoff settings for web traffic (compatible with Customer trusted network and Trusted Network Detection only; trusted server with a SHA256 hash). `CSA`internet-security-intro/manage_internet_security.html
- Chapter 42, "Rules on URLs, warnings and isolation": add the limits of isolation (no mobile device, third-party cookies) and of geolocation rules (Block only, no other destination). `CSA`internet-access-rules-intro/about_isolated_destinations.html and get_started_with_internet_access_rules.html
- Chapter 42, "Building the security profile": the sandbox region can't be changed after the first choice. `CSA`file-inspection-analysis-intro/manage_file_inspection_and_file_analysis.html
- Chapter 41, "Virtual appliances and internal names", sentence "Secure Access requires **two** for each site.": add one pair per DNS egress, sites for overlapping ranges, and the effect of a NAT device in front of the appliances. `CSA`virtual-appliances-intro/get_started_with_virtual_appliances.html
- Chapter 41, "Roaming devices": add the automatic import of DNS suffixes, the hosts that aren't supported (Windows Server, DNS servers, another drive than C:), the statuses Reserved and Not Required, and the options **Backoff behind Virtual appliance** and **DNS protected network**. `CSA`internet-security-secure-client-intro/manage-cisco-secure-client-internet-security.html, dns_protection_status.html and `CSA`internet-security-intro/manage_internet_security.html
- Chapter 41, "Sending queries to Secure Access": add the DNS64 resolvers for IPv6-only networks. `CSA`network-requirements-intro/dns-network-requirements.html
