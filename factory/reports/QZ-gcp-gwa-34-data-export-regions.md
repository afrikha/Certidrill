# QZ-gcp-gwa-34-data-export-regions — report

Quiz: `content/gcp-gwa/quizzes/34-data-export-regions.yaml` (10 questions, English only). Check: 0 problem(s), 0 warning(s).

Pages fetched on 2026-12-01: Allow or block Google Takeout; Export all your organization's data; Choose a geographic location for your data; Privacy compliance and records for Google Workspace and Cloud Identity.

## Chapter out of date or inaccurate against the current docs
- **Data regions editions** (section data-regions): the page lists data at rest for Frontline Starter/Standard/Plus, Business Standard/Plus, Enterprise Standard/Plus, Education Standard/Plus and Enterprise Essentials Plus (no plain "Enterprise Essentials"). The chapter's "Standard and Plus levels of Frontline, Business, Education, Enterprise and Enterprise Essentials" omits Frontline Starter and adds Enterprise Essentials (Standard).
- **Per-OU/group policies**: the page also lists **Frontline Plus**, which the chapter omits.
- **Data processing option**: the page lists Frontline Plus, Enterprise Plus, Enterprise Essentials Plus; the chapter omits Frontline Plus.
- **Data regions status report**: Frontline Plus or Enterprise Plus (the chapter says Enterprise Plus only). The chapter's report path (Reporting > Reports > Apps Reports > Data regions) wasn't confirmed by the page.
- **Data Export, specific users**: the page says "if available" and only points Assured Controls and advanced editions (such as Enterprise Plus, Education Plus) to a separate page; the chapter's flat statement of which editions offer it isn't confirmed. Own-bucket export: page says Assured Controls **and Assured Controls Plus**.
- Not in the chapter but on the page: with a region other than No preference, the User-reported phishing alert might not trigger in the alert center.

## Unverified / not used
- HIPAA: "after accepting the BAA, restrict PHI users to covered services" isn't on the privacy page (separate HIPAA guide not fetched); not tested.
- "Groups created in Google Groups can't be used" was confirmed but already tested in the bank, so not reused.

## Doubts
- Q10 relies on a Takeout group setting (Allowed) overriding the unit's Not allowed; the page says group settings apply without changing the OU structure and the general rule "groups override OUs" applies, but the Takeout page doesn't state the precedence word for word.
