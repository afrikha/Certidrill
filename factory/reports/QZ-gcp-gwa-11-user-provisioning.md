# QZ-gcp-gwa-11-user-provisioning — end-of-chapter quiz (2026-12-01)

File: `content/gcp-gwa/quizzes/11-user-provisioning.yaml`. 10 questions (7 single, 3 multi in positions 6, 8, 10), English only. `check-quiz`: 0 problem(s), 0 warning(s).

Objectives: 1.1.1 (q1, q7), 1.1.2 (q3), 1.1.3 (q4, q6), 1.1.4 (q10), 1.1.5 (q5, q9), 1.1.6 (q2, q8). The 33 mock-exam questions of 1.1.1–1.1.6 were read; the quiz tests other decisions (identities before data, Advanced data import at 3,200 users, no welcome email for CSV, archived users outside automated provisioning, per-user SSO exception through a group, profile-specific Entity ID/ACS URL, GCDS-to-Directory Sync switch, AD-to-Google plus Google-to-SaaS flows).

## Pages fetched (knowledge.workspace.google.com unless stated)
google-workspace-migration-product-matrix, setting-up-sso, get-started-with-directory-sync, compare-directory-sync, add-or-update-multiple-users-from-a-csv-file, about-google-cloud-directory-sync, advanced/about-automated-user-provisioning; docs.cloud.google.com architecture page "Microsoft Entra ID (formerly Azure AD) user provisioning and single sign-on".

## Doubts / unverified
- q10: "SSO doesn't create accounts" and "NameID must be the primary Google address" are not stated verbatim on the fetched pages (setting-up-sso says nothing on either; the Entra architecture page implies them: users must be provisioned first, users identified by email). Kept because the chapter teaches both and they are standard behaviour.
- q9: "the legacy SSO profile supports a single IdP" comes from the chapter; setting-up-sso describes the legacy profile but the fetched summary did not quote that sentence.
- q6: Salesforce is assumed to be in the automated provisioning catalog (stem states it supports it).
- `support.google.com/a/answer/7365072` now redirects to the Office 365 provisioning page, not to automated user provisioning: do not use that answer ID as a reference.

## Chapter vs current docs
- Chapter 11 is consistent with the fetched pages. Additions worth a reviewer's look: compare-directory-sync says Directory Sync syncs **only non-admin users and groups**, runs a full sync one hour after the previous one ends (interval can't be changed), and "can be used alone or with Inbound SCIM"; the chapter's GCDS vs Directory Sync table doesn't mention the non-admin restriction or the fixed interval.
- Migration matrix: Data import for Google Workspace sources is listed up to 1,000 users and Teams in Advanced data import from 101 users, as the chapter says.
