# QZ-ssca-43-data-loss-prevention — 10 questions, objective 4.3.1, English only

Check: `npx tsx factory/check-quiz.ts ssca 43-data-loss-prevention` → 0 problem(s), 0 warning(s).

- Types: single 6, multi 2, dragdrop 1, ordering 1. Exhibits: 3. The correct option is the longest in 1 of the 6 `single`; positions c, a, d, b, a, c.
- `shuffle: false` on questions 7, 9 and 10 (numbered files, documents and requests).

## Sources

`CSA` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`. Pages read with WebFetch, one per message (answers are extracts, not raw pages): `CSA`data-loss-prevention-intro/ (add_a_real_time_rule_to_the_data_loss_prevention_policy, add-a-saas-api-rule, discovery_scan, manage-data-protection-policies), data-classifications-intro/ (create_a_data_classification, create_an_exact_data_match_identifier, create_an_indexed_document_match_identifier), traffic-decryption-intro/manage_traffic_decryption.html. No access refused, no instruction addressed to an AI seen.

## Doubts

- Corrections of the pipeline notes followed: the only question on **Revoke Access** (5) uses Google Drive, with the option named in the answer. The page says that this action works on Google Drive only for organizations with one domain: the stem gives this fact.
- No question on proximity distance, length of a custom pattern, direction for Outlook, Delete, restored files, or several Real Time rules matching one transfer.
- Question 5: the page extract lists "shares with external users" among the Google Drive options of **Revoke Access**; the exact label on the screen wasn't seen.
- Question 7: the page asks for at least 300 dpi for text recognition, which file 4 respects.

## Close pairs to compare

- Question 10 with `ssca-4b-dlp-real-time-evaluate`: question 10 adds the decryption of the access rules and form data.
- Question 6 with `ssca-4b-dlp-identifier-match`: rule types here, identifiers there.
- Question 3 with `ssca-4b-dlp-idm-monitor-mode`: replacement of the index here, automatic update there.

## Chapter to complete / correct

- Chapter 43, "Configuring a SaaS API rule", callout on **Revoke Access**: limit it to Google Drive and Dropbox (pipeline note), and add that the function works on Google Drive only for organizations with one domain. `CSA`data-loss-prevention-intro/manage-data-protection-policies.html
- Chapter 43, "Describing the data", "Low 20 %", "Medium 60 %": the page says "or more" for the three levels, and the percentage is a share of the scanned document. `CSA`data-classifications-intro/create_an_indexed_document_match_identifier.html
- Chapter 43, "Tuning and troubleshooting", row on executables: only binary executables are concerned; script files such as `.sh` or `.pl` are text and can match. `CSA`data-loss-prevention-intro/add_a_real_time_rule_to_the_data_loss_prevention_policy.html
- The other additions are in `factory/reports/Q-ssca-4b.md`.
