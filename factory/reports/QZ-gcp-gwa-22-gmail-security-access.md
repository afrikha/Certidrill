# QZ-gcp-gwa-22-gmail-security-access — report

File: `content/gcp-gwa/quizzes/22-gmail-security-access.yaml`. There are 10 questions (8 single and 2 multi, at positions 6 and 9). Every objective is tested: 2.1.4 (q3, q7), 2.1.6 (q5, q9), 2.1.7 (q1, q6), 2.1.8 (q4, q10) and 2.1.9 (q2, q8). Check: `npx tsx factory/check-quiz.ts gcp-gwa 22-gmail-security-access` reports 0 problem(s) and 0 warning(s).

## Pages fetched (knowledge.workspace.google.com, 2026-12-01)

Set up an inbound mail gateway, Advanced phishing and malware protection, Let users delegate access to a Gmail account, About importing email with the data import tool, Set up DKIM, Let users automatically forward their own Gmail emails, Turn POP & IMAP on or off for users.

## Chapter vs current docs (chapter not edited)

- **Delegation.** The chapter's table says delegates "can't change the owner's password or Gmail settings, chat as the owner". The delegation page lists only the missing search autocomplete. The other limits are probably true, but this page doesn't say them. The page also says that when delegation is turned back on, the old relationships are "immediately active again". The chapter only says "restores them".
- **Inbound gateway.** The chapter leaves out the "Automatically detect external IP" option and the message-tagging options: "Message is spam if regexp matches", "Regexp extracts a numeric score" and "Disable Gmail spam evaluation on mail from this gateway; only use header value". It also leaves out that Gmail doesn't enforce the sender's DMARC policy for mail arriving through the gateway. Quiz q7 relies on the tagging options, which are verified on the page.
- **Data import.** The page gives these limits per import: Google Workspace 1,000, Exchange Online 1,000, IMAP 100, individual Google account 1. For Workspace and Gmail sources the tool uses the Gmail API (no IMAP needed), and it doesn't create accounts. The chapter has no Workspace limit. Its claim that a Workspace or Gmail import needs an authorization that "expires after 24 hours" isn't on this page (not verified).
- **IMAP page wording.** The page says clients without OAuth work only with "Allow any mail client" plus less secure apps turned on. It also says less secure apps are no longer supported since May 1, 2025. That contradiction is in Google's own text. The quiz uses only the May 1, 2025 statement.

## Not verified (kept out of the quiz)

- Admin-side forwarding through a Routing rule ("Add more recipients") when user forwarding is off. The forwarding page only links to another article.
- The bulk-sender threshold (5,000 messages a day) and Advanced data import's scope (Microsoft 365 workloads).
- Doubt on the mock exam: `gcpgwa-2a-migrate-exchange-online-large` picks Advanced data import for 4,500 Exchange Online mailboxes. The 1,000-user limit of the data import tool applies per import, so size alone may not rule out the data import tool. A reviewer should check this against the migration product matrix.
