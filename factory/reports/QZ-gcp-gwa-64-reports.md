# QZ-gcp-gwa-64-reports (2026-12-01)

File: content/gcp-gwa/quizzes/64-reports.yaml (10 questions, 8 single + 2 multi; objectives 6.3.1–6.3.4). check-quiz: 0 problem(s), 0 warning(s).

## Pages fetched (all references)
knowledge.workspace.google.com: Data retention and lag times; Set storage limits for your users; Device log events; User reports: Accounts; Set up service log exports to BigQuery; About the audit and investigation tool.

## Mock-exam overlap
The bank (gcpgwa-6b-*) already covered: the Meet adoption trend, the over-limit intern, top shared drives, compromised-state history, app auditing and failed unlock attempts. The quiz tests other decisions: where to set the limit and when it takes effect, edition downgrade, reporting rules and advanced management, BigQuery export with history, the admin status removed from the Accounts report, Groups log events, and report lag versus Drive log events.

## Doubts / not verified
- Q5: that the Accounts report counts publicly shared files is taken from its Drive sharing columns ("public"). The exact column label was not checked.
- Q6: the limit for Gmail can take up to 24 hours, and for Drive it applies at the next add or edit. Both are verified. The behaviour of Gmail over the limit (no send or receive) was not verified and is not used.

## Chapter issues (64-reports.en.md)
- Accounts report path: the current page says Reporting > User Reports > Accounts. The chapter says "Apps reports > Accounts" (Apps reports holds other reports). Please check.
- Admin status is no longer in the Accounts report (Account > Admin roles instead). The page doesn't list "last sign-in" among the report's columns: it is covered in a separate article. The chapter's statements that the Accounts report shows last sign-in (and the trap "Accounts report shows last sign-in") need checking.
- BigQuery export: the path is Reporting > Data integrations, on Frontline, Enterprise and Education Standard/Plus and Enterprise Essentials Plus. The dataset includes history (180 days of activity data, 450 days of usage data). Activity data needs a project with billing. The chapter only says "edition-gated".
- Storage limits on a group: the page says to make the group a filtering group first and wait 24–48 hours. The chapter doesn't mention this.
- Device log events: failed password attempts can't be used in reporting rules and are logged only after more than 5 failures. After a downgrade, collection stops but existing data stays. Exports go up to 30 million rows in the investigation tool.
