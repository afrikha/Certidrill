# QZ-ssca-44-casb — 10 questions, objective 4.4.1, English only

Check: `npx tsx factory/check-quiz.ts ssca 44-casb` → 0 problem(s), 0 warning(s).

- Types: single 6, multi 2, dragdrop 1, ordering 1. Exhibits: 3. The correct option is the longest in 1 of the 6 `single` (tied in a second one); positions b, d, a, c, b, d.
- `shuffle: false` on question 10 (applications P to T).

## Sources

`CSA` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`. Pages read with WebFetch, one per message (answers are extracts, not raw pages): `CSA`app-reports-intro/ (app-discovery-report, third-party_apps_report), app-risk-profiles-intro/manage_app_risk_profiles.html, internet-access-rules-intro/add_an_internet_access_rule.html, internet-saas-resource-intro/manage-tenant-controls.html, cloud-malware-protection-intro/manage_cloud_malware_protection.html, access-policies-intro/manage-access-policy.html. No access refused, no instruction addressed to an AI seen.

## Doubts

- Question 4: the page says that a Full Admin authorizes an instance of the platform; that a private account can't be authorized is the statement of the chapter.
- Question 7: the zero volume of an application seen only by DNS security follows from the page ("App Discovery provides traffic data through the Secure Web Gateway"); the figures are fictional.
- Question 8: the four rules are ours; the order follows from the first-match principle.
- No question on an Allow rule with an app risk profile, nor on header insertion.

## Close pairs to compare

- Question 10 with `ssca-4b-casb-risk-profile-and` (operator And, one rule) and `ssca-4b-casb-custom-score-profile`: question 10 uses Or, a list allowed above and a custom score.
- Question 9 with `ssca-4b-casb-tenant-guest-access`: consumer accounts here, guests there.
- Question 3 with `ssca-4b-casb-upload-control-no-effect`: choice of the rule here, diagnosis there.

## Chapter to complete / correct

- Chapter 44, "Reading and changing the risk score": the page on App Discovery says that a changed score doesn't change whether an application is blocked, while the page on app risk profiles says that a changed label or score has an effect through the profile. The sentence of the chapter ("unless a rule uses it") is right; no correction needed.
- Chapter 44, "Controlling applications in a rule": add that the advanced controls appear only when the destination contains applications that support them (an application list or individual applications), not a whole category alone. `CSA`internet-access-rules-intro/add_an_internet_access_rule.html
- The other additions are in `factory/reports/Q-ssca-4b.md`.
