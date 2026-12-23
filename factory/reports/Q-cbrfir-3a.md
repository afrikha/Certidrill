# Q-cbrfir-3a — questions report (2026-12-22)

57 questions in `content/cbrfir/questions/response/` (prefix `cbrfir-3a-`): 19 for each of 3.1.1 (`log-`), 3.2.1 (`cor-`) and 3.3.1 (`vec-`). Types: 41 single, 10 multi, 4 dragdrop, 2 ordering. Difficulty: 14 / 29 / 14. Exhibits: 25. `factory/validate.ts --prefix cbrfir-3a-` and `content:validate`: 0 problems, 0 warnings.

Chapters 31 and 32 did not exist when the task started. They were read before the end, and no contradiction was found.

## Sources read

- Cisco (WebFetch): ASA syslog messages 101001–199027 and 302003–342008, Management Center 10.x intrusion events, "Harden IOS Devices", Dynamic ARP inspection (IOS XE 17.12), "Understanding Access Control List Logging".
- Standards: RFC 5424, RFC 2866, CVSS v4.0; NIST SP 800-61 Rev. 2, 800-83 Rev. 1, 800-86, 800-92, 800-94 (relevant sections of the PDF text).
- Snort 3 rule guide (general options, flow, detection_filter, alert logging), Sigma correlations, sudoers(5), ss(8), Sysmon, ASR rules, events 4624, 4625, 4740, 4776 and 5145, EC2 instance metadata service, OWASP (attack surface, file upload), ATT&CK technique pages.

## Deviation from the access rules

- One message contained **two** WebFetch calls to www.cisco.com (the same Dynamic ARP inspection page, asked twice). The rule is one per message. It happened once, and no site refused access.

## Doubts

- **Exhibits**: ASA, IOS and sudo lines follow the documented formats. Windows, Sysmon, RADIUS, DHCP and flow data are tables of selected fields with documented names (the titles say so where the product has its own layout); they are not screens. The Snort alerts leave out the classification.
- `cor-order-flow-to-scope` and `vec-order-surface-review`: the order comes from the dependencies between the steps stated in the stem, not from a published list. Same for the matching of `cor-match-incident-type` and `cor-match-phishing-question`.
- `cor-hidden-connection` recommends a memory capture. The NIST text supports "local tools can be deceived"; the choice of memory as the next step is a deduction.
- `log-severity-filter`: `logging trap` is documented on the IOS hardening page, and the message severities on the ASA pages. The ASA configuration guide itself was not read.
- `vec-match-nist` and `log-precursors` name SP 800-61 Rev. 2, which is withdrawn: Rev. 3 has no such lists.

## Overlaps avoided

Three first drafts repeated decisions of other batches and were replaced: `2b-net-resolver-source`, `2b-net-nat-lookup`, `3b-mit-impact-order`. Close subjects that remain, with another decision: `log-inline-results` / `3b-mit-would-have-dropped`, `cor-sysmon-guid` / `2a-pr-pid-reuse`, `vec-provider-access` / `3b-pia-supplier-access`, `cor-clock-order` / `1a-rca-normalize-timezones`, `vec-office-child` / `2a-pr-office-child`.

## Chapter to complete / correct

- `31-alert-logs-correlation`: nothing to correct found. Could be added, because questions use them: Sub Status `0xC0000072` (account disabled by an administrator), Caller Computer Name in event 4740 (https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4740), the packet count of `%SEC-6-IPACCESSLOGP` covers only the packets since the previous message (https://sec.cloudapps.cisco.com/security/center/resources/access_control_list_logging.html), `detection_filter` (https://docs.snort.org/rules/options/post/detection_filter), "blinding" (SP 800-94, section 4.3.3.4), event 4776 does not show the destination server.
- `32-attack-vectors-mitigation`: nothing to correct found. Could be added: Smart Install and `no vstack` (https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html), LLMNR and SMB signing (https://attack.mitre.org/techniques/T1557/001/), consent phishing (https://attack.mitre.org/techniques/T1566/002/), ARP ACL for hosts with static addresses when Dynamic ARP inspection is enabled.
