# QZ-ccst-it-43-mobile-cloud-apps — report

File: `content/ccst-it/quizzes/43-mobile-cloud-apps.yaml`, 10 questions, English and French. `npx tsx factory/check-quiz.ts ccst-it 43-mobile-cloud-apps`: 0 problem(s), 0 warning(s), before and after the reread.

## Layout

| # | Objective | Type | Difficulty | Decision tested |
|---|---|---|---|---|
| 1 | 4.3.1 | single | 1 | iPhone holds at 80 % overnight and then reaches 100 %: Optimized Battery Charging, normal |
| 2 | 4.4.1 | multi (2 of 5) | 1 | Identity and access services: AWS IAM and Microsoft Entra ID (not S3, EC2, Blob Storage) |
| 3 | 4.3.2 | single | 2 | iPhone in Canada has no "Install unknown apps": App Store or MDM; alternative distribution only in Brazil, Japan, EU |
| 4 | 4.4.2 | single | 2 | VM needs internet without its own office address: NAT (not bridged, internal, host-only) |
| 5 | 4.5.1 | single | 2 | Look-alike Webex download from a sponsored result, SmartScreen warning: delete it, install from the Company Portal |
| 6 | 4.4.3 | single + exhibit | 3 | SaaS CRM "no license assigned" for one new user: company team administering the subscription, not the vendor |
| 7 | 4.5.2 | single + exhibit | 3 | Supplier invoices missing: inbox rule with "stop processing more rules" moves them (not junk, quota, repair) |
| 8 | 4.5.2 | single + exhibit | 3 | Co-authoring "locked for editing" since one analyst uses Office LTSC 2021: Excel for the web |
| 9 | 4.5.1 | multi (2 of 5) + exhibit | 3 | Policy approves sources, not "no warning" results (Gatekeeper identified developer, signed installer, Play Protect clean APK) |
| 10 | 4.3.1 | dragdrop | 3 | Intune actions on fully managed vs work-profile Android: Wipe, Retire, Remote lock, Locate device |

Positions 6–10 use multi and dragdrop. All 7 objectives tested; 4.3.1, 4.5.1 and 4.5.2 twice.

## Mock-exam overlap

All 97 mock questions on these objectives were read. Closest neighbours and how the quiz differs:
- Q10 contains a Retire-for-BYOD element (mock `ccstit-4b-mdm-retire-byod`); the question as a whole tests the four actions together and the platform rule that Retire is not available on fully managed devices.
- Q3 shares the answer "App Store or MDM" with `ccstit-4b-m-iphone-app-sources`, but the trap is different (Android instructions applied to an iPhone, region of alternative distribution).
- Q5 shares "use the approved catalog" with several 4.5.1 mocks; its trap (well-known app name from a look-alike ad site) is not in the bank.

## Sources fetched (2026-12-08)

support.apple.com/en-us/108055, /118110, /102445, /118575 (checked, not cited); docs.aws.amazon.com IAM introduction; learn.microsoft.com Entra "What is Microsoft Entra?", SmartScreen, Intune device actions overview, Locate device, Retire, Remote lock; support.google.com googleplay/2812853 (Play Protect), android/7680439 (checked, not cited); support.microsoft.com "Excel file is locked for editing" and "Manage email messages by using rules in Outlook"; NIST SP 800-125 (virtual networking modes) and SP 800-145 (service models), text extracted locally from the PDFs.

## Doubts and points for review

- Q8 relies on a fact the chapter does not state: Excel 2016, 2019 and 2021 LTSC do not support co-authoring, and one such user makes everyone else get the "locked" error (Microsoft support page). The chapter only says co-authoring through OneDrive or SharePoint lets several people edit. A careful candidate can still pick Excel for the web from the chapter's hint. Suggest adding this point to the chapter's 4.5.2 table (FIX-ccst-it-course).
- Chapter 43, 4.3.2 table: Apple's page now lists alternative app distribution in **Brazil, Japan and the EU**, with web distribution in the EU only. The chapter's wording ("in some regions such as the European Union") is still correct but could name the three regions.
- Chapter 43, virtualization section: "Snapshots ... are not a replacement for backups". NIST SP 800-125 says snapshots "can serve as backups" (with limits). That is not wrong as advice, but a mock question that says a snapshot is never a backup would conflict with the source. I did not test this point.
- Q6 cites NIST SP 800-145 for "the customer manages user-specific settings" and the Entra overview page for license assignment by the organization's administrators. No accepted page says in so many words that a missing SaaS license goes to the customer's subscription administrators; this comes from the chapter.
- Q1: the Apple page title now includes "Charge Limit". Q1 avoids Charge Limit: the phone reaches 100 % in the morning, which a Charge Limit of 80 % would prevent.
- Q7 and Q9 exhibits are technician's notes and a policy text, not screenshots: no Outlook or MDM screen layout is claimed.
- French UI labels used without a fr-fr page check: « Recharge optimisée de la batterie », « Charger maintenant », « Confidentialité et sécurité » (iOS), « Gérer les règles et les alertes », « Courrier indésirable », « expéditeurs approuvés », « Excel pour le web », « Classeur partagé ». Intune action names are kept in English (Wipe, Retire, Remote lock, Locate device, Sync, Restart), as the bank does.
