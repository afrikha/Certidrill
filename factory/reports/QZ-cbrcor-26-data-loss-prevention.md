# QZ-cbrcor-26-data-loss-prevention

Quiz `content/cbrcor/quizzes/26-data-loss-prevention.yaml`: 10 questions, `check-quiz` 0 problem, 0 warning. Objectives: 2.13.1 (1, 6), 2.14.1 (2, 7), 2.14.2 (4, 8), 2.14.3 (3, 9), 2.14.4 (5, 10). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. The correct answer is the longest option in none of the 6 single questions.

## Doubts and unverified facts

- Question 7: the order (silent recording, tuning, warning, blocking) is described on the Microsoft page "Plan for data loss prevention" (https://learn.microsoft.com/en-us/purview/dlp-overview-plan-for-dlp). `/en-us/purview/` is not in `docsPaths` for Cisco in `lib/vendors.ts`, so this page is not cited. The question cites the Cisco page on endpoint DLP (monitor, block, allow with justification) and "Secure data with Zero Trust", which links to the plan. Neither states the order. The conditions in the stem decide it.
- Question 5: the detail "no download, print or synchronization" was read on https://learn.microsoft.com/en-us/sharepoint/control-access-from-unmanaged-devices, whose path is not accepted either. The cited Entra page only says that the experience is limited if the device isn't managed. Suggestion for the orchestrator: add `/en-us/purview/` and `/en-us/sharepoint/`, then add these two pages to questions 5 and 7.
- Question 6: no cited page covers the label for unreadable files. The answer rests on the chapter and on SP 800-53, AC-4(1) (flow decisions based on labels), which was read and not cited (two references at most). IDM with 80 %, 60 % or 20 % of similarity, the check digit and the proximity of terms are on the two cited Cisco pages.
- Question 8: "only the first policy that matches applies" is on the cited Cisco page. The policies, ranges and risk factors are invented and given in the exhibits.
- Questions 9 and 10: the logs, controls and events are invented worksheets, not the output of a product.
- Question 3: the PCI tokenization guide dates from 2011 (PCI DSS 2.0). Only the definition of a token is used.
- The body of "Best Practices for the Data Loss Protection Policy" (Secure Access) could not be read with WebFetch: nothing depends on it.

## Chapter to complete / correct

Chapter `26-data-loss-prevention`: no contradiction found. To complete:

- Section "DLP on the host", sentence "Cisco Secure Endpoint illustrates device control with four permissions for USB storage": add that content inspection is illustrated by the endpoint DLP of Cisco Secure Access, through Cisco Secure Client. It covers USB drives, network shares, Bluetooth, printers and, on Windows and macOS, text pasted into specified applications. A transfer is allowed, blocked, monitored or allowed with a justification. It also protects offline devices. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/edlp-secure-client-intro/c_Manage_EDLP_Using_Cisco_Secure_Client__1.html (question 2)
- Section "DLP on the network", sentence "The primary actions are deliver, drop or quarantine, and delivery may add encryption.": add "If a message matches several policies, only the first one in the list applies, even if a later policy gives a higher risk factor." Source: https://www.cisco.com/c/en/us/td/docs/security/esa/esa15-0/user_guide/b_ESA_Admin_Guide_15-0/b_ESA_Admin_Guide_12_1_chapter_010010.html (question 8)
- Same section, exam trap "a rule for files that can't be inspected (block, quarantine or justify)": the email gateway can recognize a password-protected or encrypted attachment with a content filter condition (Attachment Protection). Source: https://www.cisco.com/c/en/us/td/docs/security/esa/esa15-0/user_guide/b_ESA_Admin_Guide_15-0/b_ESA_Admin_Guide_12_1_chapter_01010.html (question 4)
- Section "DLP in applications", sentence "Limits: each application must be configured or modified, and data that has been exported is outside its control.": add "The controls of the application don't apply to a direct connection to the database with its service account: accept this account only from the application server." Source: https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html (question 9)
- Section "DLP in the cloud", sentence "In Cisco Secure Access, these are Real Time rules and SaaS API rules.": the Cisco page now also lists AI Guardrails, Email DLP and the discovery scan, and Real Time rules also cover files sent to external devices and printers. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/data-loss-prevention-intro/manage-data-protection-policies.html

## Mock-exam questions

No error found in the 36 questions of 2.13.1 and 2.14.1 to 2.14.4. Report `Q-cbrcor-2c` says that no page read confirms that an agent keeps its rules offline (`cbrcor-2c-hst-offline-copy`): the Cisco page on endpoint DLP above confirms that it protects data when users are offline, so it can be added as a reference.
