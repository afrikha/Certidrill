# Q-sncf-2a — report (2026-12-22)

53 questions in `content/sncf/questions/configuration/`, prefix `sncf-2a-`: 2.1.1 = 20, 2.2.1 = 22, 2.2.2 = 11. Types: single 38, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 27 medium, 13 hard. 17 questions have an exhibit. `validate.ts` and `content:validate`: 0 problem.

## Sources

- **Read with WebFetch on 2026-12-22** (10.x guides): System Configuration, Users, Security Certifications Compliance, Connection Logging, DNS Policies, Access Control Rules (first part), Advanced Settings for Access Control, Platform Settings, Object Management (last part); `docs.manage.security.cisco.com`: sinkhole object, list and feed updates. WebFetch gives short quotes and a summary, not the page.
- **Read as full text, from copies downloaded by earlier tasks, not fetched again**: Access Control Rules, Access Control Policies, Prefilter Policies, Security Intelligence and URL Filtering Rules (copies of 2026-12-15, folder `QZ-scor-25`); tech note 212321 (copy of 2026-12-22, folder `R-cisco-15`).
- No page refused access. One address was 404 (`analysis-connection-logging.html`; the right one is `events-connect-logging.html`). **Deviation:** some requests followed each other without a pause, and four `cisco.com` pages were requested in one group.

## Main doubt: chapter 23 to recheck

**Custom Security Intelligence lists and deployment.** Chapter 23 says that a new version of a custom list needs a deployment ("Yes for a custom list"). A search summary of the 10.x Object Management page says the opposite (no redeploy for custom lists; the 7.0 guide required one). The section is beyond what WebFetch returns of that page, so neither version is confirmed. No question depends on it.

## Chapter to complete (facts tested but not taught)

| Question | Fact | Source |
| --- | --- | --- |
| `sys-client-certificates` | Client certificates: same CA as the server certificate; lockout if the browser has no valid certificate | System Configuration |
| `sys-audit-log-tls` | Audit log: up to five syslog servers, a single one with TLS | System Configuration |
| `sys-change-management-off` | The four ticket states that prevent disabling (chapter 21 only says "open") | System Configuration |
| `sys-ucapl-effects` | The compliance mode of the devices takes effect with a deployment | Security Certifications Compliance |
| `acp-vlan-tag-routed` | VLAN tag conditions match only on inline sets | Access Control Rules |
| `acp-zone-rule-one-device` | A rule with zones is deployed only to devices that have interfaces in them | Access Control Rules |
| `acp-trust-ftp-data` | Trust can prevent FTP or SIP secondary channels from opening | Access Control Rules |
| `acp-rule-order` | Recommended order by action, Monitor first | Access Control Rules |
| `dns-list-name-no-effect` | The DNS rule action applies whatever the type of list | DNS Policies |
| `dns-filtering-app-condition` | DNS must be added to a non-empty application condition | URL Filtering Rules |

## Other doubts and choices

- **Response page and "Block with reset"**: the URL filtering page says that enabled response pages take priority over the reset; chapter 22 says that no page is shown when the connection is reset. Not tested. Chapter 22 could be made more precise.
- **Interactive Block bypass set to 0**: one page says that it never expires, another that the user can be forced to bypass each time. Not tested.
- **Object-group optimization**: the default state isn't clear on the 10.x page. Not tested.
- **CLI exhibits**: three, from tech note 212321 (tested on 6.4 and 6.6). Addresses and rule names are ours, and lines are cut ("..."). The other exhibits are tables in our own layout, not screens.
- `acp-trust-ftp-data`: that Fastpath wouldn't help either is a deduction from what Fastpath skips.
- `dns-find-infected-client`: the scenario comes from chapter 23. The answer states the condition (the next connection must cross the firewall).
- `sys-default-values`: no default in it is known to have changed in 10.0 or 10.1.
