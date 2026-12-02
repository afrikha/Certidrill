# QZ-gcp-gwa-43-apps-marketplace — report

File: `content/gcp-gwa/quizzes/43-apps-marketplace.yaml` (10 questions, en only). Check: 0 problem(s), 0 warning(s).

Pages fetched on 2026-12-01: Turn on or off additional Google services; Control which apps access Google Workspace data; Set up your own custom SAML app; Manage the Marketplace app allowlist; Set whether users can install Marketplace apps; Install Marketplace apps for your organization; Compare mobile management features.

## Chapter issues (not edited)

- **Section deploy-apps, wrong statement**: "With basic mobile management you can't distribute or restrict apps on the device: that requires advanced management". The comparison page lists **Android app management** under basic management (only iOS app management needs advanced). Chapter 51 and bank question `gcpgwa-5a-basic-android-apps` say so correctly; chapter 43 contradicts them.
- **Section connected-apps, out of date**: API controls now mention a fourth configuration besides Trusted / Limited / Blocked: restricted services are reachable by apps "configured with a Trusted or Specific Google data access setting". The chapter lists only three levels. Q10 mentions "or with specific data access" in the explanation only.
- **High-risk scopes**: the chapter says "for Gmail and Drive only high-risk scopes are restricted"; the page says Gmail, Drive, Docs **and Chat** can restrict a predefined list of high-risk scopes (optional, not automatic).
- **Additional Google services**: the page uses **access groups** (not "configuration groups") and requires the **Service Settings** privilege; it does not mention HIPAA/BAA (chapter table row unverified). The @gmail.com-account business editions also can't use the controls until domain verification (chapter mentions only Essentials).
- **Admin install**: page says it requires being signed in as a **super administrator** (in addition to the Marketplace privilege); changes can take up to 24 h.

## Doubts

- Q9 option b (exclude on the top-level unit): the page doesn't state explicitly that a child-unit allow wins over a parent exclusion; the explanation relies on the documented rule that an exclusion is only meaningful under a parent that allows the app.
- Q1 relies on the IdP/SP roles as described across the SAML page (not stated in one sentence).
