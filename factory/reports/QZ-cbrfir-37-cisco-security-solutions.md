# QZ-cbrfir-37-cisco-security-solutions

10 questions: 6 `single`, 2 `multi` (3, 7), 1 `dragdrop` (6), 1 `ordering` (9). Objectives: 3.8.1 = 2, 4, 7; 3.11.1 = 1, 3, 5, 6, 8, 9, 10. The correct answer is the longest option in 1 of the 6 `single` questions (2).

## Sources read

- Management Center 10.x: Security Intelligence, Threat Intelligence Director, Traffic Decryption Overview, File/Malware Events. WebFetch summaries; the end of the Threat Intelligence Director page was not read.
- Secure Network Analytics: data sheet (summary), "Security Events and Alarm Categories 7.5.3" (text extracted from the PDF returned by WebFetch).
- Secure Endpoint User Guide (text extracted from the PDF returned by WebFetch).
- Cisco XDR: Pivot Menu, Secure Endpoint Integration, Incidents.
- Umbrella: Investigate requests and Related Domains (Legacy Umbrella API), Get Activity DNS, roaming client on a company network.

## Doubts and unverified facts

- The pages of the Umbrella DNS User Guide on `securitydocs.cisco.com` returned only their menu. The DNS log line and its column order are still not confirmed. No question shows a raw log line: the exhibit of question 8 is a summary by the analyst.
- The sentence of the chapter on normal domains with malicious samples was not confirmed on a page read here. No question depends on it.
- Question 7: that quarantine mode removes a known malicious file when it is copied to the server, before it is started, is an application of the user guide to the times of the exhibit (15 minutes between the copy and the start).
- Question 9: "within 15 minutes" is a condition of the stem, not a documented delay. The order depends only on the times in the exhibits.
- Questions 8 and 10: the conclusions are reasoning on the data of the exhibits. Question 10 is near `cbrfir-3d-cap-sna-many-hosts-c2` (same event), but there the classification of the server is in doubt; here it is confirmed, and the question is which hosts were reached and when.
- Question 3 is near `cbrfir-3d-feed-retention-window` (search in the past). The decision is different: actions on stored data against actions that work only from now on, with equal retention.
- Question 7 uses an audit mode, as `cbrfir-3c-audit-mode-ransomware` does, but for the file engine and in a choice between points of the attack path.
- Exhibits are condensed tables, not screens of the products.

## Mock-exam questions

No error found in the questions of 3.8.1 and 3.11.1.

## Chapter to complete / correct

Chapter `37-cisco-security-solutions`. No sentence contradicts the quiz; additions that support it:

- Section `firewall-intelligence`, "An analyst can add an address, URL or domain from an event to the **Global Block list** immediately.": add that this needs no new deployment, unlike a change to a policy (question 5 uses it), and that the global lists can't be set to monitor-only. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/access-security-intelligence.html
- Section `vantage-point`, row Cisco XDR, "Through the integrated products: isolate a host, block a domain": add that each action needs its own integration (isolation: Secure Endpoint; domain: Umbrella). Question 4 uses it. Source: https://docs.xdr.security.cisco.com/Content/pivot-menu.htm
- Section `firewall-intelligence`, "When a disposition changes later, the firewall records a **retrospective** malware event. The file is already delivered: search the hosts.": add that the event concerns files detected in the last week and contains no IP address. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/events-file-malware.html
- Section `umbrella-intelligence`, "Its DNS log is a CSV line: timestamp (UTC), most granular identity, identities, ...": column order still not confirmed. The fields themselves (identities, internal and external IP, verdict, query type, return code, domain, categories) are documented here: https://developer.cisco.com/docs/cloud-security/umbrella-api-api-reference-reports-reporting-api-activity-get-activity-dns/
