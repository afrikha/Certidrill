# QZ-ssca-32-private-inspection-waf-ddos: end-of-chapter quiz

Quiz `content/ssca/quizzes/32-private-inspection-waf-ddos.yaml`: 10 questions, 6 on 3.2.1 and 4 on 3.5.1 (6 single, 2 multi, 1 dragdrop, 1 ordering). `npx tsx factory/check-quiz.ts ssca 32-private-inspection-waf-ddos`: 0 problems, 0 warnings. The right answer is the longest option in 1 of the 6 single questions; positions a, b, c and d are all used.

`CSA` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`

## Sources (read 2026-12-22)

- WebFetch (extracts, not raw pages): `CSA`file-inspection-analysis-intro/manage_file_inspection_and_file_analysis.html, data-loss-prevention-intro/add_a_real_time_rule_to_the_data_loss_prevention_policy.html, traffic-decryption-intro/manage_traffic_decryption.html, ips-profiles-intro/manage_ips_profiles.html, private-access-rules-intro/add_a_private_access_rule.html.
- curl with its own User-Agent: AWS WAF developer guide (rate-based rules, forwarded addresses, testing and tuning), Azure Web Application Firewall (application DDoS protection).
- Rule not respected once: the fetch of the private access rule page was sent in the same message as a shell command. The other www.cisco.com fetches were alone in their message.

## Not repeated from the mock exam

The 17 `ssca-3a-spa-` and 12 `ssca-3b-` questions of these objectives were read first. Closest pairs: question 10 and `ssca-3b-origin-exposure` (same measure on the origin, but found here from two logs), question 9 and `ssca-3a-spa-dlp-transfers` (other limit of DLP), question 2 and `ssca-3b-waf-stoppable-incident` (the reverse decision).

## Doubts

- Question 6: "not stopped" for an undecrypted resource follows the page ("decryption is required for effective" IPS, file inspection and file type blocking). An exploit over plain HTTP is inspected without decryption: same reading as `ssca-3a-spa-global-decryption-off`.
- Question 9: the "name, not display name" rule for sensitivity labels was read in the extract of the DLP page. The exhibit gives both names.
- The page titles of the Secure Access help come from the extracts.

## Chapter to complete / correct

- Chapter 32, section "Decryption and DLP for private resources", "so they pass unless another criterion, such as the label, catches them": add that the file label criterion takes the name of the sensitivity label, not its display name. Source: `CSA`data-loss-prevention-intro/add_a_real_time_rule_to_the_data_loss_prevention_policy.html
- Chapter 32, exam trap "Turning decryption off globally to repair one application also ends intrusion prevention, file inspection and file type blocking everywhere": too strong, as the pipeline notes say; the features lose their effect on encrypted traffic. The quiz follows the notes. Source: `CSA`traffic-decryption-intro/manage_traffic_decryption.html
- Chapter 32, section "How a WAF resists an application-layer flood", "Scope": add that a rule without a scope-down statement also blocks the sign-in requests of a client that is over the general limit (question 7). Source: https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-rate-based-request-limiting.html
