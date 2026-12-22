# FIX-ssca-bank-access, part 1 — batches 4a (4.1.1, 4.2.1), 4b (4.3.1, 4.4.1) and 4c (4.5.1, 4.5.2), 2026-12-22

Scope: `content/ssca/questions/access/ssca-4a-*` (47), `ssca-4b-*` (41) and `ssca-4c-*` (39). The 127 questions were read again against the documentation. No answer key was wrong. 7 files changed in their text, 81 others only in their reference titles.

Checks: `CERT=ssca npx tsx factory/validate.ts --prefix ssca-4a-`, `ssca-4b-`, `ssca-4c-` → 0 problem(s); `content:validate -- --cert ssca` → 0 problem(s), 0 warning(s). Correct option strictly the longest: 5 of 34 `single` in 4a, 4 of 30 in 4b, 4 of 28 in 4c.

`olh/N` = `https://securitydocs.cisco.com/docs/csa/olh/N.dita`, the text of the same Secure Access help. `CSAH/` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`

**Method, two slips.** The rule is one WebFetch alone per message for www.cisco.com. Twice, a WebFetch was sent in the same message as a local command (tech note 226535, second reading, and the App Discovery page). No www.cisco.com page was read with curl, and two WebFetch calls were never sent together. No page refused access.

## Changed files (text)

- `ssca-4a-ips-decrypts-exempt-site`: the explanation now says that the system-provided list applies to all the IPS profiles and, according to Cisco, prevents decryption by the web gateway too. Tech note 226535, more precise and more recent, replaces 222492 in the references. https://www.cisco.com/c/en/us/support/docs/security/secure-access/226535-configure-sse-do-not-decrypt-for-ips.html
- `ssca-4a-dns-status-match`: "Not Required" is documented per IP version on Windows; the stem now says Windows laptops. olh/121554
- `ssca-4a-suffix-import`: the import is turned off with `noAutoSuffix` in `OrgInfo.json`, a setting applied to the profile and not during the installation. Correct option, explanation and references updated; the stem says Windows laptops. olh/121484, olh/121532
- `ssca-4b-dlp-onedrive-revoke-limit`: the answer now rests on the exhibit and on a rule in the stem (two options, each removes only what its name says), no longer on the choice between two sentences of Cisco. olh/168772
- `ssca-4b-dlp-email-notification-identity`: the page lists the manager and a custom address as recipients, not the user who causes the violation. The stem, the exhibit and the explanations no longer name a recipient; the documented cause (network or tunnel identity, no email address) is unchanged. olh/161433, CSAH/data-loss-prevention-intro/add_a_real_time_rule_to_the_data_loss_prevention_policy.html
- `ssca-4c-same-prefix-two-regions`: the explanation says that multi-region backhaul isn't enabled by default and is requested from Cisco Technical Support, with the date. olh/168612
- `ssca-4c-printer-subnet-source`: third page found. olh/120262 names internal networks among the reusable sources of internet access rules. Added to the references, explanation limited to internet access rules. olh/120262, olh/120226

## Changed files (reference titles)

- All the references of 4a and 4b to `CSAH/` (38 pages, 86 files, five of them already named above): each page was opened, and the title is now the full page title, "Page | Section | Cisco Secure Access Help - Cisco", as in the identity bank. Most earlier titles were the right page name without its section. One was wrong: `internet-saas-resource-intro/manage-content-categories.html` is "Manage Content Category Lists" (`ssca-4a-dns-bypass-match`, `ssca-4a-uncategorized-first-step`). One had another capital: "DNS requirements" (`ssca-4a-firewall-encrypted-status`, `ssca-4a-ipv6-only-office`).
- Titles on securitydocs.cisco.com (4c), of the tech notes, of the IOS XE guide and of Microsoft Learn: checked, all exact.

## Doubts of the Q- reports settled without a change

- Do-not-decrypt lists: 226535, 222492, olh/120111 and olh/118787 agree with `ssca-4a-application-exemption`, `ssca-4a-exception-mechanism-match`, `ssca-4a-intune-sync` and `ssca-4a-sources-setting-scope`. A list selected in a security profile acts only on the web gateway.
- Four entry formats of destination lists: olh/120128 (path segments, `?` as a delimiter), olh/120143, olh/130623. They confirm `ssca-4a-list-entry-format`, `ssca-4a-domain-entry-scope`, `ssca-4a-url-entry-scope` and `ssca-4a-url-with-query`.
- `ssca-4a-geolocation-draft-rule`: Block only, no other destination, top of the list, profile with decryption. CSAH/internet-access-rules-intro/get_started_with_internet_access_rules.html
- `ssca-4a-files-sent-to-sandbox`: types and 50 MB limit, olh/119009. `ssca-4a-overlapping-sites`: olh/121798. `ssca-4a-va-behind-nat`: olh/121796, olh/121789. `ssca-4a-uncategorized-first-step`: olh/120031.
- Tech notes read again: 225927 (order of the isolation steps, client certificates), 222351 (fail open), 224758 (port 53, DNS over HTTPS and over TLS), 225141 (error 517).
- `ssca-4b-dlp-custom-regex`: `^`, `$` and `.*` refused, dash as `\u002D`, automatic word boundary, olh/119431. `ssca-4b-dlp-idm-monitor-mode`: ten minutes, olh/120058. `ssca-4b-casb-first-packets`: 3 to 10 packets, CSAH/internet-access-rules-intro/add_an_internet_access_rule.html. `ssca-4b-casb-google-permanent-block`: 7 minutes, olh/119382. `ssca-4b-casb-malware-existing-files`: one week, olh/118888. `ssca-4b-dlp-saas-monitor-only`: olh/168772.
- `ssca-4b-casb-tenant-guest-access`: guests are blocked too, https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/tenant-restrictions
- `ssca-4c-keep-local-traffic-out`: a `deny` match returns to normal forwarding, `ip local policy route-map` concerns the packets of the router itself. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-pbr.html ; `set interface Tunnel1` is in Cisco's ISR example, olh/121341.
- `ssca-4c-hub-to-hub-control` and `ssca-4c-spoke-uses-headquarters-exit`: traffic between hubs stays on the mesh and is controlled by the MX firewall; the IPv4 default route option of another hub cancels the default routes of the cloud hubs. https://documentation.meraki.com/SASE_and_SD-WAN/MX/Integrations/SASE/Getting_Started/Cisco_SASE:_Sites_Connectivity
- Figures computed again: connector count (1,500 / 400 → 4 + 1 = 5; with TLS 6 + 1 = 7), translated address 10.210.20.15, /20 pool = four /22, 10,655 routes against a limit of 10,000, `ssca-4c-nat-blocks-ecmp` limited to private access as in olh/154996.

## Close pairs (all kept, only my own files could change)

- Inside 4a, the four questions on list entries: format of a line, subdomains, path below an entry, entry with a query. Four decisions.
- `ssca-4a-exempt-domain-download` / `ssca-3b-url-path-decryption` / `ssca-qz-42-10`: file control lost by exemption, order of decryption, table of requests.
- `ssca-4a-intune-sync` and `ssca-4b-casb-m365-compatibility` / `ssca-3b-m365-compatibility`: device management exemption, tenant control kept, lost inspection events.
- `ssca-4a-geolocation-draft-rule` / `ssca-3b-geolocation-identity-provider`: construction of the rule, several addresses for one name.
- `ssca-4a-files-sent-to-sandbox` / `ssca-3a-spa-file-analysis-order` / `ssca-qz-42-09`: eligible files, order of events, delivered file.
- `ssca-4b-casb-label-restart-review` / `ssca-3b-discovery-label`: choice of a label, a label that blocks nothing.
- `ssca-4b-dlp-ml-form-data` / `ssca-3b-source-code-rule`: same limit of the machine learning identifiers, cause of a failure against choice of a control.
- `ssca-4c-system-pool-return-route` / `ssca-4d-unknown-radius-client` / `ssca-qz-45-09`: route missing, source unknown to ISE, routes of two other ranges.
- `ssca-4c-spoke-uses-headquarters-exit` / `ssca-3c-mx-default-route-hub-rules` / `ssca-qz-46-10`: default route option, rules of the hub, review of a whole design.
- Quizzes 41 to 46: the pairs named in the six reports were read. Nearest pairs: `ssca-qz-41-08` with `ssca-4a-localdns-acquired-domain`, `ssca-qz-44-10` (Or) with `ssca-4b-casb-risk-profile-and` (And), `ssca-qz-45-04` (connectors off, the tunnel takes over) with `ssca-4c-reachable-group-no-fallback` (connectors reachable, no fallback): opposite results, both right for their stems. `ssca-qz-46-09` repeats the shared desktops of `ssca-4c-surrogate-by-branch` but asks for the setting.

## Not confirmed / left as is

- Tech note 222492 says that the system-provided list acts on web decryption when it is attached to the security profile; 226535 says without this condition that it stops both. No answer depends on it: in `ssca-4a-ips-decrypts-exempt-site`, the domain is in both lists.
- Revoke Access: the general sentence of olh/168772 (all external and internal users removed) and its list of options for OneDrive still contradict each other.

## Priority for the human review

1. `ssca-4b-dlp-onedrive-revoke-limit`: new rule in the stem. Check in a tenant that Revoke Access offers only these two options for OneDrive.
2. `ssca-4b-dlp-email-notification-identity`: new stem.
3. `ssca-4a-suffix-import`: new correct option.
4. `ssca-4a-ips-decrypts-exempt-site`: effect of the system-provided list on the web gateway (two tech notes, see above).

## Chapter to complete / correct

- **42**, "The IPS always uses the single system-provided list, which accepts domains and content categories, and is empty at the start.": add that this list applies to all the IPS profiles and that Cisco also describes it as stopping the decryption of the web gateway, while a custom list acts on the gateway only. https://www.cisco.com/c/en/us/support/docs/security/secure-access/226535-configure-sse-do-not-decrypt-for-ips.html
- **46**, table row "**Internal network** | A subnet, for example the guest or printer network | An internal network object associated with the tunnel group": correct, now confirmed for internet access rules (olh/120262). The page on the sources of private access rules does not list it (olh/119997): say "in internet access rules".
- **41**: the chapter doesn't mention the automatic import of DNS suffixes by the roaming module, nor `noAutoSuffix`, tested by `ssca-4a-suffix-import`. olh/121532, olh/121484
