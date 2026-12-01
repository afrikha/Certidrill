# QZ-gcp-gwa-12-user-accounts — end-of-chapter quiz (2026-12-01)

File: `content/gcp-gwa/quizzes/12-user-accounts.yaml`. 10 questions (8 single, 2 multi in positions 9 and 10), English only. `check-quiz`: 0 problem(s), 0 warning(s).

Objectives: 1.1.7 (q1, q6), 1.1.8 (q2, q7), 1.1.9 (q5, q8), 1.1.10 (q4, q9), 1.1.11 (q3, q10). The mock-exam questions of these objectives were read; the quiz avoids their decisions (departed-employee alias, bulk rename, suspend vs archive, restore-then-transfer, Vault license per OU, enforce at next sign-in, monitoring report...).

## Pages fetched (knowledge.workspace.google.com)
add-or-delete-an-alternate-email-address-email-alias, overview-changing-a-directory-users-name-or-email-address, delete-or-remove-a-user-from-your-organization, archive-former-employee-accounts, transfer-drive-files-to-a-new-owner-as-an-admin, assign-remove-and-reassign-licenses, enforce-and-monitor-password-requirements-for-users.

## Doubts / unverified
- q9 (wrong option a): "a suspended user keeps the license and is billed like an active user" comes from the chapter (suspend page not re-fetched).
- q4: Business Standard and Business Plus as mutually exclusive licenses follows the chapter's example (Starter/Standard) and the licenses page's general rule; the page's list of exclusive SKUs was not read.
- q7: the delete page calls the third transferable data type "Data Studio"; the quiz doesn't use it.

## Chapter vs current docs
- Delete page: super admins transfer "Data Studio" data in the delete flow; the chapter says "Looker Studio". Probably the same product, but the chapter could quote the console wording.
- Archive page: Education Fundamentals/Standard/Plus include Archived User licenses; Enterprise Standard and Plus archive with an Archived User subscription; **other editions can archive through the delete flow without one**. The chapter lists editions differently (Business Starter/Standard/Plus...) and doesn't mention archiving from the delete flow. After unarchiving, the license must be assigned manually.
- Delete page: lifting a Vault hold before deletion can take up to 48 hours (not in the chapter).
- Password page: expiration reminders stop after the user closes the alert three times (not in the chapter; harmless).
- Rename page doesn't say whether the old address (now an alias) can be reused for another user; the chapter's "an address can't be both a user and an alias" is consistent with the alias page ("can't create an alias with the same name as an existing account").
