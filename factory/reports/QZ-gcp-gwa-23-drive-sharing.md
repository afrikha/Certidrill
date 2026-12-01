# QZ-gcp-gwa-23-drive-sharing — report

File: `content/gcp-gwa/quizzes/23-drive-sharing.yaml`. There are 10 questions (8 single and 2 multi, at positions 6 and 9). Every objective is tested: 2.2.1 (q5), 2.2.2 (q6, q10), 2.2.3 (q2, q7), 2.2.4 (q1), 2.2.6 (q3, q8) and 2.2.9 (q4, q9). Check: `npx tsx factory/check-quiz.ts gcp-gwa 23-drive-sharing` reports 0 problem(s) and 0 warning(s).

## Pages fetched (knowledge.workspace.google.com, 2026-12-01)

Manage external sharing for your organization (both parts), Create and manage trust rules for Drive sharing, About target audiences, Manage shared drives as an admin (both parts), Transfer Drive files to a new owner as an admin.

## Chapter vs current docs (chapter not edited)

- **Trust rules, two-way collaboration.** The chapter's trap says two-way collaboration "needs two rules". The page says it needs "rules with both triggers, or a pair of rules", so a single rule with both triggers also works. The wording should be corrected.
- **Trust rules, omissions.**
  - The chapter doesn't say that unmanaged Google Accounts at an allowed domain aren't covered by a domain allow rule. The page's workaround is to put them in a group and allow that group.
  - The chapter doesn't say that an external-domain condition must be a domain-verified Google Workspace domain.
  - Quiz q10 is built on both points.
- **Transfer ownership.** The chapter leaves out four points that the page gives:
  - Google recommends suspending the current owner during the transfer.
  - The current owner must not be on a litigation hold (the mock exam already tests this).
  - A transfer that runs longer than 36 hours fails and has to be started again.
  - A single file can be transferred with the security investigation tool.
  
  The chapter also says "Google Photos and Maps files can't be transferred", but only Maps was visible in the fetched text.
- **Visitor sharing.** The chapter's PIN-by-email detail wasn't visible on the fetched page, so the quiz doesn't rely on it.
- **Target audiences.** Users without a supported edition see only the whole organization as a sharing option.
- **Manage shared drives.** The page also says that removing a member removes the access that member had to files shared with them directly. The fetched text didn't show "Change organizational unit" or the list of policies that follow a shared drive's OU, so those chapter claims weren't re-verified.

## Not verified

- That files in a shared drive belong to the organization and stay when a member leaves (standard behavior, but it isn't on the fetched pages and isn't used as a tested fact).
- The exact Sharing options sub-option labels (warn, link sharing, receiving files).
