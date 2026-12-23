# QZ-ssca-53-xdr-splunk-integration: end-of-chapter quiz

Quiz `content/ssca/quizzes/53-xdr-splunk-integration.yaml`: 10 questions (5.4.1 = 10); 7 single, 2 multi, 1 dragdrop. `npx tsx factory/check-quiz.ts ssca 53-xdr-splunk-integration`: 0 problems, 0 warnings. The right answer is the longest option in 1 of the 7 single questions.

## Sources (read 2026-12-22, with curl and its own User-Agent)

- developer.cisco.com: guides of the Secure Access add-on and app for Splunk, overview of Push Security Events for Splunk.
- docs.xdr.security.cisco.com: Secure Access integration, Splunk Enterprise integration, Detections, Incident Tuning.
- Secure Access help, `https://securitydocs.cisco.com/docs/csa/olh/<number>.dita`: 118890, 118897, 120321, 121201, 121202, 121203, 121213, 161097, 161102, 169734, 169735.
- No page of www.cisco.com was needed for this quiz. No access refused, no instruction addressed to an AI seen.

## Doubts

- Question 6: the exact API scopes aren't published on the pages read. The question names only the documented functions (Policies; rotation of the bucket keys).
- Question 8: the page says that the add-on updates its own account and that every other integration must be updated. The refusal seen by the archiving program is the symptom given in the stem.
- Question 10, event 1: the push covers security categories and other security criteria. The stem describes an allowed visit to a news site, without any security event.
- Exhibits of questions 9 and 10 are tables written for the questions, not product screens.

## Not repeated from the mock exam

The 17 `ssca-5b-` questions on 5.4.1 and the SCOR questions on the push and the HEC were read first. The order of the push configuration is already in `scor-3c-secure-access-push-order`, so this quiz has no ordering question. Close subjects with another decision: question 8 and `ssca-5b-managed-bucket-key-expired`; question 9 and `ssca-3a-spa-log-security-only` (the reverse need); question 10 and `ssca-5b-new-log-type-not-collected` and `ssca-5b-push-event-content`.

## Chapter to complete / correct

- Chapter 53, section "Path 1: S3 bucket and add-on", "Key rotation | Every 90 days | Your responsibility": add that **Regenerate Keys** and the automatic rotation update only the account of the add-on, and that automatic rotation doesn't exist for your own bucket (question 8). https://developer.cisco.com/docs/cloud-security/cisco-cloud-security-add-on-for-splunk/
- Chapter 53, section "App, add-on and XDR side by side", "dashboards for DNS, web, firewall, DLP, VPN and ZTA use the events that the **add-on** collected": add that the Overview page uses the Reporting API, so it can work without the add-on (question 3). https://developer.cisco.com/docs/cloud-security/cisco-cloud-security-app-for-splunk/
- Chapter 53, section "Path 2: Push Security Events", step 1: add that the HEC token can be created in the add-on, and that one token and one webhook can serve both security events and alerts. https://developer.cisco.com/docs/cloud-security/cisco-cloud-security-add-on-for-splunk/
