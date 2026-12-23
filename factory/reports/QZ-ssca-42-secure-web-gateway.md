# QZ-ssca-42-secure-web-gateway — 10 questions, objective 4.2.1, English only

Check: `npx tsx factory/check-quiz.ts ssca 42-secure-web-gateway` → 0 problem(s), 0 warning(s).

- Types: single 6, multi 2, dragdrop 1, ordering 1. Exhibits: 4. The correct option is the longest in 1 of the 6 `single`; positions d, b, a, c, d, d.
- `shuffle: false` on questions 4 (visits in order), 9 and 10 (numbered files and requests).

## Sources

`CSA` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`. Pages read with WebFetch, one per message (answers are extracts, not raw pages): `CSA`security-profiles-intro/security_profiles_for_internet_access.html, traffic-decryption-intro/manage_traffic_decryption.html, file-inspection-analysis-intro/manage_file_inspection_and_file_analysis.html, file-type-controls-intro/manage-file-type-control.html, internet-security-intro/manage_internet_security.html, pac-files-intro/manage_pac_files.html, notification-pages-intro/manage_notification_pages.html (see the note on this fetch in `QZ-ssca-41-dns-security.md`), internet-access-rules-intro/get_started_with_internet_access_rules.html. No access refused, no instruction addressed to an AI seen.

## Doubts

- Corrections of the pipeline notes followed: no question on **Disable Decryption for Specific Sources**, on the system-provided Do Not Decrypt list or on a site that requires a client certificate.
- The pages disagree on the way to exempt printers and IoT devices: the decryption page sends to **Disable Decryption for Specific Sources**, the global settings page says that this setting doesn't act on the web gateway. Question 2 avoids the point (a profile without decryption is given).
- 50 MB limit of the antivirus scanner: the same sentence says that the first 50 MB are scanned and that the content of larger files isn't scanned. No question depends on it.
- Questions 9 and 10: rules, files and sites are fictional; each result follows a documented behavior.

## Close pairs to compare

- Question 10 with `ssca-4a-exempt-domain-download` and `ssca-3b-url-path-decryption`: question 10 combines five requests and a source without decryption.
- Question 9 with `ssca-4a-files-sent-to-sandbox`: delivery to the user, not submission to the sandbox.

## Chapter to complete / correct

- Chapter 42, "Building the security profile", sentence "Antivirus engines scan the content, up to the first 50 MB.": the page adds that the content of files greater than 50 MB isn't scanned; say only that larger files aren't covered completely. `CSA`file-inspection-analysis-intro/manage_file_inspection_and_file_analysis.html
- Chapter 42, "Steering web traffic to the gateway", "Even with web security on, the IPS does not inspect traffic from the roaming module.": keep, and add that the module sends only ports 80 and 443 to the gateway (already in the table) while DNS security is always enabled. `CSA`internet-security-intro/manage_internet_security.html
- The other additions are in `factory/reports/Q-ssca-4a.md`.
