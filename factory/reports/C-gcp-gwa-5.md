# C-gcp-gwa-5 — COURSE gcp-gwa chapters 34, 41, 42, 43 (2026-11-30)

## Result
- Written (English only): `content/gcp-gwa/course/chapters/34-data-export-regions.en.md`, `41-user-access.en.md`, `42-security-investigation.en.md`, `43-apps-marketplace.en.md`.
- `npx tsx factory/check-cert.ts gcp-gwa 34-data-export-regions 41-user-access 42-security-investigation 43-apps-marketplace`: 0 problems in these chapters; `content:validate --course`: 0 problem(s).
- Length (wc, markdown included): 2159 / 2364 / 1905 / 2001. Chapter 41 is slightly above 2,200 raw words because it covers 7 objectives; prose words are within range.

## Pages fetched (knowledge.workspace.google.com, 2026-11-30)
Export all your organization's data; Data regions (support.google.com/a/answer/7630496); Set session length for Google services; Deploy 2-Step Verification; Use the security dashboard; About the security investigation tool; Create and manage activity rules; Get started with the security health page; About context-aware access + FAQ; Manage the Marketplace app allowlist; Set whether users can install Marketplace apps; Control which third-party and internal apps access Google Workspace data; Enforce and monitor password requirements; Turn on or off additional Google services (first 100k chars); Allow or block Google Takeout; Privacy compliance and records; Set up your own custom SAML app; Prebuilt administrator roles.

## Doubts and unverified points (written from knowledge, kept generic)
- **4.1.2 "security questions"**: no current admin setting for security questions was found; the chapter covers the two Account recovery switches (super admins / users and non-super admins), recovery email/phone and admin-generated backup codes. Menu path Security > Authentication > Account recovery not re-fetched.
- **Activity rules vs exam guide**: reporting rules were merged into activity rules in September 2025; older prep material distinguishes them.
- **CAA**: "access levels" are now "context conditions" in the Admin console; the chapter uses the new name and mentions the old one.
- **Session control**: the page says Admin console sessions last one hour and can't be changed (written as such); the list of web session duration values is not given on the page, so none is listed.
- **Data Export**: "specific users" export is described as an advanced-edition/Assured Controls option (page redirects those customers to a separate page, not fetched); menu path Data > Data import & export > Data export not explicitly confirmed on the fetched page.
- **Data regions**: page conflicts on data processing editions (Enterprise Plus and Enterprise Essentials Plus vs "only Enterprise Plus"); chapter says Enterprise Plus (and Enterprise Essentials Plus). Default "No preference" and the covered-services list not verified (list omitted).
- **Investigation tool**: verified Gmail actions only (delete, mark spam/phishing, send to inbox); Drive or user actions from results not claimed.
- **Audit log list** in 42 (Gmail, OAuth, SAML, Takeout, Rules, CAA log events) from knowledge, consistent with fetched pages; Gmail log events edition gating not stated.
- **Managed Google Play / iOS app deployment** (43, objective 4.3.2): written from knowledge (Apps > Web and mobile apps > Add app, advanced management required); not fetched this run. Cross-check with chapter 51.
- **Admin revoke path for one user** ("user's page > Security > connected applications") and the SAML error "app not configured for user" are from knowledge.
- **Assured Controls** described as an add-on for the highest Enterprise edition without fetching its page.
- No questions were written (course task); no stems to grep in `content/gcp-gwa/questions/` (folder absent).
