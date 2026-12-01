# C-gcp-gwa-1 — COURSE gcp-gwa, chapters 00, 11, 12, 13 (2026-11-30)

## Files
- content/gcp-gwa/course/chapters/00-getting-started.en.md (about 1,500 words incl. tables)
- content/gcp-gwa/course/chapters/11-user-provisioning.en.md (1.1.1–1.1.6)
- content/gcp-gwa/course/chapters/12-user-accounts.en.md (1.1.7–1.1.11)
- content/gcp-gwa/course/chapters/13-org-units-domains.en.md (1.2.1, 1.2.2, 1.4.1, 1.4.2)
- English only, no .fr.md. `check-cert` and `content:validate`: 0 problem(s) for these chapters.
- No questions exist yet in content/gcp-gwa/questions/ (nothing to align with).

## Sources fetched (knowledge.workspace.google.com, 2026-11-30)
setting-up-sso, super-administrator-sso, about-google-cloud-directory-sync, get-started-with-directory-sync, google-workspace-migration-product-matrix, add-or-update-multiple-users-from-a-csv-file, options-for-adding-users, about-automated-user-provisioning, restore-a-recently-deleted-user, archive-former-employee-accounts, delete-or-remove-a-user-from-your-organization, suspend-a-user-temporarily, transfer-drive-files-to-a-new-owner-as-an-admin, add-or-delete-an-alternate-email-address-email-alias, overview-changing-a-directory-users-name-or-email-address, assign-remove-and-reassign-licenses, enforce-and-monitor-password-requirements-for-users, how-the-organizational-structure-works, add-an-organizational-unit, change-service-settings-for-different-users, customize-service-settings-using-configuration-groups, add-a-user-alias-domain-or-secondary-domain, limitations-with-multiple-domains, verify-your-domain-with-a-txt-record, change-your-primary-domain-for-google-workspace. Exam format taken from the profile and blueprint (checked 2026-11-30 by the architect), not re-fetched.

## Doubts and choices
- **Directory Sync is public beta** but named by 1.1.6: presented as such, with when-to-choose rules vs GCDS.
- **Question format**: the certification page says "multiple choice" only; chapter 00 says Certidrill adds a few "Choose two." questions (as the blueprint does).
- **Third-party IdP provisioning (1.1.4)**: Google's help does not document the IdP-side connectors (Entra ID, Okta); the chapter stays generic (IdP provisions through Google's directory interfaces). The name of Microsoft's Entra gallery app was not verified and is omitted.
- **Deleted user Drive transfer**: help pages say the transfer source can't be already deleted and that a deleted user must be restored first; the chapter says "restore within 20 days, then transfer". Worth a reviewer check against the delete-flow option, which lets super admins transfer during deletion.
- **Migration matrix overlap**: Teams appears for Data import (up to 1,000) and Advanced data import (from 101 users); the table states both.
- **OU design**: Google's help only states "separate OUs for users and devices" and "an OU for one person when needed"; the other design rules (shallow tree, groups for exceptions, not mirroring the org chart) are presented as guidance consistent with the docs, not quoted Google rules.
- Not verified, therefore omitted: maximum OU count/depth, whether an OU must be empty before deletion, password-reset dialog wording beyond "ask for a password change at next sign-in", MX record values (left to chapter 21).
- Admin console paths "Security > Authentication > SSO with third party IdP" and "Security > Authentication > Password management" are from knowledge of the console, not re-read on a fetched page.
- Chapter 11 is about 2,280 words by `wc` (tables and CSV included); the validator does not flag it.
