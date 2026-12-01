# C-gcp-pcse-1 — course chapters 00, 11, 12, 13 (2026-11-30)

## Result
- Files: `content/gcp-pcse/course/chapters/00-getting-started.en.md`, `11-cloud-identity.en.md`, `12-service-accounts.en.md`, `13-authentication-hierarchy.en.md` (English only).
- `npx tsx factory/check-cert.ts gcp-pcse 00-getting-started 11-cloud-identity 12-service-accounts 13-authentication-hierarchy`: 0 problems for these chapters (47 for all chapters = other chapters not written yet).
- `npm run content:validate -- --cert gcp-pcse --course --chapters ...`: 0 problem(s).
- No questions exist yet in `content/gcp-pcse/questions/` (nothing to grep).

## Verified on the documentation (WebFetch, 2026-11-30)
- Workforce Identity Federation: org-level pools, session 900–43200 s (default 3600 s), `google.subject` 127 bytes, `google.groups` 400-group limit, display name 100 bytes, principal identifiers, 1,000 token exchanges/min/org, `create-saml`/`create-oidc`/`create-login-config` commands.
- GCDS: one way, simulate sync, deletion limits stop the whole sync, suspend rather than delete, admin accounts not suspended by default; AD forest mapping (architecture center).
- SSO profiles (assignment to OUs/groups, group overrides OU, Entity ID/ACS URL, OIDC email claim), super admins not redirected to the IdP, super admin SSO only in legacy profile, post-SSO verification guidance, Admin console session 1 h, Google session 14 days.
- Password policy (8–100), Google Cloud session control (1–24 h, password or security key, exempt trusted apps, OU, Security Settings admin privilege), 2SV deployment options, Google Cloud 2SV requirement dates.
- Google Auth Platform audiences (Internal/External/Personal), app access control levels.
- Service accounts: key limits, expiry constraint, exposure response values (from Google Cloud blog, May 2024), short-lived credential lifetimes and lifetime extension constraint, undelete 30 days with `gcloud beta`, bindings purged within 60 days, Activity Analyzer and service account insights shown as **Preview**, dormant SA detection 180 days.
- Folders (10 levels, 300 children, 3–30 char names), custom constraints (20 per resource type, CEL 1,500 chars, dry run, up to 15 min), organization policy constraint names and types, deny policy basics.

## Doubts / not verified
- Main doubt: Activity Analyzer and service account insights are labelled Preview on the "service account usage tools" page; the chapter presents them as Preview and relies on Cloud Monitoring metrics. Question writers must not make them a correct answer.
- `iam.serviceAccountKeyExposureResponse` default (`DISABLE_KEY` when no choice) comes from a 2024 Google Cloud blog post; the docs page failed to load.
- `gcloud identity groups memberships` roles MANAGER/OWNER and the "Groups Administrator" admin role name for a service account: from general knowledge, the Cloud Identity setup page names it "Google Workspace Group Administrator".
- Admin console path for Google Cloud session control ("Security > Access and data control") not seen on the page (page only described the settings).
- `iam.disableCrossProjectServiceAccountUsage`: name and boolean type verified, default enforcement not verified, so not stated.
- Project liens are Preview (`gcloud alpha`): left out of the chapter.
- Workforce SAML attribute mapping example (`assertion.attributes.groups`) is illustrative; exact claim names depend on the IdP.
- Moving projects between folders: no gcloud command shown (command track not verified).
